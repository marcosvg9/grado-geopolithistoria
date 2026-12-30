const nombresEscala={m:'Mundo',e:'Europa',s:'España'}
const regiones={mundo:['Mundo',[-180,-58,180,84]],europa:['Europa',[-25,34,60,72]],africa:['África',[-20,-36,55,38]],asia:['Asia',[25,-12,150,60]],america:['América',[-170,-57,-30,75]],iberia:['Península Ibérica',[-13,34,6,45]]}
const quien={'Arunachal Pradesh':'administrado por India y reclamado por China','Valles de Tirpani':'administrados por India y reclamados por China','Valles de Bara Hotii':'administrados por India y reclamados por China',Demchok:'administrado por India y reclamado por China','Samdu Valley':'administrado por India y reclamado por China',Cachemira:'administrada por India y reclamada por Pakistán','Valle Shaksgam':'administrado por China tras cederlo Pakistán y reclamado por India','Aksai Chin':'administrado por China y reclamado por India','Gilgit-Baltistán':'administrado por Pakistán y reclamado por India',Abyei:'administrado por Sudán y reclamado por Sudán del Sur','Cabeceras del río Lawa':'administradas por Francia y reclamadas por Surinam','Región de Tigri':'administrada por Guyana y reclamada por Surinam','Altos del Golán':'administrados por Israel y reclamados por Siria','Triángulo de Ilemi':'administrado por Kenia y reclamado por Sudán del Sur','Sahara Occidental':'administrado en su mayor parte por Marruecos y reclamado por la República Árabe Saharaui Democrática','República Turca del Norte de Chipre':'con administración propia, reclamada por Chipre','Islas Kuriles':'administradas por Rusia; las del sur, reclamadas por Japón',Somalilandia:'con administración propia, reclamada por Somalia',Abjasia:'con administración propia, reclamada por Georgia',Transnistria:'con administración propia, reclamada por Moldavia','Osetia del Sur':'con administración propia, reclamada por Georgia','Glaciar de Siachen':'reclamado por India y Pakistán','península de Crimea':'controlada por Rusia y reconocida por la Asamblea General de la ONU como parte de Ucrania','República Popular de Donetsk':'zona de Ucrania ocupada por Rusia, que se la anexionó en 2022 sin reconocimiento de la ONU','República Popular de Lugansk':'zona de Ucrania ocupada por Rusia, que se la anexionó en 2022 sin reconocimiento de la ONU',Junagarh:'administrado por India y reclamado por Pakistán'}
let region='mundo',verHechos=true,verDisputas=false
seccion('atlas',{menu:'Atlas',orden:10,necesita:['hechos','capa-tierra','capa-disputas'],pintar(ruta){
  const pedido=Number(ruta||1492),anio=Number.isFinite(pedido)?Math.max(-3000,Math.min(2026,Math.round(pedido))):1492,base=mapaDe(anio),i=mapaAnios.indexOf(base),capa='capa-'+base
  const siguiente=mapaAnios[i+1]
  const suyos=hechos.map((h,n)=>({h,n})).filter(({h})=>h[0]>=base&&(!siguiente||h[0]<siguiente))
  main.innerHTML=`<div class="atlas"><h1>Atlas histórico</h1>
  <div class="atlas-mando"><button class="suelto" id="at-antes" ${i?'':'disabled'} aria-label="Mapa anterior">←</button>
  <input type="range" id="at-barra" min="0" max="${mapaAnios.length-1}" value="${i}" aria-label="Fecha del mapa" aria-valuetext="${anioTexto(base)}">
  <button class="suelto" id="at-despues" ${siguiente?'':'disabled'} aria-label="Mapa siguiente">→</button>
  <output id="at-anio">${anioTexto(base)}</output>
  <form id="at-ir"><input inputmode="numeric" aria-label="Ir a un año. Los años antes de Cristo, con signo menos" placeholder="Ir a un año"><button class="suelto">Ir</button></form></div>
  <p id="at-aviso" role="status">${anio!==base?`No hay mapa de ${anioTexto(anio)}. Ves el de ${anioTexto(base)}, el anterior más cercano.`:''}</p>
  <div class="atlas-filtros"><label>Zona <select id="at-region">${Object.entries(regiones).map(([k,[n]])=>`<option value="${k}" ${k===region?'selected':''}>${n}</option>`).join('')}</select></label>
  <label><input type="checkbox" id="at-hechos" ${verHechos?'checked':''}> Hechos</label>${base===2026?`<label><input type="checkbox" id="at-disputas" ${verDisputas?'checked':''}> Zonas en disputa</label>`:''}</div>
  <div class="atlas-cuerpo"><div id="at-mapa"><p class="cargando" role="status">Cargando el mapa…</p></div><aside class="atlas-ficha" id="at-ficha" aria-live="polite"><p>Pulsa un territorio o un punto. Arrastra para moverte cuando hayas acercado el mapa.</p></aside></div>
  <h2>${siguiente?`De ${anioTexto(base)} a ${anioTexto(siguiente)}`:'Desde '+anioTexto(base)}</h2><ul class="atlas-hechos">${suyos.map(({h,n})=>`<li class="e-${{m:'mundo',e:'europa',s:'espana'}[h[2]]}"><b>${anioTexto(h[0])}</b> <button data-h="${n}">${faEscapar(h[1])}</button></li>`).join('')||'<li>No hay hechos guardados en este intervalo.</li>'}</ul>
  <details id="at-lista"><summary><strong>Lista de territorios del mapa</strong></summary><div class="atlas-lista"></div></details>
  <p class="pie">${base===-3000?'En esta fecha casi todo el mundo aparece en gris. ':''}El gris significa que la fuente no recoge allí un Estado con límites conocidos. <strong>No significa que estuviera vacío</strong>: vivían otros pueblos y sociedades. ${fuenteMapa[base<1886?'hb':base<2026?'cs':'ne']} <a href="#acerca">Correcciones y licencias</a></p></div>`
  const ir=n=>{location.hash='atlas/'+n}
  $('#at-antes').onclick=()=>ir(mapaAnios[i-1]);$('#at-despues').onclick=()=>ir(siguiente)
  $('#at-barra').oninput=e=>{$('#at-anio').textContent=anioTexto(mapaAnios[e.target.value])}
  $('#at-barra').onchange=e=>ir(mapaAnios[e.target.value])
  $('#at-ir').onsubmit=e=>{e.preventDefault();const n=Number(e.target.firstElementChild.value.trim().replace('−','-'));if(Number.isInteger(n)&&n&&n>=-3000&&n<=2026)ir(n);else $('#at-aviso').textContent='Escribe un año entre −3000 y 2026.'}
  const ficha=$('#at-ficha');let m,formas=[]
  const verTerritorio=n=>{
    const f=formas[n]
    formas.forEach(x=>x.el.classList.toggle('elegido',x===f))
    const mismos=f.dueno?formas.filter(x=>x.dueno===f.dueno&&x!==f).length:formas.filter(x=>x.dueno===f.nombre).length
    ficha.innerHTML=`<h3>${faEscapar(f.nombre)}</h3><p>${f.dueno?`Dependía de <strong>${faEscapar(f.dueno)}</strong>${mismos?`, junto a otros ${mismos} territorios de este mapa`:''}.`:mismos?`Tenía ${mismos} ${mismos===1?'territorio dependiente':'territorios dependientes'} en este mapa.`:base===2026?'':'La fuente lo recoge sin una metrópoli.'}</p><button class="suelto">Acercar</button>`
    ficha.querySelector('button').onclick=()=>m.irA(f.caja)
  }
  const verHecho=n=>{
    const h=hechos[n]
    ficha.innerHTML=`<label>${nombresEscala[h[2]]}</label><h3>${anioTexto(h[0])}</h3><p>${faEscapar(h[1])}.</p>${h[5]?`<p>${ids.includes(h[5])?'Ficha ':''}${faEnlace(h[5])}</p>`:''}<p><a href="#cronologia/${h[0]}">Ver qué más pasaba →</a></p>`
  }
  main.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{verHecho(+b.dataset.h);$('.atlas-cuerpo').scrollIntoView({block:'nearest'})})
  $('#at-region').onchange=e=>{region=e.target.value;m?.enfocar(regiones[region][1])}
  $('#at-hechos').onchange=e=>{verHechos=e.target.checked;puntos()}
  if($('#at-disputas'))$('#at-disputas').onchange=e=>{verDisputas=e.target.checked;disputas()}
  const puntos=()=>m?.marcar(verHechos?suyos.map(({h,n})=>({lon:h[3],lat:h[4],texto:anioTexto(h[0])+'. '+h[1],i:'h'+n,boton:true,r:6})):[])
  const disputas=()=>m?.pintar('disputas',verDisputas&&base===2026?capas.disputas.f.map((f,n)=>[f,n]).filter(([f])=>quien[f[0]]).map(([f,n])=>({nombre:f[0],anillos:f[2],i:'d'+n,clase:'disputa'})):[])
  cargar(capa).then(()=>{
    const host=$('#at-mapa')
    if(!host||location.hash.slice(1).split('/')[1]!==ruta.split('/')[0]&&ruta)return
    m=crearMapa(host,{titulo:'Mapa político del mundo, '+anioTexto(base),razon:innerWidth<800?.7:.47,alPulsar(el){
      const k=el.dataset.i
      if(k[0]==='h')verHecho(+k.slice(1))
      else if(k[0]==='d'){const d=capas.disputas.f[k.slice(1)];ficha.innerHTML=`<label>Zona en disputa</label><h3>${faEscapar(d[0][0].toUpperCase()+d[0].slice(1))}</h3><p>Territorio ${quien[d[0]]}.</p><p>Criterio del mapa base: quién lo controla de hecho.</p>`}
      else verTerritorio(+k)
    }})
    m.pintar('tierra',sinAntartida().map(a=>({anillos:a,clase:'tierra'})))
    formas=m.pintar('paises',capas[base].f.map((f,n)=>({nombre:f[0],dueno:f[1],anillos:f[2],i:n,clase:'terr'})))
    maColores(formas,f=>f.dueno||f.nombre)
    formas.forEach(f=>f.el.classList.add('t'+f.color))
    disputas()
    m.rotular(formas.map(f=>({t:f.nombre,caja:f.caja,siempre:false})))
    puntos()
    if(region!=='mundo')m.enfocar(regiones[region][1])
    $('.atlas-lista').innerHTML=formas.map((f,n)=>`<button data-t="${n}">${faEscapar(f.nombre)}${f.dueno?` <small>${faEscapar(f.dueno)}</small>`:''}</button>`).join('')
    main.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const f=formas[b.dataset.t];verTerritorio(+b.dataset.t);m.irA(f.caja,6);$('.atlas-cuerpo').scrollIntoView({block:'nearest'})})
  },()=>{if($('#at-mapa'))$('#at-mapa').innerHTML='<p class="cargando">El mapa no se ha podido descargar. Comprueba la conexión.</p>'})
}})
