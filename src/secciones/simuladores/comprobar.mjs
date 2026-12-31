export default ({ids,secciones,datosSecciones,assert})=>{
  const {votarUE,votarCS,votarTexto,correlacion,escala,variables,paisesLista,retos}=secciones.simuladores,d=datosSecciones.simuladores
  const ue=d['consejo-ue'].paises,sin=(...n)=>ue.map(([p])=>n.includes(p)?'no':'si')
  assert.equal(ue.length,27);assert.equal(ue.reduce((a,x)=>a+x[1],0),453849003)
  assert(votarUE(sin()).pasa)
  // Tres grandes no bloquean aunque sumen más del 35 %; con un cuarto país, sí.
  const tres=votarUE(sin('Alemania','Francia','Italia'));assert(tres.pasa&&tres.rescate&&tres.pob<65)
  assert(!votarUE(sin('Alemania','Francia','Italia','Malta')).pasa)
  assert(votarUE(sin('Alemania')).pasa)
  assert(!votarUE(ue.map((_,i)=>i>=27-15?'si':'abs')).pasa)
  const quince=ue.map((_,i)=>i<15?'si':'no');assert(votarUE(quince).pasa&&!votarUE(quince,'reforzada').pasa)
  assert(votarUE(ue.map((_,i)=>i?'abs':'si'),'unanimidad').pasa&&!votarUE(sin('Malta'),'unanimidad').pasa)
  assert(votarUE(ue.map((_,i)=>i<14?'si':'no'),'simple').pasa&&!votarUE(ue.map((_,i)=>i<13?'si':'no'),'simple').pasa)
  const prueba={justo:quince,bloqueo:sin('Alemania','Francia','Italia','Malta'),sinalemania:sin('Alemania'),pequenos:ue.map((_,i)=>i>=10?'si':'no'),cuatro:sin('Alemania','Francia','Italia')}
  for(const [id,,,f] of retos)assert(f(votarUE(prueba[id]),prueba[id]),'Reto sin solución: '+id)

  const cs=d['consejo-seguridad'],n=(...x)=>x.flatMap(([v,k])=>Array(k).fill(v))
  assert.equal(cs.permanentes.length+cs.elegidos.length,15);assert.equal(cs.estados.length,15)
  assert(cs.estados.every(([,p],i)=>!!p===i<5))
  assert(!votarCS(n(['no',1],['si',14])).pasa&&votarCS(n(['no',1],['si',14]),true).pasa)
  assert(votarCS(n(['abs',5],['si',9],['abs',1])).pasa&&!votarCS(n(['si',8],['abs',7])).pasa)
  // La negociación tiene salida, pero no es trivial, y el texto más ambicioso no sale.
  let textos=[[]];for(const c of cs.clausulas)textos=textos.flatMap(t=>c.ops.map((_,i)=>[...t,i]))
  const buenos=textos.map(t=>[t,votarTexto(t)]).filter(([,r])=>r.pasa)
  assert(buenos.length/textos.length>.03&&buenos.length/textos.length<.35,`Salen ${buenos.length} de ${textos.length}`)
  assert(!votarTexto([1,2,2,2,2,2]).pasa&&!votarTexto([0,0,0,0,0,0]).pasa)
  assert(buenos.some(([,r])=>r.rasgos.h>=6)&&buenos.some(([,r])=>r.rasgos.h<6))

  assert.equal(paisesLista.length,194);assert.equal(new Set(paisesLista.map(p=>p[0])).size,paisesLista.length)
  const de=x=>paisesLista.find(p=>p[0]===x)
  assert(de('España')[2]>47e6&&de('España')[3]===505370&&Math.abs(de('España')[9]-94.8)<.5)
  for(const p of paisesLista){
    assert(['África','América','Asia','Europa','Oceanía'].includes(p[1])&&p[2]>0&&p[3]>0,p[0])
    for(const k of [5,6,7])assert(p[k]===null||p[k]>=0&&p[k]<=1,p[0])
  }
  assert(Math.abs(correlacion([1,2,3,4],[10,20,30,40])-1)<1e-9&&Math.abs(correlacion([1,2,3,4],[4,3,2,1])+1)<1e-9&&Math.abs(correlacion([1,1,2,2],[1,2,1,2]))<1e-9)
  for(const [k,x] of Object.entries(variables)){
    const v=paisesLista.map(p=>p[x.c]).filter(y=>y>0),e=escala(k,v)
    assert(v.every(y=>e.p(y)>=0&&e.p(y)<=1),'Escala '+k)
  }
  for(const c of d.decisiones.casos){
    assert(ids.has(c.ficha)&&c.pasos.length>=2&&c.nosabian.length>=3&&c.fuentes.length>=2,c.id)
    for(const s of c.pasos)assert(s.ops.length===3&&s.ops[s.real]&&s.datos.length>=3&&s.paso,c.id+' '+s.f)
  }
}
