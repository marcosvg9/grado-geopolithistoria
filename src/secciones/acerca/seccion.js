seccion('acerca',{orden:900,pintar(){
  main.innerHTML=`<article class="fa"><h1>Fuentes y licencias</h1>
  <h2>Cómo se escriben las fichas</h2>
  <ul><li>Separan los hechos comprobados, las interpretaciones y las opiniones.</li><li>Citan al menos dos fuentes. Donde hay un debate real entre especialistas, explican al menos dos posiciones.</li><li>No presentan como debate lo que está probado, como los genocidios documentados.</li><li>Aplican los mismos criterios a todos los partidos, gobiernos y países.</li><li>Los datos que cambian llevan la fecha de su última revisión.</li></ul>
  <p>Las ha redactado una inteligencia artificial, Claude, a partir de las fuentes que cita cada una. Puede haber errores. Para un trabajo académico, ve siempre a la fuente.</p>
  <h2>Mapas</h2>
  ${faTabla({cab:['Fechas','Fuente','Licencia'],filas:[['3000 a. C. a 1880','Historical Basemaps, A. Ourednik y colaboradores','GPL 3'],['1914 a 2019','CShapes 2.0, G. Schvitz y otros, ETH Zúrich','CC BY-NC 4.0, sin uso comercial'],['2026, zonas en disputa, mapas mudos','Natural Earth','Dominio público']]})}
  <ul class="fuentes"><li><a href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noopener noreferrer">Historical Basemaps ↗</a></li><li><a href="https://icr.ethz.ch/data/cshapes/" target="_blank" rel="noopener noreferrer">CShapes 2.0 ↗</a></li><li><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth ↗</a></li></ul>
  <p>Los documentos del taller son fragmentos breves; cada uno enlaza su fuente. Las traducciones del inglés y del francés son nuestras.</p>
  <p>Los climas y la población por edades del laboratorio proceden de tablas de Wikipedia en español y en inglés (CC BY-SA 4.0), que citan a los servicios meteorológicos, a los institutos de estadística y a la ONU.</p>
  <h3>Qué se ha cambiado</h3>
  <ul><li>Los contornos están simplificados para que carguen rápido. No sirven para medir.</li><li>Los nombres están traducidos y unificados al español.</li><li>El mapa original de 1492 no incluye los Estados mexica, inca y maya. Se han tomado del de 1500, de la misma fuente.</li><li>Se han corregido algunos rótulos de 1492, 1700 y 1815 que no correspondían a la fecha.</li><li>Los territorios sin un Estado identificado en la fuente quedan en gris.</li></ul>
  <h3>Fronteras discutidas</h3><p>El mapa de 2026 muestra quién controla cada zona de hecho. No es un juicio sobre a quién le corresponde. En el <a href="#atlas/2026">atlas</a> puedes marcar las zonas en disputa y ver quién las administra y quién las reclama.</p>
  <h2>Tus datos</h2><p>Tu progreso y tus respuestas se guardan solo en este navegador. La web no tiene cuentas ni envía nada. Puedes descargar una copia en <a href="#progreso">Mi progreso</a>.</p></article>`
}})
