const $=s=>document.querySelector(s)
const main=$('main')
const topics=blocks.flatMap(b=>b.topics)
// ids son las fichas publicadas. El resto del plan sale como «En preparación».
const ids=Object.keys(resumen.minutos).sort()
const publicadas=b=>b.topics.filter(t=>ids.includes(t.id)).length
const title=id=>topics.find(t=>t.id===id).name
let progress={}, warning='', query='', pendingOnly=false
try {progress=JSON.parse(localStorage.getItem(key))||{}}catch{warning='No se pudo leer el progreso.'}
function save(){
  try{localStorage.setItem(key,JSON.stringify(progress))}
  catch{warning='El progreso solo se conserva en esta sesión.'}
  header()
}
const oscuro=()=>document.documentElement.dataset.tema==='oscuro'
function ponerTema(si){
  if(si)document.documentElement.dataset.tema='oscuro'
  else delete document.documentElement.dataset.tema
  header()
}
$('header').addEventListener('click',e=>{
  if(!e.target.closest('.tema'))return
  const tema=oscuro()?'claro':'oscuro'
  guardarSeccion('tema',{tema});ponerTema(tema==='oscuro')
  $('.tema').focus()
})
// Mientras no se elija uno, sigue al del sistema.
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',e=>{if(!leerSeccion('tema').tema)ponerTema(e.matches)})
$('.saltar').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()}
function header(){
  const n=ids.filter(id=>progress[id]===true).length
  $('header').innerHTML=`<nav><a href="#plan" class="brand"><b>GPH</b> Geografía, Política e Historia</a>
  <div class="menu">${[['plan','Plan de estudios'],['rutas','Rutas'],['repaso','Repaso'+(tocaHoy().length?' · '+tocaHoy().length:'')],...menuSecciones().filter(s=>s.menu).map(s=>[s.id,s.menu])].map(([id,label])=>`<a href="#${id}" class="${(location.hash||'#plan').split('/')[0]==='#'+id?'active':''}">${label}</a>`).join('')}</div>
  <a class="meter" href="#progreso" aria-label="Mi progreso: ${n} de ${ids.length} fichas completadas">${n} / ${ids.length} <progress value="${n}" max="${ids.length}"></progress></a>
  <button class="tema" aria-label="Cambiar a tema ${oscuro()?'claro':'oscuro'}" title="Tema ${oscuro()?'claro':'oscuro'}">${oscuro()?'☀':'☾'}</button></nav>${warning}`
  // En el móvil el menú va en una línea que se desliza. Deja a la vista el apartado actual.
  const menu=$('.menu'),activo=menu.querySelector('.active')
  if(activo&&menu.scrollWidth>menu.clientWidth)menu.scrollLeft=activo.offsetLeft-menu.offsetLeft-40
}
function list(){
  const q=query.trim()
  if(q)return resultados(q)
  let prev='',count=0
  $('#list').innerHTML=blocks.map(b=>{
    const rows=b.topics.filter(t=>!pendingOnly||ids.includes(t.id)&&progress[t.id]!==true)
    if(!rows.length)return ''
    count+=rows.length
    const hay=publicadas(b)
    const heading=prev===b.area?'':`<h2>${b.area}</h2>`
    prev=b.area
    const completed=b.topics.filter(t=>progress[t.id]===true).length
    return heading+`<details id="b${b.id}" ${pendingOnly||b.id==='01'?'open':''}>
    <summary><small>${b.id}</small><strong>${b.name}</strong><span>${hay?`${completed}/${hay} completados`:'En preparación'}</span></summary>
    ${rows.map(t=>link(t.id)).join('')}${pendingOnly?'':anadidosFijos('bloque',b.id)}</details>`
  }).join('')||'<p>Has completado todas las fichas publicadas. <a href="#repaso">Ir al repaso →</a></p>'
  $('#count').textContent=count+(count===1?' tema':' temas')
}
let verTodos=''
function resultados(q){
  if(falta('buscar')){
    $('#list').innerHTML='<p role="status">Preparando el buscador…</p>'
    cargar('buscar').then(()=>{if($('#list')&&query.trim())list()},()=>{if($('#list'))$('#list').innerHTML='<p>El buscador no se ha podido descargar. Comprueba la conexión y escribe otra vez.</p>'})
    return
  }
  const todos=buscar(indiceBusqueda,q).filter(r=>!pendingOnly||ids.includes(r.href)&&progress[r.href]!==true),visibles=verTodos===q?todos:todos.slice(0,30)
  $('#list').innerHTML=(visibles.map(r=>{
    const [seccion]=r.href.split('/'),ficha=ids.includes(r.href)
    const tipo=ficha?r.href:resumen.secciones[seccion]?.menu||seccion
    return `<a class="row resultado" href="#${r.href}"><small>${tipo}</small><div>${faEscapar(r.titulo)}${r.apartado?`<em>${faTexto(r.apartado)}</em>`:''}</div><span>${ficha&&progress[r.href]===true?'✓ Completado':ficha&&progress[r.href]===false?'Repasar':'Abrir'} →</span></a>`
  }).join('')||'<p>No hay resultados. Prueba con menos palabras o desactiva el filtro.</p>')+(visibles.length<todos.length?`<p><button class="suelto" id="mas">Ver los ${todos.length} resultados</button></p>`:'')
  if($('#mas'))$('#mas').onclick=()=>{verTodos=q;list()}
  $('#count').textContent=todos.length+(todos.length===1?' resultado':' resultados')
}
function link(id){
  if(!ids.includes(id))return `<div class="row pending"><small>${id}</small>${title(id)}<span>En preparación</span></div>`
  return `<a class="row" href="#${id}"><small>${id}</small>${title(id)}<span>${progress[id]===true?'✓ Completado':progress[id]===false?'Repasar':'Estudiar'} →</span></a>`
}
function plan(){
  const next=siguienteFicha(),hoy=tocaHoy().length
  main.innerHTML=`<section class="hero"><div><label>Grado autodidacta · ${blocks.length} bloques · ${topics.length} temas</label>
  <h1>Geografía, Política<br>e Historia</h1>
  <a class="btn" href="#${next||'repaso'}">${next?'Estudiar · '+next+' '+title(next):'Repasar las fichas'} →</a>${hoy?`<p class="hoy"><a href="#repaso">Hoy te toca repasar ${hoy} ${hoy===1?'ficha':'fichas'} →</a></p>`:`<p class="hoy">${ids.length} fichas publicadas</p>`}</div>
  <aside><label>Atlas histórico · 1492</label><div id="portada"></div><a href="#atlas/1492">Moverse por ${mapaAnios.length} fechas ↗</a></aside></section>
  <div class="tools"><input type="search" aria-label="Buscar temas" placeholder="Buscar en todas las fichas…"><label><input type="checkbox"> Solo pendientes</label><span id="count" aria-live="polite"></span></div><div id="list"></div>`
  portada()
  const search=$('input[type=search]'),filter=$('input[type=checkbox]')
  search.value=query
  filter.checked=pendingOnly
  search.onfocus=()=>{if(falta('buscar'))cargar('buscar').catch(()=>{})}
  search.oninput=()=>{query=search.value;list()}
  filter.onchange=()=>{pendingOnly=filter.checked;list()}
  list()
}
// Mapa fijo de la portada. Se dibuja cuando llega, sin retrasar el plan.
function portada(){
  const host=$('#portada')
  Promise.all(['capa-tierra','capa-1492'].map(cargar)).then(()=>{
    if(!host.isConnected)return
    const d=c=>capas[c].f.map(f=>maTrazar(f[2],proyMundo).d).join('')
    host.innerHTML=`<svg viewBox="-500 -262 1040 450" role="img" aria-label="Mapa del mundo en 1492 con los Estados conocidos"><path d="${d('tierra')}" fill="#ffffff2e"/><path d="${d(1492)}" fill="#f3c9a5" fill-rule="evenodd" stroke="#1b2b3a" stroke-width="1"/></svg>`
  },()=>{})
}
const back='<a href="#plan">← Plan de estudios</a>'
// El título de la pestaña sigue al de la página.
function titular(){
  const h=main.querySelector('h1'),id=location.hash.slice(1),inicio='Geografía, Política e Historia · Grado autodidacta'
  document.title=!h||$('.hero')?inicio:(ids.includes(id)?id+' ':'')+h.textContent.trim()+' · Grado GPH'
}
function render(){
  pintarPagina()
  titular()
}
// Lo que necesita cada página antes de pintarse. En la versión de un solo archivo ya está todo.
function necesita(page){
  const [first]=page.split('/')
  if(ids.includes(page))return ['b'+page.slice(0,2)]
  if(first==='errores')return [...new Set(preguntasFalladas().map(k=>'b'+k.slice(0,2)))]
  const s=resumen.secciones[first]
  return Object.hasOwn(resumen.secciones,first)?[s.parte,...s.necesita]:[]
}
function pintarPagina(){
  cleanup()
  cleanup=()=>{}
  const page=location.hash.slice(1),faltan=necesita(page).filter(falta)
  header()
  if(faltan.length){
    main.innerHTML='<p class="cargando" role="status">Cargando…</p>'
    Promise.all(faltan.map(cargar)).then(()=>{if(location.hash.slice(1)===page)render()},()=>{if(location.hash.slice(1)===page)sinCarga()})
    return
  }
  const [first,...rest]=page.split('/')
  if(page==='progreso')paginaProgreso()
  else if(page==='repaso')paginaRepaso()
  else if(page==='errores')paginaErrores()
  else if(page==='rutas')paginaRutas()
  else if(Object.hasOwn(secciones,first))secciones[first].pintar(rest.join('/'))
  else if(ids.includes(page)){
    fichaAmpliada(page)
    $('article').lastElementChild.insertAdjacentHTML('beforebegin','<div id="anadidos"></div>')
    const hueco=$('#anadidos'),suyas=Object.values(resumen.secciones).filter(s=>s.fichas.includes(page)).map(s=>s.parte)
    const poner=()=>{hueco.innerHTML=anadidos('ficha',page)}
    if(suyas.some(falta))Promise.all(suyas.filter(falta).map(cargar)).then(poner,()=>{})
    else poner()
  }
  else{
    const block=blocks.find(b=>'b'+b.id===page||b.topics.some(t=>t.id===page))
    if(block){query='';pendingOnly=false}
    plan()
    if(block){
      const el=$('#b'+block.id)
      el.open=true
      el.scrollIntoView()
      return
    }
  }
  scrollTo(0,0)
}
function sinCarga(){
  main.innerHTML='<article><h1>No se ha podido abrir</h1><p>Puede que no haya conexión o que la web se haya actualizado mientras la tenías abierta. Tu progreso sigue guardado.</p><p><button class="btn">Recargar la página</button></p></article>'
  main.querySelector('button').onclick=()=>location.reload()
}
window.onhashchange=render
sembrarRepaso()
render()
prepararSinConexion()
