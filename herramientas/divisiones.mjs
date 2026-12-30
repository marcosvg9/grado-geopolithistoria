// Prepara los mapas mudos de estados, regiones, provincias o prefecturas de otros países. No hace falta para construir la web.
// Uso: npm i --no-save mapshaper && node herramientas/divisiones.mjs CARPETA
// CARPETA/ne: ne_10m_admin_1_states_provinces.geojson y ne_50m_admin_0_countries.geojson de Natural Earth.
// Cada capa es {e:[[nombre, capital, grupo, anillos]], cuadros:[anillo]}. Los territorios lejanos se acercan dentro de un recuadro.
import {readFileSync,writeFileSync} from 'node:fs'
const {default:mapshaper}=await import(process.env.MAPSHAPER||'mapshaper')
const dir=process.argv[2]
if(!dir)throw Error('Falta la carpeta con las fuentes')
const leer=f=>JSON.parse(readFileSync(dir+'/'+f,'utf8')).features
const adm=leer('ne/ne_10m_admin_1_states_provinces.geojson'),paises=leer('ne/ne_50m_admin_0_countries.geojson')
const E=50
async function preparar(features,orden){
  const r=await mapshaper.applyCommands(`-i a.json snap -clean -dissolve2 n ${orden} -o b.json format=geojson precision=0.005`,{'a.json':JSON.stringify({type:'FeatureCollection',features})})
  return JSON.parse(r['b.json']).features
}
const poligonos=g=>g.type==='Polygon'?[g.coordinates]:g.coordinates
// t convierte [lon, lat] antes de guardar.
function anillos(g,t=x=>x,E0=E){
  const s=[]
  for(const p of poligonos(g))for(const r of p){
    let x0=0,y0=0;const a=[]
    r.map(t).forEach(([x,y],i)=>{const X=Math.round(x*E0),Y=Math.round(y*E0);if(!i||X!==x0||Y!==y0){a.push(X-x0,Y-y0);x0=X;y0=Y}})
    if(a.length>=8)s.push(a)
  }
  return s
}
// Mueve un territorio: origen [lon, lat], destino [lon, lat], escala y latitud central del mapa, para que no salga estirado.
const mover=(o,d,k,lat0)=>{const c=Math.cos(o[1]*Math.PI/180)/Math.cos(lat0*Math.PI/180);return ([x,y])=>{if(x>o[0]+180)x-=360;if(x<o[0]-180)x+=360;return [d[0]+(x-o[0])*k*c,d[1]+(y-o[1])*k]}}
const cuadro=([o,s,e,n])=>[o,s,e-o,0,0,n-s,o-e,0,0,s-n].map(v=>Math.round(v*E))
// Lista «nombre en Natural Earth: nombre / capital», por grupos.
const lista=t=>Object.fromEntries(t.trim().split('\n').flatMap(l=>{const [g,r]=l.split(' = ');return r.split('; ').map(x=>{const [a,b]=x.split(': '),[n,c='']=(b||a).split(' / ');return [a,[n,c,g]]})}))
const departamentos=lista(`
Auvernia-Ródano-Alpes = Ain: Ain / Bourg-en-Bresse; Allier: Allier / Moulins; Ardèche: Ardèche / Privas; Cantal: Cantal / Aurillac; Drôme: Drôme / Valence; Isère: Isère / Grenoble; Loire: Loire / Saint-Étienne; Haute-Loire: Haute-Loire / Le Puy-en-Velay; Puy-de-Dôme: Puy-de-Dôme / Clermont-Ferrand; Rhône: Rhône / Lyon; Savoie: Savoie / Chambéry; Haute-Savoie: Haute-Savoie / Annecy
Borgoña-Franco Condado = Côte-d'Or: Côte-d’Or / Dijon; Doubs: Doubs / Besançon; Jura: Jura / Lons-le-Saunier; Nièvre: Nièvre / Nevers; Haute-Saône: Haute-Saône / Vesoul; Saône-et-Loire: Saône-et-Loire / Mâcon; Yonne: Yonne / Auxerre; Territoire de Belfort: Territoire de Belfort / Belfort
Bretaña = Côtes-d'Armor: Côtes-d’Armor / Saint-Brieuc; Finistère: Finistère / Quimper; Ille-et-Vilaine: Ille-et-Vilaine / Rennes; Morbihan: Morbihan / Vannes
Centro-Valle de Loira = Cher: Cher / Bourges; Eure-et-Loir: Eure-et-Loir / Chartres; Indre: Indre / Châteauroux; Indre-et-Loire: Indre-et-Loire / Tours; Loir-et-Cher: Loir-et-Cher / Blois; Loiret: Loiret / Orleans
Córcega = Corse-du-Sud: Corse-du-Sud / Ajaccio; Haute-Corse: Haute-Corse / Bastia
Gran Este = Ardennes: Ardennes / Charleville-Mézières; Aube: Aube / Troyes; Marne: Marne / Châlons-en-Champagne; Haute-Marne: Haute-Marne / Chaumont; Meurthe-et-Moselle: Meurthe-et-Moselle / Nancy; Meuse: Meuse / Bar-le-Duc; Moselle: Moselle / Metz; Bas-Rhin: Bas-Rhin / Estrasburgo; Haute-Rhin: Haut-Rhin / Colmar; Vosges: Vosges / Épinal
Alta Francia = Aisne: Aisne / Laon; Nord: Nord / Lille; Oise: Oise / Beauvais; Pas-de-Calais: Pas-de-Calais / Arras; Somme: Somme / Amiens
Isla de Francia = Paris: París; Seien-et-Marne: Seine-et-Marne / Melun; Yvelines: Yvelines / Versalles; Essonne: Essonne / Évry; Hauts-de-Seine: Hauts-de-Seine / Nanterre; Seine-Saint-Denis: Seine-Saint-Denis / Bobigny; Val-de-Marne: Val-de-Marne / Créteil; Val-d'Oise: Val-d’Oise / Cergy
Normandía = Calvados: Calvados / Caen; Eure: Eure / Évreux; Manche: Manche / Saint-Lô; Orne: Orne / Alençon; Seine-Maritime: Seine-Maritime / Ruan
Nueva Aquitania = Charente: Charente / Angulema; Charente-Maritime: Charente-Maritime / La Rochelle; Corrèze: Corrèze / Tulle; Creuse: Creuse / Guéret; Dordogne: Dordogne / Périgueux; Gironde: Gironde / Burdeos; Landes: Landes / Mont-de-Marsan; Lot-et-Garonne: Lot-et-Garonne / Agen; Pyrénées-Atlantiques: Pyrénées-Atlantiques / Pau; Deux-Sèvres: Deux-Sèvres / Niort; Vienne: Vienne / Poitiers; Haute-Vienne: Haute-Vienne / Limoges
Occitania = Ariège: Ariège / Foix; Aude: Aude / Carcasona; Aveyron: Aveyron / Rodez; Gard: Gard / Nimes; Haute-Garonne: Haute-Garonne / Toulouse; Gers: Gers / Auch; Hérault: Hérault / Montpellier; Lot: Lot / Cahors; Lozère: Lozère / Mende; Hautes-Pyrénées: Hautes-Pyrénées / Tarbes; Pyrénées-Orientales: Pyrénées-Orientales / Perpiñán; Tarn: Tarn / Albi; Tarn-et-Garonne: Tarn-et-Garonne / Montauban
Países del Loira = Loire-Atlantique: Loire-Atlantique / Nantes; Maine-et-Loire: Maine-et-Loire / Angers; Mayenne: Mayenne / Laval; Sarthe: Sarthe / Le Mans; Vendée: Vendée / La Roche-sur-Yon
Provenza-Alpes-Costa Azul = Alpes-de-Haute-Provence: Alpes-de-Haute-Provence / Digne-les-Bains; Hautes-Alpes: Hautes-Alpes / Gap; Alpes-Maritimes: Alpes-Maritimes / Niza; Bouches-du-Rhône: Bouches-du-Rhône / Marsella; Var: Var / Toulon; Vaucluse: Vaucluse / Aviñón
Ultramar = Guadeloupe: Guadalupe / Basse-Terre; Martinique: Martinica / Fort-de-France; Guyane française: Guayana Francesa / Cayena; La Réunion: Reunión / Saint-Denis; Mayotte: Mayotte / Mamoudzou`)
const capitalRegion={'Auvernia-Ródano-Alpes':'Lyon','Borgoña-Franco Condado':'Dijon','Bretaña':'Rennes','Centro-Valle de Loira':'Orleans','Córcega':'Ajaccio','Gran Este':'Estrasburgo','Alta Francia':'Lille','Isla de Francia':'París','Normandía':'Ruan','Nueva Aquitania':'Burdeos','Occitania':'Toulouse','Países del Loira':'Nantes','Provenza-Alpes-Costa Azul':'Marsella',Guadalupe:'Basse-Terre',Martinica:'Fort-de-France','Guayana Francesa':'Cayena','Reunión':'Saint-Denis',Mayotte:'Mamoudzou'}
const italia={Piemonte:['Piamonte','Turín','Noroeste'],"Valle d'Aosta":['Valle de Aosta','Aosta','Noroeste'],Lombardia:['Lombardía','Milán','Noroeste'],Liguria:['Liguria','Génova','Noroeste'],Veneto:['Véneto','Venecia','Nordeste'],'Trentino-Alto Adige':['Trentino-Alto Adigio','Trento','Nordeste'],'Friuli-Venezia Giulia':['Friuli-Venecia Julia','Trieste','Nordeste'],'Emilia-Romagna':['Emilia-Romaña','Bolonia','Nordeste'],Toscana:['Toscana','Florencia','Centro'],Umbria:['Umbría','Perugia','Centro'],Marche:['Marcas','Ancona','Centro'],Lazio:['Lacio','Roma','Centro'],Abruzzo:['Abruzos','L’Aquila','Sur'],Molise:['Molise','Campobasso','Sur'],Campania:['Campania','Nápoles','Sur'],Apulia:['Apulia','Bari','Sur'],Basilicata:['Basilicata','Potenza','Sur'],Calabria:['Calabria','Catanzaro','Sur'],Sicily:['Sicilia','Palermo','Islas'],Sardegna:['Cerdeña','Cagliari','Islas']}
const inglaterra={'North East':'Noreste de Inglaterra','North West':'Noroeste de Inglaterra','Yorkshire and the Humber':'Yorkshire y Humber','East Midlands':'Midlands del Este','West Midlands':'Midlands del Oeste',East:'Este de Inglaterra','Greater London':'Gran Londres','South East':'Sudeste de Inglaterra','South West':'Suroeste de Inglaterra'}
const fichas={
  alemania:{pais:'DEU',simplificar:'35%',nombres:lista(`
Norte = Schleswig-Holstein: Schleswig-Holstein / Kiel; Hamburg: Hamburgo; Bremen: Bremen; Niedersachsen: Baja Sajonia / Hannover
Oeste = Nordrhein-Westfalen: Renania del Norte-Westfalia / Düsseldorf; Rheinland-Pfalz: Renania-Palatinado / Maguncia; Saarland: Sarre / Saarbrücken; Hessen: Hesse / Wiesbaden
Sur = Bayern: Baviera / Múnich; Baden-Württemberg: Baden-Wurtemberg / Stuttgart
Este = Mecklenburg-Vorpommern: Mecklemburgo-Pomerania Occidental / Schwerin; Brandenburg: Brandeburgo / Potsdam; Berlin: Berlín; Sachsen-Anhalt: Sajonia-Anhalt / Magdeburgo; Sachsen: Sajonia / Dresde; Thüringen: Turingia / Érfurt`)},
  francia:{pais:'FRA',simplificar:'28%',nombres:departamentos,lat0:46.4,
    mover:{Guadalupe:[[-61.4,16.2],[-8.55,49.2],1.35],Martinica:[[-61.02,14.65],[-8.55,47.55],1.55],'Guayana Francesa':[[-53.1,3.95],[-8.55,45.75],.33],'Reunión':[[55.53,-21.12],[-8.55,43.95],1.2],Mayotte:[[45.15,-12.82],[-8.55,42.4],2.3]},
    cuadros:[[-9.7,41.6,-7.4,50.1],[7.55,48.55+.95,10.1,51.15]],
    copiar:{París:0,'Hauts-de-Seine':0,'Seine-Saint-Denis':0,'Val-de-Marne':0},copia:[[2.36,48.86],[8.83,50.33],3.1]},
  reino_unido:{pais:'GBR',simplificar:'18%',clave:x=>x.properties.geonunit==='England'?x.properties.region:x.properties.geonunit,nombres:{...Object.fromEntries(Object.entries(inglaterra).map(([k,n])=>[k,[n,'','Inglaterra']])),Scotland:['Escocia','Edimburgo','Escocia'],Wales:['Gales','Cardiff','Gales'],'Northern Ireland':['Irlanda del Norte','Belfast','Irlanda del Norte']}},
  italia:{pais:'ITA',simplificar:'30%',clave:x=>x.properties.region,nombres:italia},
  polonia:{pais:'POL',simplificar:'45%',nombres:lista(`
Voivodatos = Greater Poland: Gran Polonia / Poznań; Kuyavian-Pomeranian: Cuyavia y Pomerania / Bydgoszcz y Toruń; Lesser Poland: Pequeña Polonia / Cracovia; Lower Silesian: Baja Silesia / Breslavia; Lublin: Lublin; Lubusz: Lubusz / Gorzów y Zielona Góra; Masovian: Mazovia / Varsovia; Opole: Opole; Podlachian: Podlaquia / Białystok; Pomeranian: Pomerania / Gdansk; Silesian: Silesia / Katowice; Subcarpathian: Subcarpacia / Rzeszów; Warmian-Masurian: Varmia y Masuria / Olsztyn; West Pomeranian: Pomerania Occidental / Szczecin; Łódź: Łódź; Świętokrzyskie: Santa Cruz / Kielce`)},
  estados_unidos:{pais:'USA',simplificar:'11%',lat0:38,
    mover:{Alaska:[[-152,64],[-119.5,26.4],.34],'Hawái':[[-157.3,20.6],[-107.6,25.6],1]},cuadros:[[-127,22.6,-111.3,29.7],[-110.6,23.6,-104.6,27.6]],
    nombres:lista(`
Noreste = Connecticut: Connecticut / Hartford; Maine: Maine / Augusta; Massachusetts: Massachusetts / Boston; New Hampshire: Nuevo Hampshire / Concord; Rhode Island: Rhode Island / Providence; Vermont: Vermont / Montpelier; New Jersey: Nueva Jersey / Trenton; New York: Nueva York / Albany; Pennsylvania: Pensilvania / Harrisburg
Medio Oeste = Illinois: Illinois / Springfield; Indiana: Indiana / Indianápolis; Michigan: Míchigan / Lansing; Ohio: Ohio / Columbus; Wisconsin: Wisconsin / Madison; Iowa: Iowa / Des Moines; Kansas: Kansas / Topeka; Minnesota: Minnesota / Saint Paul; Missouri: Misuri / Jefferson City; Nebraska: Nebraska / Lincoln; North Dakota: Dakota del Norte / Bismarck; South Dakota: Dakota del Sur / Pierre
Sur = Delaware: Delaware / Dover; District of Columbia: Washington D. C.; Florida: Florida / Tallahassee; Georgia: Georgia / Atlanta; Maryland: Maryland / Annapolis; North Carolina: Carolina del Norte / Raleigh; South Carolina: Carolina del Sur / Columbia; Virginia: Virginia / Richmond; West Virginia: Virginia Occidental / Charleston; Alabama: Alabama / Montgomery; Kentucky: Kentucky / Frankfort; Mississippi: Misisipi / Jackson; Tennessee: Tennessee / Nashville; Arkansas: Arkansas / Little Rock; Louisiana: Luisiana / Baton Rouge; Oklahoma: Oklahoma / Oklahoma City; Texas: Texas / Austin
Oeste = Arizona: Arizona / Phoenix; Colorado: Colorado / Denver; Idaho: Idaho / Boise; Montana: Montana / Helena; Nevada: Nevada / Carson City; New Mexico: Nuevo México / Santa Fe; Utah: Utah / Salt Lake City; Wyoming: Wyoming / Cheyenne; Alaska: Alaska / Juneau; California: California / Sacramento; Hawaii: Hawái / Honolulu; Oregon: Oregón / Salem; Washington: Washington / Olympia`)},
  china:{pais:'CHN',simplificar:'9%',lat0:36,sobra:['Paracel Islands'],extra:{HKG:['Hong Kong','','Región administrativa especial'],MAC:['Macao','','Región administrativa especial']},
    copiar:{'Hong Kong':0,Macao:0},copia:[[113.95,22.3],[122.9,19.6],5.5],cuadros:[[119.3,17,126.4,21.6]],
    nombres:lista(`
Provincia = Anhui: Anhui / Hefei; Fujian: Fujian / Fuzhou; Gansu: Gansu / Lanzhou; Guangdong: Guangdong / Cantón; Guizhou: Guizhou / Guiyang; Hainan: Hainan / Haikou; Hebei: Hebei / Shijiazhuang; Heilongjiang: Heilongjiang / Harbin; Henan: Henan / Zhengzhou; Hubei: Hubei / Wuhan; Hunan: Hunan / Changsha; Jiangsu: Jiangsu / Nankín; Jiangxi: Jiangxi / Nanchang; Jilin: Jilin / Changchun; Liaoning: Liaoning / Shenyang; Qinghai: Qinghai / Xining; Shaanxi: Shaanxi / Xi’an; Shandong: Shandong / Jinan; Shanxi: Shanxi / Taiyuan; Sichuan: Sichuan / Chengdu; Yunnan: Yunnan / Kunming; Zhejiang: Zhejiang / Hangzhou
Región autónoma = Guangxi: Guangxi / Nanning; Inner Mongol: Mongolia Interior / Hohhot; Ningxia: Ningxia / Yinchuan; Xinjiang: Xinjiang / Urumchi; Xizang: Tíbet / Lhasa
Municipio central = Beijing: Pekín; Chongqing: Chongqing; Shanghai: Shanghái; Tianjin: Tianjin`)},
  india:{pais:'IND',simplificar:'12%',nombres:lista(`
Estado = Andhra Pradesh: Andhra Pradesh / Amaravati; Arunachal Pradesh: Arunachal Pradesh / Itanagar; Assam: Assam / Dispur; Bihar: Bihar / Patna; Chhattisgarh: Chhattisgarh / Raipur; Goa: Goa / Panaji; Gujarat: Gujarat / Gandhinagar; Haryana: Haryana / Chandigarh; Himachal Pradesh: Himachal Pradesh / Shimla; Jharkhand: Jharkhand / Ranchi; Karnataka: Karnataka / Bangalore; Kerala: Kerala / Thiruvananthapuram; Madhya Pradesh: Madhya Pradesh / Bhopal; Maharashtra: Maharashtra / Bombay; Manipur: Manipur / Imphal; Meghalaya: Meghalaya / Shillong; Mizoram: Mizoram / Aizawl; Nagaland: Nagaland / Kohima; Odisha: Odisha / Bhubaneshwar; Punjab: Punyab / Chandigarh; Rajasthan: Rajastán / Jaipur; Sikkim: Sikkim / Gangtok; Tamil Nadu: Tamil Nadu / Chennai; Telangana: Telangana / Hyderabad; Tripura: Tripura / Agartala; Uttar Pradesh: Uttar Pradesh / Lucknow; Uttarakhand: Uttarakhand / Dehradun; West Bengal: Bengala Occidental / Calcuta
Territorio de la Unión = Andaman and Nicobar: Andamán y Nicobar; Chandigarh: Chandigarh; Dadra and Nagar Haveli and Daman and Diu: Dadra y Nagar Haveli y Damán y Diu; Delhi: Delhi; Jammu and Kashmir: Jammu y Cachemira; Ladakh: Ladakh; Lakshadweep: Laquedivas; Puducherry: Puducherry`)},
  brasil:{pais:'BRA',simplificar:'9%',nombres:lista(`
Norte = Acre: Acre / Rio Branco; Amapá: Amapá / Macapá; Amazonas: Amazonas / Manaos; Pará: Pará / Belém; Rondônia: Rondônia / Porto Velho; Roraima: Roraima / Boa Vista; Tocantins: Tocantins / Palmas
Nordeste = Alagoas: Alagoas / Maceió; Bahia: Bahía / Salvador; Ceará: Ceará / Fortaleza; Maranhão: Maranhão / São Luís; Paraíba: Paraíba / João Pessoa; Pernambuco: Pernambuco / Recife; Piauí: Piauí / Teresina; Rio Grande do Norte: Rio Grande do Norte / Natal; Sergipe: Sergipe / Aracaju
Centro-Oeste = Distrito Federal: Distrito Federal / Brasilia; Goiás: Goiás / Goiânia; Mato Grosso: Mato Grosso / Cuiabá; Mato Grosso do Sul: Mato Grosso do Sul / Campo Grande
Sudeste = Espírito Santo: Espírito Santo / Vitória; Minas Gerais: Minas Gerais / Belo Horizonte; Rio de Janeiro: Río de Janeiro; São Paulo: São Paulo
Sur = Paraná: Paraná / Curitiba; Rio Grande do Sul: Rio Grande do Sul / Porto Alegre; Santa Catarina: Santa Catarina / Florianópolis`)},
  japon:{pais:'JPN',simplificar:'18%',lat0:37.5,mover:{Okinawa:[[127,25.8],[133.2,42.5],.95]},cuadros:[[128.8,40.3,137.6,44.8]],
    nombres:lista(`
Hokkaido = Hokkaidō: Hokkaido / Sapporo
Tohoku = Aomori: Aomori; Iwate: Iwate / Morioka; Miyagi: Miyagi / Sendai; Akita: Akita; Yamagata: Yamagata; Fukushima: Fukushima
Kanto = Ibaraki: Ibaraki / Mito; Tochigi: Tochigi / Utsunomiya; Gunma: Gunma / Maebashi; Saitama: Saitama; Chiba: Chiba; Tokyo: Tokio; Kanagawa: Kanagawa / Yokohama
Chubu = Niigata: Niigata; Toyama: Toyama; Ishikawa: Ishikawa / Kanazawa; Fukui: Fukui; Yamanashi: Yamanashi / Kofu; Nagano: Nagano; Gifu: Gifu; Shizuoka: Shizuoka; Aichi: Aichi / Nagoya
Kansai = Mie: Mie / Tsu; Shiga: Shiga / Otsu; Kyōto: Kioto; Ōsaka: Osaka; Hyōgo: Hyogo / Kobe; Nara: Nara; Wakayama: Wakayama
Chugoku = Tottori: Tottori; Shimane: Shimane / Matsue; Okayama: Okayama; Hiroshima: Hiroshima; Yamaguchi: Yamaguchi
Shikoku = Tokushima: Tokushima; Kagawa: Kagawa / Takamatsu; Ehime: Ehime / Matsuyama; Kōchi: Kochi
Kyushu y Okinawa = Fukuoka: Fukuoka; Saga: Saga; Nagasaki: Nagasaki; Kumamoto: Kumamoto; Ōita: Oita; Miyazaki: Miyazaki; Kagoshima: Kagoshima; Okinawa: Okinawa / Naha`)}
}
const capa=(formas,datos,f)=>({e:formas.map(x=>{
  const [n,c,g]=datos(x.properties.n),m=f.mover?.[n],a=anillos(x.geometry,m&&mover(...m,f.lat0))
  if(f.copiar&&n in f.copiar)a.push(...anillos(x.geometry,mover(...f.copia,f.lat0)))
  if(!a.length)throw Error('Sin superficie: '+n)
  return [n,c,g,a]
}).sort((a,b)=>a[0].localeCompare(b[0],'es')),cuadros:(f.cuadros||[]).map(cuadro)})
await Promise.all(Object.entries(fichas).map(async([id,f])=>{
  const clave=f.clave||(x=>x.properties.name),faltan=new Set(Object.keys(f.nombres))
  const trozos=adm.filter(x=>x.properties.adm0_a3===f.pais&&!f.sobra?.includes(x.properties.name)).map(x=>{const k=clave(x);faltan.delete(k);if(!f.nombres[k])throw Error(id+': no se esperaba '+k);return {type:'Feature',properties:{n:k},geometry:x.geometry}})
  for(const k of Object.keys(f.extra||{}))trozos.push({type:'Feature',properties:{n:k},geometry:paises.find(x=>x.properties.ADM0_A3===k).geometry})
  if(faltan.size)throw Error(id+': faltan '+[...faltan])
  const formas=await preparar(trozos,`-simplify weighted ${f.simplificar} keep-shapes`),datos=n=>f.nombres[n]||f.extra[n],salida=capa(formas,datos,f)
  if(id==='francia'){
    // Las regiones se obtienen juntando los departamentos. Cada territorio de ultramar es a la vez región y departamento.
    const de=n=>{const [d,,r]=datos(n);return r==='Ultramar'?d:r}
    const r=await preparar(formas.map(x=>({type:'Feature',properties:{n:de(x.properties.n)},geometry:x.geometry})),'')
    writeFileSync('src/secciones/mapas/capas/div-francia-regiones.json',JSON.stringify(capa(r,n=>[n,capitalRegion[n],f.mover[n]?'Ultramar':'Francia metropolitana'],{...f,copiar:null,cuadros:f.cuadros.slice(0,1)}))+'\n')
  }
  const t=JSON.stringify(salida)+'\n'
  writeFileSync(`src/secciones/mapas/capas/div-${id.replace('_','-')}.json`,t)
  console.log(id,salida.e.length,Math.round(t.length/1024)+' KB',salida.e.map(x=>x[3].flat().length).reduce((a,b)=>a+b,0))
}))
