// What each district and island is known for. Every text continues the sentence "Sabias que…".
// The link is kept here for teachers and editors only: the lesson shows the name of the source, never the link.
// key: CAOP code of the district or island; value: list of [text in Portuguese, name of the source, link, municipalities where the text also appears, theme = name of the small drawing in art.js]
window.FACTS = {
  // ---- mainland districts
  '01': [
    ['os barcos moliceiros nasceram para apanhar moliço, as plantas que crescem na Ria de Aveiro? A arte de os construir está na lista da UNESCO desde 2025.', 'RTP', 'https://www.rtp.pt/noticias/cultura/arte-dos-barcos-moliceiros-de-aveiro-inscrita-em-lista-de-salvaguarda-urgente-da-unesco_n1703358', ['Aveiro', 'Murtosa', 'Ovar', 'Ílhavo'], 'boat'],
  ],
  '02': [
    ['aqui há grupos que cantam juntos sem nenhum instrumento? Chama-se cante alentejano e é Património da Humanidade desde 2014.', 'UNESCO', 'https://ich.unesco.org/en/RL/01007', [], 'choir'],
  ],
  '03': [
    ['o elevador do Bom Jesus, em Braga, sobe o monte com a força da água? Funciona desde 1882 e não precisa de motor.', 'Bom Jesus do Monte', 'https://bomjesus.pt/bom-jesus/elevator-or-funicular/?lang=en', ['Braga'], 'stairs'],
    ['o Santuário do Bom Jesus do Monte, em Braga, é Património Mundial desde 2019?', 'UNESCO', 'https://whc.unesco.org/en/statesparties/pt/', ['Braga'], 'church'],
  ],
  '04': [
    ['no Carnaval de Podence os caretos correm pelas ruas com máscaras e chocalhos? A festa é Património da Humanidade desde 2019.', 'UNESCO', 'https://ich.unesco.org/en/RL/winter-festivities-carnival-of-podence-01463', ['Macedo de Cavaleiros'], 'careto'],
    ['em Miranda do Douro se fala outra língua oficial de Portugal? É o mirandês, e as crianças podem aprendê-lo na escola.', 'RTP', 'https://www.rtp.pt/noticias/cultura/parlamento-aprovou-mirandes-como-segunda-lingua-oficial-de-portugal-ha-25-anos_n1514194', ['Miranda do Douro'], 'talk'],
  ],
  '05': [
    ['em Penha Garcia há marcas deixadas por trilobites, animais que viviam no fundo do mar? Têm cerca de 480 milhões de anos. Nesse tempo, isto era oceano!', 'Roteiro das Minas', 'https://roteirodasminas.dgeg.gov.pt/en/lista-de-pontos/ichnological-park-of-penha-garcia-en-1/', ['Idanha-a-Nova'], 'fossil'],
  ],
  '06': [
    ['na Biblioteca Joanina, em Coimbra, vivem morcegos? À noite comem os insetos que podiam estragar os livros antigos.', 'Diário de Notícias', 'https://www.dn.pt/arquivo/diario-de-noticias/biblioteca-joanina-gasta-fortuna-para-nao-deixar-os-livros-morrer.html', ['Coimbra'], 'bat'],
    ['a Universidade de Coimbra é Património Mundial desde 2013?', 'UNESCO', 'https://whc.unesco.org/en/list/1387', ['Coimbra'], 'book'],
  ],
  '07': [
    ['perto de Évora há um recinto com quase cem pedras gigantes, postas de pé há cerca de 7 mil anos? O Cromeleque dos Almendres é mais antigo do que Stonehenge, em Inglaterra.', 'Observador', 'https://observador.pt/especiais/ha-um-stonehenge-no-alentejo-o-problema-e-encontra-lo/', ['Évora'], 'dolmen'],
    ['o centro histórico de Évora é Património Mundial desde 1986?', 'UNESCO', 'https://whc.unesco.org/en/list/361/', ['Évora'], 'roman'],
  ],
  '08': [
    ['na Ria Formosa vivem cavalos-marinhos? São cada vez menos, por isso os cientistas do Algarve já criaram alguns e soltaram-nos na ria.', 'RTP', 'https://www.rtp.pt/noticias/pais/libertados-cavalos-marinhos-na-ria-formosa-para-travar-queda-de-populacao_n1363595', ['Faro', 'Olhão', 'Tavira', 'Loulé', 'Vila Real de Santo António'], 'seahorse'],
  ],
  '09': [
    ['a Guarda é a cidade mais alta de Portugal? Fica a 1056 metros de altitude.', 'Infopédia', 'https://www.infopedia.pt/artigos/$guarda', ['Guarda'], 'mountain'],
    ['no Vale do Côa há desenhos de animais gravados nas rochas na Pré-História? São Património Mundial desde 1998.', 'UNESCO', 'https://whc.unesco.org/en/statesparties/pt/', ['Vila Nova de Foz Côa'], 'horse'],
  ],
  '10': [
    ['na Nazaré um surfista desceu uma onda de 26 metros, da altura de um prédio de oito andares? Foi em 2020 e entrou no livro dos recordes.', 'Guinness World Records', 'https://www.guinnessworldrecords.com/news/2022/5/sebastian-steudtner-surfs-giant-wave-and-smashes-world-record-705874', ['Nazaré'], 'surf'],
  ],
  '11': [
    ['o Cabo da Roca, em Sintra, é o ponto mais a ocidente do continente europeu? Dali para a frente é só mar.', 'Visit Lisboa', 'https://visitlisboa.com/pt-pt/locais/cabo-da-roca', ['Sintra'], 'lighthouse'],
    ['a Torre de Belém e o Mosteiro dos Jerónimos são Património Mundial?', 'UNESCO', 'https://whc.unesco.org/en/list/263/', ['Lisboa'], 'church'],
  ],
  '12': [
    ['em Campo Maior as pessoas enfeitam dezenas de ruas com flores de papel? As Festas do Povo só acontecem quando o povo quer.', 'UNESCO', 'https://ich.unesco.org/es/RL/festes-del-poble-de-camp-maior-01604', ['Campo Maior'], 'paperflowers'],
    ['a cidade de Elvas e as suas muralhas são Património Mundial desde 2012?', 'UNESCO', 'https://whc.unesco.org/en/statesparties/pt/', ['Elvas'], 'star'],
  ],
  '13': [
    ['a Ponte Luís I, que liga o Porto a Vila Nova de Gaia, tem duas estradas, uma por cima da outra? Abriu em 1886, e hoje o metro passa no andar de cima.', 'Infraestruturas de Portugal', 'https://www.infraestruturasdeportugal.pt/pt-pt/ponte-luiz-i', ['Porto', 'Vila Nova de Gaia'], 'bridge'],
    ['o centro histórico do Porto é Património Mundial? A Ponte Luís I e o Mosteiro da Serra do Pilar, em Gaia, também fazem parte.', 'UNESCO', 'https://whc.unesco.org/en/list/755/', ['Porto', 'Vila Nova de Gaia'], 'house'],
  ],
  '14': [
    ['na Serra de Aire há pegadas de dinossauros com 175 milhões de anos? Um dos trilhos tem 147 metros de comprimento.', 'Visit Portugal', 'https://www.visitportugal.com/en/node/128427', ['Ourém', 'Torres Novas'], 'dino'],
    ['o Convento de Cristo, em Tomar, é Património Mundial desde 1983?', 'UNESCO', 'https://whc.unesco.org/en/statesparties/pt/', ['Tomar'], 'knight'],
  ],
  '15': [
    ['no rio Sado vive uma família de golfinhos durante todo o ano? São cerca de 27, e alguns têm mais de 40 anos.', 'Renascença', 'https://rr.pt/noticia/pais/2024/07/24/observacao-de-golfinhos-proibida-em-agosto-na-entrada-do-estuario-do-sado/387484/', ['Setúbal'], 'dolphin'],
    ['foram os alunos de uma escola de Setúbal que escolheram o nome de um golfinho bebé do Sado? Chama-se Bravo.', 'Observador', 'https://observador.pt/2026/01/20/bravo-e-o-mais-recente-golfinho-a-nascer-no-estuario-do-sado/', ['Setúbal'], 'dolphin'],
  ],
  '16': [
    ['na Festa da Senhora da Agonia, em Viana do Castelo, os moradores cobrem as ruas com tapetes feitos de sal colorido? Trabalham durante a noite inteira.', 'SAPO', 'https://24noticias.sapo.pt/vida/artigos/festas-da-senhora-da-agonia-2025-a-tradicao-em-festa', ['Viana do Castelo'], 'salt'],
    ['uma parte do Parque Nacional da Peneda-Gerês fica aqui? É o único parque nacional de Portugal, e lá vivem garranos, cavalos pequenos que andam em liberdade.', 'Visit Portugal', 'https://www.visitportugal.com/pt-pt/content/parque-nacional-da-peneda-geres', [], 'horse'],
  ],
  '17': [
    ['em Bisalhães o barro é cozido num forno aberto no chão e tapado com terra? É por isso que as peças ficam pretas.', 'UNESCO', 'https://ich.unesco.org/es/USL/01199', ['Vila Real'], 'pot'],
    ['as vinhas em socalcos do Alto Douro são Património Mundial desde 2001?', 'UNESCO', 'https://whc.unesco.org/en/list/1046/', [], 'grape'],
  ],
  '18': [
    ['a Feira de São Mateus, em Viseu, tem mais de 600 anos? O rei D. João I criou-a em 1392.', 'Feira de São Mateus', 'https://feirasaomateus.pt/', ['Viseu'], 'music'],
  ],
  // ---- Madeira
  '31': [
    ['a floresta Laurissilva cresce na Madeira há pelo menos 1,8 milhões de anos? É Património Mundial desde 1999.', 'UNESCO', 'https://whc.unesco.org/en/list/934/', [], 'tree'],
    ['o pombo-trocaz só existe na ilha da Madeira, e em mais nenhum lugar do mundo?', 'UNESCO', 'https://whc.unesco.org/en/list/934/', [], 'bird'],
  ],
  '32': [
    ['se conta que o navegador Cristóvão Colombo viveu no Porto Santo? Casou com a filha do primeiro capitão da ilha.', 'Visit Madeira', 'https://visitmadeira.com/pt/blog/visit-madeira/porto-santo-7-coisas-que-nem-todos-sabem-sobre-a-ilha-dourada/', ['Porto Santo'], 'caravel'],
    ['toda a ilha é uma Reserva da Biosfera da UNESCO desde 2020? Quer dizer que aqui as pessoas cuidam muito bem da natureza.', 'Visit Madeira', 'https://visitmadeira.com/pt/o-que-fazer/exploradores-da-natureza/areas-protegidas/reservas-naturais/reserva-da-biosfera-porto-santo/', ['Porto Santo'], 'beach'],
  ],
  // ---- Azores
  '41': [
    ['Santa Maria é a ilha mais antiga dos Açores? É uma das cinco ilhas do mundo onde se encontraram fósseis de baleias.', 'Correio da Manhã', 'https://www.cmjornal.pt/portugal/amp/santa-maria-e-uma-das-cinco-ilhas-do-mundo-com-fosseis-de-baleias', ['Vila do Porto'], 'whale'],
  ],
  '42': [
    ['nas Furnas se cozinha com o calor do vulcão? A panela fica enterrada no chão durante cerca de seis horas.', 'Atlas Obscura', 'https://www.atlasobscura.com/foods/cozido-das-furnas-volcano-stew', [], 'stew'],
    ['o priolo é um passarinho que só existe no leste desta ilha? Em todo o mundo há cerca de mil.', 'SAPO', 'https://24noticias.sapo.pt/atualidade/artigos/o-fascinio-de-contar-todos-os-priolos-do-mundo-juntou-voluntarios-nos-acores', [], 'bird'],
  ],
  '43': [
    ['na Terceira podes entrar dentro de um vulcão? O Algar do Carvão tem cerca de 90 metros de profundidade e uma lagoa lá em baixo.', 'Visit Azores', 'https://trails.visitazores.com/en/islands/terceira', [], 'volcano'],
  ],
  '44': [
    ['dentro da Furna do Enxofre, na Graciosa, há um lago? O teto desta gruta de lava tem cerca de 40 metros de altura.', 'Visit Azores', 'https://www.visitazores.com/en/explore/furna-do-enxofre', [], 'cave'],
  ],
  '45': [
    ['São Jorge tem mais de 70 fajãs? São terrenos planos junto ao mar, ao pé de arribas muito altas.', 'Governo dos Açores', 'https://siaram.azores.gov.pt/reservas-biosfera/ilha-SJorge/Fajas-Sao-Jorge-pt.pdf', [], 'waterfall'],
  ],
  '46': [
    ['a montanha do Pico, com 2351 metros, é a mais alta de Portugal?', 'Visit Portugal', 'https://www.visitportugal.com/pt-pt/destinos/acores/73827', [], 'mountain'],
    ['a paisagem das vinhas do Pico é Património Mundial desde 2004?', 'UNESCO', 'https://whc.unesco.org/en/statesparties/pt/', [], 'grape'],
  ],
  '47': [
    ['o Faial cresceu por causa de um vulcão? Em 1957 e 1958 os Capelinhos deram à ilha mais 2,4 quilómetros quadrados. O mar já levou uma grande parte.', 'Geoparque Açores', 'https://www.azoresgeopark.com/media/docs/totens_faial.pdf', [], 'volcano'],
  ],
  '48': [
    ['junto às Flores fica o ilhéu de Monchique, o ponto mais a ocidente de Portugal? Os marinheiros usavam-no para acertar os instrumentos.', 'Visit Azores', 'https://www.visitazores.com/en/explore/ilheu-de-monchique', [], 'compass'],
    ['a cascata do Poço do Bacalhau cai de 90 metros de altura?', 'Visit Portugal', 'https://www.visitportugal.com/pt-pt/content/ilha-das-flores', [], 'waterfall'],
  ],
  '49': [
    ['no meio do Corvo há uma cratera com 300 metros de profundidade? Dizem que os montinhos da lagoa parecem as nove ilhas dos Açores.', 'Visit Azores', 'https://www.visitazores.com/en/explore/caldeirao-lookout', [], 'volcano'],
  ],
};
