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
const paises=['alemania','francia','reino-unido','italia','polonia','estados-unidos','china','india','brasil','japon']
// Reglas que se pueden probar en cada país. La primera es la real. Cada una devuelve escaños en el orden de nacional.p.
const sinOtros=(p,v)=>v.map((x,i)=>/^otros/.test(p[i])?0:x)
const suma=l=>l.reduce((a,b)=>a+b,0)
const reglas={
  alemania(d){
    const {p,votos,distritos}=d.nacional,total=suma(votos),v=sinOtros(p,votos)
    // La lista de la minoría danesa está exenta de la barrera.
    const con=(b,m='sainte')=>repartir(v.map((x,i)=>x*100>=b*total||distritos[i]>=3||p[i]==='ssw'?x:0),630,m).escanos
    return [['Ley actual: proporcional con barrera del 5 %',()=>con(5)],['Barrera del 3 %',()=>con(3),'BSW y los liberales entran. La mayoría de CDU, CSU y SPD desaparece.'],['Sin barrera',()=>{const e=repartir([...v.slice(0,-1),...d.pequenos],630,'sainte').escanos,k=v.length-1;return [...e.slice(0,k),suma(e.slice(k))]},'Hasta partidos con menos del 0,2 % de los votos tendrían representación. «Otros» suma los escaños de todos ellos.'],['D’Hondt con barrera del 5 %',()=>con(5,'dhondt')],['Solo los 299 distritos, como en el Reino Unido',()=>distritos,'Cuenta a todos los que quedaron primeros, también a los 23 que con la ley actual se quedaron sin escaño.']]
  },
  francia(d){
    const {p,votos,escanos}=d.nacional,v=sinOtros(p,votos),t=suma(votos)
    return [['Resultado real, a dos vueltas',()=>escanos],['Proporcional nacional con barrera del 5 %',()=>repartir(v,577,'dhondt',5,t).escanos,'Los bloques pequeños no entran. Ninguno de los grandes se acerca a la mayoría.'],['Proporcional nacional sin barrera',()=>repartir(v,577,'dhondt').escanos]]
  },
  'reino-unido'(d,r){
    const {p,votos,escanos}=d.nacional,[e,v]=r.mapas
    return [['Resultado real: gana el primero de cada distrito',()=>escanos],['Proporcional en todo el país',()=>repartir(sinOtros(p,votos),650,'dhondt').escanos,'Ningún partido tendría mayoría. Reform UK pasaría de 5 escaños a casi cien.'],
      ['Proporcional en cada nación o región',()=>Object.entries(v.d).map(([n,x])=>repartir(sinOtros(p,x),suma(e.d[n]),'dhondt').escanos).reduce((a,b)=>a.map((y,i)=>y+b[i])),'Se parece a repartir por provincias en España, con circunscripciones mucho mayores.']]
  },
  italia(d){
    const {votos,escanos}=d.nacional,v=votos.slice(0,4),pro=(l,n)=>repartir(l,n,'hare').escanos
    return [['Resultado real de 2022',()=>escanos],['Proporcional con barrera del 3 %',()=>[...pro(v,400),0],'La derecha necesitaría un socio.'],
      ['Ley de 2026: proporcional con prima',()=>{const base=pro(v,330),g=v.indexOf(Math.max(...v));if(v[g]/suma(votos)<.42)return [...pro(v,400),0];const gana=Math.min(220,base[g]+70),resto=pro(v.map((x,i)=>i===g?0:x),400-gana);resto[g]=gana;return [...resto,0]},'La derecha superó el 42 %, así que habría recibido la prima y habría chocado con el tope de 220.']]
  },
  polonia(d,r){
    const {p,votos}=d.nacional,t=suma(votos),pasa=(i,b)=>votos[i]*100>=(p[i]==='td'&&b?Math.max(b,8):b)*t
    const con=(m,b)=>r.distritos.map(([,n,v])=>repartir(sinOtros(p,v).map((x,i)=>pasa(i,b)?x:0),n,m).escanos).reduce((a,b)=>a.map((y,i)=>y+b[i]))
    return [['Ley actual: D’Hondt en 41 distritos',()=>con('dhondt',5)],['Sainte-Laguë en 41 distritos',()=>con('sainte',5),'Ayuda a los medianos a costa de los dos grandes.'],['D’Hondt sin barrera nacional',()=>con('dhondt',0),'No cambia nada: con distritos de 7 a 20 escaños, los partidos con menos del 2 % ya se quedaban fuera.'],['Un solo distrito para todo el país',()=>repartir(sinOtros(p,votos).map((x,i)=>pasa(i,5)?x:0),460,'dhondt').escanos]]
  },
  'estados-unidos'(d,r){
    const e=r.electorales,v=r.mapas[0].d,total=k=>suma(e[k]),gana=x=>x[0]>x[1]?0:1
    const junta=f=>Object.keys(v).map(f).reduce((a,b)=>a.map((y,i)=>y+b[i]))
    return [['Regla real',()=>[...junta(k=>e[k]),0]],['Todos los estados en bloque, también Maine y Nebraska',()=>junta(k=>{const x=[0,0,0];x[gana(v[k])]=total(k);return x}),'El total no cambia: Trump pierde el voto que ganó en Maine y suma el que perdió en Nebraska.'],
      ['Reparto proporcional en cada estado',()=>junta(k=>repartir([...v[k].slice(0,2),0],total(k),'hare').escanos),'Solo entre los dos primeros. El resultado se acerca mucho al voto popular.'],['Reparto proporcional en todo el país',()=>repartir([...d.nacional.votos.slice(0,2),0],538,'hare').escanos,'Entre los dos primeros. Un colegio electoral así sería casi lo mismo que contar votos.']]
  },
  india(d){
    const {votos,escanos}=d.nacional
    return [['Resultado real: gana el primero de cada distrito',()=>escanos],['Proporcional en todo el país',()=>repartir(votos,543,'dhondt').escanos,'La alianza de Modi perdería la mayoría absoluta.']]
  },
  japon(d,r){
    const {p,votos,escanos,distritos}=d.nacional,b=r.bloques
    return [['Resultado real: distritos y listas',()=>escanos],['Si el PLD hubiera tenido bastantes nombres',()=>b.map(([,n,v])=>[...repartir(v,n,'dhondt').escanos,0]).reduce((a,x)=>a.map((y,i)=>y+x[i])).map((x,i)=>x+distritos[i]),'Los distritos no cambian. Se reparten de nuevo los 176 escaños de lista.'],['Todo proporcional en el país',()=>repartir(sinOtros(p,votos),465,'dhondt').escanos,'El PLD sería el primero, pero necesitaría socios.'],['Solo los 289 distritos',()=>distritos]]
  }
}
const reglasDe=id=>reglas[id]?.(datos[id],datos['r-'+id])||[]
seccion('electoral',{menu:'Elecciones',orden:40,repartir,desproporcion,espana,reglasDe,paises,
  bloque:b=>['33','40'].includes(b.id)?'<p class="mas"><a href="#electoral">Practica con la calculadora electoral →</a></p>':['41','42'].includes(b.id)?`<p class="mas"><a href="#electoral/${b.id==='41'?'alemania':'estados-unidos'}">Mapas de resultados y calculadora de cada país →</a></p>`:'',
  ficha:id=>{const p=paises.find(x=>datos[x].ficha===id);return p?`<p class="mas"><a href="#electoral/${p}">${p==='china'?'Mapa y pasos: '+datos[p].titulo.toLowerCase().replace('china','China'):'Mapa de resultados y otras reglas: '+datos[p].pais} →</a></p>`:''},
  pintar(ruta){
    const pais=paises.includes(ruta)?ruta:'',cual=pestanas.some(([id])=>id===ruta)?ruta:'provincia'
    main.innerHTML=`<div class="electoral"><h1>Elecciones</h1><nav class="crono-epocas" aria-label="País"><a class="suelto" href="#electoral"${pais?'':' aria-current="page"'}>España</a>${paises.map(p=>`<a class="suelto" href="#electoral/${p}"${p===pais?' aria-current="page"':''}>${datos[p].pais}</a>`).join('')}</nav>
    ${pais?'':`<h2>España: calculadora electoral</h2><div class="crono-epocas" role="group" aria-label="Qué calcular">${pestanas.map(([id,t])=>`<a class="suelto" href="#electoral/${id}"${id===cual?' aria-current="page"':''}>${t}</a>`).join('')}</div>`}<div id="el"></div></div>`
    if(pais)pintarPais(pais)
    else ({provincia:pintarProvincia,espana:pintarEspana,mayorias:pintarMayorias})[cual]()
  }})
const pct=x=>x.toLocaleString('es-ES',{minimumFractionDigits:1,maximumFractionDigits:1})+' %'
function pintarPais(id){
  const d=datos[id],r=datos['r-'+id],n=d.nacional,lr=reglasDe(id)
  $('#el').innerHTML=`<h2>${d.titulo}</h2><p class="pie">${d.fecha}</p><p>${d.resumen}</p>
  <ol class="el-pasos">${d.pasos.map(([t,x])=>`<li><strong>${t}.</strong> ${x}</li>`).join('')}</ol>
  <div class="actions"><a class="suelto" href="#${d.ficha}">Leer la ficha</a><a class="suelto" href="#mapas/${d.mudo}/estudia">Aprender el mapa</a></div>
  <h2>${id==='china'?'Territorios que envían diputados':'El mapa del voto'}</h2>
  ${r&&r.mapas.length>1?`<div class="crono-epocas" role="group" aria-label="Qué mapa">${r.mapas.map((m,i)=>`<button class="suelto" data-m="${i}">${m.nombre}</button>`).join('')}</div>`:''}
  <p>${r?`El color es el de quien quedó primero en cada ${d.territorio}. Cuanto más intenso, mayor es su parte.`:'Las provincias, las regiones autónomas y los municipios centrales eligen a sus diputados nacionales en sus asambleas. Hong Kong y Macao tienen un procedimiento propio.'} Toca un lugar o elígelo en la lista.</p>
  <label class="el-lugar">Lugar <select id="pa-lugar"></select></label><div id="pa-mapa"></div><div id="pa-leyenda"></div><div id="pa-detalle" role="status"></div>
  ${lr.length?`<h2>¿Y con otra regla?</h2><p>Los mismos votos, contados de otra manera. Es un ejercicio: con otra ley los partidos y los votantes también cambiarían.</p><label class="el-lugar">Regla <select id="pa-regla">${lr.map(([t],i)=>`<option value="${i}">${t}</option>`).join('')}</select></label><div id="pa-res"></div>`:''}
  ${id==='brasil'?'<h2>¿Y con otra regla?</h2><div id="pa-br"></div>':''}${id==='estados-unidos'?'<h2>¿Cuántos estados tendrían que cambiar?</h2><div id="pa-bisagra"></div>':''}
  ${d.mayoria?`<h2>Busca una mayoría</h2><div id="pa-may"></div>`:''}
  <p class="pie">${d.nota} Fuentes: ${d.fuentes.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t} ↗</a>`).join(', ')} (CC BY-SA 4.0). Mapa: Natural Earth.</p>`
  const capa='capa-div-'+d.capa,otras=[capa,'capa-paises']
  const mapa=()=>{if($('#pa-mapa'))mapaPais(id)}
  if(otras.some(falta)){
    const aqui=location.hash
    $('#pa-mapa').innerHTML='<p class="cargando" role="status">Cargando el mapa…</p>'
    Promise.all(otras.map(cargar)).then(()=>{if(location.hash===aqui)mapa()},()=>{if(location.hash===aqui)$('#pa-mapa').innerHTML='<p>No se ha podido descargar el mapa. Comprueba la conexión y recarga la página.</p>'})
  }else mapa()
  if(lr.length){
    const ver=()=>{
      const real=lr[0][1](),e=lr[+$('#pa-regla').value][1](),nota=lr[+$('#pa-regla').value][2],vt=suma(n.votos)
      $('#pa-res').innerHTML=`${nota?`<p>${nota}</p>`:''}<p role="status">Desproporción (índice de Gallagher): <strong>${n1(desproporcion(n.votos,e,vt))}</strong>. Con la regla real es ${n1(desproporcion(n.votos,real,vt))}.${d.mayoria&&suma(e)?` La mayoría absoluta está en ${Math.floor(suma(e)/2)+1} de ${suma(e)}.`:''}${id==='estados-unidos'?' Hacen falta 270.':''}</p>`+tablaEscanos(d,n.p.map((k,i)=>({k,v:n.votos[i]/vt*100,e:e[i],a:real[i]})).filter(x=>x.e||x.a||x.v>=1),suma(e)===suma(real))
    }
    $('#pa-regla').oninput=ver;ver()
  }
  if(id==='brasil')reglasBrasil(d,r)
  if(id==='estados-unidos')bisagra(d,r)
  if(d.mayoria)mayoriaDe($('#pa-may'),n.p.map((k,i)=>({n:d.partidos[k][0],c:d.partidos[k][1],e:n.escanos[i]})).filter(x=>x.e).sort((a,b)=>b.e-a.e),d.mayoria)
}
const tablaEscanos=(d,l,comparar)=>{
  const max=Math.max(...l.map(x=>x.e),1)
  return `<div class="ancho"><table class="el-esp"><thead><tr><th>Candidatura</th><th>% de votos</th><th>${d.que?d.que[0].toUpperCase()+d.que.slice(1):'Escaños'}</th>${comparar?'<th>Cambio</th>':''}</tr></thead><tbody>${[...l].sort((a,b)=>b.e-a.e||b.v-a.v).map(x=>`<tr><td>${d.partidos[x.k][0]}</td><td>${n1(x.v)}</td><td><span class="barra" style="width:${(x.e/max*55).toFixed(1)}%;background:${d.partidos[x.k][1]}"></span> <strong>${x.e}</strong></td>${comparar?`<td>${x.e===x.a?'=':(x.e>x.a?'+':'−')+Math.abs(x.e-x.a)}</td>`:''}</tr>`).join('')}</tbody></table></div>`
}
// Quién gana en un territorio: índice del primero, o -1 si hay empate.
const primero=v=>{const x=Math.max(...v);return v.filter(y=>y===x).length>1?-1:v.indexOf(x)}
function mapaPais(id){
  const d=datos[id],r=datos['r-'+id],{e,cuadros}=capas['div-'+d.capa]
  const caja=cajasPais[id],m=crearMapa($('#pa-mapa'),{proy:id==='china'?proyChina:proyRegion((caja[1]+caja[3])/2),caja,titulo:d.titulo,razon:razonesPais[id]||(innerWidth<800?.95:.62),alPulsar:el=>elegir(+el.dataset.i)})
  const x0=caja[0]-12,x1=caja[2]+12,y0=caja[1]-12,y1=caja[3]+12
  m.pintar('fondo',capas.paises.filter(p=>p[0]!==codigosPais[id]&&!(id==='china'&&['HKG','MAC'].includes(p[0]))).map(p=>({anillos:p[5].filter(a=>{let x=0,y=0,a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(let i=0;i<a.length;i+=2){x+=a[i]/50;y+=a[i+1]/50;a0=Math.min(a0,x);a1=Math.max(a1,x);b0=Math.min(b0,y);b1=Math.max(b1,y)}return a1>=x0&&a0<=x1&&b1>=y0&&b0<=y1}),clase:'vecino'})),{titulos:false})
  m.pintar('cuadro',cuadros.map(a=>({anillos:[a],clase:'cuadro lleno'})),{titulos:false})
  const f=m.pintar('zonas',e.map(([nombre,,,anillos],i)=>({nombre,anillos,i,clase:'zona'})))
  // Los lugares muy pequeños llevan un círculo para poder pulsarlos.
  const ancho=m.svg.viewBox.baseVal.width,chicos=f.filter(x=>Math.max(x.caja.x1-x.caja.x0,x.caja.y1-x.caja.y0)<ancho*.014)
  const g=maSvg('g',{class:'g-puntos'});m.svg.append(g)
  for(const x of chicos)g.append(maSvg('circle',{cx:x.caja.x,cy:x.caja.y,r:ancho*.011,class:'el-mini','data-i':x.i}))
  const lista=$('#pa-lugar')
  lista.innerHTML='<option value="">Elige uno</option>'+e.map(([n],i)=>`<option value="${i}">${faEscapar(n)}</option>`).join('')
  lista.oninput=()=>lista.value===''?0:elegir(+lista.value)
  let actual=-1,mapa=r?.mapas[0]
  const botones=[...main.querySelectorAll('[data-m]')]
  botones.forEach(b=>b.onclick=()=>{mapa=r.mapas[+b.dataset.m];colorear()})
  function colorear(){
    botones.forEach(b=>b.setAttribute('aria-pressed',r.mapas[+b.dataset.m]===mapa))
    const tipos={'Provincia':'#4a90d0','Región autónoma':'#e8942a','Municipio central':'#c9332d','Región administrativa especial':'#8a6fb0'},cuenta=new Map()
    e.forEach(([n,,zona],i)=>{
      let color,op=.85,k
      if(mapa){
        const v=mapa.d[n],g=primero(v),s=suma(v);k=g<0?'Empate':d.partidos[mapa.p[g]][0];color=g<0?'#a9b3bb':d.partidos[mapa.p[g]][1]
        op=g<0?.6:Math.min(1,.3+v[g]/s*.95)
      }else{k=zona;color=tipos[zona]}
      cuenta.set(k,[(cuenta.get(k)?.[0]||0)+1,color])
      m.svg.querySelectorAll(`[data-i="${i}"]`).forEach(x=>{x.style.fill=color;x.style.fillOpacity=op})
    })
    $('#pa-leyenda').innerHTML=`<ul class="el-leyenda">${[...cuenta].sort((a,b)=>b[1][0]-a[1][0]).map(([k,[c,color]])=>`<li><i style="background:${color}"></i>${k}: ${mapa?'primero en ':''}${c}</li>`).join('')}</ul>`
    if(actual>=0)elegir(actual)
  }
  function elegir(i){
    actual=i;lista.value=i
    m.svg.querySelectorAll('.elegido').forEach(x=>x.classList.remove('elegido'))
    m.svg.querySelectorAll(`[data-i="${i}"]`).forEach(x=>{x.classList.add('elegido');if(x.tagName==='path')x.parentNode.append(x)})
    const [n,cap,zona]=e[i]
    if(!mapa){$('#pa-detalle').innerHTML=`<h3>${faEscapar(n)}</h3><p>${zona}${cap?`. Capital: ${faEscapar(cap)}`:''}.</p>`;return}
    const v=mapa.d[n],s=suma(v),filas=v.map((x,j)=>[x,mapa.p[j]]).filter(([x])=>x>0).sort((a,b)=>b[0]-a[0]),max=filas[0][0]
    const ev=r.electorales?.[n]
    $('#pa-detalle').innerHTML=`<h3>${faEscapar(n)}</h3>${ev?`<p>${suma(ev)} votos electorales: ${[ev[0]?`${ev[0]} para Trump`:'',ev[1]?`${ev[1]} para Harris`:''].filter(Boolean).join(' y ')}.</p>`:''}<div class="ancho"><table class="el-esp"><tbody>${filas.map(([x,k])=>`<tr><td>${d.partidos[k][0]}</td><td>${mapa.u==='escaños'?'':pct(x/s*100)}</td><td><span class="barra" style="width:${(x/max*55).toFixed(1)}%;background:${d.partidos[k][1]}"></span> <strong>${mapa.u==='%'?'':n0(x)}</strong></td></tr>`).join('')}</tbody></table></div>`
  }
  colorear()
}
const cajasPais={alemania:[5.6,47.1,15.4,55.2],francia:[-9.9,41.2,10.2,51.3],'reino-unido':[-9.2,49.7,2.4,61],italia:[6.3,36.2,18.8,47.3],polonia:[13.8,48.8,24.4,55],'estados-unidos':[-127.2,22.4,-62.5,50],china:[73,16.8,136,54],india:[67.5,6.3,97.8,37.3],brasil:[-74.5,-34.2,-34,5.6],japon:[128.6,30,146.4,46]}
const codigosPais={alemania:'DEU',francia:'FRA','reino-unido':'GBR',italia:'ITA',polonia:'POL','estados-unidos':'USA',china:'CHN',india:'IND',brasil:'BRA',japon:'JPN'}
const razonesPais={'reino-unido':1.15,alemania:.95,italia:.95,india:.95,brasil:.95,japon:.95,'estados-unidos':.6,china:.72}
// Acimutal equivalente de Lambert centrada en China.
const proyChina=(lon,lat)=>{const r=Math.PI/180,la=35.4*r,p=lat*r,l=(lon-104.5)*r,k=Math.sqrt(2/(1+Math.sin(la)*Math.sin(p)+Math.cos(la)*Math.cos(p)*Math.cos(l)))*300;return [k*Math.cos(p)*Math.sin(l),-k*(Math.cos(la)*Math.sin(p)-Math.sin(la)*Math.cos(p)*Math.cos(l))]}
function reglasBrasil(d,r){
  const [dos,una,dip]=r.mapas,{exterior}=r,junta=(m,x)=>m.p.map((_,i)=>suma(Object.values(m.d).map(v=>v[i]))+x[i])
  const v2=junta(dos,exterior[0]),v1=junta(una,exterior[1]),ce=[0,0]
  for(const [n,v] of Object.entries(dos.d))ce[primero(v)]+=suma(dip.d[n])+3
  const fila=(t,l,x)=>`<tr><td>${t}</td><td>${l}</td><td>${x}</td></tr>`,p=(v,i)=>pct(v[i]/suma(v)*100)
  $('#pa-br').innerHTML=`<p>La presidencia de 2026 depende de la regla. Los votos de cada vuelta son los reales.</p><div class="ancho"><table class="el-esp"><thead><tr><th>Regla</th><th>Gana</th><th>Resultado</th></tr></thead><tbody>${fila('Ley actual, a dos vueltas','<strong>Lula</strong>',`${p(v2,0)} frente a ${p(v2,1)}`)}${fila('Una sola vuelta, gana el primero','<strong>Flávio Bolsonaro</strong>',`${p(v1,0)} frente a ${p(v1,1)}`)}${fila('Colegio electoral como en Estados Unidos',`<strong>${ce[0]===ce[1]?'Empate':ce[0]>ce[1]?'Lula':'Flávio Bolsonaro'}</strong>`,`${ce[0]} votos electorales para Lula y ${ce[1]} para Bolsonaro`)}</tbody></table></div>`
}
function bisagra(d,r){
  const siete=['Pensilvania','Georgia','Carolina del Norte','Míchigan','Arizona','Wisconsin','Nevada'],v=r.mapas[0].d,e=r.electorales
  $('#pa-bisagra').innerHTML=`<p>Trump ganó los siete estados bisagra. Pasa alguno a Harris y mira el recuento.</p><fieldset class="el-grupos"><legend>Pasar a Harris</legend>${siete.map((n,i)=>`<label><input type="checkbox" data-b="${i}"> ${n} <b>${suma(e[n])}</b></label>`).join('')}</fieldset><p id="pa-bis" role="status"></p>`
  const ver=()=>{
    const si=[...main.querySelectorAll('[data-b]:checked')].map(x=>siete[x.dataset.b]),m=suma(si.map(n=>suma(e[n]))),h=226+m
    $('#pa-bis').innerHTML=`<strong>Trump ${312-m}, Harris ${h}.</strong> ${h>=270?'Harris ganaría la presidencia':h===269?'Empate: decidiría la Cámara de Representantes':'Trump seguiría ganando'}.${si.length?` La ventaja de Trump en ${si.length===1?'ese estado':'esos estados'} fue de ${n0(suma(si.map(n=>v[n][0]-v[n][1])))} votos en total. Bastaría con que cambiara de opinión algo más de la mitad de esa cifra, bien repartida.`:''}`
  }
  $('#pa-bisagra .el-grupos').onchange=ver;ver()
}
// Sumas de escaños. Sirve para cualquier cámara.
function mayoriaDe(host,l,{camara,minimo,nota}){
  const total=suma(l.map(x=>x.e))
  host.innerHTML=`<p>Marca grupos y suma escaños en ${camara}. La mayoría absoluta es ${minimo} de ${total}. ${nota||''} Es aritmética: no dice si querrían pactar.</p>
  <fieldset class="el-grupos"><legend>Grupos</legend>${l.map((x,i)=>`<label><input type="checkbox" data-g="${i}"> ${x.n} <b>${x.e}</b></label>`).join('')}</fieldset>
  <div class="el-suma" aria-hidden="true"><div></div><i style="left:${minimo/total*100}%"></i></div><p role="status"></p>`
  const ver=()=>{
    const si=[...host.querySelectorAll('[data-g]:checked')].map(x=>l[x.dataset.g]),t=suma(si.map(x=>x.e)),sobran=t>=minimo?si.filter(x=>t-x.e>=minimo):[]
    host.querySelector('.el-suma div').innerHTML=si.map(x=>`<span style="width:${x.e/total*100}%;background:${x.c}"></span>`).join('')
    host.querySelector('[role=status]').innerHTML=!t?'Todavía no has marcado ninguno.':`<strong>${t} escaños.</strong> ${t>=minimo?`Hay mayoría absoluta, con ${t-minimo} de margen. ${sobran.length?`Podría prescindir de ${sobran.length===1?sobran[0].n:'cualquiera de estos por separado: '+sobran.map(x=>x.n).join(', ')}.`:'Todos son imprescindibles.'}`:`Faltan ${minimo-t}.`}`
  }
  host.querySelector('.el-grupos').onchange=ver;ver()
}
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
