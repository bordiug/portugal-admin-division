# Builds data.js for the animation from the CAOP 2025 files.
# usage: python build_data.py OUT.js TOLERANCE file.gpkg [file.gpkg ...]
import sys, json, csv, os
import geopandas as gpd, pandas as pd, pyogrio, shapely

out, tol, files = sys.argv[1], float(sys.argv[2]), sys.argv[3:]
fr = []
per = {}  # id -> length in km of the outline of the main piece, measured before simplifying


def outline(geom):
    p = max(shapely.get_parts(geom), key=lambda p: p.area)
    return round(shapely.Polygon(p.exterior).length / 1000, 1)


for f in files:
    lay = [n for n, _ in pyogrio.list_layers(f) if n.endswith('_freguesias')][0]
    g = gpd.read_file(f, layer=lay)
    for k in (2, 4, 6):
        for i, x in g.groupby(g.dtmnfr.str[:k]):
            per[i] = outline(shapely.unary_union(x.geometry.values))
    g = g.to_crs(3395)
    print(lay, len(g), 'coverage ok', shapely.coverage_is_valid(g.geometry.values))
    g['geometry'] = shapely.coverage_simplify(g.geometry.values, tol)
    fr.append(g)
g = pd.concat(fr, ignore_index=True).sort_values('dtmnfr').reset_index(drop=True)
g['dt'] = g.dtmnfr.str[:2]
g['mn'] = g.dtmnfr.str[:4]
Q = 20.0  # metres per unit
X0, Y0 = -3500000, 5200000


def enc(geom, minarea):
    ps = sorted(shapely.get_parts(geom), key=lambda p: -p.area)
    rings = []
    for i, p in enumerate(ps):
        if i and p.area < minarea:
            continue
        for r in [p.exterior, *p.interiors]:
            pts = []
            for x, y in r.coords[:-1]:
                q = (round((x - X0) / Q), round((Y0 - y) / Q))
                if not pts or q != pts[-1]:
                    pts.append(q)
            if len(pts) < 3:
                continue
            d = [*pts[0]]
            for a, b in zip(pts, pts[1:]):
                d += [b[0] - a[0], b[1] - a[1]]
            rings.append(d)
    return rings


def lab(geom):
    p = max(shapely.get_parts(geom), key=lambda p: p.area)
    c = shapely.maximum_inscribed_circle(p, 200).coords[0]
    return [round((c[0] - X0) / Q), round((Y0 - c[1]) / Q)]


def colours(geoms):
    # greedy colouring, so that neighbours never share one of the six colours
    tree = shapely.STRtree(geoms)
    a, b = tree.query(geoms, predicate='intersects')
    nb = [set() for _ in geoms]
    for i, j in zip(a, b):
        if i != j: nb[i].add(j)
    col = {}
    for i in sorted(range(len(geoms)), key=lambda i: -len(nb[i])):
        used = {col.get(j) for j in nb[i]}
        free = [c for c in range(6) if c not in used] or [0]
        col[i] = free[i % len(free)]
    return [(col[i], len(nb[i])) for i in range(len(geoms))]


near = {}  # id -> number of neighbours


def level(key, name):
    rows, gs = [], []
    for k, s in g.groupby(key):
        u = shapely.coverage_union_all(s.geometry.values)
        rows.append([k, s[name].iloc[0], lab(u), enc(u, 40000)])
        gs.append(u)
    for r, (c, n) in zip(rows, colours(gs)):
        r.append(c)
        near[r[0]] = n
    return rows


D = {'d': level('dt', 'distrito_ilha'), 'm': level('mn', 'municipio'),
     'f': []}
for r, (c, n) in zip(g.itertuples(), colours(list(g.geometry))):
    D['f'].append([r.dtmnfr, r.designacao_simplificada or r.freguesia, lab(r.geometry), enc(r.geometry, 40000), c])
    near[r.dtmnfr] = n
# area in km2 for every unit, and residents in 2025 (INE) for municipalities and districts
pop = {}
for r in csv.DictReader(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'population_by_municipality_2021-2025.csv'), encoding='utf-8-sig')):
    pop[r['code'][-4:]] = int(r['2025'])
g['area_ha'] = g.area_ha.astype(float)
for r in D['f']: r.append(0)
fa = dict(zip(g.dtmnfr, g.area_ha))
for r in D['f']: r[5] = round(fa[r[0]] / 100, 2)
for r in D['m']: r += [round(g[g.mn == r[0]].area_ha.sum() / 100, 1), pop[r[0]]]
for r in D['d']: r += [round(g[g.dt == r[0]].area_ha.sum() / 100, 1), sum(v for k, v in pop.items() if k[:2] == r[0])]
print('population', sum(pop.values()), len(pop))
for k in 'dmf':
    for r in D[k]:
        if k == 'f': r.append(0)  # no population by parish
        r += [per[r[0]], near[r[0]]]
# neighbouring countries, only as a quiet backdrop (Natural Earth, from the QGIS world map)
w = gpd.read_file(r'C:\Program Files\QGIS 3.44.11\apps\qgis-ltr\resources\data\world_map.gpkg', layer='countries')
w = w[w.ISO_A3.isin(['ESP', 'FRA', 'MAR', 'ESH', 'DZA', 'MRT', 'MLI'])].clip((-32, 12, 12, 52)).to_crs(3395)
D['n'] = [enc(shapely.buffer(x, 4000).simplify(1500), 1e9) for x in w.geometry]
print({k: (len(v), sum(len(r) // 2 for x in v for r in x[3])) for k, v in D.items() if k != 'n'})
s = 'window.PT=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';'
open(out, 'w', encoding='utf-8').write(s)
print(len(s.encode()) // 1024, 'KB')
for d in D['d']:
    print(d[0], d[1], sum(m[0][:2] == d[0] for m in D['m']), sum(f[0][:2] == d[0] for f in D['f']), end=' | ')
print()
for m in D['m']:
    if m[0][:2] == '11':
        n = [f[1] for f in D['f'] if f[0][:4] == m[0]]
        print(m[0], m[1], len(n), n if m[1] in ('Sintra', 'Cascais', 'Mafra') else '')
