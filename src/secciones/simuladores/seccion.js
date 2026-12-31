// Simuladores: votaciones en los dos Consejos, comparador de países y decisiones históricas. Los cálculos son funciones puras y los prueba comprobar.mjs.
const n0=x=>Math.round(x).toLocaleString('es-ES',{useGrouping:'always'}),nd=(x,d)=>x.toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:'always'})
const marcas=t=>t.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
const externo=([t,u])=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t} ↗</a>`
const votos={si:'A favor',abs:'Abstención',no:'En contra'}
const tresBotones=(i,v,n)=>`<div class="si-voto" role="group" aria-label="Voto de ${n}">${Object.entries(votos).map(([k,t])=>`<button data-i="${i}" data-v="${k}" class="v-${k}" aria-pressed="${v===k}">${t}</button>`).join('')}</div>`

// ---------- Consejo de la Unión Europea ----------
const ue=datos['consejo-ue'].paises,poblacionUE=ue.reduce((a,x)=>a+x[1],0)
const reglas={
  normal:'Mayoría cualificada: 15 países (55 %) y 65 % de la población',
  reforzada:'Mayoría cualificada reforzada, si no propone la Comisión: 20 países (72 %) y 65 %',
  simple:'Mayoría simple: 14 países',
  unanimidad:'Unanimidad: nadie en contra'}
function votarUE(v,regla='normal'){
  const cuenta=k=>v.filter(x=>x===k).length,favor=cuenta('si'),contra=cuenta('no'),abs=cuenta('abs')
  const pob=v.reduce((a,x,i)=>a+(x==='si'?ue[i][1]:0),0)/poblacionUE*100,fuera=27-favor
  if(regla==='unanimidad')return {favor,contra,abs,pob,pasa:contra===0}
  if(regla==='simple')return {favor,contra,abs,pob,pasa:favor>=14}
  const min=regla==='normal'?15:20,paises=favor>=min,gente=pob>=65
  // Para bloquear por población hacen falta al menos cuatro países que no voten a favor.
  return {favor,contra,abs,pob,paises,gente,min,rescate:paises&&!gente&&fuera<4,pasa:paises&&(gente||fuera<4)}
}
const cual=n=>ue.findIndex(x=>x[0]===n)
const retos=[
  ['justo','Aprueba una norma con solo 15 países a favor.','Con 15 justos, casi todos los grandes tienen que estar dentro.',(r,v)=>r.pasa&&r.favor===15],
  ['bloqueo','Bloquea una norma con solo cuatro países fuera.','Los cuatro tienen que sumar más del 35 % de la población.',(r,v)=>!r.pasa&&r.favor===23],
  ['sinalemania','Aprueba una norma con Alemania en contra.','Nadie tiene veto en la mayoría cualificada.',(r,v)=>r.pasa&&v[cual('Alemania')]==='no'],
  ['pequenos','Consigue 15 países o más y que aun así no se apruebe.','Muchos países pequeños no suman bastante población.',(r,v)=>!r.pasa&&r.favor>=15&&r.favor<23],
  ['cuatro','Aprueba una norma sin llegar al 65 % de la población.','Tres países, por grandes que sean, no pueden bloquear solos.',(r,v)=>r.pasa&&r.pob<65]]
function pintarUE(){
  let v=ue.map(()=>'si')
  const hechos=new Set(leerSeccion('simuladores').retos||[])
  $('#sim').innerHTML=`<p>Los ministros de los 27 votan una norma. Cambia el voto de cada país y mira si sale. En la mayoría cualificada, <strong>abstenerse cuenta como no apoyar</strong>. En la unanimidad, abstenerse no impide el acuerdo.</p>
  <label class="si-elige">Regla <select id="ue-r">${Object.entries(reglas).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></label>
  <div class="actions"><button class="suelto" data-t="si">Todos a favor</button><button class="suelto" data-t="abs">Todos se abstienen</button><button class="suelto" data-t="no">Todos en contra</button></div>
  <div id="ue-res" class="si-res" role="status"></div>
  <div class="lab-dos"><div id="ue-l" class="si-lista"></div><div><h2>Retos</h2><p>Con la mayoría cualificada normal. Se marcan solos cuando los consigues.</p><ol id="ue-q" class="si-retos"></ol></div></div>
  <p class="pie">Población oficial para las votaciones de 2027: ${externo(['Decisión (UE) 2026/2607','https://eur-lex.europa.eu/eli/dec/2026/2607/oj'])}. La Unión suma ${n0(poblacionUE)} habitantes. El simulador no incluye los casos en que solo votan algunos países, como los del euro.</p>
  <p class="mas"><a href="#37.04">Ficha: ${title('37.04')} →</a></p>`
  const lista=$('#ue-l')
  lista.innerHTML=ue.map(([n,p],i)=>`<div class="si-fila"><span><strong>${n}</strong> <small>${nd(p/poblacionUE*100,2)} %</small></span>${tresBotones(i,v[i],n)}</div>`).join('')
  const calcular=()=>{
    const regla=$('#ue-r').value,r=votarUE(v,regla),barra=(t,x,meta,txt)=>`<div class="si-barra"><span>${t}: <strong>${txt}</strong></span><div><i style="width:${x}%"></i>${meta?`<b style="left:${meta}%"></b>`:''}</div></div>`
    const min={normal:15,reforzada:20,simple:14,unanimidad:0}[regla]
    let por=''
    if(regla==='unanimidad')por=r.pasa?(r.abs?`Nadie vota en contra. Las ${r.abs===1?'abstención no impide':r.abs+' abstenciones no impiden'} el acuerdo.`.replace('Las abstención','La abstención'):'Los 27 están de acuerdo.'):`Hay ${r.contra} en contra y basta con uno.`
    else if(regla==='simple')por=r.pasa?'Hay 14 países o más.':`Faltan ${14-r.favor} países.`
    else if(r.rescate)por='No llega al 65 % de la población, pero para bloquear hacen falta al menos cuatro países. Se da por aprobada.'
    else if(r.pasa)por='Cumple las dos condiciones.'
    else por=[!r.paises&&`faltan ${r.min-r.favor} países`,!r.gente&&`falta un ${nd(65-r.pob,2)} % de la población`].filter(Boolean).join(' y ').replace(/^./,x=>x.toUpperCase())+'.'
    $('#ue-res').innerHTML=`<p class="si-dicho ${r.pasa?'bien':'mal'}"><strong>${r.pasa?'✓ Aprobada.':'✕ No aprobada.'}</strong> ${por}</p>${barra('Países a favor',r.favor/27*100,min/27*100,`${r.favor} de 27`)}${barra('Población a favor',r.pob,['normal','reforzada'].includes(regla)?65:0,nd(r.pob,2)+' %')}<p class="pie">${r.favor} a favor, ${r.abs} ${r.abs===1?'abstención':'abstenciones'} y ${r.contra} en contra.</p>`
    if(regla==='normal'){
      const antes=hechos.size;retos.forEach(([id,,,f])=>{if(f(r,v))hechos.add(id)})
      if(hechos.size!==antes)guardarSeccion('simuladores',{...leerSeccion('simuladores'),retos:[...hechos]})
    }
    $('#ue-q').innerHTML=retos.map(([id,t,p])=>`<li>${hechos.has(id)?'<strong>✓ Conseguido.</strong> ':''}${t}${hechos.has(id)?` ${p}`:''}</li>`).join('')
    lista.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',v[b.dataset.i]===b.dataset.v))
  }
  lista.onclick=e=>{const b=e.target.closest('button[data-v]');if(b){v[b.dataset.i]=b.dataset.v;calcular()}}
  $('#sim').querySelector('.actions').onclick=e=>{const t=e.target.dataset?.t;if(t){v=v.map(()=>t);calcular()}}
  $('#ue-r').onchange=calcular;calcular()
}

// ---------- Consejo de Seguridad ----------
const cs=datos['consejo-seguridad']
// v: 15 votos; los cinco primeros son los permanentes.
function votarCS(v,tramite=false){
  const favor=v.filter(x=>x==='si').length,vetos=tramite?0:v.slice(0,5).filter(x=>x==='no').length
  return {favor,vetos,pasa:favor>=9&&!vetos}
}
function rasgos(texto){
  const r={h:0,p:0,i:0,c:0,j:0}
  cs.clausulas.forEach((c,k)=>{for(const [x,n] of Object.entries(c.ops[texto[k]][1]))r[x]+=n})
  return r
}
function votarTexto(texto){
  const r=rasgos(texto),v=cs.estados.map(([,,,peso,base])=>{const s=Object.entries(peso).reduce((a,[k,w])=>a+w*r[k],base);return s>=.995?'si':s<=-.995?'no':'abs'})
  return {rasgos:r,v,...votarCS(v)}
}
function pintarCS(){
  const real=[...cs.permanentes,...cs.elegidos]
  let v=real.map(()=>'si'),texto=[1,2,2,2,2,2],intentos=0
  $('#sim').innerHTML=`<p>El Consejo tiene 15 miembros. Una resolución de fondo necesita <strong>nueve votos a favor y ningún «no» de los cinco permanentes</strong>. Abstenerse no es vetar.</p>
  <h2>1. Negocia una resolución</h2>
  <p><strong>Zarania</strong> es un país inventado en guerra civil. El gobierno bombardea ciudades y los rebeldes también han cometido abusos. Presides el Consejo este mes. Elige el texto, llévalo a votación y cámbialo hasta que salga. Los Estados que votan también son inventados, para no atribuir votos a países reales.</p>
  <div class="lab-mando" id="cs-t">${cs.clausulas.map((c,k)=>`<label>${c.t}<select data-k="${k}">${c.ops.map(([t],i)=>`<option value="${i}"${i===texto[k]?' selected':''}>${t}</option>`).join('')}</select></label>`).join('')}</div>
  <details><summary><strong>Qué quiere cada Estado</strong></summary><ul>${cs.estados.map(([n,p,t])=>`<li><strong>${n}</strong>${p?' (permanente)':''}. ${t}</li>`).join('')}</ul></details>
  <div class="actions"><button class="btn" id="cs-v">Llevar a votación</button></div><div id="cs-r" role="status"></div>
  <h2>2. Cuenta los votos con los miembros de 2027</h2>
  <p>Prueba combinaciones con los miembros reales desde el 1 de enero de 2027. Tú pones los votos: no es una previsión.</p>
  <label class="si-casilla"><input type="checkbox" id="cs-p"> Es una cuestión de procedimiento, como fijar el orden del día. En ellas no hay veto.</label>
  <div id="cs-m" class="si-res" role="status"></div><div id="cs-l" class="si-lista si-dos">${real.map((n,i)=>`<div class="si-fila"><span><strong>${n}</strong>${i<5?' <small>permanente</small>':''}</span>${tresBotones(i,v[i],n)}</div>`).join('')}</div>
  <p class="pie">Miembros elegidos: ${externo(['nota de prensa de la ONU, 3 de junio de 2026','https://press.un.org/en/2026/ga12762.doc.htm'])}.</p><p class="mas"><a href="#34.06">Ficha: ${title('34.06')} →</a></p>`
  $('#cs-t').onchange=e=>{texto[e.target.dataset.k]=+e.target.value;$('#cs-r').innerHTML='<p>Has cambiado el texto. Llévalo otra vez a votación.</p>'}
  $('#cs-v').onclick=()=>{
    const r=votarTexto(texto),quien=k=>cs.estados.filter((_,i)=>r.v[i]===k).map(([n,p])=>p?`<strong>${n}</strong>`:n).join(', ')||'nadie'
    intentos++
    const veto=cs.estados.filter(([,p],i)=>p&&r.v[i]==='no').map(x=>x[0])
    const motivo=r.pasa?`Es obligatoria para todos los Estados.`:r.vetos?`Tiene ${r.favor} votos a favor, pero ${veto.join(' y ')} ${veto.length>1?'votan':'vota'} en contra. Es un veto. La Asamblea General se reunirá a debatirlo, aunque no puede imponer nada.`:`Solo tiene ${r.favor} votos a favor y hacen falta nueve.`
    const x=r.rasgos,nivel=(t,n,max)=>`<div class="si-barra"><span>${t}</span><div><i style="width:${n/max*100}%"></i></div></div>`
    $('#cs-r').innerHTML=`<p class="si-dicho ${r.pasa?'bien':'mal'}"><strong>${r.pasa?'✓ Resolución aprobada.':'✕ Resolución rechazada.'}</strong> ${motivo}</p>
    <ul><li>A favor (${r.favor}): ${quien('si')}.</li><li>Se abstienen: ${quien('abs')}.</li><li>En contra: ${quien('no')}.</li></ul>
    ${r.pasa?`<h3>Seis meses después</h3><ul>${cs.clausulas.map((c,k)=>`<li><strong>${c.t}:</strong> ${c.ops[texto[k]][2]}</li>`).join('')}</ul>
    <h3>Alcance del texto</h3>${nivel('Protección de la población',x.h,10)}${nivel('Presión sobre el gobierno',x.p,9)}${nivel('Búsqueda de responsables',x.j,4)}
    <p>${x.h>=6?'Protege bastante. ¿Puedes añadir justicia sin perder el acuerdo?':'Sale adelante, pero protege poco. Prueba a pedir más sin provocar un veto.'} Has hecho ${intentos} ${intentos===1?'votación':'votaciones'}.</p>`:`<p>${r.vetos?'Lee qué quiere quien ha vetado y cede en eso. A veces basta con que se abstenga.':'Mira quién se abstiene y qué le falta al texto.'} Mientras tanto, la guerra sigue.</p>`}`
  }
  const contar=()=>{
    const r=votarCS(v,$('#cs-p').checked)
    $('#cs-m').innerHTML=`<p class="si-dicho ${r.pasa?'bien':'mal'}"><strong>${r.pasa?'✓ Aprobada.':'✕ No aprobada.'}</strong> ${r.favor} votos a favor. ${r.vetos?`Hay ${r.vetos===1?'un veto':r.vetos+' vetos'}.`:r.favor<9?`Faltan ${9-r.favor}.`:'Ningún veto.'}</p>`
    $('#cs-l').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',v[b.dataset.i]===b.dataset.v))
  }
  $('#cs-l').onclick=e=>{const b=e.target.closest('button[data-v]');if(b){v[b.dataset.i]=b.dataset.v;contar()}}
  $('#cs-p').onchange=contar;contar()
}

// ---------- Comparador de países ----------
const paises=datos.paises.lista.map(x=>[...x,x[2]/x[3]])
const variables={
  pob:{t:'Población',c:2,log:1,f:x=>x>=1e6?nd(x/1e6,x<1e7?1:0)+' M':n0(x),u:'habitantes, 2025'},
  sup:{t:'Superficie',c:3,log:1,f:x=>n0(x)+' km²',u:'km²'},
  den:{t:'Densidad',c:9,log:1,f:x=>nd(x,x<10?1:0)+' hab./km²',u:'habitantes por km²'},
  pib:{t:'Renta por habitante',c:4,log:1,f:x=>n0(x)+' $',u:'dólares internacionales, 2026'},
  idh:{t:'Desarrollo humano (IDH)',c:5,f:x=>nd(x,3),u:'de 0 a 1, 2025'},
  del:{t:'Democracia electoral',c:6,f:x=>nd(x,2),u:'V-Dem, de 0 a 1, 2025'},
  dli:{t:'Democracia liberal',c:7,f:x=>nd(x,2),u:'V-Dem, de 0 a 1, 2025'},
  co2:{t:'CO₂ por habitante',c:8,log:1,f:x=>nd(x,x<1?2:1)+' t',u:'toneladas, 2025'}}
const dato=(p,k)=>p[variables[k].c]
// Correlación de Spearman: compara los puestos de cada país en las dos listas, así no manda un caso extremo.
function correlacion(a,b){
  const puestos=l=>{const o=l.map((x,i)=>[x,i]).sort((x,y)=>x[0]-y[0]),r=[];for(let i=0;i<o.length;){let j=i;while(j<o.length&&o[j][0]===o[i][0])j++;for(let k=i;k<j;k++)r[o[k][1]]=(i+j-1)/2;i=j}return r}
  const x=puestos(a),y=puestos(b),m=(a.length-1)/2;let s=0,sx=0,sy=0
  x.forEach((v,i)=>{s+=(v-m)*(y[i]-m);sx+=(v-m)**2;sy+=(y[i]-m)**2})
  return s/Math.sqrt(sx*sy)
}
function escala(k,valores){
  let lo=Math.min(...valores),hi=Math.max(...valores),marcas=[]
  if(variables[k].log){
    lo=Math.floor(Math.log10(lo));hi=Math.ceil(Math.log10(hi))
    for(let e=lo;e<=hi;e++)marcas.push(10**e)
    return {p:x=>(Math.log10(x)-lo)/(hi-lo),marcas:marcas.length>6?marcas.filter((_,i)=>i%2===0):marcas}
  }
  lo=k==='idh'?.3:0;hi=1
  for(let e=Math.round(lo*10);e<=10;e+=k==='idh'?1:2)marcas.push(e/10)
  return {p:x=>(x-lo)/(hi-lo),marcas}
}
const corto=(k,x)=>['idh','del','dli'].includes(k)?nd(x,1):x>=1e9?n0(x/1e9)+' mil M':x>=1e6?n0(x/1e6)+' M':x<1?String(x).replace('.',','):n0(x)
function pintarPaises(){
  let sel=['España','Francia','Marruecos'].map(n=>paises.findIndex(p=>p[0]===n))
  const ops=k=>Object.entries(variables).map(([i,x])=>`<option value="${i}"${i===k?' selected':''}>${x.t}</option>`).join('')
  $('#sim').innerHTML=`<p>Cada punto es un país. Elige qué quieres cruzar y qué países destacar. Toca un punto para ver sus datos.</p>
  <div class="lab-mando"><label>Eje horizontal <select id="pa-x">${ops('pib')}</select></label><label>Eje vertical <select id="pa-y">${ops('del')}</select></label>
  <label>Continente <select id="pa-c"><option value="">Todos</option>${[...new Set(paises.map(p=>p[1]))].sort((a,b)=>a.localeCompare(b,'es')).map(c=>`<option>${c}</option>`).join('')}</select></label>
  <label>Destacar otro país <select id="pa-m"><option value="">Elegir…</option>${paises.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('')}</select></label></div>
  <div class="actions" id="pa-s"></div><div id="pa-g" class="grafico"></div><p id="pa-i" role="status"></p><div id="pa-r"></div>
  <h2>Los países destacados</h2><div class="ancho" id="pa-t"></div>
  <h2>Clasificación</h2><label class="si-elige">Ordenar por <select id="pa-o">${ops('pob')}</select></label><div id="pa-l"></div>
  <p class="pie">La renta está en paridad de poder adquisitivo: corrige que con un dólar se compra más en unos países que en otros. Población y CO₂: ${externo(['Our World in Data','https://github.com/owid/co2-data'])}, con datos de la ONU y del Global Carbon Project. Renta: ${externo(['FMI','https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(PPP)_per_capita'])}. IDH: ${externo(['ONU','https://en.wikipedia.org/wiki/List_of_countries_by_Human_Development_Index'])}. Superficie: ${externo(['lista de Wikipedia','https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_area'])}. Democracia: ${externo(['V-Dem','https://en.wikipedia.org/wiki/V-Dem_Democracy_Indices'])}. Las listas de Wikipedia son CC BY-SA 4.0. Se incluyen los 193 miembros de la ONU, Palestina, Taiwán y Kosovo. Algunas fuentes no dan todos los datos. La superficie de Rusia no incluye los territorios ucranianos ocupados.</p>
  <p class="mas"><a href="#01.08">Ficha: ${title('01.08')} →</a> <a href="#32.03">Ficha: ${title('32.03')} →</a></p>`
  // En el móvil el dibujo es más pequeño para que las letras se lean.
  const movil=innerWidth<800,W=movil?430:720,H=movil?430:460,iz=movil?56:74,de=20,ar=26,ab=56
  const ver=()=>{
    const kx=$('#pa-x').value,ky=$('#pa-y').value,c=$('#pa-c').value
    const con=paises.map((p,i)=>[p,i]).filter(([p])=>dato(p,kx)>0&&dato(p,ky)>0),dentro=con.filter(([p])=>!c||p[1]===c)
    const ex=escala(kx,con.map(([p])=>dato(p,kx))),ey=escala(ky,con.map(([p])=>dato(p,ky))),X=v=>iz+ex.p(v)*(W-iz-de),Y=v=>H-ab-ey.p(v)*(H-ab-ar)
    const punto=([p,i])=>{const s=sel.includes(i),f=c&&p[1]!==c;return `<circle cx="${X(dato(p,kx)).toFixed(1)}" cy="${Y(dato(p,ky)).toFixed(1)}" r="${s?7:5}" class="${s?'pa-si':f?'pa-fuera':'pa-no'}" data-i="${i}"><title>${p[0]}: ${variables[kx].f(dato(p,kx))} y ${variables[ky].f(dato(p,ky))}</title></circle>`}
    // Etiquetas de los destacados, separadas si chocan.
    const et=con.filter(([,i])=>sel.includes(i)).map(([p])=>({n:p[0],x:X(dato(p,kx)),y:Y(dato(p,ky))})).sort((a,b)=>a.y-b.y)
    et.forEach((e,i)=>{e.ty=e.y+5;for(let k=0;k<i;k++)if(Math.abs(et[k].x-e.x)<150&&e.ty-et[k].ty<17)e.ty=et[k].ty+17})
    $('#pa-g').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de puntos: ${variables[kx].t} y ${variables[ky].t}">
    ${ex.marcas.map(m=>`<line x1="${X(m)}" y1="${ar}" x2="${X(m)}" y2="${H-ab}" class="rejilla"/><text x="${X(m)}" y="${H-ab+18}" class="eje" text-anchor="middle">${corto(kx,m)}</text>`).join('')}
    ${ey.marcas.map(m=>`<line x1="${iz}" y1="${Y(m)}" x2="${W-de}" y2="${Y(m)}" class="rejilla"/><text x="${iz-8}" y="${Y(m)+4}" class="eje" text-anchor="end">${corto(ky,m)}</text>`).join('')}
    <text x="${(iz+W-de)/2}" y="${H-10}" class="cab" text-anchor="middle">${variables[kx].t}${movil?'':` (${variables[kx].u})`}</text><text x="6" y="14" class="cab">${variables[ky].t}${movil?'':` (${variables[ky].u})`}</text>
    ${con.filter(([,i])=>!sel.includes(i)).map(punto).join('')}${con.filter(([,i])=>sel.includes(i)).map(punto).join('')}
    ${et.map(e=>{const d=e.x>W-(movil?120:150);return `<text x="${e.x+(d?-11:11)}" y="${e.ty}" class="pa-et" text-anchor="${d?'end':'start'}">${e.n}</text>`}).join('')}</svg>`
    const r=kx===ky||dentro.length<8?null:correlacion(dentro.map(([p])=>dato(p,kx)),dentro.map(([p])=>dato(p,ky))),a=Math.abs(r)
    $('#pa-r').innerHTML=r===null?'<p>Elige dos variables distintas para medir su relación.</p>':`<p>Relación entre los puestos de ${dentro.length} países: <strong>${nd(r,2)}</strong> (de −1 a 1). ${a<.2?'Casi no van juntas.':`${a<.5?'Van juntas solo un poco':a<.75?'Van bastante juntas':'Van muy juntas'}: cuando una es más alta, la otra suele ser más ${r>0?'alta':'baja'}.`} Que vayan juntas no prueba que una cause la otra. Puede haber una tercera causa, como el petróleo o la historia colonial.</p>`
    $('#pa-s').innerHTML=sel.map(i=>`<button data-q="${i}" aria-label="Quitar ${paises[i][0]}">${paises[i][0]} ✕</button>`).join('')||'<span>Ningún país destacado.</span>'
    $('#pa-t').innerHTML=sel.length?`<table><thead><tr><th></th>${sel.map(i=>`<th>${paises[i][0]}</th>`).join('')}</tr></thead><tbody>${Object.values(variables).map(x=>`<tr><th>${x.t}</th>${sel.map(i=>`<td>${paises[i][x.c]===null?'sin dato':x.f(paises[i][x.c])}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''
    clasificar()
  }
  const clasificar=()=>{
    const k=$('#pa-o').value,c=$('#pa-c').value,l=paises.map((p,i)=>[p,i]).filter(([p])=>dato(p,k)!==null&&(!c||p[1]===c)).sort((a,b)=>dato(b[0],k)-dato(a[0],k))
    const fila=([p,i],n)=>`<tr${sel.includes(i)?' class="pa-mia"':''}><td>${n}</td><td>${p[0]}</td><td>${variables[k].f(dato(p,k))}</td></tr>`,tabla=f=>`<div class="ancho"><table><thead><tr><th>Puesto</th><th>País</th><th>${variables[k].t}</th></tr></thead><tbody>${f}</tbody></table></div>`
    const todas=l.map((x,n)=>fila(x,n+1))
    $('#pa-l').innerHTML=tabla(todas.filter((_,n)=>n<10||sel.includes(l[n][1])).join(''))+`<details><summary><strong>Ver los ${l.length} países</strong></summary>${tabla(todas.join(''))}</details>`
  }
  for(const s of ['#pa-x','#pa-y','#pa-c'])$(s).onchange=ver
  $('#pa-o').onchange=clasificar
  $('#pa-m').onchange=e=>{const i=+e.target.value;if(e.target.value!==''&&!sel.includes(i))sel=[...sel.slice(-5),i];e.target.value='';ver()}
  $('#pa-s').onclick=e=>{const b=e.target.closest('[data-q]');if(b){sel=sel.filter(i=>i!==+b.dataset.q);ver()}}
  $('#pa-g').onclick=e=>{
    const svg=$('#pa-g').querySelector('svg'),m=svg.getScreenCTM();if(!m)return
    // Coge el punto más cercano al dedo.
    const x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d,c=[...svg.querySelectorAll('circle')].map(o=>[Math.hypot(o.cx.baseVal.value-x,o.cy.baseVal.value-y),o]).sort((a,b)=>a[0]-b[0])[0]
    if(!c||c[0]>24)return
    const i=+c[1].dataset.i,p=paises[i]
    $('#pa-i').innerHTML=`<strong>${p[0]}</strong>: ${[$('#pa-x').value,$('#pa-y').value].map(k=>`${variables[k].t.toLowerCase().replace('co₂','CO₂').replace('(idh)','(IDH)')}, ${variables[k].f(dato(p,k))}`).join('; ')}. ${sel.includes(i)?'':`<button class="suelto" id="pa-d">Destacar</button>`}`
    if($('#pa-d'))$('#pa-d').onclick=()=>{sel=[...sel.slice(-5),i];$('#pa-i').textContent='';ver()}
  }
  ver()
}

// ---------- Decisiones históricas ----------
function pintarDecisiones(id){
  const casos=datos.decisiones.casos,c=casos.find(x=>x.id===id)||casos[0]
  $('#sim').innerHTML=`<p>Decide solo con lo que se sabía entonces. No hay respuesta correcta: se trata de pensar qué arriesgabas. Después verás qué se hizo y qué no sabían.</p>
  <label class="si-elige">Caso <select id="de-c">${casos.map(x=>`<option value="${x.id}"${x===c?' selected':''}>${x.t}</option>`).join('')}</select></label>
  <h2>${c.t}</h2><p><strong>${c.quien}</strong></p><p>${c.situacion}</p><div id="de-p"></div>`
  $('#de-c').onchange=e=>{location.hash='simuladores/decisiones/'+e.target.value}
  const caja=$('#de-p');let coinciden=0
  const paso=k=>{
    if(k===c.pasos.length)return final()
    const s=c.pasos[k],div=document.createElement('section');div.className='caja'
    div.innerHTML=`<h3>${k+1}. ${s.f}</h3><p>${s.p}</p><p><strong>Lo que sabes:</strong></p><ul>${s.datos.map(x=>`<li>${x}</li>`).join('')}</ul><div class="si-ops">${faBarajar(s.ops.map((_,i)=>i)).map(i=>`<button class="suelto" data-o="${i}" aria-pressed="false">${s.ops[i][0]}</button>`).join('')}</div><div role="status"></div>`
    caja.append(div)
    div.querySelector('.si-ops').onclick=e=>{
      const b=e.target.closest('[data-o]');if(!b)return
      const o=+b.dataset.o;if(o===s.real)coinciden++
      div.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true});b.setAttribute('aria-pressed','true')
      div.querySelector('[role=status]').innerHTML=`<p><strong>Tu decisión.</strong> ${s.ops[o][1]}</p><p><strong>Qué pasó.</strong> ${o===s.real?'Es lo que se decidió. ':`Se eligió otra cosa: «${s.ops[s.real][0].toLowerCase()}». `}${marcas(s.paso)}</p>${k<c.pasos.length-1?'<p>La historia sigue desde lo que se hizo de verdad.</p>':''}<button class="btn">${k<c.pasos.length-1?'Siguiente decisión':'Ver lo que no sabían'}</button>`
      const sig=div.querySelector('.btn');sig.onclick=()=>{sig.remove();paso(k+1)}
    }
    if(k)div.scrollIntoView({block:'start'})
  }
  const final=()=>{
    const clave='decision-'+c.id,div=document.createElement('section')
    div.innerHTML=`<h2>Lo que no sabían</h2><ul>${c.nosabian.map(x=>`<li>${x}</li>`).join('')}</ul><p>Has coincidido con lo que se hizo en ${coinciden} de ${c.pasos.length} decisiones. Coincidir no es acertar.</p>
    <h2>Qué se discute</h2><p>${c.debate}</p>
    <div class="caja"><label for="de-t"><strong>¿Qué dato te pesó más? ¿Habrías decidido otra cosa sabiendo el final?</strong></label><textarea id="de-t" rows="4">${faEscapar(leerSeccion('simuladores')[clave]||'')}</textarea><p class="pie">Se guarda en este navegador.</p></div>
    <p class="pie">Los datos salen de ${c.fuentes.map(externo).join(' y ')}. Las opciones que no se eligieron son una simplificación para pensar.</p>
    <p class="mas"><a href="#${c.ficha}">Ficha: ${title(c.ficha)} →</a></p>`
    caja.append(div);$('#de-t').oninput=e=>guardarSeccion('simuladores',{...leerSeccion('simuladores'),[clave]:e.target.value})
    div.scrollIntoView({block:'start'})
  }
  paso(0)
}

const pestanas=[['consejo-ue','Consejo de la UE',pintarUE],['consejo-seguridad','Consejo de Seguridad',pintarCS],['paises','Comparador de países',pintarPaises],['decisiones','Decisiones históricas',pintarDecisiones]]
const enlaces={'37.04':['consejo-ue','Vota en el Consejo de la UE'],'37.07':['consejo-ue','Busca una mayoría cualificada'],'34.06':['consejo-seguridad','Negocia una resolución'],'01.08':['paises','Compara países con datos'],'32.03':['paises','Cruza democracia y renta'],'05.10':['paises','Compara el desarrollo de los países'],'18.01':['decisiones/1914','Decide en julio de 1914'],'29.09':['decisiones/1936','Decide si vender armas a la República'],'36.03':['decisiones/1962','Decide en la crisis de los misiles'],'19.01':['decisiones/1962','Decide en la crisis de los misiles'],'30.05':['decisiones/1977','Decide si legalizar el Partido Comunista']}
const deBloque={'37':'consejo-ue','34':'consejo-seguridad','32':'paises','05':'paises','18':'decisiones/1914'}
seccion('simuladores',{menu:'Simuladores',orden:46,votarUE,votarCS,votarTexto,correlacion,escala,variables,paisesLista:paises,retos,
  bloque:b=>deBloque[b.id]?`<p class="mas"><a href="#simuladores/${deBloque[b.id]}">Practica en los simuladores →</a></p>`:'',
  ficha:id=>enlaces[id]?`<p class="mas"><a href="#simuladores/${enlaces[id][0]}">${enlaces[id][1]} →</a></p>`:'',
  pintar(ruta=''){
    const [a,b]=String(ruta||'').split('/'),p=pestanas.find(([id])=>id===a)||pestanas[0]
    main.innerHTML=`<div class="laboratorio simuladores"><h1>Simuladores</h1><div class="crono-epocas" role="group" aria-label="Qué probar">${pestanas.map(([id,t])=>`<a class="suelto" href="#simuladores/${id}"${id===p[0]?' aria-current="page"':''}>${t}</a>`).join('')}</div><div id="sim"></div></div>`
    p[2](b)
  }})
