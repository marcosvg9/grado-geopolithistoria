const epocas=[['Prehistoria y Antigüedad',-3000,475],['Edad Media',476,1491],['Edad Moderna',1492,1788],['Siglo XIX',1789,1913],['1914-1945',1914,1945],['1945-1991',1946,1991],['Desde 1992',1992,2026]]
const claseEscala={m:'mundo',e:'europa',s:'espana'}
const tarjetaHecho=(h,foco)=>`<li class="e-${claseEscala[h[2]]}${foco?' foco':''}"><b>${anioTexto(h[0])}</b><p>${faEscapar(h[1])}</p><div>${h[5]&&ids.includes(h[5])?`<a href="#${h[5]}">Ficha ${h[5]}</a>`:''}<a href="#atlas/${h[0]}">Mapa</a></div></li>`
seccion('cronologia',{menu:'Cronología',orden:20,necesita:['hechos'],pintar(ruta){
  if(ruta==='ordenar')return jugar()
  const pedido=Number(ruta),anio=ruta&&Number.isFinite(pedido)?pedido:null
  let epoca=anio===null?6:Math.max(0,epocas.findIndex(e=>anio>=e[1]&&anio<=e[2])),texto=''
  main.innerHTML=`<div class="crono"><h1>Cronología</h1><p>Lo que pasaba a la vez en el mundo, en Europa y en España. <a href="#cronologia/ordenar">Practicar el orden →</a></p>
  <div class="crono-epocas" role="group" aria-label="Época">${epocas.map(([n],i)=>`<button data-e="${i}">${n}</button>`).join('')}</div>
  <input type="search" aria-label="Buscar en la cronología" placeholder="Buscar en todas las épocas…"><p id="cr-n" class="pie" role="status"></p><div id="cr-lista"></div></div>`
  const pintar=()=>{
    const q=norm(texto.trim()),[,de,a]=epocas[epoca]
    const l=hechos.filter(h=>q?norm(anioTexto(h[0])+' '+h[1]).includes(q):h[0]>=de&&h[0]<=a)
    $('#cr-n').textContent=l.length+(l.length===1?' hecho':' hechos')
    main.querySelectorAll('[data-e]').forEach(b=>b.setAttribute('aria-pressed',String(!q&&+b.dataset.e===epoca)))
    $('#cr-lista').innerHTML=`<div class="crono-bandas">${[['m','Mundo'],['e','Europa'],['s','España']].map(([k,n])=>`<section><h2>${n}</h2></section>`).join('')}</div>`
    // Cada fila reúne los hechos de un mismo tramo para que las tres bandas se lean a la vez.
    const paso=q?null:epoca===0?500:epoca===1?100:epoca===2?50:epoca===3?25:10
    const tramo=h=>paso?Math.floor(h[0]/paso)*paso:0
    const filas=[...Map.groupBy(l,tramo)].map(([t,hs])=>`<div class="crono-fila">${paso?`<h3>${t<0?`${-t} a ${-(t+paso)+1} a. C.`:`${Math.max(1,t)} a ${t+paso-1}`}</h3>`:''}<div class="crono-tres">${['m','e','s'].map(k=>`<ul aria-label="${{m:'Mundo',e:'Europa',s:'España'}[k]}">${hs.filter(h=>h[2]===k).map(h=>tarjetaHecho(h,h[0]===anio)).join('')}</ul>`).join('')}</div></div>`)
    $('#cr-lista').insertAdjacentHTML('beforeend',filas.join('')||'<p>Ningún hecho coincide.</p>')
  }
  main.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{epoca=+b.dataset.e;texto='';$('input[type=search]').value='';pintar()})
  $('input[type=search]').oninput=e=>{texto=e.target.value;pintar()}
  pintar()
  const foco=main.querySelector('.foco')
  if(foco)requestAnimationFrame(()=>foco.scrollIntoView({block:'center'}))
}})
function jugar(){
  const {rondas=0,aciertos=0}=leerSeccion('cronologia')
  // Seis hechos de años distintos. A veces de toda la historia y a veces de una sola época.
  const [,de,a]=Math.random()<.5?['',-3000,2026]:epocas[1+Math.floor(Math.random()*6)]
  const vistos=new Set(),elegidos=[]
  for(const h of faBarajar(hechos.filter(h=>h[0]>=de&&h[0]<=a))){if(!vistos.has(h[0])){vistos.add(h[0]);elegidos.push([h[0],h[1]])}if(elegidos.length===6)break}
  elegidos.sort((x,y)=>x[0]-y[0])
  main.innerHTML=`<article class="fa"><a href="#cronologia">← Cronología</a><h1>Ordena los hechos</h1><p>Del más antiguo al más reciente. ${rondas?`Llevas ${rondas} ${rondas===1?'ronda resuelta':'rondas resueltas'}, ${aciertos} a la primera.`:''}</p><div id="cr-juego"></div><p class="actions"><button class="suave" id="cr-otra">Otros seis hechos</button></p></article>`
  let intentos=0,contada=false
  faOrdenar($('#cr-juego'),elegidos,()=>{if(contada)return;contada=true;guardarSeccion('cronologia',{rondas:rondas+1,aciertos:aciertos+(intentos<=1?1:0)})})
  $('#cr-juego').addEventListener('click',e=>{if(e.target.matches('.btn'))intentos++},true)
  $('#cr-otra').onclick=()=>{jugar();$('#cr-juego .btn').focus({preventScroll:true})}
}
