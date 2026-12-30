// Taller de fuentes: comentar documentos, contrastar relatos y destapar gráficos engañosos.
const doc=datos.documentos.lista,par=datos.contrastes.lista
const clases={hecho:'Hecho',juicio:'Juicio',norma:'Norma o promesa'},cruces={dos:'Lo dicen las dos',una:'Solo una',chocan:'Se contradicen'}
const acentos=x=>x.toLocaleString('es-ES',{maximumFractionDigits:1})

// ---------- Gráfico ----------
const paro=[[2016,14.2],[2017,13.1],[2018,12.4],[2019,11.9],[2020,13.6],[2021,12.9],[2022,12.2],[2023,11.8],[2024,11.5],[2025,11.7]]
// Exageración: cuánto parece cambiar la altura de las barras dividido entre lo que cambia el dato.
function lectura(serie,desde,suelo){
  const s=serie.filter(([a])=>a>=desde),a=s[0][1],b=s.at(-1)[1],real=(b-a)/a*100,visto=((b-suelo)-(a-suelo))/(a-suelo)*100
  return {s,a,b,puntos:b-a,real,visto,veces:real?visto/real:1}
}
const estado=()=>({notas:{},frases:{},...leerSeccion('taller')})
const nota=(clave,valor)=>{const e=estado();e.notas[clave]=valor;return guardarSeccion('taller',e)}

function elegir(lista,cual,base,que){return `<label class="ta-elige">${que}<select id="ta-elige">${lista.map(x=>`<option value="${x.id}"${x===cual?' selected':''}>${x.t}</option>`).join('')}</select></label>`}
const alElegir=base=>{$('#ta-elige').onchange=e=>{location.hash=base+'/'+e.target.value}}

// Filas con botones: una respuesta por fila y corrección inmediata.
function clasificar(caja,filas,opciones,alAcabar){
  const bien=new Set(),hechas=new Set()
  caja.innerHTML=filas.map(([t],i)=>`<div class="ta-fila" role="group" aria-label="Frase ${i+1}"><p>${faEscapar(t)}</p><div class="actions">${Object.entries(opciones).map(([k,n])=>`<button data-i="${i}" data-k="${k}">${n}</button>`).join('')}</div><p class="porque" role="status"></p></div>`).join('')
  caja.onclick=e=>{
    const b=e.target.closest('button[data-k]');if(!b)return
    const i=+b.dataset.i,[,ok,por]=filas[i],fila=b.closest('.ta-fila')
    if(!hechas.has(i)&&b.dataset.k===ok)bien.add(i)
    hechas.add(i)
    for(const x of fila.querySelectorAll('button')){x.classList.toggle('acierto',x.dataset.k===ok);x.classList.toggle('error',x===b&&b.dataset.k!==ok);x.setAttribute('aria-pressed',x===b)}
    fila.querySelector('.porque').textContent=(b.dataset.k===ok?'Sí. ':`Mejor «${opciones[ok]}». `)+por
    if(hechas.size===filas.length)alAcabar(bien.size)
  }
}

function comentar(id){
  const d=doc.find(x=>x.id===id)||doc[0],e=estado()
  $('#ta').innerHTML=`<p>Lee el documento, clasifica sus frases y escribe tu comentario. Después compáralo con uno posible. Lo que escribas se guarda en este navegador.</p>
  ${elegir(doc,d,'taller/comentar','Documento')}
  <h2>${d.t}</h2><p class="ta-dato">${d.fecha} · ${d.tipo}</p><p>${d.contexto}</p>
  <blockquote>${d.frases.map(([t])=>t).join(' ')}</blockquote>
  <h3>1. ¿Qué tipo de frase es?</h3><p><strong>Hecho:</strong> se puede comprobar con otras fuentes. <strong>Juicio:</strong> valora, interpreta o supone. <strong>Norma o promesa:</strong> ordena, promete o declara un derecho. Algunas mezclan varias cosas; elige la principal.</p>
  <div id="ta-frases"></div><p id="ta-nota" role="status"></p>
  <h3>2. Tu comentario</h3>
  ${d.preguntas.map(([p,r],i)=>`<div class="caja"><label for="ta-t${i}"><strong>${p}</strong></label><textarea id="ta-t${i}" rows="3" data-n="${d.id}-${i}">${faEscapar(e.notas[d.id+'-'+i]||'')}</textarea><details><summary>Ver una respuesta posible</summary><p>${r}</p></details></div>`).join('')}
  <h3>3. Contrástalo</h3><details><summary>Qué dicen otras fuentes</summary><p>${d.contraste}</p></details>
  <p class="mas"><a href="#${d.ficha}">Ficha relacionada: ${title(d.ficha)} →</a></p>
  <p>Fuente: <a href="${d.fuente[1]}" target="_blank" rel="noopener noreferrer">${d.fuente[0]} ↗</a></p>`
  alElegir('taller/comentar')
  clasificar($('#ta-frases'),d.frases,clases,n=>{$('#ta-nota').textContent=`${n} de ${d.frases.length} a la primera.`})
  $('#ta').oninput=ev=>{const n=ev.target.dataset?.n;if(n)nota(n,ev.target.value)}
}

function contrastar(id){
  const c=par.find(x=>x.id===id)||par[0]
  $('#ta').innerHTML=`<p>Dos relatos del mismo asunto. Decide si cada afirmación está en los dos, solo en uno o si se contradicen.</p>
  ${elegir(par,c,'taller/contrastar','Caso')}<h2>${c.t}</h2><p class="ta-dato">${c.nota}</p>
  <div class="ta-par">${[c.a,c.b].map(([n,t])=>`<div class="caja"><h3>${n}</h3><p>${t}</p></div>`).join('')}</div>
  <div id="ta-frases"></div><p id="ta-nota" role="status"></p>${c.ficha?`<p class="mas"><a href="#${c.ficha}">Ficha relacionada: ${title(c.ficha)} →</a></p>`:''}`
  alElegir('taller/contrastar')
  $('#ta').oninput=null
  clasificar($('#ta-frases'),c.lista,cruces,n=>{$('#ta-nota').textContent=`${n} de ${c.lista.length} a la primera. ${c.cierre}`})
}

function grafico(){
  $('#ta').innerHTML=`<p>Los datos son siempre los mismos: el paro de un país inventado, en porcentaje. Cambia dónde empieza el eje y desde qué año se mira. Fíjate en cómo cambia la historia.</p>
  <div class="ta-mandos"><label>El eje empieza en <output id="ta-so">0 %</output><input type="range" id="ta-suelo" min="0" max="11" step="0.5" value="0"></label>
  <label>Primer año<select id="ta-desde">${paro.slice(0,-1).map(([a])=>`<option>${a}</option>`).join('')}</select></label></div>
  <div class="actions"><button data-v="0,2016">Eje completo</button><button data-v="11,2024">«El paro se dispara»</button><button data-v="11,2020">«El paro se desploma»</button></div>
  <figure class="grafico" id="ta-g"></figure><div id="ta-l" role="status"></div>
  <h2>Cuatro preguntas para cualquier gráfico</h2><ol><li>¿Empieza el eje en cero? En las barras debería. En una línea puede no hacerlo, si se avisa.</li><li>¿Por qué empieza en ese año? Busca los anteriores.</li><li>¿Habla de puntos o de porcentaje? Pasar del 10 % al 11 % es un punto más, o un 10 % más.</li><li>¿Cuántas personas son? Un porcentaje sin total dice poco.</li></ol>
  <p class="mas"><a href="#01.08">Ficha relacionada: ${title('01.08')} →</a></p>`
  const pinta=()=>{
    const suelo=+$('#ta-suelo').value,desde=+$('#ta-desde').value,l=lectura(paro,desde,suelo),W=640,H=300,base=262,alto=225,max=Math.max(...l.s.map(([,v])=>v)),an=(W-20)/l.s.length
    $('#ta-so').textContent=acentos(suelo)+' %'
    $('#ta-g').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Paro de ${desde} a 2025 con el eje desde ${acentos(suelo)} %: ${l.s.map(([a,v])=>a+', '+acentos(v)+' %').join('; ')}"><line x1="10" x2="${W-10}" y1="${base}" y2="${base}" class="ta-base"/>${l.s.map(([a,v],i)=>{const h=(v-suelo)/(max-suelo)*alto,w=Math.min(54,an-8),x=10+an*i+(an-w)/2,r=Math.min(4,h);return `<path class="ta-barra" d="M${x} ${base}v${-(h-r)}q0 ${-r} ${r} ${-r}h${w-2*r}q${r} 0 ${r} ${r}v${h-r}z"/><text x="${x+w/2}" y="${base-h-7}">${acentos(v)}</text><text x="${x+w/2}" y="${base+21}" class="ta-anio">${a}</text>`}).join('')}</svg>`
    const verbo=l.puntos<0?'baja':'sube'
    $('#ta-l').innerHTML=`<p>De ${desde} a 2025 el paro ${verbo} <strong>${acentos(Math.abs(l.puntos))} puntos</strong>, del ${acentos(l.a)} % al ${acentos(l.b)} %. Es un cambio del ${acentos(Math.abs(l.real))} %. ${suelo?`En el dibujo, la barra ${l.puntos<0?'encoge':'crece'} un ${acentos(Math.abs(l.visto))} %: el gráfico <strong>exagera ${acentos(l.veces)} veces</strong>.`:'La altura de las barras cambia en la misma proporción: el gráfico no exagera.'}</p>`
  }
  $('#ta').oninput=pinta
  $('#ta .actions').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const [s,d]=b.dataset.v.split(',');$('#ta-suelo').value=s;$('#ta-desde').value=d;pinta()}
  pinta()
}

const pestanas=[['comentar','Comentar un documento',comentar],['contrastar','Contrastar relatos',contrastar],['graficos','Gráficos que engañan',grafico]]
const enlaces={'01.04':['comentar','Comenta un documento'],'01.05':['comentar/balfour','Practica con la Declaración Balfour'],'01.08':['graficos','Prueba a trucar un gráfico'],'01.09':['contrastar','Contrasta dos relatos'],'01.10':['comentar','Escribe un comentario guiado'],'33.07':['contrastar/encuesta','Compara dos titulares de una encuesta'],'29.09':['contrastar/gernika','Contrasta las dos versiones sobre Gernika']}
for(const d of doc)if(!d.ficha.startsWith('01'))enlaces[d.ficha]=['comentar/'+d.id,'Comenta «'+d.t+'»']
seccion('taller',{menu:'Taller de fuentes',orden:46,lectura,paro,clases,cruces,enlaces,
  bloque:b=>b.id==='01'?'<p class="mas"><a href="#taller">Practica en el taller de fuentes →</a></p>':'',
  ficha:id=>enlaces[id]?`<p class="mas"><a href="#taller/${enlaces[id][0]}">${enlaces[id][1]} en el taller →</a></p>`:'',
  pintar(ruta){
    const [t,id]=(ruta||'').split('/'),cual=pestanas.find(([x])=>x===t)||pestanas[0]
    main.innerHTML=`<article class="fa taller"><h1>Taller de fuentes</h1><div class="crono-epocas" role="group" aria-label="Qué practicar">${pestanas.map(([x,n])=>`<a class="suelto" href="#taller/${x}"${x===cual[0]?' aria-current="page"':''}>${n}</a>`).join('')}</div><div id="ta"></div></article>`
    cual[2](id)
  }})
