const capitales={ZWE:'Harare',ZMB:'Lusaka',YEM:'Saná',VNM:'Hanói',VEN:'Caracas',VAT:'Ciudad del Vaticano',VUT:'Port Vila',UZB:'Taskent',URY:'Montevideo',FSM:'Palikir',MHL:'Majuro',USA:'Washington D. C.',GBR:'Londres',ARE:'Abu Dabi',UKR:'Kiev',UGA:'Kampala',TKM:'Asjabad',TUR:'Ankara',TUN:'Túnez',TTO:'Puerto España',TON:'Nukualofa',TGO:'Lomé',TLS:'Dili',THA:'Bangkok',TZA:'Dodoma',TJK:'Dusambé',TWN:'Taipéi',SYR:'Damasco',CHE:'Berna',SWE:'Estocolmo',SWZ:'Mbabane',SUR:'Paramaribo',SDS:'Yuba',SDN:'Jartum',LKA:'Sri Jayawardenapura Kotte',ESP:'Madrid',KOR:'Seúl',ZAF:'Pretoria',SOM:'Mogadiscio',SLB:'Honiara',SVK:'Bratislava',SVN:'Liubliana',SGP:'Singapur',SLE:'Freetown',SYC:'Victoria',SRB:'Belgrado',SEN:'Dakar',SAU:'Riad',STP:'Santo Tomé',SMR:'San Marino',WSM:'Apia',VCT:'Kingstown',LCA:'Castries',KNA:'Basseterre',RWA:'Kigali',RUS:'Moscú',ROU:'Bucarest',QAT:'Doha',PRT:'Lisboa',POL:'Varsovia',PHL:'Manila',PER:'Lima',PRY:'Asunción',PNG:'Port Moresby',PAN:'Panamá',PLW:'Ngerulmud',PAK:'Islamabad',OMN:'Mascate',NOR:'Oslo',PRK:'Pionyang',NGA:'Abuya',NER:'Niamey',NIC:'Managua',NZL:'Wellington',NLD:'Ámsterdam',NPL:'Katmandú',NRU:'Yaren',NAM:'Windhoek',MOZ:'Maputo',MAR:'Rabat',MNE:'Podgorica',MNG:'Ulán Bator',MDA:'Chisináu',MCO:'Mónaco',MEX:'Ciudad de México',MUS:'Port Louis',MRT:'Nuakchot',MLT:'La Valeta',MLI:'Bamako',MDV:'Malé',MYS:'Kuala Lumpur',MWI:'Lilongüe',MDG:'Antananarivo',MKD:'Skopie',LUX:'Luxemburgo',LTU:'Vilna',LIE:'Vaduz',LBY:'Trípoli',LBR:'Monrovia',LSO:'Maseru',LBN:'Beirut',LVA:'Riga',LAO:'Vientián',KGZ:'Biskek',KWT:'Kuwait',KOS:'Pristina',KIR:'Tarawa',KEN:'Nairobi',KAZ:'Astaná',JOR:'Amán',JPN:'Tokio',JAM:'Kingston',ITA:'Roma',IRL:'Dublín',IRQ:'Bagdad',IRN:'Teherán',IDN:'Yakarta',IND:'Nueva Delhi',ISL:'Reikiavik',HUN:'Budapest',HND:'Tegucigalpa',HTI:'Puerto Príncipe',GUY:'Georgetown',GNB:'Bisáu',GIN:'Conakri',GTM:'Ciudad de Guatemala',GRD:'Saint George',GRC:'Atenas',GHA:'Acra',DEU:'Berlín',GEO:'Tiflis',GMB:'Banjul',GAB:'Libreville',FRA:'París',FIN:'Helsinki',FJI:'Suva',ETH:'Adís Abeba',EST:'Tallin',ERI:'Asmara',GNQ:'Ciudad de la Paz',SLV:'San Salvador',EGY:'El Cairo',ECU:'Quito',DOM:'Santo Domingo',DMA:'Roseau',DJI:'Yibuti',DNK:'Copenhague',CZE:'Praga',CYP:'Nicosia',CUB:'La Habana',HRV:'Zagreb',CIV:'Yamusukro',CRI:'San José',COD:'Kinsasa',COG:'Brazzaville',COM:'Moroni',COL:'Bogotá',CHN:'Pekín',CHL:'Santiago',TCD:'Yamena',CAF:'Bangui',CPV:'Praia',CAN:'Ottawa',CMR:'Yaundé',KHM:'Nom Pen',MMR:'Naipyidó',BDI:'Guitega',BFA:'Uagadugú',BGR:'Sofía',BRN:'Bandar Seri Begawan',BRA:'Brasilia',BWA:'Gaborone',BIH:'Sarajevo',BOL:'Sucre',BTN:'Timbu',BEN:'Porto Novo',BLZ:'Belmopán',BEL:'Bruselas',BLR:'Minsk',BRB:'Bridgetown',BGD:'Daca',BHR:'Manama',BHS:'Nasáu',AZE:'Bakú',AUT:'Viena',AUS:'Canberra',ARM:'Ereván',ARG:'Buenos Aires',ATG:'Saint John',AGO:'Luanda',AND:'Andorra la Vieja',DZA:'Argel',ALB:'Tirana',AFG:'Kabul',TUV:'Funafuti',ISR:'',PSX:''}
const continente=p=>({MUS:'Africa',SYC:'Africa',MDV:'Asia',CYP:'Europe'}[p[0]]||p[2]).replace(/^(North|South) America$/,'America')
const zonas=[['europa','Europe','Europa',[-24,34,50,71]],['africa','Africa','África',[-26,-36,60,38]],['asia','Asia','Asia',[26,-12,146,56]],['america','America','América',[-130,-56,-34,62]],['oceania','Oceania','Oceanía',[110,-48,184,16]]]
const desplazar=(a,dx,dy)=>[a[0]+dx*50,a[1]+dy*50,...a.slice(2)]
// Canarias se acerca a la Península dentro de un recuadro, como en muchos mapas.
const enCuadro=(nombre,anillos)=>['Santa Cruz de Tenerife','Las Palmas','Canarias'].includes(nombre)?anillos.map(a=>desplazar(a,5.2,7)):anillos
const cajaEspana=[-13.6,34.3,4.6,44]
const relieveEspana=[['Pirineos',.7,42.65],['Cordillera Cantábrica',-5,43.05],['Macizo Galaico',-7.7,42.5],['Montes de León',-6.4,42.35],['Montes Vascos',-2.5,43.05],['Sistema Ibérico',-1.7,40.9],['Sistema Central',-4.9,40.4],['Montes de Toledo',-4.5,39.5],['Sierra Morena',-5.2,38.2],['Cordillera Subbética',-3.2,37.75],['Cordillera Penibética',-3.2,37.05],['Cordillera Costero-Catalana',1.7,41.45],['Depresión del Ebro',-.6,41.65],['Depresión del Guadalquivir',-5.5,37.5],['Submeseta Norte',-4.8,41.7],['Submeseta Sur',-2.9,39.3]]
const relieveMundo=[['Himalaya',84,28.5],['Andes',-75,-11],['Montañas Rocosas',-113,46],['Apalaches',-80,38],['Alpes',9,46.4],['Urales',59.5,60],['Cáucaso',44,42.7],['Cordillera del Atlas',-4,32.3],['Gran Cordillera Divisoria',148.5,-32],['Drakensberg',29.2,-29.3],['Desierto del Sáhara',10,23],['Desierto de Gobi',104,43],['Desierto de Atacama',-69.3,-24],['Desierto del Kalahari',21.5,-23],['Cuenca del Amazonas',-62,-4],['Cuenca del Congo',22,0],['Llanura de Siberia Occidental',74,61],['Meseta del Tíbet',88,34],['Meseta del Decán',77,17]]
const estrechos=[['Estrecho de Gibraltar',-5.6,35.95],['Bósforo',29.05,41.1],['Canal de Suez',32.4,30.5],['Bab el-Mandeb',43.3,12.6],['Estrecho de Ormuz',56.4,26.5],['Estrecho de Malaca',100.8,3],['Canal de Panamá',-79.7,9.1],['Estrecho de Bering',-169,65.8],['Estrecho de Magallanes',-70.9,-53.5],['Canal de la Mancha',-1,50.2],['Estrecho de Taiwán',119.5,24.5],['Estrecho de la Sonda',105.8,-5.9]]
const fuera=new Set(['JEY','GGY','IMN','ABW','CUW','SXM','ALD','MAC','HKG','GRL','IOT','FLK','KAS','SOL','CYN','SAH'])
// Zonas con administración propia sin reconocimiento general: se juntan con el Estado del que la ONU las considera parte.
const unidos={SOM:'SOL',CYP:'CYN'}
const paisesDe=k=>capas.paises.filter(p=>continente(p)===k&&!/Dependency/.test(p[3])&&!fuera.has(p[0])).map(p=>unidos[p[0]]?[...p.slice(0,5),[...p[5],...capas.paises.find(x=>x[0]===unidos[p[0]])[5]]]:p)
const temas={}
const tema=(id,t)=>{temas[id]=t}
for(const [id,k,n,caja] of zonas){
  const fondo=()=>capas.paises.map(p=>({anillos:p[5],clase:'vecino'}))
  tema('paises-'+id,{grupo:'Países',nombre:n,caja,capa:'capa-paises',fondo,que:x=>x.nombre,elementos:()=>paisesDe(k).map(p=>({nombre:p[1],anillos:p[5]}))})
  tema('capitales-'+id,{grupo:'Capitales',nombre:n,caja,capa:'capa-paises',fondo,que:x=>x.capital,elementos:()=>paisesDe(k).filter(p=>capitales[p[0]]).map(p=>({nombre:p[1],capital:capitales[p[0]],anillos:p[5]}))})
}
const fondoEspana=()=>capas.espana.vecinos.map(a=>({anillos:a,clase:'vecino'}))
const deEspana={caja:cajaEspana,capa:'capa-espana',region:true,fondo:fondoEspana,que:x=>x.nombre}
tema('comunidades',{...deEspana,grupo:'España',nombre:'Comunidades y ciudades autónomas',cuadro:true,elementos:()=>capas.espana.comunidades.map(([n,a])=>({nombre:n,anillos:enCuadro(n,a)}))})
tema('provincias',{...deEspana,grupo:'España',nombre:'Provincias',cuadro:true,elementos:()=>capas.espana.provincias.filter(p=>!['Ceuta','Melilla'].includes(p[0])).map(([n,,a])=>({nombre:n,anillos:enCuadro(n,a)}))})
const peninsula=()=>[...fondoEspana(),...capas.espana.provincias.map(([n,,a])=>({anillos:enCuadro(n,a),clase:'suelo'}))]
tema('rios',{...deEspana,caja:[-9.6,35.8,3.6,43.9],grupo:'España',nombre:'Ríos',otra:'capa-rios',fondo:peninsula,elementos:()=>capas.rios.map(([n,l])=>({nombre:n,lineas:l}))})
tema('relieve-espana',{...deEspana,caja:[-9.6,35.8,3.6,43.9],grupo:'España',nombre:'Relieve',fondo:peninsula,elementos:()=>relieveEspana.map(([nombre,lon,lat])=>({nombre,lon,lat}))})
const fondoMundo=()=>capas.paises.map(p=>({anillos:p[5],clase:'suelo'}))
for(const [id,nombre,l] of [['relieve-mundo','Relieve',relieveMundo],['estrechos','Estrechos y canales',estrechos]])
  tema(id,{grupo:'Mundo',nombre,caja:[-180,-58,180,80],capa:'capa-paises',fondo:fondoMundo,que:x=>x.nombre,elementos:()=>l.map(([nombre,lon,lat])=>({nombre,lon,lat}))})
seccion('mapas',{menu:'Mapas mudos',orden:30,pintar(ruta){
  const [id,modo]=ruta.split('/')
  if(!Object.hasOwn(temas,id))return portadaMapas()
  const t=temas[id],faltan=[t.capa,t.otra].filter(Boolean)
  if(faltan.some(falta)){
    main.innerHTML='<p class="cargando" role="status">Cargando el mapa…</p>'
    const aqui=location.hash
    Promise.all(faltan.map(cargar)).then(()=>{if(location.hash===aqui)jugarMapa(id,modo)},()=>{if(location.hash===aqui)sinCarga()})
  }else jugarMapa(id,modo)
}})
function portadaMapas(){
  const marcas=leerSeccion('mapas')
  main.innerHTML=`<div class="mudos"><h1>Mapas mudos</h1><p>En <strong>Localiza</strong> lees un nombre y lo buscas en el mapa. En <strong>Nombra</strong> ves un lugar marcado y eliges su nombre entre cuatro; se puede hacer solo con el teclado. Lo que falles vuelve a salir.</p>
  ${[...Map.groupBy(Object.entries(temas),([,t])=>t.grupo)].map(([g,l])=>`<h2>${g}</h2><div class="mudos-lista">${l.map(([id,t])=>`<div class="mudo"><strong>${t.nombre}</strong><span><a href="#mapas/${id}/localiza">Localiza</a>${marca(marcas[id+'/localiza'])}</span><span><a href="#mapas/${id}/nombra">Nombra</a>${marca(marcas[id+'/nombra'])}</span></div>`).join('')}</div>`).join('')}
  <p class="pie">Países: los 193 miembros de la ONU, el Vaticano, Palestina, Kosovo y Taiwán. Los dos últimos no son miembros y solo los reconoce una parte de los Estados. El Sáhara Occidental aparece sin preguntarse porque su estatuto está pendiente. En capitales no se preguntan las de Israel y Palestina, que dependen de quién las reconozca. Guinea Ecuatorial cambió la suya de Malabo a Ciudad de la Paz en enero de 2026. De Sudáfrica se pregunta Pretoria y de Bolivia, Sucre. Somalilandia y el norte de Chipre van unidos a Somalia y Chipre. Mapas: Natural Earth.</p></div>`
}
const marca=m=>m?`<small>${m[0]} de ${m[1]} a la primera</small>`:''
function jugarMapa(id,modo){
  modo=modo==='nombra'?'nombra':'localiza'
  const t=temas[id],todos=t.elementos(),corta=todos.length>14
  main.innerHTML=`<div class="mudos"><a href="#mapas">← Mapas mudos</a><h1>${t.grupo} · ${t.nombre}</h1>
  <div class="actions"><a class="suelto" href="#mapas/${id}/${modo==='nombra'?'localiza':'nombra'}">Cambiar a ${modo==='nombra'?'Localiza':'Nombra'}</a>${corta?`<label><input type="checkbox" id="mu-todas"> Jugar con los ${todos.length}</label>`:''}<span id="mu-cuenta" class="pie"></span></div>
  <div id="mu-pregunta" role="status"></div><div id="mu-mapa"></div><div id="mu-opciones"></div></div>`
  let cola,actual,intentos,primeras,total,falladas,parado=0
  const m=crearMapa($('#mu-mapa'),{proy:t.region?proyRegion((t.caja[1]+t.caja[3])/2):proyDe(t),caja:t.caja,titulo:'Mapa mudo: '+t.nombre,razon:innerWidth<800?.95:.62,alPulsar(el){if(modo==='localiza')probar(+el.dataset.i)}})
  m.pintar('fondo',t.fondo(),{titulos:false})
  if(t.cuadro)m.pintar('cuadro',[{anillos:[[-670,1715,280,0,0,135,-280,0,0,-135]],clase:'cuadro'}],{titulos:false})
  const zonasEl=todos.map((x,i)=>({...x,i,clase:'zona'}))
  if(todos[0].lineas){
    m.pintar('lineas',zonasEl.map(x=>({anillos:x.lineas,i:x.i,clase:'rio'})),{linea:true,titulos:false})
    m.pintar('toque',zonasEl.map(x=>({anillos:x.lineas,i:x.i,clase:'toque'})),{linea:true,titulos:false})
  }else if(todos[0].anillos){
    const f=m.pintar('zonas',zonasEl,{titulos:false}),ancho=m.svg.viewBox.baseVal.width
    // Los lugares muy pequeños llevan un círculo para poder pulsarlos.
    m.marcar(f.filter(x=>Math.max(x.caja.x1-x.caja.x0,x.caja.y1-x.caja.y0)<ancho*.014).map(x=>{const [lon,lat]=inversa(m.proy,x.caja,t.caja);return {lon,lat,i:x.i,r:7,clase:'mini'}}))
  }else m.marcar(zonasEl.map(x=>({lon:x.lon,lat:x.lat,i:x.i,r:9,clase:'sitio'})))
  const elementos=i=>[...m.svg.querySelectorAll(`[data-i="${i}"]`)]
  const poner=(i,c)=>elementos(i).forEach(e=>e.classList.add(c)),quitar=c=>m.svg.querySelectorAll('.'+c).forEach(e=>e.classList.remove(c))
  function empezar(){
    clearTimeout(parado)
    for(const c of ['bien','mal','aqui'])quitar(c)
    cola=faBarajar(todos.map((_,i)=>i))
    if(corta&&!$('#mu-todas').checked)cola=cola.slice(0,12)
    total=cola.length;primeras=0;falladas=new Set();siguiente()
  }
  function siguiente(){
    quitar('mal');quitar('aqui')
    if(!cola.length)return fin()
    actual=cola[0];intentos=0
    $('#mu-cuenta').textContent=`Quedan ${cola.length}`
    if(modo==='localiza')$('#mu-pregunta').innerHTML=`<p>${t.grupo==='Capitales'?'¿Qué país tiene por capital':'Pulsa'} <strong>${faEscapar(t.que(todos[actual]))}</strong>${t.grupo==='Capitales'?'?':''}</p>`
    else{
      poner(actual,'aqui')
      $('#mu-pregunta').innerHTML=`<p>${t.grupo==='Capitales'?`¿Cuál es la capital de <strong>${faEscapar(todos[actual].nombre)}</strong>?`:'¿Qué lugar está marcado?'}</p>`
      const otras=faBarajar(todos.map((_,i)=>i).filter(i=>i!==actual)).slice(0,3)
      $('#mu-opciones').innerHTML=faBarajar([actual,...otras]).map(i=>`<button class="suelto" data-o="${i}">${faEscapar(t.que(todos[i]))}</button>`).join('')
      $('#mu-opciones').querySelectorAll('button').forEach(b=>b.onclick=()=>probar(+b.dataset.o,b))
    }
  }
  function probar(i,boton){
    if(parado||!cola.length)return
    if(i===actual){
      if(!intentos&&!falladas.has(actual))primeras++
      cola.shift()
      quitar('mal');quitar('aqui');poner(actual,'bien')
      const x=todos[actual]
      $('#mu-pregunta').innerHTML=`<p><span class="bien">✓ ${faEscapar(t.grupo==='Capitales'?`${x.capital}, capital de ${x.nombre}`:x.nombre)}.</span></p>`
      parado=setTimeout(()=>{parado=0;if($('#mu-mapa'))siguiente()},900)
      return
    }
    intentos++
    falladas.add(actual)
    if(boton){boton.disabled=true}else poner(i,'mal')
    const pista=intentos>=(boton?2:3)
    $('#mu-pregunta').innerHTML=`<p><span class="mal">${boton?'No es':'Eso es'} ${faEscapar(boton?t.que(todos[i]):todos[i].nombre)}.</span> ${pista&&!boton?'Está marcado en el mapa. Púlsalo para seguir: ':'Prueba otra vez: '}<strong>${faEscapar(boton?(t.grupo==='Capitales'?todos[actual].nombre:'lugar marcado'):t.que(todos[actual]))}</strong></p>`
    if(pista&&!boton)poner(actual,'aqui')
    if(intentos===1)cola.push(actual) // Vuelve a salir al final.
  }
  function fin(){
    const marcas=leerSeccion('mapas'),k=id+'/'+modo,antes=marcas[k]
    if(!antes||primeras/total>=antes[0]/antes[1]&&total>=antes[1]||total>antes[1]){marcas[k]=[primeras,total];guardarSeccion('mapas',marcas)}
    $('#mu-cuenta').textContent=''
    $('#mu-opciones').innerHTML=''
    $('#mu-pregunta').innerHTML=`<p><strong>${primeras} de ${total} a la primera.</strong> ${falladas.size?'Para repasar: '+[...falladas].map(i=>faEscapar(todos[i].nombre)).join(', ')+'.':'Sin fallos.'} <button class="btn">Otra ronda</button></p>`
    $('#mu-pregunta button').onclick=empezar
  }
  if($('#mu-todas'))$('#mu-todas').onchange=empezar
  const otra=cleanup
  cleanup=()=>{clearTimeout(parado);otra()}
  empezar()
}
// Los mapas de un continente se centran en él para que no salgan inclinados.
function proyDe(t){
  const [o,s,e,n]=t.caja
  if(e-o>300)return proyMundo
  const c=(o+e)/2,la=(s+n)/2*Math.PI/180,r=Math.PI/180
  // Acimutal equivalente de Lambert.
  return (lon,lat)=>{
    let d=lon-c;if(d>180)d-=360;if(d<-180)d+=360
    const p=lat*r,l=d*r,cc=Math.sin(la)*Math.sin(p)+Math.cos(la)*Math.cos(p)*Math.cos(l),k=Math.sqrt(2/Math.max(.02,1+cc))*300
    return [k*Math.cos(p)*Math.sin(l),-k*(Math.cos(la)*Math.sin(p)-Math.sin(la)*Math.cos(p)*Math.cos(l))]
  }
}
// Busca las coordenadas de un punto del dibujo. Basta con acercarse: solo sirve para colocar círculos.
function inversa(proy,{x,y},[o,s,e,n]){
  let lon=(o+e)/2,lat=(s+n)/2
  for(let i=0;i<30;i++){
    const [X,Y]=proy(lon,lat),h=.01,[Xa,Ya]=proy(lon+h,lat),[Xb,Yb]=proy(lon,lat+h)
    const a=(Xa-X)/h,b=(Xb-X)/h,c=(Ya-Y)/h,d=(Yb-Y)/h,det=a*d-b*c||1e-9
    lon+=Math.max(-20,Math.min(20,(d*(x-X)-b*(y-Y))/det));lat+=Math.max(-20,Math.min(20,(a*(y-Y)-c*(x-X))/det))
  }
  return [lon,lat]
}
