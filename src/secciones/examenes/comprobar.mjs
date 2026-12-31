export default ({ids,secciones,assert})=>{
  const {leerTipo,componer,calificar,tipos}=secciones.examenes
  for(const cual of ['b01','b42','r0','r2','grado']){
    const t=leerTipo(cual),x=componer(t.bloques,t.preguntas,t.desarrollo)
    assert.equal(x.lista.length,t.preguntas,cual);assert.equal(x.abiertas.length,t.desarrollo,cual)
    assert.equal(new Set(x.lista.map(([id,n])=>id+':'+n)).size,t.preguntas,'Preguntas repetidas en '+cual)
    assert.equal(new Set(x.abiertas).size,t.desarrollo)
    assert(x.lista.every(([id,,o])=>ids.has(id)&&t.bloques.includes(id.slice(0,2))&&o.length===3))
    const porBloque=t.bloques.map(b=>x.lista.filter(([id])=>id.startsWith(b)).length)
    assert(Math.max(...porBloque)-Math.min(...porBloque)<=1,'Reparto desigual en '+cual)
  }
  assert.equal(leerTipo('b99'),undefined);assert.equal(leerTipo('r8').cual,'grado')
  assert.deepEqual([calificar(20,20,4,4),calificar(10,20,0,4),calificar(0,20,2,4)],[10,3.5,1.5])
}
