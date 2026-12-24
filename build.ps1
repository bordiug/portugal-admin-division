# Rebuilds data.js with the Python that ships with QGIS.
param([string[]]$Files, [string]$Tol = '110')
$q = 'C:\Program Files\QGIS 3.44.11'
$env:PYTHONHOME = "$q\apps\Python312"
$env:PATH = "$q\bin;$q\apps\gdal\bin;$q\apps\Python312;$q\apps\Python312\Scripts;$env:PATH"
$env:GDAL_DATA = "$q\apps\gdal\share\gdal"
$env:PROJ_LIB = "$q\share\proj"
$env:PYTHONIOENCODING = 'utf-8'
$env:GDAL_SKIP = 'OGR_VRT,VRT,GDALG,GTI,MRF,WMS,WMTS,STACIT,STACTA'
& "$q\apps\Python312\python.exe" "$PSScriptRoot\build_data.py" "$PSScriptRoot\data.js" $Tol @Files
