// El reparto debe coincidir con los escaños reales de 2026 en las 52 circunscripciones.
export default ({secciones,datosSecciones,assert})=>{
  const {repartir,desproporcion,espana}=secciones.electoral,{partidos,provincias}=datosSecciones.electoral.espana
  assert.equal(provincias.length,52)
  assert.equal(provincias.reduce((t,p)=>t+p[1],0),350)
  assert.equal(provincias.reduce((t,p)=>t+p[2],0),28290539+13752)
  for(const [n,s,validos,votos,reales] of provincias){
    assert(votos.reduce((a,b)=>a+b,0)<=validos,n)
    assert.deepEqual([...repartir(votos,s,'dhondt',3,validos).escanos],votos.map((_,i)=>reales[i]||0),'No sale el reparto real de '+n)
  }
  const e=espana(),de=n=>e.escanos[partidos.findIndex(p=>p[0]===n)]
  assert.deepEqual(['PP','PSOE','Vox','ERC','Frente Amplio','EH Bildu','Junts','PNV'].map(de),[134,117,52,11,10,7,5,3])
  for(const m of ['dhondt','sainte','hare','mayoria'])for(const unica of [true,false])assert.equal(espana({metodo:m,unica}).escanos.reduce((a,b)=>a+b,0),350,m)
  // Ejemplos de la ficha 33.03.
  assert.deepEqual([...repartir([60000,42000,18000],5).escanos],[3,2,0])
  assert.deepEqual([...repartir([40,35,25],10).escanos],[4,4,2])
  const burgos=provincias.find(p=>p[0]==='Burgos')
  assert.deepEqual([...repartir(burgos[3],4,'sainte',3,burgos[2]).escanos].slice(0,3),[2,1,1])
  assert.equal(desproporcion([50,50],[5,5],100),0)
  // Empate exacto: gana la lista con más votos.
  assert.deepEqual([...repartir([20,10],2).escanos],[2,0])
}
