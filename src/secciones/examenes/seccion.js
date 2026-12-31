// Exámenes: preguntas de los test de varias fichas, corregidas al final, y desarrollo con rúbrica.
const tipos={bloque:{preguntas:20,desarrollo:1,minutos:30},ruta:{preguntas:30,desarrollo:2,minutos:60},grado:{preguntas:50,desarrollo:3,minutos:90}}
const guardado=()=>({hechos:[],...leerSeccion('examenes')})
const poner=cambios=>guardarSeccion('examenes',{...guardado(),...cambios})
// Lee «b13», «r2» o «grado».
function leerTipo(cual){
  if(cual==='grado')return {...tipos.grado,cual,nombre:'Examen del grado',bloques:blocks.map(b=>b.id)}
  const b=/^b\d\d$/.test(cual)&&blocks.find(x=>x.id===cual.slice(1)),i=/^r\d$/.test(cual)?+cual[1]:-1
  if(b)return {...tipos.bloque,cual,nombre:b.id+' · '+b.name,bloques:[b.id]}
  if(routes[i])return bloquesDeRuta(i).length===blocks.length?leerTipo('grado'):{...tipos.ruta,cual,nombre:routes[i][0],bloques:bloquesDeRuta(i)}
}
// El examen del grado sortea la mitad de los bloques para no descargarlos todos.
const sorteo=t=>t.cual==='grado'?faBarajar(t.bloques).slice(0,25):t.bloques
const fichasDe=b=>blocks.find(x=>x.id===b).topics.map(t=>t.id)
// Reparte las preguntas entre bloques y, dentro de cada uno, entre fichas.
function componer(bloques,preguntas,desarrollo){
  const colas=faBarajar(bloques).map(b=>{
    const fichas=faBarajar(fichasDe(b)).map(id=>faBarajar(ampliadas[id].test.map((_,n)=>n)).map(n=>[id,n]))
    return Array.from({length:Math.max(...fichas.map(f=>f.length))},(_,v)=>fichas.flatMap(f=>f[v]?[f[v]]:[])).flat()
  })
  const lista=[]
  for(let v=0;lista.length<preguntas&&colas.some(c=>c[v]);v++)for(const c of colas)if(c[v]&&lista.length<preguntas)lista.push(c[v])
  const usadas=[],abiertas=faBarajar(bloques)
  for(let n=0;n<desarrollo;n++){
    const libres=fichasDe(abiertas[n%abiertas.length]).filter(id=>!usadas.includes(id))
    usadas.push(faBarajar(libres)[0])
  }
  return {lista:lista.map(([id,n])=>[id,n,faBarajar(ampliadas[id].test[n][1].map((_,i)=>i))]),abiertas:usadas}
}
// Nota sobre diez: el test pesa siete puntos y el desarrollo, tres.
function calificar(aciertos,total,criterios,maximo){return Math.round((aciertos/total*7+(maximo?criterios/maximo:0)*3)*10)/10}
const coma=x=>x.toLocaleString('es-ES',{maximumFractionDigits:1})
const dia=t=>new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})
const mejor=cual=>{const l=guardado().hechos.filter(h=>h.cual===cual);return l.length?Math.max(...l.map(h=>h.nota)):null}
const partesDe=bloques=>[...new Set(bloques)].map(b=>'b'+b)

function inicio(){
  const e=guardado(),fila=(cual,nombre)=>{const m=mejor(cual);return `<a class="row" href="#examenes/${cual}"><div>${nombre}</div><span>${m===null?'Empezar':'Mejor nota: '+coma(m)} →</span></a>`}
  main.innerHTML=`<article class="fa examenes"><h1>Exámenes</h1><p>Aquí no se corrige hasta el final, como en un examen de verdad. Las preguntas salen al azar de los test de las fichas, así que cada intento es distinto. El test vale siete puntos y el desarrollo, tres. El desarrollo lo puntúas tú con una rúbrica.</p>
  ${e.curso?`<div class="caja"><strong>Tienes un examen a medias: ${leerTipo(e.curso.cual).nombre}</strong><p>Llevas ${e.curso.resp.filter(x=>x!==null).length} de ${e.curso.lista.length} preguntas.</p><a class="btn" href="#examenes/curso">Continuar →</a></div>`:''}
  <h2>El grado entero</h2><p>${tipos.grado.preguntas} preguntas de 25 bloques elegidos al azar y tres de desarrollo. Unos ${tipos.grado.minutos} minutos.</p>${fila('grado','Examen del grado')}
  <h2>Por ruta</h2><p>${tipos.ruta.preguntas} preguntas y dos de desarrollo. Alrededor de una hora.</p>${routes.map((r,i)=>leerTipo('r'+i).cual==='grado'?'':fila('r'+i,r[0])).join('')}
  <h2>Por bloque</h2><p>${tipos.bloque.preguntas} preguntas y una de desarrollo. Una media hora.</p>${[...new Set(blocks.map(b=>b.area))].map(a=>`<details><summary><strong>${a}</strong></summary>${blocks.filter(b=>b.area===a).map(b=>fila('b'+b.id,b.id+' · '+b.name)).join('')}</details>`).join('')}
  ${e.hechos.length?`<h2>Tus últimos exámenes</h2>${faTabla({cab:['Fecha','Examen','Test','Nota'],filas:e.hechos.slice(-10).reverse().map(h=>[dia(h.fecha),leerTipo(h.cual)?.nombre||h.cual,h.bien+' de '+h.total,coma(h.nota)])})}`:''}</article>`
}
function portadilla(t){
  const e=guardado(),m=mejor(t.cual)
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1>
  <ul><li>${t.preguntas} preguntas de test y ${t.desarrollo} de desarrollo.</li><li>Tiempo orientativo: ${t.minutos} minutos. No se corta si te pasas.</li><li>Puedes cerrar la web y seguir después. Se guarda lo que lleves.</li><li>Las que falles irán a tu lista de repaso.</li></ul>
  ${m===null?'':`<p>Tu mejor nota: <strong>${coma(m)}</strong></p>`}${e.curso?`<p>Al empezar este se borra el que tienes a medias.</p>`:''}
  <p><button class="btn" id="ex-ya">Empezar el examen</button></p><p id="ex-aviso" role="status"></p></article>`
  $('#ex-ya').onclick=()=>{
    const elegidos=sorteo(t);$('#ex-ya').disabled=true;$('#ex-aviso').textContent='Preparando las preguntas…'
    Promise.all(partesDe(elegidos).map(cargar)).then(()=>{
      const x=componer(elegidos,t.preguntas,t.desarrollo)
      poner({curso:{cual:t.cual,...x,resp:x.lista.map(()=>null),textos:x.abiertas.map(()=>''),desde:Date.now()}})
      location.hash='examenes/curso'
    },()=>{$('#ex-aviso').textContent='No se han podido descargar las preguntas. Comprueba la conexión.';$('#ex-ya').disabled=false})
  }
}
function conPreguntas(c,seguir){
  const faltan=partesDe([...c.lista.map(x=>x[0]),...c.abiertas].map(id=>id.slice(0,2))).filter(falta)
  if(!faltan.length)return seguir()
  main.innerHTML='<p class="cargando" role="status">Cargando…</p>'
  const aqui=location.hash
  Promise.all(faltan.map(cargar)).then(()=>{if(location.hash===aqui)seguir()},()=>{if(location.hash===aqui)sinCarga()})
}
function hacer(){
  const c=guardado().curso
  if(!c){location.replace('#examenes');return}
  const t=leerTipo(c.cual)
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1><p class="ex-barra" role="status"><span id="ex-van"></span><span id="ex-reloj"></span></p>
  <div class="quiz">${c.lista.map(([id,n,orden],k)=>{const [p,o]=ampliadas[id].test[n];return `<h3>${k+1}. ${faTexto(p)}</h3>${orden.map(i=>`<button class="opcion${c.resp[k]===i?' selected':''}" data-k="${k}" data-i="${i}" aria-pressed="${c.resp[k]===i}">${faTexto(o[i])}</button>`).join('')}`}).join('')}</div>
  <h2>Desarrollo</h2>${c.abiertas.map((id,j)=>`<div class="caja"><label for="ex-t${j}"><strong>${faTexto(ampliadas[id].abierta.p)}</strong></label><textarea id="ex-t${j}" data-j="${j}" rows="8">${faEscapar(c.textos[j])}</textarea></div>`).join('')}
  <p id="ex-aviso" role="status"></p><p class="actions"><button class="btn" id="ex-fin">Entregar</button><button class="suelto" id="ex-no">Abandonar</button></p></article>`
  const van=()=>{$('#ex-van').textContent=`${c.resp.filter(x=>x!==null).length} de ${c.lista.length} contestadas`}
  const reloj=()=>{const r=$('#ex-reloj');if(r)r.textContent=`${Math.floor((Date.now()-c.desde)/60000)} de ${t.minutos} min`}
  van();reloj()
  const cada=setInterval(reloj,20000);cleanup=()=>clearInterval(cada)
  $('.quiz').onclick=e=>{
    const b=e.target.closest('.opcion');if(!b)return
    c.resp[b.dataset.k]=+b.dataset.i
    for(const x of main.querySelectorAll(`.opcion[data-k="${b.dataset.k}"]`)){x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',x===b)}
    van();poner({curso:c})
  }
  main.querySelectorAll('textarea').forEach(x=>x.oninput=()=>{c.textos[x.dataset.j]=x.value;poner({curso:c})})
  let avisado=false
  $('#ex-fin').onclick=()=>{
    const libres=c.resp.filter(x=>x===null).length
    if(libres&&!avisado){avisado=true;$('#ex-aviso').textContent=`Te ${libres===1?'queda 1 pregunta':'quedan '+libres+' preguntas'} sin contestar. Pulsa otra vez para entregar igualmente.`;return}
    corregir(c,t)
  }
  let seguro=false
  $('#ex-no').onclick=()=>{
    if(!seguro){seguro=true;$('#ex-no').textContent='Sí, borrar este examen';return}
    poner({curso:null});location.hash='examenes'
  }
}
function corregir(c,t){
  const ok=c.lista.map(([id,n],k)=>c.resp[k]===ampliadas[id].test[n][2]),bien=ok.filter(Boolean).length,e=leerSeccion('errores'),fecha=Date.now()
  c.lista.forEach(([id,n],k)=>{if(ok[k])delete e[id+':'+n];else e[id+':'+n]=reHoy()})
  guardarSeccion('errores',e)
  const maximo=c.abiertas.reduce((s,id)=>s+ampliadas[id].abierta.rubrica.length,0),nota=calificar(bien,c.lista.length,0,maximo)
  const hechos=[...guardado().hechos,{cual:c.cual,fecha,bien,total:c.lista.length,nota}].slice(-60)
  poner({curso:null,hechos})
  cleanup();cleanup=()=>{}
  const porBloque={}
  c.lista.forEach(([id],k)=>{const b=porBloque[id.slice(0,2)]||=[0,0];b[1]++;if(ok[k])b[0]++})
  const flojas=[...new Set(c.lista.filter((_,k)=>!ok[k]).map(([id])=>id))].sort()
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1>
  <p class="ex-nota"><strong id="ex-n">${coma(nota)}</strong> sobre 10</p><p>${bien} de ${c.lista.length} en el test. Has tardado ${Math.max(1,Math.round((fecha-c.desde)/60000))} min. Puntúa ahora el desarrollo y la nota se actualiza.</p>
  <h2>Desarrollo</h2>${c.abiertas.map((id,j)=>{const a=ampliadas[id].abierta;return `<div class="caja"><strong>${faTexto(a.p)}</strong><p class="ex-texto">${faEscapar(c.textos[j])||'<em>Sin respuesta.</em>'}</p>${a.rubrica.map(r=>`<label class="ex-criterio"><input type="checkbox"${c.textos[j].trim()?'':' disabled'}> ${faTexto(r)}</label>`).join('')}<details><summary>Ver una respuesta posible</summary><p>${faTexto(a.modelo)}</p></details><p>${faEnlace(id)}</p></div>`}).join('')}
  ${Object.keys(porBloque).length>1?`<h2>Por bloque</h2>${faTabla({cab:['Bloque','Aciertos'],filas:Object.entries(porBloque).sort().map(([b,[x,y]])=>[b+' · '+blocks.find(z=>z.id===b).name,x+' de '+y])})}`:''}
  ${flojas.length?`<h2>Para repasar</h2>${flojas.slice(0,12).map(link).join('')}${flojas.length>12?`<p>Y ${flojas.length-12} más. Las preguntas están en <a href="#errores">tu lista de falladas</a>.</p>`:''}`:'<p class="bien">✓ Test perfecto.</p>'}
  <h2>Respuestas</h2><div class="quiz">${c.lista.map(([id,n],k)=>{const [p,o,b,porque]=ampliadas[id].test[n];return `<h3>${k+1}. ${faTexto(p)}</h3><p>${ok[k]?'<span class="bien">✓ Correcto.</span>':`<span class="mal">${c.resp[k]===null?'En blanco':'Incorrecto'}.</span>${c.resp[k]===null?'':' Dijiste «'+faTexto(o[c.resp[k]])+'».'}`} La buena es <strong>${faTexto(o[b])}</strong>. ${faTexto(porque)} ${faEnlace(id)}</p>`}).join('')}</div>
  <p class="actions"><a class="btn" href="#examenes/${t.cual}">Hacer otro →</a></p></article>`
  const marcas=[...main.querySelectorAll('.ex-criterio input')]
  marcas.forEach(m=>m.onchange=()=>{
    const n=calificar(bien,c.lista.length,marcas.filter(x=>x.checked).length,maximo),h=guardado().hechos
    $('#ex-n').textContent=coma(n)
    const mio=h.find(x=>x.fecha===fecha);if(mio){mio.nota=n;poner({hechos:h})}
  })
  scrollTo(0,0);main.focus({preventScroll:true})
}
seccion('examenes',{menu:'Exámenes',orden:5,tipos,leerTipo,componer,calificar,
  bloque:b=>`<p class="mas"><a href="#examenes/b${b.id}">Examen del bloque →</a></p>`,
  ruta:i=>`<p class="mas"><a href="#examenes/${leerTipo('r'+i).cual}">${leerTipo('r'+i).cual==='grado'?'Examen del grado':'Examen de la ruta'} →</a></p>`,
  pintar(ruta){
    if(!ruta)return inicio()
    if(ruta==='curso'){const c=guardado().curso;return c?conPreguntas(c,hacer):inicio()}
    const t=leerTipo(ruta);return t?portadilla(t):inicio()
  }})
