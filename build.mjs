import {readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync, cpSync} from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
const read = file => readFileSync(file,'utf8')
const plan=read('PLAN.md')
const blocks=[]
let area
for(const line of plan.split('\n')){
  if(/^## [IV]+\./.test(line)) area=line.slice(3)
  const block=line.match(/^### (\d\d)\. (.+)$/)
  if(block) blocks.push({id:block[1],name:block[2],area,topics:[]})
  const topic=line.match(/^- \[.\] (\d\d\.\d\d) (.+)$/)
  if(topic) blocks.at(-1).topics.push({id:topic[1],name:topic[2]})
}
const routes=plan.split('## Rutas de aprendizaje')[1].split('## Fases')[0].split('\n').filter(l=>l.startsWith('| ')).slice(1).map(l=>l.split('|').slice(1,4).map(x=>x.trim()))
if(blocks.length!==42 || blocks.some(b=>b.topics.length!==10)||routes.length!==9) throw Error('Revisa el formato del plan')
// Evalúa los bloques ampliados y los convierte en datos. Las figuras quedan ya dibujadas.
const topics=blocks.flatMap(b=>b.topics)
const context=vm.createContext({blocks,topics,ids:[]})
vm.runInContext(read('src/ampliadas.js'),context,{filename:'src/ampliadas.js'})
for(const file of readdirSync('src/bloques').filter(f=>/^\d\d\.js$/.test(f)).sort())
  vm.runInContext(read('src/bloques/'+file),context,{filename:'src/bloques/'+file})
const embed=json=>json.replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029')
const extended=embed(vm.runInContext('JSON.stringify(ampliadas)',context))
// Secciones: una carpeta en src/secciones por cada una. Ver src/secciones/LEEME.md.
const sections=readdirSync('src/secciones',{withFileTypes:true}).filter(d=>d.isDirectory()).map(({name})=>{
  const dir='src/secciones/'+name+'/',data={}
  context.dato=(id,value)=>{
    if(Object.hasOwn(data,id))throw Error('Dato repetido en '+name+': '+id)
    data[id]=value
  }
  if(existsSync(dir+'datos'))for(const file of readdirSync(dir+'datos').filter(f=>f.endsWith('.js')).sort())
    vm.runInContext('{'+read(dir+'datos/'+file)+'\n}',context,{filename:dir+'datos/'+file})
  return {name,data,css:existsSync(dir+'estilo.css')?read(dir+'estilo.css'):'',js:`datosSecciones[${JSON.stringify(name)}]=${embed(JSON.stringify(data))}\n;(datos=>{\n${read(dir+'seccion.js')}\n})(datosSecciones[${JSON.stringify(name)}])`}
})
// Índice del buscador: fichas y todo dato de una sección que tenga titulo.
// Capas de mapas y hechos fechados. Cada capa se descarga sola cuando hace falta.
const capas={}
for(const {name} of sections)if(existsSync(`src/secciones/${name}/capas`))for(const f of readdirSync(`src/secciones/${name}/capas`)){
  const id=f.replace('.json','')
  if(capas[id])throw Error('Capa repetida: '+id)
  capas[id]=`capas[${JSON.stringify(id)}]=${embed(read(`src/secciones/${name}/capas/${f}`).trim())}`
}
vm.runInContext(read('src/hechos.js')+'\n;var listaHechos=JSON.stringify(hechos)',context,{filename:'src/hechos.js'})
const hechos='hechos='+embed(context.listaHechos)
const lista=x=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(lista):x&&typeof x==='object'?Object.entries(x).flatMap(([k,v])=>['figura','fuentes','lugar','revisada'].includes(k)?[]:lista(v)):[]
const fichas=JSON.parse(vm.runInContext('JSON.stringify(ampliadas)',context))
const documentos=Object.entries(fichas).map(([id,f])=>({
  href:id,titulo:topics.find(t=>t.id===id).name,apartados:[...f.desarrollo.map(s=>s.t),f.practica.t,...f.debate.discutido.map(x=>x[0])],texto:lista(f).join(' ')}))
for(const s of sections)for(const [id,x] of Object.entries(s.data))
  if(typeof x?.titulo==='string')documentos.push({href:s.name+'/'+id,titulo:x.titulo,apartados:(x.pasos||[]).map(p=>p.t).filter(Boolean),texto:lista(x).join(' ')})
vm.runInContext(read('src/buscador.js'),context,{filename:'src/buscador.js'})
context.documentos=documentos
const indice=embed(vm.runInContext('JSON.stringify(construirIndice(documentos))',context))

// Código que siempre se carga, antes y después del contenido.
const nucleo=['base','buscador','partes','secciones','progreso','repaso','mapa','audio','ampliadas'].map(f=>read(`src/${f}.js`)).join('\n')
const datosBase=`const {blocks,routes}=${embed(JSON.stringify({blocks,routes}))}`

// Qué añade cada sección y dónde. Se ejecuta una vez aquí para no tener que cargarlas al abrir la web.
const resumen=new Function(`${datosBase}
const partes={},resumen={secciones:{}}
let hechos=[]
${nucleo}
const topics=blocks.flatMap(b=>b.topics),ids=topics.map(t=>t.id),title=id=>topics.find(t=>t.id===id).name,progress={},query='',pendingOnly=false,link=id=>id
const datosSecciones={},salida={}
let antes=[]
${sections.map(s=>s.js+`\nfor(const id of Object.keys(secciones).filter(id=>!antes.includes(id)))salida[id]='s-${s.name}'\nantes=Object.keys(secciones)`).join('\n')}
return Object.fromEntries(Object.entries(secciones).map(([id,s])=>[id,{menu:s.menu,orden:s.orden,parte:salida[id],necesita:s.necesita||[],
  bloque:s.bloque?Object.fromEntries(blocks.map(b=>[b.id,s.bloque(b)]).filter(x=>x[1])):{},
  ruta:s.ruta?Object.fromEntries(routes.map((r,i)=>[i,s.ruta(i,r[0])]).filter(x=>x[1])):{},
  fichas:s.ficha?ids.filter(id=>s.ficha(id)):[]}]))`)()
const datosResumen=`const resumen=${embed(JSON.stringify({secciones:resumen,minutos:Object.fromEntries(Object.entries(fichas).map(([id,f])=>[id,f.minutos]))}))}`

// El tema se pone antes de pintar nada para que no haya un destello.
const temaInicial="try{var t=(JSON.parse(localStorage.getItem('grado-geopolithistoria-v1-tema'))||{}).tema}catch(e){}if(t==='oscuro'||t!=='claro'&&matchMedia('(prefers-color-scheme:dark)').matches)document.documentElement.dataset.tema='oscuro'"
const pagina=(cabecera,guion)=>`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Geografía, Política e Historia · Grado autodidacta</title>
<meta name="description" content="Grado autodidacta de Geografía, Política e Historia: mundo, Europa y España, con atlas histórico, cronología, mapas mudos y test.">
${cabecera}<style>${read('src/style.css')}
${read('src/estudio.css')}
${read('src/ampliadas.css')}
${sections.map(s=>s.css).join('\n')}</style><body><script id="tema">${temaInicial}</script><a class="saltar" href="#contenido">Saltar al contenido</a><header></header><main id="contenido" tabindex="-1"></main><footer>Grado autodidacta · Geografía, Política e Historia · <a href="#acerca">Fuentes y licencias</a></footer>
<script>${guion}</script></body></html>`

// index.html lo lleva todo dentro. Sirve para abrirlo sin servidor y lo leen las pruebas. En la web se publica como completa.html.
const completa=pagina('',`${datosBase}
const partes={}
${datosResumen}
const indiceBusqueda=${indice}
${nucleo}
Object.assign(ampliadas,${extended})
let ${hechos}
${Object.values(capas).join('\n')}
const datosSecciones={}
${sections.map(s=>s.js).join('\n')}
${read('src/app.js')}`)
writeFileSync('index.html',completa)

// dist es lo que se publica: una página ligera y el contenido en partes con la huella de su contenido en el nombre.
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/partes',{recursive:true})
const partes={}
function parte(nombre,js){
  const url=`partes/${nombre}.${createHash('sha256').update(js).digest('hex').slice(0,10)}.js`
  writeFileSync('dist/'+url,js)
  partes[nombre]={url,bytes:Buffer.byteLength(js)}
}
for(const b of blocks)parte('b'+b.id,`Object.assign(ampliadas,${embed(JSON.stringify(Object.fromEntries(Object.entries(fichas).filter(([id])=>id.startsWith(b.id+'.')))))})`)
for(const s of sections)parte('s-'+s.name,s.js)
for(const [id,js] of Object.entries(capas))parte('capa-'+id,js)
parte('hechos',hechos)
parte('buscar','indiceBusqueda='+indice)
const ligera=pagina(`<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="iconos/icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="iconos/icono-192.png"><meta name="theme-color" content="#1b2b3a">
`,`${datosBase}
const partes=${JSON.stringify(partes)}
${datosResumen}
let hechos,indiceBusqueda
${nucleo}
const datosSecciones={}
${read('src/app.js')}`)
writeFileSync('dist/index.html',ligera)
writeFileSync('dist/completa.html',completa)
cpSync('src/iconos','dist/iconos',{recursive:true})
writeFileSync('dist/manifest.webmanifest',JSON.stringify({name:'Geografía, Política e Historia',short_name:'Grado GPH',lang:'es',start_url:'./',scope:'./',display:'standalone',background_color:'#eef1f3',theme_color:'#1b2b3a',
  icons:[{src:'iconos/icono-192.png',sizes:'192x192',type:'image/png'},{src:'iconos/icono-512.png',sizes:'512x512',type:'image/png'},{src:'iconos/icono-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]}))
writeFileSync('dist/sw.js',read('src/sw.js').replace('/*PARTES*/',Object.values(partes).map(p=>JSON.stringify(p.url)).join(','))
  .replace('/*VERSION*/',createHash('sha256').update(ligera).digest('hex').slice(0,10)))
console.log(`Página inicial de ${Math.round(Buffer.byteLength(ligera)/1024)} KB y ${Object.keys(partes).length} partes.`)
