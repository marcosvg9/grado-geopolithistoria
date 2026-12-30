// ---------- Mapas ----------
// Las capas están en src/secciones/*/capas. Cada anillo es una lista plana en 1/50 de grado: primer punto y, después, diferencias.
const capas={}
const maUnidad=50
// Equal Earth: conserva las superficies. Se usa en los mapas del mundo.
function proyMundo(lon,lat){
  const A=[1.340264,-.081106,.000893,.003796],M=Math.sqrt(3)/2,r=Math.PI/180
  const p=Math.asin(M*Math.sin(lat*r)),p2=p*p,p6=p2*p2*p2
  return [200*lon*r*Math.cos(p)/(M*(A[0]+3*A[1]*p2+p6*(7*A[2]+9*A[3]*p2))),-200*p*(A[0]+A[1]*p2+p6*(A[2]+A[3]*p2))]
}
// Cilíndrica equidistante con las distancias correctas en la latitud lat0. Para mapas de una región.
const proyRegion=lat0=>{const c=Math.cos(lat0*Math.PI/180);return (lon,lat)=>[lon*c*10,-lat*10]}
// Devuelve el trazado y la caja del anillo mayor, que sirve para colocar el nombre.
function maTrazar(anillos,proy,cerrar=true){
  let d='',mayor=null
  for(const a of anillos){
    let x=0,y=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,area=0,cx=0,cy=0,px,py,ix,iy
    for(let i=0;i<a.length;i+=2){
      x+=a[i];y+=a[i+1]
      const [X,Y]=proy(x/maUnidad,y/maUnidad)
      d+=(i?'L':'M')+X.toFixed(2)+' '+Y.toFixed(2)
      if(i){const c=px*Y-X*py;area+=c;cx+=(px+X)*c;cy+=(py+Y)*c}else{ix=X;iy=Y}
      px=X;py=Y;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)
    }
    if(cerrar)d+='Z'
    const c=px*iy-ix*py;area+=c;cx+=(px+ix)*c;cy+=(py+iy)*c
    const s=Math.abs(area/2)
    if(!mayor||s>mayor.area)mayor={area:s,x0,y0,x1,y1,x:area?cx/(3*area):(x0+x1)/2,y:area?cy/(3*area):(y0+y1)/2}
  }
  return {d,caja:mayor}
}
const maSvg=(n,at={})=>{const e=document.createElementNS('http://www.w3.org/2000/svg',n);for(const [k,v] of Object.entries(at))e.setAttribute(k,v);return e}
// Color estable por nombre. Si un vecino ya lo tiene, toma el siguiente.
function maColores(formas,clave){
  const usados=[],de=new Map()
  for(const f of [...formas].sort((a,b)=>b.caja.area-a.caja.area)){
    const k=clave(f)
    let c=de.get(k)
    if(c===undefined){
      const cerca=new Set(usados.filter(u=>u.x0<f.caja.x1+2&&u.x1>f.caja.x0-2&&u.y0<f.caja.y1+2&&u.y1>f.caja.y0-2).map(u=>u.c))
      c=[...k].reduce((s,l)=>(s*31+l.charCodeAt(0))%9973,7)%8
      for(let i=0;i<8&&cerca.has(c);i++)c=(c+1)%8
      de.set(k,c)
    }
    f.color=c;usados.push({...f.caja,c})
  }
}
// caja es [oeste, sur, este, norte] en grados. alPulsar recibe el elemento pulsado con data-i.
function crearMapa(host,{proy=proyMundo,caja=[-180,-58,180,84],titulo,razon=.52,alPulsar}){
  host.classList.add('mapa')
  host.innerHTML=`<div class="mapa-marco"></div><div class="mapa-zoom"><button type="button" aria-label="Acercar el mapa">+</button><button type="button" aria-label="Alejar el mapa">−</button><button type="button" aria-label="Ver el mapa entero">⤢</button></div>`
  const svg=maSvg('svg',{role:'group','aria-label':titulo}),marco=host.firstElementChild
  marco.append(svg)
  const vistaDe=([o,s,e,n])=>{
    const xs=[],ys=[]
    for(const lo of [o,(o+e)/2,e])for(const la of [s,(s+n)/2,n]){const [x,y]=proy(lo,la);xs.push(x);ys.push(y)}
    const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),w=Math.max(x1-x0,(y1-y0)/razon)
    return {x:(x0+x1-w)/2,y:(y0+y1-w*razon)/2,w}
  }
  const total=vistaDe(caja)
  let v={...total}
  const grupos={},rotulos=[],puntos=[]
  const ancho=()=>svg.clientWidth||700
  function poner(){
    v.w=Math.min(total.w,Math.max(total.w/60,v.w))
    const h=v.w*razon,H=total.w*razon
    v.x=Math.min(total.x+total.w-v.w,Math.max(total.x,v.x));v.y=Math.min(total.y+H-h,Math.max(total.y,v.y))
    svg.setAttribute('viewBox',[v.x,v.y,v.w,h].map(n=>n.toFixed(3)).join(' '))
    marco.style.touchAction=v.w<total.w*.98?'none':'pan-y'
    const e=v.w/ancho()
    for(const p of puntos)p.el.setAttribute('transform',`translate(${p.x} ${p.y}) scale(${e})`)
    // Un nombre se ve si cabe en su territorio y no pisa a otro mayor.
    const puestos=[]
    for(const r of rotulos){
      const w=r.t.length*6.3*e,alto=13*e,c=r.caja,cabe=r.siempre||(c.x1-c.x0)*1.1>w&&(c.y1-c.y0)>alto*.8
      const libre=cabe&&!puestos.some(q=>Math.abs(q.x-c.x)<(q.w+w)/2&&Math.abs(q.y-c.y)<alto)
      r.el.style.display=libre?'':'none'
      if(libre){r.el.setAttribute('transform',`translate(${c.x} ${c.y}) scale(${e})`);puestos.push({x:c.x,y:c.y,w})}
    }
  }
  function zoom(f,cx=v.x+v.w/2,cy=v.y+v.w*razon/2){
    const w=Math.min(total.w,Math.max(total.w/60,v.w*f)),k=w/v.w
    v={x:cx-(cx-v.x)*k,y:cy-(cy-v.y)*k,w};poner()
  }
  const [mas,menos,todo]=host.querySelectorAll('.mapa-zoom button')
  mas.onclick=()=>zoom(.6);menos.onclick=()=>zoom(1/.6);todo.onclick=()=>{v={...total};poner()}
  const lugar=e=>{const r=svg.getBoundingClientRect();return [v.x+(e.clientX-r.left)/r.width*v.w,v.y+(e.clientY-r.top)/r.height*v.w*razon]}
  const dedos=new Map();let movido=0,sep=0
  svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(e.deltaY>0?1.2:1/1.2,...lugar(e))},{passive:false})
  svg.addEventListener('pointerdown',e=>{if(!dedos.size)movido=0;dedos.set(e.pointerId,[e.clientX,e.clientY]);sep=0})
  svg.addEventListener('pointermove',e=>{
    const a=dedos.get(e.pointerId)
    if(!a)return
    const dx=e.clientX-a[0],dy=e.clientY-a[1]
    if(dedos.size===1){
      movido+=Math.abs(dx)+Math.abs(dy)
      if(movido>6&&v.w<total.w*.98){if(!svg.hasPointerCapture(e.pointerId))svg.setPointerCapture(e.pointerId);const k=v.w/ancho();v.x-=dx*k;v.y-=dy*k;poner()}
    }
    dedos.set(e.pointerId,[e.clientX,e.clientY])
    if(dedos.size===2){
      movido=99
      const [p,q]=[...dedos.values()],s=Math.hypot(p[0]-q[0],p[1]-q[1])
      if(sep&&s)zoom(sep/s,...lugar({clientX:(p[0]+q[0])/2,clientY:(p[1]+q[1])/2}))
      sep=s
    }
  })
  for(const n of ['pointerup','pointercancel','pointerleave'])svg.addEventListener(n,e=>{dedos.delete(e.pointerId);sep=0})
  svg.addEventListener('click',e=>{const el=e.target.closest('[data-i]');if(el&&movido<=6)alPulsar?.(el)})
  const alCambiar=new ResizeObserver(()=>{if(svg.isConnected)poner();else alCambiar.disconnect()})
  alCambiar.observe(svg)
  const grupo=(nombre,clase='')=>grupos[nombre]||=svg.appendChild(maSvg('g',{class:'g-'+nombre+' '+clase}))
  poner()
  return {
    svg,proy,zoom,poner,
    // formas: [{nombre, anillos, clase, i}]. Añade trazado y caja a cada una.
    pintar(nombre,formas,{linea=false,titulos=true}={}){
      formas=formas.filter(f=>f.anillos.length)
      const g=grupo(nombre)
      g.replaceChildren()
      for(const f of formas){
        const {d,caja:c}=maTrazar(f.anillos,proy,!linea)
        f.caja=c
        f.el=maSvg('path',{d,class:f.clase||'','fill-rule':'evenodd'})
        if(f.i!==undefined)f.el.dataset.i=f.i
        if(titulos&&f.nombre)f.el.append(Object.assign(maSvg('title'),{textContent:f.nombre}))
        g.append(f.el)
      }
      return formas
    },
    rotular(lista){
      rotulos.length=0
      const g=grupo('rotulos');svg.append(g);g.replaceChildren()
      for(const {t,caja:c,siempre} of [...lista].sort((a,b)=>b.siempre-a.siempre||b.caja.area-a.caja.area)){
        const el=maSvg('text',{'text-anchor':'middle',dy:4});el.textContent=t;g.append(el)
        rotulos.push({t,caja:c,siempre,el})
      }
      poner()
    },
    // lista: [{lon, lat, texto, clase, i, r, rotulo}]
    marcar(lista){
      puntos.length=0
      const g=grupo('puntos');svg.append(g);g.replaceChildren()
      for(const p of lista){
        const [x,y]=proy(p.lon,p.lat),el=maSvg('g',{class:'punto '+(p.clase||'')})
        el.append(maSvg('circle',{r:p.r||6}))
        if(p.rotulo){const t=maSvg('text',p.izq?{x:-10,y:4,'text-anchor':'end'}:{x:10,y:4});t.textContent=p.rotulo;el.append(t)}
        if(p.texto)el.append(Object.assign(maSvg('title'),{textContent:p.texto}))
        if(p.i!==undefined){el.dataset.i=p.i;if(p.boton){el.setAttribute('tabindex',0);el.setAttribute('role','button');el.setAttribute('aria-label',p.texto);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();alPulsar?.(el)}}}}
        g.append(el);puntos.push({x,y,el});p.el=el
      }
      poner()
    },
    enfocar(c){v=vistaDe(c);poner()},
    irA(c,margen=3){const w=Math.max((c.x1-c.x0)*margen,(c.y1-c.y0)*margen/razon,total.w/40);v={x:c.x-w/2,y:c.y-w*razon/2,w};poner()}
  }
}
const mapaAnios=[-3000,-500,-1,800,1279,1492,1700,1815,1880,1914,1923,1938,1949,1960,1975,1994,2019,2026]
const mapaDe=anio=>mapaAnios.findLast(a=>a<=anio)??mapaAnios[0]
const anioTexto=a=>a<0?-a+' a. C.':String(a)
const fuenteMapa={
  hb:'Fronteras: Historical Basemaps, de A. Ourednik y colaboradores (GPL 3), con nombres y correcciones propias. Los límites antiguos son aproximados.',
  cs:'Fronteras: CShapes 2.0, de Schvitz y otros, ETH Zúrich (CC BY-NC 4.0).',
  ne:'Fronteras: Natural Earth (dominio público). Muestra quién controla cada zona de hecho, no quién tiene razón.'
}
const sinAntartida=()=>capas.tierra.f.map(f=>f[2].filter(a=>a[1]>-60*maUnidad)).filter(a=>a.length)
// Mapa pequeño de una ficha. marca son territorios destacados. puntos: [lon, lat, texto, 'izq' opcional].
function mapaFicha(host,{anio,caja,marca=[],puntos=[],titulo}){
  const datos=capas[anio],[o,s,e,n]=caja,mundo=e-o>150
  const m=crearMapa(host,{proy:mundo?proyMundo:proyRegion((s+n)/2),caja,titulo,razon:.6})
  m.pintar('tierra',sinAntartida().map(a=>({anillos:a,clase:'tierra'})))
  const dentro=a=>{let x=0,y=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return x1/50>=o&&x0/50<=e&&y1/50>=s&&y0/50<=n}
  const formas=m.pintar('paises',datos.f.map(f=>({nombre:f[0]+(f[1]?' ('+f[1]+')':''),corto:f[0],anillos:f[2].filter(dentro),clase:'pais '+(marca.includes(f[0])||marca.includes(f[1])?'marca':'')})).filter(f=>f.anillos.length))
  m.rotular(formas.map(f=>({t:f.corto,caja:f.caja,siempre:marca.includes(f.corto)&&marca.length<9})))
  m.marcar(puntos.map(([lon,lat,rotulo,izq])=>({lon,lat,rotulo,izq:izq==='izq'})))
}
