// Lectura en voz alta con la voz del propio dispositivo. No descarga nada ni usa servicios externos.
const auOrdinales=['','primero','segundo','tercero','cuarto','quinto','sexto','séptimo','octavo','noveno','décimo']
const auRomano=r=>{const v={I:1,V:5,X:10,L:50};return [...r].reduce((t,c,i)=>t+(v[c]<(v[r[i+1]]||0)?-v[c]:v[c]),0)}
// Prepara el texto para que se oiga bien: siglos, reyes, unidades, fechas y símbolos.
function auTexto(t){
  return t.replace(/^\d · /,'').replace(/[→←↗↓↑✓]/g,' ').replace(/ · /g,', ')
    .replace(/\ba\. ?C\./g,'antes de Cristo').replace(/\bd\. ?C\./g,'después de Cristo')
    .replace(/\b([Ss]iglos?) ([IVXL]+)(?:( y | al? | o |-)([IVXL]+))?(?!\p{L})/gu,(_,s,a,u,b)=>`${s} ${auRomano(a)}${b?(u==='-'?' a ':u)+auRomano(b):''}`)
    .replace(/(^|[^\p{L}])(\p{Lu}\p{Ll}+) ([IVX]{1,5})(?!\p{L})/gu,(_,q,n,r)=>{const v=auRomano(r),o=auOrdinales[v];return `${q}${n} ${o?(/a$|^Isabel$/.test(n)?o.replace(/o$/,'a'):o):v}`})
    .replace(/CO₂/g,'ce o dos').replace(/km²/g,'kilómetros cuadrados').replace(/\bkm\b/g,'kilómetros').replace(/\bTWh\b/g,'teravatios hora').replace(/\bMWh\b/g,'megavatios hora')
    .replace(/(\d)[.\u00a0\u202f ](?=\d{3}(?!\d))/g,'$1')
    .replace(/(\d{3,4})[-–](\d{2,4})(?!\d)/g,'$1 a $2').replace(/\s+/g,' ').trim()
}
// Las frases largas se cortan: algunos navegadores se callan a los quince segundos.
function auFrases(t,max=190){
  const sale=[]
  for(let f of t.replace(/([.!?…][»”)]*)\s+(?=[¿¡«“(]*[\p{Lu}\d])/gu,'$1\n').split('\n')){
    f=f.trim()
    while(f.length>max){
      let c=Math.max(f.lastIndexOf(', ',max),f.lastIndexOf('; ',max),f.lastIndexOf(': ',max))
      if(c<40)c=f.lastIndexOf(' ',max)
      if(c<1)c=max
      sale.push(f.slice(0,c+1).trim());f=f.slice(c+1).trim()
    }
    if(f)sale.push(f)
  }
  return sale
}
const auPiezas=nodos=>nodos.filter(n=>!n.closest('details:not([open]),table .oculto')&&!(n.matches('p,li')&&n.querySelector('p,li')))
const auDe=n=>n.matches('tr')?[...n.cells].map(c=>c.textContent.trim()).filter(Boolean).join(', ')+'.':n.textContent.trim().replace(/([^.!?…:»])$/,'$1.')
// host: donde va el mando. pedir(): los elementos que se leen, en orden. Devuelve cómo pararlo.
function faAudio(host,pedir){
  if(!host)return ()=>{}
  const voz=globalThis.speechSynthesis
  if(!voz||!globalThis.SpeechSynthesisUtterance){host.innerHTML='<p class="pie">Este navegador no puede leer en voz alta.</p>';return ()=>{}}
  const pref={ritmo:1,voz:'',...leerSeccion('audio')}
  let piezas=[],n=0,k=0,estado='parado',turno=0,vivo=true,arranque=0
  host.innerHTML=`<div class="audio" role="group" aria-label="Escuchar"><button type="button" class="suave" data-au="oir">▶ Escuchar</button><span class="au-mas" hidden><button type="button" class="suave" data-au="atras" aria-label="Párrafo anterior">⏮</button><button type="button" class="suave" data-au="sigue" aria-label="Párrafo siguiente">⏭</button><button type="button" class="suave" data-au="para">Parar</button><label>Ritmo <select data-au="ritmo">${[.8,.9,1,1.15,1.3,1.5].map(r=>`<option value="${r}"${r===pref.ritmo?' selected':''}>${String(r).replace('.',',')}×</option>`).join('')}</select></label><label class="au-voz">Voz <select data-au="voz"></select></label></span><span class="pie" role="status"></span></div>`
  const b=x=>host.querySelector(`[data-au=${x}]`),aviso=host.querySelector('[role=status]'),mas=host.querySelector('.au-mas')
  const voces=()=>voz.getVoices().filter(v=>/^es/i.test(v.lang)).sort((x,y)=>/ES$/i.test(y.lang)-/ES$/i.test(x.lang))
  const listar=()=>{
    const l=voces(),s=b('voz')
    s.innerHTML=l.map(v=>`<option value="${faEscapar(v.voiceURI)}"${v.voiceURI===pref.voz?' selected':''}>${faEscapar(v.name.replace(/^(Microsoft|Google) /,''))}</option>`).join('')
    host.querySelector('.au-voz').hidden=l.length<2
  }
  const marcar=el=>{document.querySelectorAll('.leyendo').forEach(x=>x.classList.remove('leyendo'));el?.classList.add('leyendo')}
  const pintar=()=>{b('oir').textContent=estado==='suena'?'⏸ Pausa':estado==='pausa'?'▶ Seguir':'▶ Escuchar';mas.hidden=estado==='parado'}
  const callar=()=>{turno++;clearTimeout(arranque);voz.cancel()}
  const parar=texto=>{callar();estado='parado';n=k=0;marcar();if(vivo){pintar();aviso.textContent=texto||''}}
  function decir(){
    callar()
    if(n>=piezas.length)return parar('Has llegado al final.')
    const mio=turno,el=piezas[n],frases=auFrases(auTexto(auDe(el)))
    if(k>=frases.length){n++;k=0;return decir()}
    marcar(el)
    if(k===0){const r=el.getBoundingClientRect();if(r.top<120||r.bottom>innerHeight-30)el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
    const u=new SpeechSynthesisUtterance(frases[k]),v=voces()
    u.lang='es-ES';u.rate=pref.ritmo
    const elegida=v.find(x=>x.voiceURI===pref.voz)||v[0]
    if(elegida){u.voice=elegida;u.lang=elegida.lang}
    u.onstart=()=>{if(mio===turno){clearTimeout(arranque);aviso.textContent=''}}
    u.onend=()=>{if(mio===turno&&estado==='suena'){k++;decir()}}
    u.onerror=()=>{if(mio===turno)parar('No se ha podido leer. Comprueba que el dispositivo tiene una voz en español.')}
    arranque=setTimeout(()=>{if(mio===turno)parar('El dispositivo no responde. Comprueba que tiene una voz en español instalada.')},9000)
    faAudio.ahora=u // sin esta referencia, algún navegador pierde el aviso de fin
    voz.speak(u)
  }
  const saltar=d=>{n=Math.max(0,Math.min(piezas.length-1,n+d));k=0;estado='suena';pintar();decir()}
  b('oir').onclick=()=>{
    if(estado==='suena'){callar();estado='pausa';return pintar()}
    if(estado==='parado'){piezas=auPiezas(pedir());n=k=0}
    estado='suena';aviso.textContent='';pintar();decir()
  }
  b('atras').onclick=()=>saltar(-1);b('sigue').onclick=()=>saltar(1);b('para').onclick=()=>{parar();b('oir').focus()}
  const cambiar=()=>{pref.ritmo=+b('ritmo').value;pref.voz=b('voz').value;guardarSeccion('audio',pref);if(estado==='suena')decir()}
  b('ritmo').onchange=b('voz').onchange=cambiar
  listar();voz.addEventListener?.('voiceschanged',listar)
  const irse=()=>parar()
  addEventListener('pagehide',irse)
  return ()=>{vivo=false;parar();voz.removeEventListener?.('voiceschanged',listar);removeEventListener('pagehide',irse)}
}
