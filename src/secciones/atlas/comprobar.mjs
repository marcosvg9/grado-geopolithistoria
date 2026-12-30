import {readFileSync,readdirSync} from 'node:fs'
export default ({hechos,ids,mapaAnios,assert})=>{
  const dir='src/secciones/atlas/capas/',capas=readdirSync(dir).map(f=>f.replace('.json',''))
  for(const a of mapaAnios)assert(capas.includes(String(a)),'Falta el mapa de '+a)
  for(const c of capas){
    const {f}=JSON.parse(readFileSync(dir+c+'.json','utf8'))
    assert(f.length,c)
    for(const [n,,anillos] of f)for(const a of anillos){
      assert(a.length>=8&&a.length%2===0&&a.every(Number.isInteger),c+' '+n)
      let x=0,y=0
      for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];assert(Math.abs(x)<=9001&&Math.abs(y)<=4501,c+' '+n+' se sale del mapa')}
    }
  }
  let antes=-1e9
  for(const h of hechos){
    assert(Number.isInteger(h[0])&&h[0]>=antes,'Hechos desordenados: '+h[0]+' '+h[1]);antes=h[0]
    assert('mes'.includes(h[2])&&Math.abs(h[3])<=180&&Math.abs(h[4])<=90,h[1])
    assert(!h[5]||ids.has(h[5]),h[1])
  }
}
