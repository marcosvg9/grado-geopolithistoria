// Prepara las capas del atlas y de los mapas mudos a partir de las fuentes originales. No hace falta para construir la web.
// Uso: npm i --no-save mapshaper && node herramientas/capas.mjs CARPETA
// CARPETA/hb: world_*.geojson de Historical Basemaps. CARPETA/ne: ne_*.geojson de Natural Earth.
// CARPETA/cshapes_2_gw.topojson: archivo del paquete cshapes 2.0 de R.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {historicos,porAnio,metropolis,modernos,modernosPorAnio} from './nombres-historicos.mjs'
const {default:mapshaper}=await import(process.env.MAPSHAPER||'mapshaper')
const dir=process.argv[2]
if(!dir)throw Error('Falta la carpeta con las fuentes')
const leer=f=>JSON.parse(readFileSync(dir+'/'+f,'utf8'))
const E=50 // Unidades por grado
async function simplificar(features,orden){
  const r=await mapshaper.applyCommands(`-i a.json snap -clean ${orden} -o b.json format=geojson precision=0.01`,{'a.json':JSON.stringify({type:'FeatureCollection',features})})
  const g=JSON.parse(r['b.json'])
  return g.features||g.geometries.map(geometry=>({properties:{},geometry}))
}
// Un anillo es una lista plana de enteros: primer punto y, después, diferencias.
function anillo(r){
  let x0=0,y0=0;const s=[]
  r.forEach(([x,y],i)=>{const X=Math.round(x*E),Y=Math.round(y*E);if(!i||X!==x0||Y!==y0){s.push(X-x0,Y-y0);x0=X;y0=Y}})
  return s.length>=8?s:null
}
const anillos=g=>!g?[]:(g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[]).flatMap(p=>p.map(anillo).filter(Boolean))
const lineas=g=>(g.type==='LineString'?[g.coordinates]:g.coordinates).map(r=>{let x0=0,y0=0;const s=[];r.forEach(([x,y])=>{const X=Math.round(x*E),Y=Math.round(y*E);if(!s.length||X!==x0||Y!==y0){s.push(X-x0,Y-y0);x0=X;y0=Y}});return s}).filter(s=>s.length>=4)
const destino='src/secciones/atlas/capas/'
mkdirSync(destino,{recursive:true})
const guardar=(nombre,capa)=>{const t=JSON.stringify(capa);writeFileSync(destino+nombre+'.json',t+'\n');console.log(nombre,capa.f.length,Math.round(t.length/1024)+' KB')}

const fuentesHB={'-3000':'bc3000','-500':'bc500','-1':'bc1',800:'800',1279:'1279',1492:'1492',1700:'1700',1815:'1815',1880:'1880'}
for(const [anio,archivo] of Object.entries(fuentesHB)){
  const de=n=>{const x=porAnio[anio]?.[n];return x===undefined?historicos[n]:x}
  const dueno=Object.fromEntries(Object.entries(metropolis[anio]||{}).flatMap(([p,l])=>l.map(n=>[n,p])))
  const f=leer('hb/world_'+archivo+'.geojson').features.filter(x=>x.geometry&&de((x.properties.NAME||'').trim())).map(x=>({type:'Feature',properties:{n:de(x.properties.NAME.trim())},geometry:x.geometry}))
  // El archivo de 1492 no trae los Estados mexica e inca. Se toman del de 1500.
  if(anio==='1492')f.push(...leer('hb/world_1500.geojson').features.filter(x=>['Inca Empire','Aztec Empire','Maya city-states'].includes(x.properties.NAME)).map(x=>({type:'Feature',properties:{n:historicos[x.properties.NAME]},geometry:x.geometry})))
  const s=await simplificar(f,'-dissolve2 n -simplify weighted interval=9000 keep-shapes')
  guardar(anio,{fuente:'hb',f:s.map(x=>[x.properties.n,dueno[x.properties.n]||'',anillos(x.geometry)]).filter(x=>x[2].length).sort((a,b)=>a[0].localeCompare(b[0],'es'))})
}
const paises=leer('ne/ne_50m_admin_0_countries.geojson').features
const arreglo={'Arabia Saudita':'Arabia Saudí','Rumania':'Rumanía','Suazilandia':'Esuatini','República de China':'Taiwán','Sahara Occidental':'Sáhara Occidental','República Checa':'Chequia','Birmania':'Birmania (Myanmar)'}
for(const x of paises)x.properties.NAME_ES=arreglo[x.properties.NAME_ES]||x.properties.NAME_ES
const esp=Object.fromEntries(paises.flatMap(x=>[[x.properties.NAME,x.properties.NAME_ES],[x.properties.ADMIN,x.properties.NAME_ES],[x.properties.NAME_LONG,x.properties.NAME_ES]]))
const topo=leer('cshapes_2_gw.topojson')
const csTodo=JSON.parse((await mapshaper.applyCommands('-i c.topojson -o c.json format=geojson',{'c.topojson':JSON.stringify(topo)}))['c.json']).features
const cortes={1914:'1914-07-01',1923:'1923-08-01',1938:'1938-02-01',1949:'1949-12-31',1960:'1960-12-31',1975:'1975-12-31',1994:'1994-01-01',2019:'2019-12-31'}
const sinNombre=new Set()
for(const [anio,dia] of Object.entries(cortes)){
  const vivos=csTodo.filter(x=>x.geometry&&x.properties.start<=dia&&x.properties.end>=dia)
  const nombre=p=>{const n=modernosPorAnio[anio][p.country_name]||modernos[p.country_name]||esp[p.country_name];if(!n)sinNombre.add(p.country_name);return n||p.country_name}
  const porCodigo=Object.fromEntries(vivos.filter(x=>x.properties.status==='independent').map(x=>[String(x.properties.gwcode),nombre(x.properties)]))
  const f=vivos.map(x=>{const n=nombre(x.properties),d=x.properties.status==='independent'?'':porCodigo[String(x.properties.owner)]||'';return {type:'Feature',properties:{n,d:d===n?'':d},geometry:x.geometry}})
  const s=await simplificar(f,'-dissolve2 n,d -simplify weighted 9% keep-shapes')
  guardar(anio,{fuente:'cs',f:s.map(x=>[x.properties.n,x.properties.d||'',anillos(x.geometry)]).filter(x=>x[2].length).sort((a,b)=>a[0].localeCompare(b[0],'es'))})
}
if(sinNombre.size)console.log('Sin nombre en español:',[...sinNombre].join(' | '))
// Mundo actual, tierra de fondo, zonas en disputa y mapas mudos.
const hoy=await simplificar(paises.filter(x=>x.properties.ADM0_A3!=='ATA').map(x=>({type:'Feature',properties:{n:x.properties.NAME_ES,c:x.properties.CONTINENT,t:x.properties.TYPE,id:x.properties.ADM0_A3,s:x.properties.SOVEREIGNT===x.properties.ADMIN?'':x.properties.SOVEREIGNT},geometry:x.geometry})),'-simplify weighted 22% keep-shapes')
guardar('2026',{fuente:'ne',f:hoy.map(x=>[x.properties.n,esp[x.properties.s]||'',anillos(x.geometry)]).sort((a,b)=>a[0].localeCompare(b[0],'es'))})
const tierra=leer('ne/ne_110m_land.geojson').features
guardar('tierra',{fuente:'ne',f:tierra.map(x=>['','',anillos(x.geometry)])})
const disputas=await simplificar(leer('ne/ne_50m_admin_0_breakaway_disputed_areas.geojson').features.map(x=>({type:'Feature',properties:{n:x.properties.NAME_ES||x.properties.NAME,nota:x.properties.NOTE_BRK||''},geometry:x.geometry})),'-simplify weighted 25% keep-shapes')
guardar('disputas',{fuente:'ne',f:disputas.map(x=>[x.properties.n||'',x.properties.nota||'',anillos(x.geometry)])})
const mudos='src/secciones/mapas/capas/'
mkdirSync(mudos,{recursive:true})
const puntoDe=x=>[x.properties.LABEL_X,x.properties.LABEL_Y]
const mundo=hoy.map(x=>{const o=paises.find(p=>p.properties.ADM0_A3===x.properties.id);return [x.properties.id,x.properties.n,x.properties.c,o.properties.TYPE,puntoDe(o).map(v=>Math.round(v*100)/100),anillos(x.geometry)]})
writeFileSync(mudos+'paises.json',JSON.stringify(mundo)+'\n')
const com={'Foral de Navarra':'Navarra','Valenciana':'Comunidad Valenciana','Canary Is.':'Canarias','Islas Baleares':'Illes Balears','Murcia':'Región de Murcia','Madrid':'Comunidad de Madrid'}
const prov={'Lérida':'Lleida','Gerona':'Girona','Orense':'Ourense','La Coruña':'A Coruña','Baleares':'Illes Balears'}
const e=await simplificar(leer('ne/ne_10m_admin_1_states_provinces.geojson').features.filter(x=>x.properties.adm0_a3==='ESP').map(x=>({type:'Feature',properties:{n:prov[x.properties.name]||x.properties.name,c:com[x.properties.region]||x.properties.region},geometry:x.geometry})),'-simplify weighted 45% keep-shapes')
const vecinos=['PRT','FRA','MAR','AND','DZA'].map(id=>mundo.find(m=>m[0]===id))
const comunidades=await simplificar(e.map(x=>({type:'Feature',properties:{n:x.properties.c},geometry:x.geometry})),'-dissolve2 n')
writeFileSync(mudos+'espana.json',JSON.stringify({comunidades:comunidades.map(x=>[x.properties.n,anillos(x.geometry)]),provincias:e.map(x=>[x.properties.n,x.properties.c,anillos(x.geometry)]),vecinos:vecinos.map(v=>v[5])})+'\n')
console.log('mudos',mundo.length,e.length,JSON.stringify(e.map(x=>x.properties.c+'/'+x.properties.n)))
const rios=[...leer('ne/ne_10m_rivers_europe.geojson').features,...leer('ne/ne_10m_rivers_lake_centerlines.geojson').features].filter(x=>x.geometry)
const nombresRios=rios.map(x=>({n:x.properties.name_es||x.properties.name||'',en:x.properties.name||'',g:x.geometry}))
if(process.env.RIOS){const en=r=>{const c=r.g.type==='LineString'?r.g.coordinates[0]:r.g.coordinates[0]?.[0];return c&&c[0]>-10&&c[0]<4&&c[1]>35.5&&c[1]<44};console.log('Ríos:',[...new Set(nombresRios.filter(en).map(r=>r.n+'/'+r.en))].join(' | '))}
const queremos={Tajo:['Tajo','Tejo','Tagus'],Duero:['Duero','Douro'],Ebro:['Ebro'],Guadiana:['Guadiana'],Guadalquivir:['Guadalquivir'],Miño:['Miño','Minho'],Júcar:['Júcar'],Segura:['Segura'],Genil:['Genil'],Sil:['Sil'],Pisuerga:['Pisuerga'],Jalón:['Jalón'],Segre:['Segre'],Cinca:['Cinca'],Tormes:['Tormes'],Esla:['Esla'],Jarama:['Jarama'],Turia:['Turia'],Alagón:['Alagón'],Gállego:['Gállego']}
const enPeninsula=g=>{const c=g.type==='LineString'?g.coordinates[0]:g.coordinates[0]?.[0];return c&&c[0]>-10&&c[0]<4&&c[1]>35.5&&c[1]<44}
const salida=[]
for(const [n,otros] of Object.entries(queremos)){
  const l=nombresRios.filter(r=>enPeninsula(r.g)&&(otros.includes(r.n)||otros.includes(r.en))).flatMap(r=>lineas(r.g))
  if(l.length)salida.push([n,l]);else console.log('Falta el río',n)
}
writeFileSync(mudos+'rios.json',JSON.stringify(salida)+'\n')
