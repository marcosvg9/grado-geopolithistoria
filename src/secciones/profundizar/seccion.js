// Profundizar: mecanismos, dossiers, biografías, proyectos y líneas de trabajo final. Todo vive en datos/.
const clases={
  como:['¿Cómo funciona?','Mecanismos explicados paso a paso, para entender una noticia en cinco minutos.'],
  dossier:['Dossiers','Asuntos en debate: qué está probado, qué defiende cada posición y qué dato podría hacerte cambiar de idea.'],
  vida:['Biografías','Personas que ayudan a entender su época, con sus logros y sus sombras.'],
  proyecto:['Proyectos','Trabajos prácticos con un producto final. Elige uno por ruta.'],
  tfg:['Trabajo final','Líneas para cerrar el grado con una investigación propia.']}
const de=clase=>Object.entries(datos).filter(([,x])=>x.clase===clase)
const estado=()=>({hechos:{},notas:{},...leerSeccion('profundizar')})
const lista=(l,orden)=>`<${orden?'ol':'ul'}>${l.map(x=>`<li>${faTexto(x)}</li>`).join('')}</${orden?'ol':'ul'}>`
const enlacesA=l=>l.map(([n,u])=>u?`<li><a href="${u}" target="_blank" rel="noopener noreferrer">${faEscapar(n)} ↗</a></li>`:`<li>${faEscapar(n)}</li>`).join('')
const parrafos=x=>(Array.isArray(x)?x:[x]).map(p=>`<p>${faTexto(p)}</p>`).join('')
const pestanas=cual=>`<p class="actions pr-tabs">${Object.entries(clases).map(([k,[n]])=>`<a class="suelto" href="#profundizar/${k}"${k===cual?' aria-current="page"':''}>${n}</a>`).join('')}</p>`

function indice(clase){
  const e=estado(),l=de(clase),hechas=l.filter(([id])=>e.hechos[id]).length
  main.innerHTML=`<article class="fa profundizar"><h1>Profundizar</h1>${pestanas(clase)}<h2>${clases[clase][0]}</h2><p>${clases[clase][1]}${hechas?` Llevas ${hechas} de ${l.length}.`:''}</p>
  ${l.map(([id,x])=>`<a class="row" href="#profundizar/${id}"><div>${faEscapar(x.titulo)}<em>${faEscapar(x.corto||x.fechas||x.producto||'')}</em></div><span>${e.hechos[id]?'✓ Hecho':'Abrir'} →</span></a>`).join('')}</article>`
}
const cuerpo={
  como:x=>`<p class="pr-entrada">${faTexto(x.entrada)}</p><ol class="pr-pasos">${x.pasos.map(p=>`<li><strong>${faTexto(p.t)}</strong> ${faTexto(p.p)}</li>`).join('')}</ol>
  <div class="caja"><strong>Ojo</strong>${parrafos(x.ojo)}</div><h2>Compruébalo</h2><p>${faTexto(x.prueba[0])}</p><details><summary>Ver la respuesta</summary><p>${faTexto(x.prueba[1])}</p></details>`,
  dossier:(x,id)=>`<p class="pr-entrada">${faTexto(x.entrada)}</p><h2>Lo que está probado</h2>${lista(x.hechos)}
  <h2>Las posiciones</h2><div class="pr-par">${x.posiciones.map(([n,a,o])=>`<div class="caja"><h3>${faTexto(n)}</h3>${lista(a)}<p><strong>Lo que le objetan:</strong> ${faTexto(o)}</p></div>`).join('')}</div>
  <h2>Qué dato cambiaría las cosas</h2>${lista(x.datos)}<h2>Tu posición</h2><p>${faTexto(x.tarea)}</p>${cajaNota(id,'Escribe tu posición y la mejor razón de la contraria')}`,
  vida:x=>`<p class="pr-entrada">${faTexto(x.entrada)}</p><ul class="pr-fechas">${x.vida.map(([f,t])=>`<li><strong>${f}</strong> ${faTexto(t)}</li>`).join('')}</ul>
  <h2>Por qué importa</h2>${parrafos(x.importa)}<h2>Sombras y debate</h2>${parrafos(x.sombras)}<div class="caja"><strong>Para pensar</strong><p>${faTexto(x.pregunta)}</p></div>`,
  proyecto:(x,id)=>`<p class="pr-entrada">${faTexto(x.entrada)}</p><p class="pr-dato">Producto: ${faTexto(x.producto)} · Unas ${x.horas} horas · Nivel ${x.nivel}</p><h2>Pasos</h2>${lista(x.pasos,1)}<h2>Cómo saber si está bien</h2>${rubrica(id,x.rubrica)}<h2>Tus notas</h2>${cajaNota(id,'Fuentes, enlaces y decisiones')}`,
  tfg:(x,id)=>`<p class="pr-entrada">${faTexto(x.entrada)}</p><h2>Preguntas posibles</h2>${lista(x.preguntas)}<h2>Método</h2>${parrafos(x.metodo)}<h2>Índice orientativo</h2>${lista(x.indice,1)}<h2>Riesgos</h2>${lista(x.riesgos)}<h2>Antes de darlo por bueno</h2>${rubrica(id,x.rubrica)}<h2>Tu borrador</h2>${cajaNota(id,'Pregunta, hipótesis y fuentes')}`}
const cajaNota=(id,que)=>`<label class="pr-nota">${que}<textarea rows="7" data-nota="${id}">${faEscapar(estado().notas[id]||'')}</textarea></label>`
const rubrica=(id,l)=>{const m=estado().notas[id+':r']||[];return l.map((r,i)=>`<label class="pr-criterio"><input type="checkbox" data-r="${i}"${m.includes(i)?' checked':''}> ${faTexto(r)}</label>`).join('')}
function abrir(id){
  const x=datos[id],e=estado(),grupo=de(x.clase),otra=grupo[grupo.findIndex(([k])=>k===id)+1]
  main.innerHTML=`<article class="fa profundizar"><a href="#profundizar/${x.clase}">← ${clases[x.clase][0]}</a><h1>${faEscapar(x.titulo)}</h1>${x.fechas?`<p class="pr-dato">${faEscapar(x.fechas)}</p>`:''}
  <div id="pr-audio"></div><div id="pr-cuerpo">${cuerpo[x.clase](x,id)}</div><h2>Sigue por aquí</h2>${x.fichas.map(link).join('')}<h2>Fuentes</h2><ul>${enlacesA(x.fuentes)}</ul>${x.revisada?`<p class="pr-dato">Datos revisados el ${x.revisada.split('-').reverse().join('/')}.</p>`:''}
  <p class="actions"><button class="btn" id="pr-hecho" aria-pressed="${!!e.hechos[id]}">${e.hechos[id]?'✓ Hecho':'Marcar como hecho'}</button>${otra?`<a class="suelto" href="#profundizar/${otra[0]}">${faEscapar(otra[1].titulo)} →</a>`:''}</p></article>`
  cleanup=faAudio($('#pr-audio'),()=>[...main.querySelectorAll('#pr-cuerpo :is(h2,h3,p,li)')])
  $('#pr-hecho').onclick=()=>{const s=estado();if(s.hechos[id])delete s.hechos[id];else s.hechos[id]=reHoy();guardarSeccion('profundizar',s);$('#pr-hecho').textContent=s.hechos[id]?'✓ Hecho':'Marcar como hecho';$('#pr-hecho').setAttribute('aria-pressed',!!s.hechos[id])}
  main.querySelectorAll('[data-nota]').forEach(t=>t.oninput=()=>{const s=estado();s.notas[t.dataset.nota]=t.value;guardarSeccion('profundizar',s)})
  const marcas=[...main.querySelectorAll('[data-r]')]
  marcas.forEach(m=>m.onchange=()=>{const s=estado();s.notas[id+':r']=marcas.filter(z=>z.checked).map(z=>+z.dataset.r);guardarSeccion('profundizar',s)})
}
const porFicha={}
for(const [id,x] of Object.entries(datos))for(const f of x.fichas)(porFicha[f]||=[]).push(id)
seccion('profundizar',{menu:'Profundizar',orden:47,clases,
  ficha:id=>porFicha[id]?`<p class="mas">${porFicha[id].map(k=>`<a href="#profundizar/${k}">${datos[k].clase==='vida'?'Biografía: ':datos[k].clase==='dossier'?'Dossier: ':datos[k].clase==='proyecto'?'Proyecto: ':datos[k].clase==='tfg'?'Trabajo final: ':''}${faEscapar(datos[k].titulo)} →</a>`).join('<br>')}</p>`:'',
  ruta:i=>'<p class="mas"><a href="#profundizar/proyecto">Elegir un proyecto →</a></p>',
  pintar(ruta){Object.hasOwn(datos,ruta)?abrir(ruta):indice(Object.hasOwn(clases,ruta)?ruta:'como')}})
