export default ({ids,secciones,datosSecciones,assert})=>{
  const {lectura,paro,clases,cruces,enlaces}=secciones.taller,{documentos,contrastes}=datosSecciones.taller
  const unicos=l=>assert.equal(new Set(l.map(x=>x.id)).size,l.length)
  unicos(documentos.lista);unicos(contrastes.lista)
  for(const d of documentos.lista){
    assert(ids.has(d.ficha),d.id);assert(d.preguntas.length>=3&&d.frases.length>=3&&d.contraste&&/^https:/.test(d.fuente[1]),d.id)
    for(const [t,c,p] of d.frases)assert(t&&clases[c]&&p,d.id+': '+t)
  }
  for(const c of contrastes.lista){
    assert(!c.ficha||ids.has(c.ficha),c.id);assert(c.a.length===2&&c.b.length===2&&c.cierre)
    for(const [t,s,p] of c.lista)assert(t&&cruces[s]&&p,c.id+': '+t)
    assert.equal(new Set(c.lista.map(x=>x[1])).size,3,c.id+' necesita los tres casos')
  }
  for(const [id,[ruta]] of Object.entries(enlaces)){
    const [t,cual]=ruta.split('/');assert(ids.has(id)&&['comentar','contrastar','graficos'].includes(t),id)
    if(cual)assert((t==='comentar'?documentos:contrastes).lista.some(x=>x.id===cual),ruta)
  }
  // Con el eje en cero no hay exageración; con el eje cortado, sí, y en el mismo sentido.
  assert(Math.abs(lectura(paro,2016,0).veces-1)<1e-9)
  const l=lectura(paro,2024,11);assert(l.puntos>0&&l.veces>20)
  assert(lectura(paro,2020,11).puntos<0)
}
