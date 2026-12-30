// Laboratorio: población, climogramas y proyecciones cartográficas. Los cálculos son funciones puras y los prueba comprobar.mjs.
const n0=x=>Math.round(x).toLocaleString('es-ES',{useGrouping:'always'}),n1=x=>x.toLocaleString('es-ES',{minimumFractionDigits:1,maximumFractionDigits:1})
const suma=a=>a.reduce((t,x)=>t+x,0)
const linea=(x1,y1,x2,y2,c)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`
const texto=(x,y,t,c='',ancla='middle')=>`<text x="${x}" y="${y}" class="${c}" text-anchor="${ancla}">${t}</text>`

// ---------- Población ----------
// Grupos de cinco años; el último es 80 y más. Mortalidad de Gompertz ajustada a la esperanza de vida pedida.
function tablaVida(e0){
  const vivos=a=>{const s=x=>Math.exp(-a/.1*(Math.exp(.1*x)-1))*(1-inf);return s}
  const inf=e0>75?.004:Math.min(.09,.004+(75-e0)*.0028)
  const esperanza=a=>{let t=0;const s=vivos(a);for(let x=0;x<115;x++)t+=(s(x)+s(x+1))/2;return t}
  let lo=1e-7,hi=.02
  for(let i=0;i<60;i++){const m=Math.sqrt(lo*hi);if(esperanza(m)>e0)lo=m;else hi=m}
  const s=vivos(Math.sqrt(lo*hi)),L=Array.from({length:24},(_,g)=>{let t=0;for(let x=0;x<5;x++)t+=(s(g*5+x)+s(g*5+x+1))/2;return t})
  const abiertos=suma(L.slice(16))
  // pasa[g]: parte del grupo g que sigue viva cinco años después y está en el grupo siguiente (o sigue en 80 y más).
  const pasa=Array.from({length:17},(_,g)=>g<15?L[g+1]/L[g]:g===15?abiertos&&L[16]/L[15]:(abiertos-L[16])/abiertos)
  return {pasa,nacer:L[0]/5,e0:esperanza(Math.sqrt(lo*hi))}
}
const calendario=[.03,.13,.24,.30,.21,.08,.01] // Reparto de los nacimientos entre los 15 y los 49 años de la madre.
const llegadas=[.05,.05,.05,.1,.17,.18,.14,.1,.06,.04,.025,.015,.01,.005,.003,.001,.001]
// Avanza un paso de cinco años. Todo en miles.
function paso({h,m},{hijos,vida,saldo}){
  const th=tablaVida(vida-2.5),tm=tablaVida(vida+2.5)
  const vive=(p,t)=>p.map((_,g)=>g===0?0:g<16?p[g-1]*t.pasa[g-1]:p[15]*t.pasa[15]+p[16]*t.pasa[16])
  const H=vive(h,th),M=vive(m,tm)
  const reparto=suma(llegadas)
  for(let g=0;g<17;g++){H[g]=Math.max(0,H[g]+saldo*2.5*llegadas[g]/reparto);M[g]=Math.max(0,M[g]+saldo*2.5*llegadas[g]/reparto)}
  let nacen=0
  calendario.forEach((c,i)=>{const g=i+3;nacen+=hijos*c/5*(m[g]+M[g])/2*5})
  H[0]+=nacen*105/205*th.nacer;M[0]+=nacen*100/205*tm.nacer
  return {h:H,m:M,nacen}
}
function proyectar(inicio,ajustes,pasos){
  const s=[inicio]
  for(let i=0;i<pasos;i++)s.push(paso(s.at(-1),ajustes))
  return s
}
function medidas({h,m}){
  const t=h.map((x,i)=>x+m[i]),total=suma(t),jovenes=suma(t.slice(0,3)),mayores=suma(t.slice(13)),activos=total-jovenes-mayores
  let mitad=total/2,g=0;while(mitad>t[g]&&g<16)mitad-=t[g++]
  return {total,jovenes:jovenes/total*100,mayores:mayores/total*100,porMayor:activos/mayores,mediana:g*5+mitad/t[g]*5}
}
const grupo=g=>g===16?'80 y más':`${g*5}-${g*5+4}`
function piramide({h,m},max){
  const w=640,al=20,x=v=>v/max*270
  const filas=h.map((v,g)=>{const y=(16-g)*al+30,a=x(v),b=x(m[g])
    return `<g class="fila"><title>${grupo(g)}: ${n0(v*1000)} hombres y ${n0(m[g]*1000)} mujeres</title><rect x="0" y="${y}" width="${w}" height="${al}" class="toca"/><rect x="${290-a}" y="${y+1}" width="${a}" height="${al-2}" rx="2" class="azul"/><rect x="350" y="${y+1}" width="${b}" height="${al-2}" rx="2" class="rojo"/>${texto(320,y+14,g===16?'80+':grupo(g))}</g>`}).join('')
  const eje=[.5,1].map(k=>{const v=max*k,t=v>=1000?n1(v/1000)+' M':n0(v)+' mil';return linea(290-x(v),30,290-x(v),372,'rejilla')+linea(350+x(v),30,350+x(v),372,'rejilla')+texto(290-x(v),390,t,'eje',k===1?'start':'middle')+texto(350+x(v),390,t,'eje',k===1?'end':'middle')}).join('')
  return `<svg viewBox="0 0 640 398" role="img" aria-label="Pirámide de población por edad y sexo">${eje}${texto(155,18,'Hombres','cab')}${texto(485,18,'Mujeres','cab')}${filas}</svg>`
}
function pintarPoblacion(){
  const {paises}=datos.poblacion
  $('#lab').innerHTML=`<p>Elige un país y cambia tres cosas: cuántos hijos se tienen, cuánto se vive y cuánta gente llega o se va. La pirámide se recalcula de cinco en cinco años.</p>
  <div class="lab-mando"><label>País <select id="po-p">${paises.map(([n,a],i)=>`<option value="${i}">${n}, ${a}</option>`).join('')}</select></label>
  <label>Hijos por mujer: <output id="po-ho"></output><input id="po-h" type="range" min="0.6" max="7" step="0.1"></label>
  <label>Esperanza de vida: <output id="po-vo"></output><input id="po-v" type="range" min="50" max="92" step="1"></label>
  <label>Saldo migratorio al año: <output id="po-so"></output><input id="po-s" type="range"></label>
  <label class="ancha">Año: <output id="po-ao"></output><input id="po-a" type="range" min="0" max="10" step="1" value="0"></label></div>
  <div class="actions"><button class="suelto" id="po-otra">Volver a los valores de partida</button></div>
  <div class="lab-dos"><div id="po-pir" class="grafico"></div><div id="po-dat" role="status"></div></div>
  <p class="pie">Es un modelo sencillo para entender mecanismos, no una previsión oficial. Mantiene los valores que elijas durante todo el periodo y usa una mortalidad y un calendario de nacimientos teóricos. Datos de partida: tablas de <a href="https://en.wikipedia.org/wiki/Demographics_of_Spain" target="_blank" rel="noopener noreferrer">Wikipedia en inglés ↗</a> (CC BY-SA 4.0), que citan a los institutos de estadística y a la ONU. En Nigeria la fuente no separa por sexo.</p>`
  let p,tope
  const cargar=()=>{
    p=paises[$('#po-p').value];tope=suma(p[2].concat(p[3]))
    const lim=Math.max(100,Math.round(tope*.015/50)*50);Object.assign($('#po-s'),{min:-lim,max:lim,step:lim>1000?50:10})
    $('#po-h').value=p[4];$('#po-v').value=p[5];$('#po-s').value=p[6];$('#po-a').value=0;calcular()
  }
  const calcular=()=>{
    const a={hijos:+$('#po-h').value,vida:+$('#po-v').value,saldo:+$('#po-s').value},k=+$('#po-a').value
    const serie=proyectar({h:p[2],m:p[3]},a,10),max=Math.max(...serie.flatMap(s=>[...s.h,...s.m])),r=Math.pow(10,Math.floor(Math.log10(max))),cifra=[1,1.5,2,3,4,5,6,8,10].find(q=>q*r>=max)*r
    $('#po-ho').value=n1(a.hijos);$('#po-vo').value=a.vida+' años';$('#po-so').value=(a.saldo>0?'+':'')+n0(a.saldo)+' mil';$('#po-ao').value=p[1]+k*5
    $('#po-pir').innerHTML=piramide(serie[k],cifra)
    const v=medidas(serie[k]),i=medidas(serie[0]),f=(t,x,y)=>`<tr><th>${t}</th><td>${y}</td><td>${x}</td></tr>`
    $('#po-dat').innerHTML=`<table><thead><tr><th></th><th>${p[1]}</th><th>${p[1]+k*5}</th></tr></thead><tbody>${f('Habitantes',n1(v.total/1000)+' M',n1(i.total/1000)+' M')}${f('Menores de 15',n1(v.jovenes)+' %',n1(i.jovenes)+' %')}${f('65 y más',n1(v.mayores)+' %',n1(i.mayores)+' %')}${f('De 15 a 64 por cada mayor',n1(v.porMayor),n1(i.porMayor))}${f('Edad mediana',n0(v.mediana)+' años',n0(i.mediana)+' años')}</tbody></table>
    <details><summary><strong>Ver la pirámide en una tabla</strong></summary><div class="ancho"><table><thead><tr><th>Edad</th><th>Hombres (miles)</th><th>Mujeres (miles)</th></tr></thead><tbody>${serie[k].h.map((x,g)=>`<tr><th>${grupo(g)}</th><td>${n0(x)}</td><td>${n0(serie[k].m[g])}</td></tr>`).join('')}</tbody></table></div></details>`
  }
  for(const s of ['#po-h','#po-v','#po-s','#po-a'])$(s).oninput=calcular
  $('#po-p').onchange=cargar;$('#po-otra').onclick=cargar;cargar()
}

// ---------- Climogramas ----------
const meses=['E','F','M','A','M','J','J','A','S','O','N','D'],mesLargo=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
// Mes seco según Gaussen: la lluvia en milímetros no llega al doble de la temperatura en grados.
function resumenClima(t,p){
  const secos=t.map((x,i)=>p[i]<2*x)
  return {media:suma(t)/12,total:suma(p),amplitud:Math.max(...t)-Math.min(...t),secos,caliente:t.indexOf(Math.max(...t)),frio:t.indexOf(Math.min(...t)),lluvioso:p.indexOf(Math.max(...p))}
}
function climograma(t,p){
  // Las dos escalas van siempre en la proporción 1 °C = 2 mm, que es lo que permite ver los meses secos. Por encima de 100 mm la escala se comprime.
  const w=640,al=360,iz=48,de=56,bajo=Math.floor(Math.min(0,...t)/10)*10,mucho=Math.max(...p)>100
  const arriba=30,abajo=al-34,altoT=50-bajo,compr=mucho?70:0,k=(abajo-arriba-compr)/altoT,tope=Math.max(200,Math.ceil(Math.max(...p)/100)*100)
  const y=v=>abajo-(v-bajo)*k,yp=v=>v<=100?y(v/2):y(50)-(v-100)/(tope-100)*compr,paso=(w-iz-de)/12,x=i=>iz+paso*(i+.5)
  const marcasT=[];for(let v=bajo;v<=50;v+=10)marcasT.push(v)
  const s=resumenClima(t,p)
  return `<svg viewBox="0 0 ${w} ${al}" role="img" aria-label="Climograma. Temperatura media ${n1(s.media)} grados, ${n0(s.total)} milímetros al año y ${s.secos.filter(Boolean).length} meses secos">
  ${marcasT.map(v=>linea(iz,y(v),w-de,y(v),v===0?'base':'rejilla')+texto(iz-8,y(v)+4,v,'eje','end')+(v>=0?texto(w-de+8,y(v)+4,v*2,'eje','start'):'')).join('')}
  ${mucho?linea(iz,yp(tope),w-de,yp(tope),'rejilla')+texto(w-de+8,yp(tope)+4,tope,'eje','start'):''}
  ${texto(iz-8,16,'°C','eje','end')}${texto(w-de+8,16,'mm','eje','start')}
  ${s.secos.map((v,i)=>v?`<rect x="${iz+paso*i}" y="${arriba}" width="${paso}" height="${abajo-arriba}" class="seco"/>`:'').join('')}
  ${p.map((v,i)=>`<rect x="${x(i)-13}" y="${yp(v)}" width="26" height="${Math.max(0,y(0)-yp(v))}" rx="2" class="azul"/>`).join('')}
  <polyline points="${t.map((v,i)=>x(i)+','+y(v)).join(' ')}" class="temp"/>${t.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" class="rojo aro"/>`).join('')}
  ${meses.map((m,i)=>texto(x(i),al-12,m,'eje')+`<rect x="${iz+paso*i}" y="${arriba}" width="${paso}" height="${abajo-arriba}" class="toca"><title>${mesLargo[i]}: ${n1(t[i])} °C y ${n1(p[i])} mm</title></rect>`).join('')}</svg>`
}
const leyendaClima='<p class="leyenda"><span><i class="cuadro azul"></i>Lluvia (mm)</span><span><i class="cuadro rojo"></i>Temperatura media (°C)</span><span><i class="cuadro seco"></i>Mes seco</span></p>'
function lectura(t,p){
  const s=resumenClima(t,p),q=s.secos.filter(Boolean).length
  return `<ul><li>Temperatura media anual: <strong>${n1(s.media)} °C</strong>.</li><li>Lluvia anual: <strong>${n0(s.total)} mm</strong>.</li><li>Amplitud térmica: <strong>${n1(s.amplitud)} °C</strong>, entre ${mesLargo[s.frio]} y ${mesLargo[s.caliente]}.</li><li>Meses secos: <strong>${q}</strong>${q&&q<12?` (${s.secos.map((v,i)=>v?mesLargo[i]:0).filter(Boolean).join(', ')})`:''}.</li><li>Mes más lluvioso: <strong>${mesLargo[s.lluvioso]}</strong>.</li></ul>`
}
function pintarClimas(){
  const {ciudades}=datos.climas,ops=g=>`<optgroup label="${g}">${ciudades.map((c,i)=>c[1]===g?`<option value="${i}">${c[0]}</option>`:'').join('')}</optgroup>`
  $('#lab').innerHTML=`<p>Las barras son la lluvia y la línea, la temperatura. La escala de la lluvia es siempre el doble que la de la temperatura. Si la línea queda por encima de la barra, ese mes es <strong>seco</strong>.</p>
  <div class="lab-mando"><label>Ciudad <select id="cl-a">${ops('España')}${ops('Mundo')}</select></label><label>Comparar con <select id="cl-b"><option value="">Ninguna</option>${ops('España')}${ops('Mundo')}</select></label></div>
  ${leyendaClima}<div id="cl-g" class="lab-par"></div><h2>¿De qué ciudad es?</h2><div id="cl-q"></div>
  <p class="pie">Medias de 1991 a 2020, tomadas de las tablas climáticas de Wikipedia en español e inglés (CC BY-SA 4.0), que citan a AEMET y a otros servicios meteorológicos. Por encima de 100 mm la escala de la lluvia se comprime.</p>`
  const una=i=>{const [n,,alt,lat,cl,t,p]=ciudades[i];return `<div class="grafico"><h3>${n}</h3><p class="datos">${cl}. Latitud ${n1(Math.abs(lat))}° ${lat<0?'sur':'norte'}${alt===null?'':`, ${n0(alt)} m de altitud`}.</p>${climograma(t,p)}${lectura(t,p)}<details><summary><strong>Ver los datos</strong></summary><div class="ancho"><table><thead><tr><th>Mes</th><th>°C</th><th>mm</th></tr></thead><tbody>${t.map((v,k)=>`<tr><th>${mesLargo[k]}</th><td>${n1(v)}</td><td>${n1(p[k])}</td></tr>`).join('')}</tbody></table></div></details></div>`}
  const ver=()=>{const a=$('#cl-a').value,b=$('#cl-b').value;$('#cl-g').innerHTML=una(a)+(b!==''&&b!==a?una(b):'')}
  $('#cl-a').onchange=ver;$('#cl-b').onchange=ver;$('#cl-a').value=ciudades.findIndex(c=>c[0]==='Madrid');ver()
  let antes=-1,bien=0,hechas=0
  const preguntar=()=>{
    let i;do i=Math.floor(Math.random()*ciudades.length);while(i===antes);antes=i
    // Las otras opciones tienen otro tipo de clima, para que se pueda razonar.
    const otras=faBarajar(ciudades.map((_,k)=>k).filter(k=>ciudades[k][4]!==ciudades[i][4])).slice(0,3)
    $('#cl-q').innerHTML=`<div class="grafico">${climograma(ciudades[i][5],ciudades[i][6])}</div><div class="actions" id="cl-o">${faBarajar([i,...otras]).map(k=>`<button class="suelto" data-k="${k}">${ciudades[k][0]}</button>`).join('')}</div><p role="status" id="cl-r">${hechas?`Llevas ${bien} de ${hechas}.`:''}</p>`
    $('#cl-o').onclick=e=>{
      const b=e.target.closest('[data-k]');if(!b)return
      const si=+b.dataset.k===i,s=resumenClima(ciudades[i][5],ciudades[i][6]);hechas++;if(si)bien++
      $('#cl-o').querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.k===i)x.classList.add('acierto')})
      $('#cl-r').innerHTML=`<strong>${si?'✓ Correcto.':'No.'}</strong> Es ${ciudades[i][0]}: clima ${ciudades[i][4].charAt(0).toLowerCase()+ciudades[i][4].slice(1)}, con ${n1(s.amplitud)} °C de amplitud, ${n0(s.total)} mm y ${s.secos.filter(Boolean).length} meses secos. Llevas ${bien} de ${hechas}. <button class="btn" id="cl-s">Otra</button>`
      $('#cl-s').onclick=preguntar
    }
  }
  preguntar()
}

// ---------- Proyecciones ----------
const rad=Math.PI/180,tope85=l=>Math.max(-85,Math.min(85,l))
const proyecciones={
  mercator:{n:'Mercator (1569)',p:(lo,la)=>[lo*rad*100,-100*Math.log(Math.tan(Math.PI/4+tope85(la)*rad/2))],caja:[-180,-60,180,83],conserva:'Los ángulos y la forma de lo pequeño.',pierde:'Las superficies: exagera mucho lo que está lejos del ecuador.',uso:'Navegar con rumbo constante. Los mapas web usan una variante.'},
  equal:{n:'Equal Earth (2018)',p:proyMundo,caja:[-180,-60,180,84],conserva:'Las superficies.',pierde:'Las formas se estiran o se inclinan, sobre todo en los bordes.',uso:'Mapas temáticos del mundo. Es la del atlas de esta web.'},
  peters:{n:'Gall-Peters (1855 y 1973)',p:(lo,la)=>[lo*rad*100*Math.SQRT1_2,-100*Math.SQRT2*Math.sin(la*rad)],caja:[-180,-60,180,84],conserva:'Las superficies.',pierde:'Las formas: alarga los países tropicales y aplasta los del norte.',uso:'Denunciar la imagen de Mercator. Da el tamaño correcto, pero no la forma.'},
  plana:{n:'Cilíndrica equidistante',p:(lo,la)=>[lo*rad*100,-la*rad*100],caja:[-180,-60,180,84],conserva:'Las distancias a lo largo de los meridianos.',pierde:'Superficies, ángulos y las demás distancias.',uso:'Datos por ordenador: cada grado ocupa lo mismo.'},
  polar:{n:'Acimutal desde el Polo Norte',p:(lo,la)=>{const r=(90-la)*rad*70;return [r*Math.sin(lo*rad),r*Math.cos(lo*rad)]},conserva:'Las distancias y direcciones desde el polo.',pierde:'Todo lo demás crece y se deforma hacia el sur.',uso:'El Ártico, las rutas aéreas y el emblema de la ONU, que es muy parecido.'}
}
// Punto a una distancia (en grados de arco) y un rumbo de otro.
function destino(lon,lat,arco,rumbo){
  const a=arco*rad,p=lat*rad,s=Math.asin(Math.sin(p)*Math.cos(a)+Math.cos(p)*Math.sin(a)*Math.cos(rumbo))
  return [lon+Math.atan2(Math.sin(rumbo)*Math.sin(a)*Math.cos(p),Math.cos(a)-Math.sin(p)*Math.sin(s))/rad,s/rad]
}
function medir(lon,lat,lon2,lat2){
  const p=lat*rad,q=lat2*rad,d=(lon2-lon)*rad
  return [Math.acos(Math.min(1,Math.max(-1,Math.sin(p)*Math.sin(q)+Math.cos(p)*Math.cos(q)*Math.cos(d))))/rad,Math.atan2(Math.sin(d)*Math.cos(q),Math.cos(p)*Math.sin(q)-Math.sin(p)*Math.cos(q)*Math.cos(d))]
}
// Cuánto se agranda una superficie en Mercator respecto al ecuador.
const aumento=lat=>1/Math.cos(lat*rad)**2
const lineaDe=(pts,p)=>pts.map(([lo,la],i)=>{const [x,y]=p(lo,la);return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}).join('')
// Lleva un territorio a otra latitud sin cambiar su tamaño real.
function mover(anillos,centro,nuevo){
  return anillos.map(a=>{let x=0,y=0;const r=[];for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];r.push(destino(...nuevo,...medir(...centro,x/maUnidad,y/maUnidad)))}return r})
}
function mundo(id,circulos){
  const q=proyecciones[id],tierra=sinAntartida()
  const red=[...Array.from({length:13},(_,i)=>Array.from({length:49},(_,k)=>[-180+i*30,-60+k*3])),...[-60,-30,0,30,60].map(la=>Array.from({length:73},(_,k)=>[-180+k*5,la]))].map(l=>`<path d="${lineaDe(l,q.p)}" class="red"/>`).join('')
  const suelo=tierra.map(a=>`<path d="${maTrazar(a,q.p).d}" class="suelo"/>`).join('')
  const cir=circulos?[-60,-30,0,30,60].flatMap(la=>[-150,-90,-30,30,90,150].map(lo=>`<path d="${lineaDe(Array.from({length:37},(_,k)=>destino(lo,la,5,k*10*rad)),q.p)}Z" class="circulo"/>`)).join(''):''
  let v
  if(id==='polar'){const r=150*rad*70;v=[-r,-r,2*r,2*r]}else{const [o,s,e,n]=q.caja,m=[[o,0],[e,0],[0,s],[0,n],[o,s],[e,n]].map(z=>q.p(...z)),xs=m.map(z=>z[0]),ys=m.map(z=>z[1]);v=[Math.min(...xs)-4,Math.min(...ys)-4,Math.max(...xs)-Math.min(...xs)+8,Math.max(...ys)-Math.min(...ys)+8]}
  return `<svg viewBox="${v.map(z=>z.toFixed(1)).join(' ')}" role="img" aria-label="Mapa del mundo en la proyección ${q.n}" class="mundo${id==='polar'?' polar':''}">${red}${suelo}${cir}</svg>`
}
const viajeros=['GRL','RUS','CAN','ESP','NOR','ISL','GBR','DZA','COD','IND','BRA','AUS','USA','MDG','JPN','UKR']
function pintarProyecciones(){
  $('#lab').innerHTML=`<p>La Tierra es casi una esfera y el papel es plano. Al aplanarla siempre se pierde algo. Elige qué quieres conservar.</p>
  <div class="lab-mando"><label>Proyección <select id="pr-p">${Object.entries(proyecciones).map(([k,q])=>`<option value="${k}">${q.n}</option>`).join('')}</select></label><label class="casilla"><input type="checkbox" id="pr-c" checked> Mostrar círculos iguales</label></div>
  <div id="pr-m" class="grafico"></div><div id="pr-t"></div>
  <h2>Lleva un país a otra latitud</h2><p>El mapa es de Mercator. El contorno relleno es el mismo país, con su tamaño real, colocado en otra latitud. Llévalo al ecuador y compara.</p>
  <div class="lab-mando"><label>País <select id="pr-q"></select></label><label class="ancha">Latitud: <output id="pr-lo"></output><input id="pr-l" type="range" min="-55" max="72" step="1" value="0"></label></div>
  <div id="pr-v" class="grafico"></div><p id="pr-r" role="status"></p>
  <p class="pie">Costas y fronteras: Natural Earth (dominio público). Los círculos rojos miden lo mismo en la realidad: unos 1.100 km de diámetro.</p>`
  const ver=()=>{const q=proyecciones[$('#pr-p').value];$('#pr-m').innerHTML=mundo($('#pr-p').value,$('#pr-c').checked);$('#pr-t').innerHTML=`<ul><li><strong>Conserva:</strong> ${q.conserva}</li><li><strong>Pierde:</strong> ${q.pierde}</li><li><strong>Sirve para:</strong> ${q.uso}</li></ul>`}
  $('#pr-p').onchange=ver;$('#pr-c').onchange=ver;ver()
  const lista=viajeros.map(k=>Object.values(capas.paises).find(c=>c[0]===k)).filter(Boolean).sort((a,b)=>a[1].localeCompare(b[1],'es'))
  $('#pr-q').innerHTML=lista.map((c,i)=>`<option value="${i}">${c[1]}</option>`).join('')
  const p=proyecciones.mercator.p,[ox,ab]=p(-180,-60),[,ar]=p(0,83),fondo=sinAntartida().map(a=>`<path d="${maTrazar(a,p).d}" class="suelo"/>`).join('')
  const llevar=()=>{
    const c=lista[$('#pr-q').value],la=+$('#pr-l').value
    // Solo los trozos cercanos a la pieza mayor: así no arrastra territorios de ultramar.
    const caja=maTrazar(c[5],(x,y)=>[x,y]).caja,cen=[Math.max(-179,Math.min(179,caja.x)),caja.y]
    const cerca=c[5].filter(a=>medir(...cen,a[0]/maUnidad,a[1]/maUnidad)[0]<Math.max(12,(caja.x1-caja.x0)*Math.cos(cen[1]*rad)*.7))
    const d=mover(cerca,cen,[cen[0],la]).map(r=>lineaDe(r,p)+'Z').join('')
    $('#pr-lo').value=Math.abs(la)+'° '+(la<0?'sur':la>0?'norte':'(ecuador)')
    $('#pr-v').innerHTML=`<svg viewBox="${ox} ${ar} ${-2*ox} ${ab-ar}" role="img" aria-label="${c[1]} colocado en la latitud ${la}" class="mundo">${fondo}<path d="${maTrazar(cerca,p).d}" class="origen"/>${linea(ox,0,-ox,0,'ecuador')}<path d="${d}" class="viajero"/></svg>`
    $('#pr-r').innerHTML=`En su sitio, a unos ${n0(Math.abs(cen[1]))}° de latitud, Mercator dibuja ${c[1]} con una superficie unas <strong>${n1(aumento(cen[1]))} veces</strong> mayor que si estuviera en el ecuador. En la latitud elegida el factor es ${n1(aumento(la))}.`
  }
  $('#pr-q').onchange=llevar;$('#pr-l').oninput=llevar
  $('#pr-q').value=Math.max(0,lista.findIndex(c=>c[0]==='GRL'));llevar()
}

const pestanas=[['poblacion','Población',pintarPoblacion],['climas','Climogramas',pintarClimas],['proyecciones','Proyecciones',pintarProyecciones]]
const enlaces={'02.03':['proyecciones','Prueba las proyecciones'],'02.06':['proyecciones','Lleva un país a otra latitud'],'11.06':['climas','Compara climogramas'],'12.01':['poblacion','Cambia la pirámide de España'],'12.03':['poblacion','Prueba qué cambia con la inmigración']}
seccion('laboratorio',{menu:'Laboratorio',orden:45,necesita:['capa-tierra','capa-paises'],proyectar,medidas,tablaVida,resumenClima,aumento,mover,medir,proyecciones,
  bloque:b=>['02','11','12'].includes(b.id)?`<p class="mas"><a href="#laboratorio/${{'02':'proyecciones','11':'climas','12':'poblacion'}[b.id]}">Practica en el laboratorio →</a></p>`:'',
  ficha:id=>enlaces[id]?`<p class="mas"><a href="#laboratorio/${enlaces[id][0]}">${enlaces[id][1]} en el laboratorio →</a></p>`:'',
  pintar(ruta){
    const cual=pestanas.find(([id])=>id===ruta)||pestanas[0]
    main.innerHTML=`<div class="laboratorio"><h1>Laboratorio</h1><div class="crono-epocas" role="group" aria-label="Qué probar">${pestanas.map(([id,t])=>`<a class="suelto" href="#laboratorio/${id}"${id===cual[0]?' aria-current="page"':''}>${t}</a>`).join('')}</div><div id="lab"></div></div>`
    cual[2]()
  }})
