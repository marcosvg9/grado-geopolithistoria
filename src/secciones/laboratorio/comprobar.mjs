export default ({secciones,datosSecciones,assert,capas})=>{
  const {proyectar,medidas,tablaVida,resumenClima,aumento,mover,medir,proyecciones}=secciones.laboratorio,{poblacion,climas}=datosSecciones.laboratorio
  for(const e of [50,65,80,92])assert(Math.abs(tablaVida(e).e0-e)<.05,'Esperanza de vida '+e)
  for(const v of tablaVida(80).pasa)assert(v>0&&v<=1)
  for(const [n,anio,h,m,hijos,vida,saldo] of poblacion.paises){
    assert(h.length===17&&m.length===17&&anio>2015,n)
    const s=proyectar({h,m},{hijos,vida,saldo},10)
    assert(s.every(x=>[...x.h,...x.m].every(v=>v>=0&&Number.isFinite(v))),n)
  }
  const [,,h,m]=poblacion.paises[0],ini=medidas({h,m})
  assert(Math.abs(ini.total-49618.6)<5&&Math.abs(ini.mayores-21.03)<.1,'España de partida')
  // Con 2,1 hijos, sin migración y mucho tiempo la población casi no cambia de tamaño; con 1 cae y con 4 crece.
  const lejos=hijos=>proyectar({h,m},{hijos,vida:84,saldo:0},60).slice(-3).map(x=>medidas(x).total)
  const [a,,b]=lejos(2.07);assert(Math.abs(b/a-1)<.02,'Reemplazo: '+b/a)
  const [c,,d]=lejos(1);assert(d<c*.8);const [f,,g]=lejos(4);assert(g>f*1.2)
  for(const [n,,,,,t,p] of climas.ciudades)assert(t.length===12&&p.length===12&&p.every(x=>x>=0),n)
  const de=n=>{const x=climas.ciudades.find(x=>x[0]===n);return resumenClima(x[5],x[6])}
  assert.equal(de('Bilbao').secos.filter(Boolean).length,0)
  assert.equal(de('El Cairo').secos.filter(Boolean).length,12)
  assert(Math.abs(de('Madrid').total-372)<5&&Math.abs(de('Madrid').media-14.9)<.1)
  assert(Math.abs(aumento(60)-4)<1e-9)
  // Mover un territorio conserva las distancias entre sus puntos.
  const [r]=mover([[0,3000,500,0,0,250]],[5,62],[5,0]),antes=medir(0,60,10,65)[0]
  assert(Math.abs(medir(...r[0],...r[2])[0]-antes)<1e-6)
  for(const q of Object.values(proyecciones))for(const la of [-60,0,83])assert(q.p(30,la).every(Number.isFinite),q.n)
}
