const w=(n,t)=>[n+'. Wikipedia','https://es.wikipedia.org/wiki/'+encodeURI(t||n.replaceAll(' ','_'))]
const como=(id,titulo,entrada,pasos,ojo,prueba,fichas,fuentes)=>dato(id,{clase:'como',titulo,entrada,pasos:pasos.map(([t,p])=>({t,p})),ojo,prueba,fichas,fuentes})
const boe=['Constitución española. BOE','https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229']

como('investidura','Una investidura','En España no se elige presidente en las urnas. Se eligen diputados, y ellos deciden.',[
['Consultas.','El rey recibe a los representantes de los partidos con escaños.'],
['Propuesta.','El rey propone un candidato, con el refrendo de la presidencia del Congreso.'],
['Debate.','El candidato expone su programa y pide la confianza.'],
['Primera votación.','Necesita **mayoría absoluta**: 176 de 350.'],
['Segunda votación.','A las 48 horas basta con más síes que noes. Las **abstenciones** pueden decidir.'],
['Si falla.','Hay más intentos. A los dos meses de la primera votación sin presidente, se disuelven las Cortes y se vuelve a votar.']],
'El partido más votado no tiene derecho automático a gobernar. Gobierna quien reúne apoyos.',
['Un candidato tiene 165 síes, 160 noes y 25 abstenciones en segunda votación. ¿Sale elegido?','Sí. Hay más síes que noes. En la primera no habría salido.'],
['39.05','33.06'],[boe,w('Investidura')])

como('mocion','Una moción de censura','Es la forma de cambiar de presidente sin elecciones. En España tiene que llevar repuesto.',[
['Firmas.','La presenta al menos una décima parte del Congreso: 35 diputados.'],
['Candidato.','Tiene que proponer otro presidente. Se llama moción **constructiva**.'],
['Espera.','No se vota hasta cinco días después. En los dos primeros pueden presentarse alternativas.'],
['Voto.','Hace falta mayoría absoluta. La abstención no ayuda.'],
['Resultado.','Si gana, el candidato queda investido. Si pierde, los firmantes no pueden repetir en ese periodo de sesiones.']],
'La idea viene de Alemania. Allí, en los años veinte, partidos opuestos se unían para tumbar gobiernos sin ponerse de acuerdo en uno nuevo.',
['¿Por qué exigir un candidato?','Para que no baste con estar en contra. Quien derriba tiene que poder gobernar.'],
['39.05','32.05','23.09'],[boe,w('Moción de censura')])

como('ley-espana','Una ley en España','Desde la idea hasta el BOE hay un camino con muchas puertas.',[
['Iniciativa.','Un **proyecto** lo presenta el Gobierno. Una **proposición**, los grupos, el Senado, un parlamento autonómico o 500.000 ciudadanos con su firma.'],
['Entrada en el Congreso.','Se publica y se puede pedir su devolución con una enmienda a la totalidad.'],
['Ponencia y comisión.','Un grupo pequeño estudia las enmiendas y negocia el texto.'],
['Pleno.','Se vota. Una ley **orgánica** exige mayoría absoluta.'],
['Senado.','Puede enmendar o vetar. El Congreso tiene la última palabra en la mayoría de los casos.'],
['Sanción y publicación.','El rey firma, sin poder negarse, y se publica en el BOE. Suele entrar en vigor a los 20 días si no dice otra cosa.']],
'El **decreto ley** va por otra vía: vale desde que se publica, pero el Congreso debe convalidarlo en 30 días.',
['¿Puede el Senado parar una ley ordinaria?','La puede retrasar. El Congreso levanta el veto por mayoría absoluta, o por mayoría simple pasados dos meses.'],
['39.06','39.04'],[boe,w('Congreso de los Diputados')])

como('ley-ue','Una norma europea','La Comisión propone, y dos cámaras tienen que decir que sí a lo mismo.',[
['Propuesta.','Casi siempre sale de la **Comisión**, tras consultar a expertos y afectados.'],
['Parlamento.','Una comisión nombra un ponente. El pleno fija su posición.'],
['Consejo.','Los ministros de los 27 fijan la suya, normalmente por **mayoría cualificada**: 55 % de los Estados con el 65 % de la población.'],
['Diálogo a tres.','Negociadores de las tres instituciones buscan un texto común.'],
['Aprobación.','Las dos cámaras votan ese texto.'],
['Aplicación.','Un **reglamento** vale directamente. Una **directiva** la convierte cada Estado en ley propia, con un plazo.']],
'«Bruselas nos impone» suele olvidar que el ministro de cada país estaba en la mesa.',
['¿Quién suele vigilar que se cumpla?','La Comisión, que puede llevar a un Estado ante el Tribunal de Justicia.'],
['37.07','37.04','37.03'],[['Procedimiento legislativo ordinario. Consejo de la UE','https://www.consilium.europa.eu/es/council-eu/decision-making/ordinary-legislative-procedure/'],w('Procedimiento legislativo ordinario')])

como('dhondt','El reparto de D’Hondt','Es una cuenta de dividir. Quien la entiende deja de creer que es magia.',[
['Se quitan los que no llegan.','En las generales, quien no alcanza el 3 % en esa provincia.'],
['Se divide.','Los votos de cada partido entre 1, 2, 3 y así hasta el número de escaños.'],
['Se ordena.','Se miran todos los resultados juntos.'],
['Se reparte.','Los escaños van a los cocientes más altos.'],
['Se repite.','Cada provincia hace su cuenta por separado. Los votos que sobran no viajan a otra.']],
'La culpa de la desproporción no es sobre todo de la fórmula, sino del **tamaño** de las provincias. Con tres escaños, el cuarto partido se queda fuera con cualquier método.',
['Con 3 escaños: A 100, B 60, C 40. ¿Quién se los lleva?','Cocientes: A 100 y 50; B 60 y 30; C 40. Los tres más altos son 100, 60 y 50. A tiene dos y B, uno.'],
['33.03','40.05'],[w('Sistema D’Hondt','Sistema_d’Hondt'.replace('’',"'")),['Ley Orgánica del Régimen Electoral General. BOE','https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672']])

como('encuesta','Una encuesta electoral','Mil personas pueden describir a millones, si están bien elegidas.',[
['Muestra.','Se escoge a personas que se parezcan al conjunto por edad, zona, sexo y estudios.'],
['Preguntas.','El orden y las palabras cambian las respuestas.'],
['Voto directo.','Lo que la gente dice. Muchos no saben o no contestan.'],
['Cocina.','Se corrige con el recuerdo de voto y la probabilidad de ir a votar. Aquí cada empresa decide.'],
['Margen de error.','Con 1.000 entrevistas es de unos 3 puntos arriba o abajo, solo por el azar.'],
['Escaños.','Se estiman provincia a provincia, con aún menos certeza.']],
'Una ventaja de un punto no es ventaja. Mira la tendencia de varias encuestas, no la última.',
['Un partido pasa del 24 % al 25 % en dos encuestas de 1.000 personas. ¿Ha subido?','No se puede afirmar. El cambio es menor que el margen de error.'],
['33.07'],[w('Margen de error'),w('Encuesta electoral','Sondeo_de_opinión')])

como('colegio-electoral','El Colegio Electoral de Estados Unidos','Se vota a un presidente, pero lo que se suma son estados.',[
['538 electores.','Cada estado tiene tantos como congresistas y senadores. Washington, tres.'],
['Todo para el primero.','En 48 estados, quien gana por un voto se lleva todos los electores. Maine y Nebraska los reparten.'],
['Meta.','Hacen falta **270**.'],
['Diciembre.','Los electores votan en cada estado.'],
['Enero.','El Congreso cuenta los votos. Si nadie llega a 270, decide la Cámara de Representantes, con un voto por estado.']],
'Se puede ganar con menos votos. Pasó en 2000 y en 2016, entre otras veces.',
['¿Por qué los candidatos apenas visitan California?','Porque el resultado allí se da por seguro. Se vuelcan en los pocos estados que pueden cambiar.'],
['42.02'],[['Electoral College. Archivos Nacionales de EE. UU.','https://www.archives.gov/electoral-college'],w('Colegio Electoral de los Estados Unidos')])

como('consejo-seguridad','Una resolución del Consejo de Seguridad','Quince países votan. Cinco pueden decir que no y basta.',[
['Convocatoria.','La pide un Estado o el secretario general.'],
['Borrador.','Un país redacta y negocia palabra a palabra.'],
['Voto.','Hacen falta nueve síes de quince.'],
['Veto.','Si vota no China, Estados Unidos, Francia, Reino Unido o Rusia, no sale. Si se abstienen, puede salir.'],
['Fuerza.','Las decisiones del **capítulo VII** obligan: sanciones, embargos o uso de la fuerza.'],
['Cumplimiento.','La ONU no tiene ejército propio. Depende de los Estados.']],
'Cuando el Consejo se bloquea, la Asamblea General puede pronunciarse, pero en general sin obligar.',
['Hay 11 síes, 1 no de un miembro no permanente y 3 abstenciones, una de ellas de China. ¿Se aprueba?','Sí. Hay más de nueve y ningún veto. La abstención de China no es un veto.'],
['34.06','36.05'],[['Consejo de Seguridad. Naciones Unidas','https://main.un.org/securitycouncil/es'],w('Consejo de Seguridad de las Naciones Unidas')])

como('sanciones','Unas sanciones económicas','Son una forma de presión entre las palabras y las armas.',[
['Objetivo.','Cambiar una conducta, castigar o mandar un mensaje a otros. No es lo mismo.'],
['Tipo.','Congelar cuentas, prohibir viajes, vetar comercio, cerrar el acceso a bancos.'],
['Quién.','La ONU obliga a todos. La UE y Estados Unidos deciden las suyas.'],
['Aplicación.','Las cumplen sobre todo empresas y bancos, por miedo a multas.'],
['Respuesta.','El sancionado busca otros socios, intermediarios y flotas opacas.'],
['Final.','Hay que decir qué debe pasar para levantarlas. Si no, pierden fuerza como negociación.']],
'Pueden dañar más a la población que al gobierno. Por eso se usan más las dirigidas a personas y sectores.',
['¿Cuándo funcionan mejor?','Cuando las aplican muchos países, la meta es concreta y el sancionado depende de ellos.'],
['35.08'],[w('Sanciones económicas','Sanción_económica'),['Sanciones de la UE. Consejo','https://www.consilium.europa.eu/es/policies/sanctions/']])

como('alto-el-fuego','Un alto el fuego y una paz','Dejar de disparar es el principio, no el final.',[
['Contactos.','A menudo secretos y con un **mediador** que habla con los dos.'],
['Tregua.','Pausa local o breve, para sacar heridos o meter comida.'],
['Alto el fuego.','Acuerdo de parar, con líneas, plazos y quién vigila.'],
['Armisticio.','Fin de las operaciones, sin resolver la causa. Corea sigue así desde 1953.'],
['Tratado de paz.','Fronteras, presos, refugiados, seguridad, justicia y dinero.'],
['Aplicación.','Desarme, elecciones, observadores. Aquí fracasan muchos.']],
'Los que pierden con la paz, los **saboteadores**, suelen atacar justo cuando el acuerdo está cerca.',
['¿Qué suele alargar una guerra?','Que cada parte crea que mañana estará mejor que hoy, o que nadie garantice lo firmado.'],
['36.09','36.01'],[w('Alto el fuego'),w('Armisticio')])

como('cpi','La Corte Penal Internacional','Juzga a personas, no a países, y solo cuando los países no lo hacen.',[
['Delitos.','Genocidio, crímenes de lesa humanidad, de guerra y agresión.'],
['Competencia.','Si ocurre en un Estado miembro, si el acusado es de uno, o si lo envía el Consejo de Seguridad.'],
['Último recurso.','Solo actúa si la justicia nacional no puede o no quiere.'],
['Investigación.','La Fiscalía pide órdenes y los jueces deciden.'],
['Detención.','No tiene policía. Depende de que un Estado miembro entregue al acusado.'],
['Juicio.','El acusado tiene que estar presente.']],
'No es el Tribunal Internacional de Justicia, que resuelve pleitos **entre Estados** y está en la misma ciudad, La Haya.',
['Un general comete crímenes en un país miembro, pero él es de uno que no lo es. ¿Puede investigarlo?','Sí, porque el hecho ocurrió en territorio de un miembro. Detenerlo es otra cosa.'],
['36.07','36.06'],[['Corte Penal Internacional','https://www.icc-cpi.int/es'],w('Corte Penal Internacional')])

como('inflacion','La inflación y los tipos de interés','Los precios suben, y un banco central pisa el freno.',[
['Se mide.','Se sigue el precio de una cesta de compra. El resultado es el **IPC**.'],
['Causa.','Más demanda que oferta, costes que suben, como la energía, o expectativas que se alimentan.'],
['Freno.','El banco central sube el tipo al que presta a los bancos.'],
['Contagio.','Suben hipotecas y créditos. Se gasta e invierte menos.'],
['Efecto.','Los precios frenan, con meses de retraso y con riesgo de paro.'],
['Reparto.','Pierde quien tiene sueldo fijo y ahorro. Gana quien debe a tipo fijo.']],
'Que baje la inflación no quiere decir que bajen los precios. Suben más despacio.',
['Un kilo cuesta 2 euros. Sube un 10 % y al año siguiente un 2 %. ¿Cuánto cuesta?','2 × 1,10 × 1,02 = 2,24 euros. Sigue más caro que al principio.'],
['07.01','37.09','23.09'],[['¿Qué es la inflación? Banco Central Europeo','https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_inflation.es.html'],w('Inflación')])

como('deuda','La deuda pública','Un Estado gasta más de lo que ingresa y pide prestado la diferencia.',[
['Déficit.','Es lo que falta **este año**. La deuda es la suma de lo que se debe.'],
['Subasta.','El Tesoro vende letras y bonos. Los compran bancos, fondos, bancos centrales y particulares.'],
['Interés.','Si los compradores desconfían, piden más.'],
['Prima de riesgo.','La diferencia con un país considerado seguro. En la zona euro, Alemania.'],
['Renovación.','Casi nunca se devuelve del todo: se paga la vieja con nueva.'],
['Peso.','Se compara con el PIB, porque importa lo que se puede pagar.']],
'Un Estado no es como una familia: vive indefinidamente y puede cobrar impuestos. Pero tampoco puede deber cualquier cantidad a cualquier precio.',
['La deuda no cambia y el PIB crece. ¿Qué pasa con el porcentaje?','Baja. Se puede reducir el peso de la deuda creciendo, aunque no se devuelva nada.'],
['20.06','27.07'],[w('Deuda pública'),['Tesoro Público','https://www.tesoro.es/']])

como('barco','El viaje de un contenedor','Tu camiseta ha cruzado un océano por unos céntimos.',[
['Fábrica.','Se llena una caja de medidas iguales en todo el mundo.'],
['Puerto de salida.','Una grúa la carga en minutos. Antes eran días de trabajo a mano.'],
['Barco.','Navega con bandera de un país, dueño de otro y tripulación de un tercero.'],
['Paso.','Cruza un **estrecho** o un canal. Si se cierra, da la vuelta a África: hasta dos semanas más.'],
['Puerto de llegada.','Aduana, control y tren o camión.'],
['Tienda.','El transporte marítimo es una parte muy pequeña del precio.']],
'La eficiencia tiene un precio: con poco almacén, un atasco en un punto se nota en todos.',
['¿Por qué importa tanto Suez?','Porque es el camino corto entre Asia y Europa. En 2021 un solo barco lo bloqueó seis días.'],
['07.08','07.07','35.04'],[w('Contenedor'),w('Canal de Suez')])

como('luz','El precio de la electricidad','La última central que hace falta marca el precio de todas.',[
['Previsión.','Se calcula cuánta electricidad se usará cada tramo del día siguiente.'],
['Ofertas.','Cada central dice cuánto puede dar y a qué precio.'],
['Orden.','Entran primero las más baratas: sol, viento, nuclear.'],
['Cierre.','La última necesaria para cubrir la demanda fija el precio para todas. A menudo es el **gas**.'],
['Factura.','A eso se suman redes, cargos e impuestos.'],
['Equilibrio.','En la red, lo que entra y lo que sale tiene que ser igual a cada instante.']],
'Con mucho sol el precio puede ser cero al mediodía y muy alto por la noche. Por eso importan las baterías y los embalses.',
['¿Por qué una guerra sube la luz si hay molinos?','Porque si hace falta una central de gas para completar, su precio se aplica a todas.'],
['07.05','35.05'],[w('Mercado eléctrico','Mercado_eléctrico'),['Red Eléctrica','https://www.ree.es/es']])

como('chip','La fabricación de un chip','Ningún país sabe hacerlo solo.',[
['Diseño.','Ingenieros, sobre todo en Estados Unidos, dibujan miles de millones de transistores.'],
['Arena muy pura.','El silicio se convierte en cilindros y se corta en obleas.'],
['Luz.','Máquinas de una empresa neerlandesa, **ASML**, imprimen con luz ultravioleta los modelos más avanzados.'],
['Fábrica.','Las más avanzadas están sobre todo en **Taiwán** y Corea del Sur.'],
['Montaje.','Se corta, prueba y encapsula, a menudo en el sudeste de Asia o China.'],
['Uso.','Desde lavadoras a misiles. No todos necesitan ser de última generación.']],
'Dominar un solo paso da poder sobre los demás. Por eso hay controles a la exportación.',
['¿Por qué no se abre otra fábrica igual en un año?','Cuesta decenas de miles de millones, necesita proveedores únicos y gente con décadas de experiencia.'],
['35.07','07.03'],[w('Circuito integrado'),w('Fotolitografía ultravioleta extrema','Litografía_ultravioleta_extrema')])

como('asilo','Una solicitud de asilo','Refugiado no es quien huye de la pobreza, sino de la persecución o la guerra.',[
['Llegada.','Se puede pedir en la frontera o dentro del país. En general no desde casa.'],
['Registro.','Huellas, datos y un documento que permite quedarse mientras se decide.'],
['País responsable.','En la UE unas normas dicen qué Estado estudia cada caso.'],
['Entrevista.','La persona explica por qué teme volver. Se contrasta con informes del país.'],
['Decisión.','Estatuto de **refugiado**, protección **subsidiaria** o denegación.'],
['Recurso.','Se puede acudir a un juez.']],
'**No devolución**: ningún Estado puede enviar a alguien a un lugar donde corra peligro grave. Es la regla central.',
['¿Quién acoge a más refugiados, los países ricos o los de renta baja y media?','Los de renta baja y media, sobre todo los vecinos del conflicto.'],
['05.07','05.06'],[['Qué es el asilo. ACNUR','https://www.acnur.org/'],w('Derecho de asilo')])

como('presupuesto','Los presupuestos del Estado','Es la ley donde un gobierno enseña de verdad sus prioridades.',[
['Techo de gasto.','El Gobierno fija cuánto se podrá gastar y con qué déficit.'],
['Proyecto.','Hacienda reúne las peticiones y recorta. Debe llegar al Congreso tres meses antes de que acabe el año.'],
['Enmiendas.','Los grupos piden cambios. Si cuestan dinero, hay que decir de dónde sale.'],
['Aprobación.','Congreso y Senado, como una ley, con límites especiales.'],
['Prórroga.','Si no se aprueba, siguen los del año anterior.'],
['Control.','El Tribunal de Cuentas revisa después cómo se gastó.']],
'La mayor parte ya está comprometida: pensiones, sueldos, deuda, transferencias a comunidades. Lo que se decide cada año es menos de lo que parece.',
['¿Obliga una prórroga a convocar elecciones?','No. La Constitución la prevé. Es otra cosa que un gobierno sin presupuestos quede débil.'],
['39.06','39.10','40.03'],[boe,w('Presupuestos Generales del Estado')])

como('reforma-constitucion','Una reforma de la Constitución española','Hay dos puertas, y una pesa mucho más.',[
['¿Qué se toca?','Si afecta al título preliminar, a los derechos fundamentales o a la Corona, va por la vía **agravada**.'],
['Vía ordinaria.','Tres quintos de cada cámara.'],
['Referéndum opcional.','Si lo pide una décima parte de una cámara.'],
['Vía agravada.','Dos tercios de cada cámara.'],
['Disolución.','Se convocan elecciones y las nuevas Cortes vuelven a aprobarla por dos tercios.'],
['Referéndum obligatorio.','Votan todos los ciudadanos.']],
'Se ha reformado pocas veces, siempre por la vía ordinaria. No es solo rigidez: hace falta un acuerdo entre partidos que no llega.',
['¿Qué vía haría falta para que la Corona pase a la hija mayor aunque nazca después un varón?','La agravada, porque está en el título II, el de la Corona.'],
['39.09','39.01'],[boe,w('Reforma constitucional')])

como('banco-mundo','Un rescate del FMI','Un país se queda sin divisas y llama al bombero.',[
['Crisis.','Debe pagar en dólares y no le quedan, o nadie le presta.'],
['Petición.','El gobierno negocia con el **Fondo Monetario Internacional**.'],
['Condiciones.','Subir ingresos, bajar gastos, dejar flotar la moneda, cambiar leyes.'],
['Dinero a plazos.','Cada entrega depende de una revisión.'],
['Acreedores.','A veces los prestamistas aceptan cobrar menos o más tarde.'],
['Salida.','Vuelve la confianza, o llega el siguiente rescate.']],
'Los votos dependen de lo que aporta cada país. Estados Unidos tiene suficiente para bloquear las decisiones más importantes.',
['¿Por qué son polémicas las condiciones?','El Fondo dice que sin ajuste la crisis vuelve. Sus críticos, que recortar en plena caída la agrava y lo pagan los más pobres.'],
['34.07','20.06'],[['Los préstamos del FMI','https://www.imf.org/es/About/Factsheets/IMF-Lending'],w('Fondo Monetario Internacional')])

como('dana','Una dana','No es un nombre nuevo para la lluvia de siempre. Describe algo concreto.',[
['Arriba.','Una bolsa de aire frío se separa de la corriente que rodea el polo.'],
['Se queda aislada.','De ahí el nombre: **depresión aislada en niveles altos**. Se mueve despacio y sin rumbo fijo.'],
['Abajo.','El Mediterráneo, caliente tras el verano, llena el aire de humedad.'],
['Montañas.','El viento del este empuja ese aire contra las sierras y lo obliga a subir.'],
['Tormentas.','Se forman una detrás de otra sobre el mismo sitio.'],
['Agua en el suelo.','Barrancos secos se llenan en minutos. El desastre depende de qué hay construido allí.']],
'La dana es un fenómeno. La catástrofe la forman también el urbanismo, los avisos y la respuesta. Un mar más cálido aporta más vapor.',
['¿Toda dana causa inundaciones?','No. Muchas pasan sin apenas lluvia. Hace falta humedad, viento y relieve.'],
['04.08','04.09','11.09'],[w('Depresión aislada en niveles altos'),['Aemet','https://www.aemet.es/es/portada']])

como('golpe','Un golpe de Estado','Quien lo da ya está dentro: es lo que lo distingue de una revolución.',[
['Grupo.','Militares, policías o el propio presidente, que se salta los límites. Esto último es un **autogolpe**.'],
['Momento.','Crisis, derrota militar o un poder dividido.'],
['Objetivos.','Detener al gobierno, tomar comunicaciones, transportes y televisión.'],
['Relato.','«Salvamos a la patria». Se busca que parezca hecho ya.'],
['Coordinación.','Lo decisivo es lo que crean los demás cuarteles: casi todos quieren estar con el ganador.'],
['Desenlace.','Triunfa, fracasa o se parte en dos y lleva a una guerra civil.']],
'Muchos retrocesos de hoy no tienen tanques: se cambian jueces, reglas electorales y medios, paso a paso y con apariencia legal.',
['¿Por qué fue importante el mensaje del rey en la noche del 23 de febrero de 1981?','Porque aclaró a los mandos indecisos que el golpe no contaba con él. Rompió la expectativa de éxito.'],
['32.10','32.09','30.06'],[w('Golpe de Estado'),w('Autogolpe')])

como('conclave','Un cónclave','La monarquía electiva más antigua que queda.',[
['Sede vacante.','El papa muere o renuncia. Gobierna el colegio de cardenales, con poderes limitados.'],
['Electores.','Los cardenales que no han cumplido 80 años.'],
['Encierro.','En la Capilla Sixtina, sin contacto con fuera. Cónclave viene de *con llave*.'],
['Votos.','Hasta cuatro votaciones al día. Hacen falta **dos tercios**.'],
['Humo.','Negro si no hay acuerdo, blanco si lo hay.'],
['Aceptación.','El elegido acepta, escoge nombre y sale al balcón.']],
'El papa es a la vez jefe de una Iglesia y de un Estado de menos de medio kilómetro cuadrado. La **Santa Sede** es quien firma tratados.',
['¿Por qué se encierra a los cardenales?','En el siglo XIII una elección en Viterbo duró casi tres años. Los vecinos los encerraron y les quitaron el techo para que acabaran.'],
['21.05','34.01'],[w('Cónclave'),['Santa Sede','https://www.vatican.va/content/vatican/es.html']])

como('bulo','Un bulo que se hace viral','La mentira corre porque emociona, no porque convenza.',[
['Semilla.','Un dato falso, o uno cierto fuera de sitio: una foto real de otro año.'],
['Emoción.','Indignación, miedo o burla. Compartir da identidad de grupo.'],
['Empujón.','Cuentas automáticas, un perfil famoso o un grupo familiar de mensajería.'],
['Algoritmo.','La red enseña más lo que más reacción provoca.'],
['Salto.','Un medio lo recoge, aunque sea para dudar.'],
['Poso.','El desmentido llega tarde y a menos gente. Queda la duda.']],
'Antes de compartir: ¿quién lo dice?, ¿dónde más aparece?, ¿de cuándo es la imagen? Sal de la página y busca a su autor. Es la **lectura lateral**.',
['Te llega un vídeo de disturbios «de esta mañana». ¿Qué haces primero?','Buscar otras imágenes del mismo sitio y una captura en un buscador de imágenes, para ver si es antiguo.'],
['33.08','01.09'],[w('Noticia falsa','Fake_news'),['Maldita.es','https://maldita.es/']])
