export default ({ids,secciones,datosSecciones,assert})=>{
  const {clases}=secciones.profundizar,d=datosSecciones.profundizar
  const pide={como:['entrada','pasos','ojo','prueba'],dossier:['entrada','hechos','posiciones','datos','tarea','revisada'],vida:['entrada','fechas','vida','importa','sombras','pregunta'],proyecto:['entrada','producto','horas','nivel','pasos','rubrica'],tfg:['entrada','preguntas','metodo','indice','riesgos','rubrica']}
  for(const [id,x] of Object.entries(d)){
    assert(clases[x.clase]&&!clases[id]&&x.titulo,id)
    for(const k of [...pide[x.clase],'fichas','fuentes'])assert(x[k]&&(!Array.isArray(x[k])||x[k].length),id+' no tiene '+k)
    x.fichas.forEach(f=>assert(ids.has(f),id+': '+f))
    x.fuentes.forEach(([n,u])=>assert(n&&(!u||u.startsWith('https://')),id+': '+n));assert(x.fuentes.some(f=>f[1]),id+' sin enlace')
    if(x.clase==='como')assert(x.pasos.length>=4&&x.prueba.length===2&&x.pasos.every(p=>p.t&&p.p),id)
    if(x.clase==='dossier')assert(x.hechos.length>=3&&x.posiciones.length>=2&&x.posiciones.every(p=>p.length===3&&p[1].length>=2),id)
    if(x.clase==='vida')assert(x.vida.length>=4,id)
    for(const m of JSON.stringify(x).matchAll(/\[\[(\d\d\.\d\d)\]\]/g))assert(ids.has(m[1]),id)
  }
  console.log(Object.keys(clases).map(c=>c+' '+Object.values(d).filter(x=>x.clase===c).length).join(', '))
}
