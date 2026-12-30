// El reparto debe coincidir con los escaños reales de 2026 en las 52 circunscripciones.
export default ({secciones,datosSecciones,capas,ids,assert})=>{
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
  // Otros países: territorios que existen en el mapa, repartos que coinciden con los reales y sumas correctas.
  const D=datosSecciones.electoral,{reglasDe,paises}=secciones.electoral,suma=l=>l.reduce((a,b)=>a+b,0),de2=id=>D[id].nacional.escanos
  for(const id of paises){
    const d=D[id],r=D['r-'+id],lugares=capas['div-'+d.capa].e.map(x=>x[0])
    assert(ids.has(d.ficha)&&d.pasos.length>=3&&d.fuentes.length,id)
    for(const m of r?.mapas||[]){
      assert.deepEqual(Object.keys(m.d).sort(),[...lugares].sort(),id+' '+m.id)
      for(const k of m.p)assert(d.partidos[k],id+' '+k)
      for(const [n,v] of Object.entries(m.d)){assert.equal(v.length,m.p.length,n);if(m.u==='%')assert(Math.abs(suma(v)-100)<.25,id+' '+n+' '+suma(v))}
    }
    const n=d.nacional
    if(!n)continue
    for(const k of ['votos','escanos','distritos','listas'])if(n[k])assert.equal(n[k].length,n.p.length,id+' '+k)
    if(d.mayoria)assert.equal(d.mayoria.minimo,Math.floor(suma(n.escanos)/2)+1,id)
    const l=reglasDe(id)
    if(process.env.VER)console.log(id,l.map(([t,f])=>t.slice(0,38)+' '+n.p.map((k,i)=>k+f()[i])+' ('+suma(f())+')').join('\n   '))
    if(l.length)assert.deepEqual([...l[0][1]()],[...n.escanos],'La regla real no reproduce '+id)
    for(const [t,f] of l){const e=f();assert(e.length===n.p.length&&e.every(x=>Number.isInteger(x)&&x>=0),id+' '+t);if(!/^Solo los/.test(t))assert.equal(suma(e),suma(n.escanos),id+' '+t)}
  }
  for(const [n,s,v,reales] of D['r-polonia'].distritos)assert.deepEqual([...repartir(v.map((x,i)=>i<5?x:0),s).escanos],reales,'Sejm, '+n)
  for(const id of ['reino-unido'])assert.deepEqual(D['r-'+id].mapas[0].p.map((_,i)=>suma(Object.values(D['r-'+id].mapas[0].d).map(v=>v[i]))),[...de2(id)],id)
  assert.equal(suma(Object.values(D['r-estados-unidos'].electorales).flat()),538)
  assert.deepEqual([0,1].map(i=>suma(Object.values(D['r-estados-unidos'].electorales).map(v=>v[i]))),[312,226])
  assert.deepEqual(D['r-brasil'].mapas[2].p.map((_,i)=>suma(Object.values(D['r-brasil'].mapas[2].d).map(v=>v[i]))),[...de2('brasil')])
  // Empate exacto: gana la lista con más votos.
  assert.deepEqual([...repartir([20,10],2).escanos],[2,0])
}
