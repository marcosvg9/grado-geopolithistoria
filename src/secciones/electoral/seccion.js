// Calculadora electoral. repartir y desproporcion son funciones puras: comprobar.mjs las prueba con los resultados reales.
const metodos={dhondt:'D’Hondt',sainte:'Sainte-Laguë',hare:'Restos mayores (cuota Hare)',mayoria:'La más votada se lo lleva todo'}
function repartir(votos,escanos,metodo='dhondt',barrera=0,validos=votos.reduce((a,b)=>a+b,0)){
  const entra=votos.map(v=>v>0&&v*100>=barrera*validos),s=votos.map(()=>0),orden=[]
  const quien=votos.map((_,i)=>i).filter(i=>entra[i])
  if(!quien.length||escanos<1)return {escanos:s,entra,orden}
  if(metodo==='mayoria'){s[quien.reduce((a,b)=>votos[b]>votos[a]?b:a)]=escanos;return {escanos:s,entra,orden}}
  if(metodo==='hare'){
    const cuota=quien.reduce((t,i)=>t+votos[i],0)/escanos
    for(const i of quien)s[i]=Math.floor(votos[i]/cuota)
    const restos=[...quien].sort((a,b)=>(votos[b]/cuota-s[b])-(votos[a]/cuota-s[a])||votos[b]-votos[a])
    for(let k=0,quedan=escanos-s.reduce((a,b)=>a+b,0);k<quedan;k++)s[restos[k]]++
    return {escanos:s,entra,orden,cuota}
  }
  const div=n=>metodo==='sainte'?2*n+1:n+1
  for(let k=0;k<escanos;k++){
    // Si hay empate gana quien tiene más votos en total, como dice la ley electoral.
    const g=quien.reduce((a,b)=>{const x=votos[a]/div(s[a]),y=votos[b]/div(s[b]);return y>x||y===x&&votos[b]>votos[a]?b:a})
    orden.push([g,votos[g]/div(s[g])]);s[g]++
  }
  return {escanos:s,entra,orden,div}
}
// Índice de Gallagher: 0 es un reparto idéntico a los votos.
function desproporcion(votos,escanos,validos){
  const S=escanos.reduce((a,b)=>a+b,0)
  return Math.sqrt(votos.reduce((t,v,i)=>t+(v/validos*100-escanos[i]/S*100)**2,0)/2)
}
function espana({metodo='dhondt',barrera=3,unica=false}={}){
  const {partidos,provincias}=datos.espana,total=partidos.map(()=>0),votos=partidos.map(()=>0)
  let validos=0
  for(const [,n,v,l] of provincias){
    const mios=partidos.map((_,i)=>l[i]||0)
    mios.forEach((x,i)=>votos[i]+=x);validos+=v
    if(!unica)repartir(mios,n,metodo,barrera,v).escanos.forEach((e,i)=>total[i]+=e)
  }
  if(unica)repartir(votos,350,metodo,barrera,validos).escanos.forEach((e,i)=>total[i]=e)
  return {votos,escanos:total,validos}
}
const n0=x=>Math.round(x).toLocaleString('es-ES',{useGrouping:'always'}),n1=x=>x.toLocaleString('es-ES',{minimumFractionDigits:1,maximumFractionDigits:1})
const opcionesMetodo=m=>Object.entries(metodos).map(([k,t])=>`<option value="${k}"${k===m?' selected':''}>${t}</option>`).join('')
const pestanas=[['provincia','Una provincia'],['espana','Toda España'],['mayorias','Mayorías']]
const fuente=`<p class="pie">Votos y escaños de las elecciones generales del 29 de noviembre de 2026, recogidos de las páginas de cada circunscripción en <a href="https://en.wikipedia.org/wiki/2026_Spanish_general_election" target="_blank" rel="noopener noreferrer">Wikipedia en inglés ↗</a> (CC BY-SA 4.0), que citan los resultados oficiales. En A Coruña se ha sumado el voto exterior de los cuatro primeros partidos, según <a href="https://www.vozpopuli.com/espana/galicia/el-voto-cera-da-un-vuelco-al-29n-en-a-coruna-el-psoe-arrebata-al-bng-su-tercer-diputado-y-alcanza-117-escanos.html" target="_blank" rel="noopener noreferrer">Vozpópuli ↗</a>. La calculadora reproduce el reparto real en las 52 circunscripciones.</p>`
seccion('electoral',{menu:'Elecciones',orden:40,repartir,desproporcion,espana,
  bloque:b=>['33','40'].includes(b.id)?'<p class="mas"><a href="#electoral">Practica con la calculadora electoral →</a></p>':'',
  pintar(ruta){
    const cual=pestanas.some(([id])=>id===ruta)?ruta:'provincia'
    main.innerHTML=`<div class="electoral"><h1>Calculadora electoral</h1><div class="crono-epocas" role="group" aria-label="Qué calcular">${pestanas.map(([id,t])=>`<a class="suelto" href="#electoral/${id}"${id===cual?' aria-current="page"':''}>${t}</a>`).join('')}</div><div id="el"></div></div>`
    ;({provincia:pintarProvincia,espana:pintarEspana,mayorias:pintarMayorias})[cual]()
  }})
function pintarProvincia(){
  const {partidos,provincias}=datos.espana
  let filas=[],validos=0
  $('#el').innerHTML=`<p>Elige una provincia o escribe tus propios votos. Cambia los escaños, la barrera o la fórmula y mira qué se mueve.</p>
  <div class="el-mando"><label>Provincia <select id="el-prov">${provincias.map(([n],i)=>`<option value="${i}">${n}</option>`).join('')}<option value="">Inventada</option></select></label>
  <label>Escaños <input id="el-n" type="number" min="1" max="350"></label><label>Barrera (%) <input id="el-b" type="number" min="0" max="50" step="0.5" value="3"></label>
  <label>Fórmula <select id="el-m">${opcionesMetodo('dhondt')}</select></label></div>
  <div class="ancho"><table class="el-votos"><thead><tr><th>Candidatura</th><th>Votos</th><th>%</th><th>Escaños</th></tr></thead><tbody></tbody></table></div>
  <div class="actions"><button class="suelto" id="el-mas">Añadir candidatura</button><button class="suelto" id="el-otra">Deshacer cambios</button></div>
  <div id="el-res" role="status"></div><div id="el-coc"></div>${fuente}`
  const cuerpo=$('.el-votos tbody')
  const cargar=()=>{
    const p=provincias[$('#el-prov').value]
    if(p){
      filas=partidos.map(([n],i)=>[n,p[3][i]||0]).filter(f=>f[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,9)
      // Los votos en blanco y los de las candidaturas que no salen en la lista cuentan para la barrera.
      validos=p[2]-filas.reduce((t,f)=>t+f[1],0);$('#el-n').value=p[1]
    }else{filas=[['Rojo',100000],['Azul',80000],['Verde',30000],['Naranja',20000]];validos=0;$('#el-n').value=8}
    $('#el-b').value=3;$('#el-m').value='dhondt'
    dibujar()
  }
  const dibujar=()=>{
    cuerpo.innerHTML=filas.map(([n,v],i)=>`<tr><td><input data-n="${i}" aria-label="Nombre de la candidatura ${i+1}" value="${faEscapar(n)}"></td><td><input data-v="${i}" inputmode="numeric" aria-label="Votos de ${faEscapar(n)}" value="${n0(v)}"></td><td></td><td></td></tr>`).join('')
    calcular()
  }
  const calcular=()=>{
    const v=filas.map(f=>f[1]),n=Math.min(350,Math.max(1,Math.floor(+$('#el-n').value)||1)),b=Math.min(50,Math.max(0,+$('#el-b').value||0)),m=$('#el-m').value
    const total=v.reduce((a,x)=>a+x,0)+validos,r=repartir(v,n,m,b,total)
    ;[...cuerpo.rows].forEach((f,i)=>{f.cells[2].textContent=total?n1(v[i]/total*100):'0,0';f.cells[3].innerHTML=`<strong>${r.escanos[i]}</strong>`;f.classList.toggle('fuera',!r.entra[i])})
    const nombre=i=>faEscapar(filas[i][0]||'Sin nombre'),frases=[]
    if(!r.entra.some(Boolean))frases.push('Ninguna candidatura supera la barrera.')
    else if(r.orden.length){
      const [ult,coc]=r.orden.at(-1)
      frases.push(`El último escaño es para <strong>${nombre(ult)}</strong>, con un cociente de ${n0(coc)}.`)
      // Votos que necesitaría cada una para quitárselo, con los de las demás sin cambiar.
      const cerca=v.map((x,i)=>[i,Math.max(Math.floor(coc*r.div(r.escanos[i]))+1,Math.ceil(b*total/100))-x]).filter(([i])=>i!==ult&&v[i]>0).sort((x,y)=>x[1]-y[1])[0]
      if(cerca)frases.push(`La que más cerca se queda es <strong>${nombre(cerca[0])}</strong>: le faltan ${cerca[1]===1?'un voto':`unos ${n0(Math.max(1,cerca[1]))} votos`} para quitárselo.`)
    }else if(r.cuota)frases.push(`Cada escaño «cuesta» una cuota de ${n0(r.cuota)} votos. Los que sobran van a los restos más altos.`)
    if(total)frases.push(`Desproporción (índice de Gallagher): <strong>${n1(desproporcion(v,r.escanos,total))}</strong>.`)
    $('#el-res').innerHTML=`<p>${frases.join(' ')}</p>`
    const lista=v.map((_,i)=>i).filter(i=>r.entra[i]&&v[i]>0).slice(0,7),alto=Math.min(12,Math.max(...r.escanos,0)+1)
    $('#el-coc').innerHTML=r.orden.length?`<h2>Tabla de cocientes</h2><p>Los votos de cada candidatura se dividen entre ${m==='sainte'?'1, 3, 5…':'1, 2, 3…'} Los ${n} cocientes más altos se llevan los escaños. El número pequeño es el orden en que se reparten.</p><div class="ancho"><table class="el-coc"><thead><tr><th>Divisor</th>${lista.map(i=>`<th>${nombre(i)}</th>`).join('')}</tr></thead><tbody>${Array.from({length:alto},(_,k)=>`<tr><th>${r.div(k)}</th>${lista.map(i=>{const puesto=k<r.escanos[i]?r.orden.map((o,j)=>[o[0],j]).filter(o=>o[0]===i)[k][1]+1:0;return `<td${puesto?' class="gana"':''}>${n0(v[i]/r.div(k))}${puesto?` <small>${puesto}.º</small>`:''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`:''
  }
  cuerpo.oninput=e=>{
    const t=e.target
    if(t.dataset.n)filas[t.dataset.n][0]=t.value.slice(0,40)
    if(t.dataset.v)filas[t.dataset.v][1]=Math.min(1e9,Number(t.value.replace(/\D/g,''))||0)
    calcular()
  }
  for(const s of ['#el-n','#el-b','#el-m'])$(s).oninput=calcular
  $('#el-prov').onchange=cargar;$('#el-otra').onclick=cargar
  $('#el-mas').onclick=()=>{if(filas.length<15){filas.push(['Nueva',0]);dibujar();cuerpo.rows[filas.length-1].querySelector('input').focus()}}
  cargar()
}
function pintarEspana(){
  const {partidos}=datos.espana,real=espana()
  $('#el').innerHTML=`<p>Los mismos votos de 2026 con otras reglas. Es un ejercicio: con otra ley, los partidos y los votantes también se habrían comportado de otra manera.</p>
  <div class="el-mando"><label>Fórmula <select id="es-m">${opcionesMetodo('dhondt')}</select></label><label>Barrera (%) <input id="es-b" type="number" min="0" max="20" step="0.5" value="3"></label>
  <label>Circunscripción <select id="es-c"><option value="">Las 52 actuales</option><option value="1">Una sola para toda España</option></select></label></div><div id="es-res"></div>${fuente}`
  const calcular=()=>{
    const r=espana({metodo:$('#es-m').value,barrera:Math.min(20,Math.max(0,+$('#es-b').value||0)),unica:!!$('#es-c').value})
    const l=partidos.map(([n,c],i)=>({n,c,v:r.votos[i],e:r.escanos[i],a:real.escanos[i]})).filter(x=>x.e||x.a).sort((a,b)=>b.e-a.e||b.v-a.v),max=Math.max(...l.map(x=>x.e))
    $('#es-res').innerHTML=`<p role="status">Desproporción (índice de Gallagher): <strong>${n1(desproporcion(r.votos,r.escanos,r.validos))}</strong>. Con las reglas actuales es ${n1(desproporcion(real.votos,real.escanos,real.validos))}.</p>
    <div class="ancho"><table class="el-esp"><thead><tr><th>Candidatura</th><th>% de votos</th><th>Escaños</th><th>Cambio</th></tr></thead><tbody>${l.map(x=>`<tr><td>${x.n}</td><td>${n1(x.v/r.validos*100)}</td><td><span class="barra" style="width:${(x.e/max*55).toFixed(1)}%;background:${x.c}"></span> <strong>${x.e}</strong></td><td>${x.e===x.a?'=':(x.e>x.a?'+':'−')+Math.abs(x.e-x.a)}</td></tr>`).join('')}</tbody></table></div>`
  }
  for(const s of ['#es-m','#es-b','#es-c'])$(s).oninput=calcular
  calcular()
}
function pintarMayorias(){
  const {partidos}=datos.espana,{escanos}=espana(),l=partidos.map(([n,c],i)=>({n,c,e:escanos[i]})).filter(x=>x.e).sort((a,b)=>b.e-a.e)
  $('#el').innerHTML=`<p>Marca grupos y suma escaños del Congreso elegido en 2026. La suma es aritmética: no dice si esos partidos querrían pactar.</p>
  <fieldset class="el-grupos"><legend>Partidos</legend>${l.map((x,i)=>`<label><input type="checkbox" data-g="${i}"> ${x.n} <b>${x.e}</b></label>`).join('')}</fieldset>
  <div class="el-suma" aria-hidden="true"><div id="el-bar"></div><i></i></div><p id="el-tot" role="status"></p>${fuente}`
  const calcular=()=>{
    const si=[...main.querySelectorAll('[data-g]:checked')].map(x=>l[x.dataset.g]),t=si.reduce((a,x)=>a+x.e,0)
    $('#el-bar').innerHTML=si.map(x=>`<span style="width:${x.e/3.5}%;background:${x.c}"></span>`).join('')
    // Sobra un partido si la suma sigue siendo mayoría sin él.
    const sobran=t>=176?si.filter(x=>t-x.e>=176):[]
    $('#el-tot').innerHTML=!t?'Todavía no has marcado ninguno.':`<strong>${t} escaños.</strong> ${t>=176?`Mayoría absoluta, con ${t-176} de margen. ${sobran.length?`Podría prescindir de ${sobran.length===1?sobran[0].n:'cualquiera de estos por separado: '+sobran.map(x=>x.n).join(', ')}.`:'Todos son imprescindibles.'}`:`Faltan ${176-t} para la mayoría absoluta. Bastarían más síes que noes en la segunda votación de una investidura si otros grupos se abstienen.`}`
  }
  $('.el-grupos').onchange=calcular;calcular()
}
