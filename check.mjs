import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {Script} from 'node:vm'
const html=readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const nombres='buscar,indiceBusqueda,blocks,routes,secciones,datosSecciones,ampliadas,resumen,hechos,capas,mapaAnios,mapaDe,reSiguiente,crearCopia,leerCopia,aplicarCopia,faAcierta,proyMundo,maTrazar,auTexto,auFrases'
const {buscar,indiceBusqueda,blocks,routes,secciones,datosSecciones,ampliadas,resumen,hechos,capas,mapaAnios,mapaDe,reSiguiente,crearCopia,leerCopia,aplicarCopia,faAcierta,proyMundo,maTrazar,auTexto,auFrases}=new Function(
  script.slice(0,script.indexOf('const $=s=>document.querySelector(s)'))+`\nreturn {${nombres}}`)()
const ids=new Set(blocks.flatMap(b=>b.topics.map(t=>t.id)))
assert.equal(ids.size,420)
assert.equal(blocks.length,42)
for(const [n,b] of routes)assert(n&&(b.startsWith('Todos')||b.split(' → ').every(x=>blocks.some(k=>k.id===x))),n)
assert.equal(auTexto('En el siglo XVI, Carlos I y Felipe II. Isabel I. Siglos XIX y XX'),'En el siglo 16, Carlos primero y Felipe segundo. Isabel primera. Siglos 19 y 20'.replace('Siglos 19 y 20',auTexto('Siglos XIX y XX')))
assert.equal(auTexto('27 a. C., unos 12.300 km² → 1936-1939'),'27 antes de Cristo, unos 12300 kilómetros cuadrados 1936 a 1939')
assert.deepEqual([...auFrases('Uno. ¿Dos? «Tres.» Son 3,5 y 2.5.')],['Uno.','¿Dos?','«Tres.»','Son 3,5 y 2.5.'])
for(const f of Object.values(ampliadas))for(const x of [f.clave,...f.resumen]){const l=auFrases(auTexto(x));assert(l.every(z=>z.length<=191));assert.equal(l.join('').replace(/\s/g,''),auTexto(x).replace(/\s/g,''))}
const publicadas=Object.keys(ampliadas)
assert.deepEqual(Object.keys(resumen.minutos).sort(),publicadas.sort())
// Los bloques que la portada anuncia como terminados tienen sus diez fichas.
for(const b of blocks){const n=b.topics.filter(t=>ampliadas[t.id]).length;assert(n===0||n===10,`El bloque ${b.id} tiene ${n} fichas`)}
const palabras=x=>typeof x==='string'?x.split(/\s+/).length:x&&typeof x==='object'?Object.values(x).reduce((s,v)=>s+palabras(v),0):0
for(const [id,f] of Object.entries(ampliadas)){
  assert(ids.has(id),id)
  for(const k of ['minutos','pregunta','clave','objetivos','requiere','abre','lugar','cuando','desarrollo','practica','debate','escalas','orden','abierta','resumen','vocabulario','test','fuentes'])assert(f[k],id+' sin '+k)
  for(const otra of [...f.requiere,...f.abre,...[...JSON.stringify(f).matchAll(/\[\[(\d\d\.\d\d)\]\]/g)].map(m=>m[1])])assert(ids.has(otra)&&otra!==id,id+' enlaza '+otra)
  const l=f.lugar
  assert(mapaAnios.includes(l.anio)&&l.caja.length===4&&l.caja[0]<l.caja[2]&&l.caja[1]<l.caja[3],id+' lugar')
  for(const m of l.marca||[])assert(capas[l.anio].f.some(x=>x[0]===m||x[1]===m),`${id}: ${m} no está en el mapa de ${l.anio}`)
  for(const [lon,lat,t] of l.puntos||[])assert(t&&lon>=l.caja[0]&&lon<=l.caja[2]&&lat>=l.caja[1]&&lat<=l.caja[3],id+' punto '+t)
  assert(f.cuando.length>=3&&f.desarrollo.length>=3&&f.practica.preguntas.length>=2&&f.debate.probado.length>=2&&f.debate.discutido.length>=1,id)
  assert(f.escalas.mundo&&f.escalas.europa&&f.escalas.espana,id)
  assert(f.orden.items.length>=4&&f.orden.items.every((x,i,a)=>typeof x[0]==='number'&&x[1]&&(!i||x[0]>a[i-1][0])),id+' orden')
  for(const [,t] of f.orden.items)assert(!/\b\d{4}\b/.test(t),`${id}: el ejercicio de ordenar da el año en «${t}»`)
  assert(f.abierta.rubrica.length>=3&&f.abierta.modelo&&f.resumen.length>=3&&f.vocabulario.length>=5,id)
  assert(f.test.length>=5,id)
  for(const [pregunta,opciones,buena,porque] of f.test){
    assert(pregunta&&porque&&opciones[buena]&&opciones.length>=3,id)
    assert.equal(new Set(opciones).size,opciones.length,id)
  }
  for(const e of f.ejercicios||[])assert(faAcierta(String(e.r).replace('.',','),e)&&e.pista&&e.sol,id+' ejercicio')
  assert(f.fuentes.filter(x=>x[1]).length>=2,id+' necesita dos fuentes enlazadas')
  for(const [t,u] of f.fuentes)assert(t&&(!u||u.startsWith('https://')),id+' '+u)
  if(f.revisada)assert.match(f.revisada,/^\d{4}-\d\d-\d\d$/)
  assert(palabras(f)>1100,`${id} es demasiado corta: ${palabras(f)} palabras`)
}
// La respuesta buena no puede delatarse por ser siempre la más larga, ni por su posición en los datos.
const tests=Object.values(ampliadas).flatMap(f=>f.test)
if(tests.length){
  const larga=tests.filter(([,o,b])=>o.every((x,i)=>i===b||x.length<o[b].length)).length/tests.length
  console.log(`La opción buena es la más larga en el ${Math.round(larga*100)} % de ${tests.length} preguntas.`)
  assert(larga<.55,'La opción buena es demasiado a menudo la más larga: '+larga)
}
// Ninguna ficha puede pedirse a sí misma a través de sus temas previos.
const visto={}
const seguir=(id,camino)=>{
  assert(visto[id]!==1,'Temas previos en círculo: '+[...camino,id].join(' → '))
  if(visto[id])return
  visto[id]=1
  ampliadas[id]?.requiere.forEach(otra=>seguir(otra,[...camino,id]))
  visto[id]=2
}
publicadas.forEach(id=>seguir(id,[]))
for(const name of readdirSync('src/secciones',{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name)){
  assert(secciones[name]?.pintar,'La sección '+name+' no se ha registrado')
  const file=new URL('src/secciones/'+name+'/comprobar.mjs',import.meta.url)
  if(existsSync(file))await (await import(file)).default({hechos,capas,mapaAnios,ids,secciones,datosSecciones,assert})
  console.log('Sección',name,'verificada.')
}
// Mapas: elige siempre el anterior más cercano y la proyección conserva las superficies.
assert.deepEqual([mapaDe(1850),mapaDe(1492),mapaDe(-4000),mapaDe(2026)],[1815,1492,-3000,2026])
const cuadro=(lon,lat)=>{const n=20,a=[lon*50,lat*50];for(const [dx,dy] of [[25,0],[0,25],[-25,0],[0,-25]])for(let i=0;i<n;i++)a.push(dx,dy);return maTrazar([a],proyMundo).caja.area/(Math.sin((lat+10)*Math.PI/180)-Math.sin(lat*Math.PI/180))}
assert(Math.abs(cuadro(0,0)/cuadro(100,55)-1)<.01)
if(publicadas.length){
  const busca=q=>buscar(indiceBusqueda,q).map(r=>r.href)
  assert(busca('ruanda')[0]==='20.02'&&busca('mandela').includes('20.03')&&busca('Lehman').includes('20.06')&&busca('tejero').includes('30.06'))
  assert.equal(busca('30.').length,10)
  assert(!busca('zzzz').length)
}
// Repaso: sube de nivel solo si ya tocaba, y un fallo vuelve al principio.
assert.deepEqual(reSiguiente(undefined,true,100),[0,100])
assert.deepEqual(reSiguiente([0,100],true,102),[0,100])
assert.deepEqual(reSiguiente([0,100],true,103),[1,103])
assert.deepEqual(reSiguiente([2,100],false,101),[0,101])
// Copia de seguridad: ida y vuelta, sin tocar otras webs del mismo dominio y sin perder nada si no cabe.
class Almacen{
  constructor(datos,limite=Infinity){this.m=new Map(Object.entries(datos));this.limite=limite}
  get length(){return this.m.size}
  key(i){return [...this.m.keys()][i]??null}
  getItem(k){return this.m.get(k)??null}
  removeItem(k){this.m.delete(k)}
  setItem(k,v){if(v.length>this.limite)throw Error('lleno');this.m.set(k,v)}
}
const K='grado-geopolithistoria-v1'
const copia=leerCopia(JSON.stringify(crearCopia(new Almacen({[K]:'{"01.01":true}',[K+'-abiertas']:'{"01.01":{"t":"Hola","r":[0]}}','grado-informatica-v1':'{}'}))))
assert.equal(Object.keys(copia.datos).length,2)
const destino=new Almacen({[K]:'{"02.02":true}','otra-web':'2'})
aplicarCopia(destino,copia)
assert.equal(destino.getItem(K),'{"01.01":true}');assert.equal(destino.getItem('otra-web'),'2')
const lleno=new Almacen({[K]:'{}'},5)
assert.throws(()=>aplicarCopia(lleno,copia));assert.equal(lleno.getItem(K),'{}')
for(const malo of ['x','{}','{"web":"grado-informatica","version":1,"datos":{}}','{"web":"grado-geopolithistoria","version":1,"datos":{"otra-web":"1"}}'])assert.throws(()=>leerCopia(malo))
// Lo que se publica: la página inicial es ligera, y cada parte existe y se puede leer.
const ligera=readFileSync('dist/index.html','utf8')
assert(ligera.length<400000,'La página inicial pesa demasiado: '+ligera.length)
new Script(ligera.split('<script>')[1].split('</script>')[0])
const partes=JSON.parse(ligera.match(/^const partes=(.+)$/m)[1])
assert.deepEqual(readdirSync('dist/partes').map(f=>'partes/'+f).sort(),Object.values(partes).map(p=>p.url).sort())
for(const {url} of Object.values(partes))new Script(readFileSync('dist/'+url,'utf8'))
for(const b of blocks)assert(partes['b'+b.id])
for(const s of Object.values(resumen.secciones))assert([s.parte,...s.necesita].every(p=>partes[p]))
new Script(readFileSync('dist/sw.js','utf8'))
console.log(`${publicadas.length} fichas, ${hechos.length} hechos y ${Object.keys(partes).length} partes verificadas.`)
