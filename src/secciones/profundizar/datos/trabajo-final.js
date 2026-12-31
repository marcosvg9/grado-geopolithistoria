const RUB=['La pregunta se puede responder con las fuentes que tengo.','He leído al menos diez trabajos de especialistas y conozco la postura contraria a la mía.','Cada afirmación importante lleva cita, y se distingue lo que interpreto yo.','Digo qué no he podido comprobar.','Una persona ajena entiende la introducción y las conclusiones.']
const tf=(id,titulo,corto,entrada,preguntas,metodo,indice,riesgos,fichas,...fuentes)=>dato('t-'+id,{clase:'tfg',titulo,corto,entrada,preguntas,metodo,indice,riesgos,rubrica:RUB,fichas,fuentes})
const base=n=>['Introducción: pregunta, hipótesis y fuentes','Qué se ha escrito ya',...n,'Conclusiones y límites','Bibliografía']
const dialnet=['Dialnet, artículos académicos en español','https://dialnet.unirioja.es/'],scholar=['Google Académico','https://scholar.google.es/']

tf('local','La Guerra Civil o la dictadura en un municipio','Historia · Archivo y entrevistas','Un lugar pequeño permite hacer una investigación de verdad, con papeles que quizá nadie ha mirado.',
['¿Quién ocupó el ayuntamiento antes y después de julio de 1936?','¿Cómo afectó la depuración a los maestros de una comarca?','¿Cómo cambió un pueblo con la emigración de los años sesenta?'],
'Combina actas municipales, prensa, registro civil y entrevistas. Contrasta siempre un recuerdo con un documento, y un documento con quién lo escribió.',
base(['El municipio antes','Los hechos, con sus fuentes','Las personas: trayectorias','Memoria local']),
['Hay familias vivas en los dos lados: cuida los nombres y pide permiso.','El archivo puede estar cerrado o incompleto. Compruébalo antes de fijar la pregunta.','No llames «represaliado» o «verdugo» a nadie sin prueba.'],['29.09','30.01','01.04'],['PARES','https://pares.cultura.gob.es/'],dialnet)
tf('electoral','Geografía del voto','Política y geografía · Datos','Mapas y números para entender por qué se vota distinto en sitios distintos.',
['¿Vota distinto el pueblo que pierde población?','¿Cómo cambió el voto de tu ciudad, barrio a barrio, entre dos elecciones?','¿Qué relación hay entre renta y participación?'],
'Reúne voto y datos sociales por sección censal o municipio. Haz mapas, compara grupos y, si sabes, una regresión sencilla.',
base(['Datos y método','El mapa del voto','Factores que lo acompañan','Un caso de cerca']),
['**Falacia ecológica**: que un barrio pobre vote algo no dice qué vota cada persona pobre.','Las secciones censales cambian de límite.','Que dos cosas vayan juntas no significa que una cause la otra.'],['33.05','40.06','01.08'],['Resultados electorales. Interior','https://infoelectoral.interior.gob.es/'],['INE','https://www.ine.es/'])
tf('conflicto','Por qué se rompen los acuerdos de paz','Relaciones internacionales · Casos comparados','Compara un acuerdo que duró con otro que no.',
['¿Por qué resistió el acuerdo de Irlanda del Norte y se rompieron otros?','¿Qué papel tuvieron las garantías exteriores?','¿Qué efecto tuvo la justicia tras el conflicto?'],
'Elige dos o tres casos que se parezcan en casi todo menos en el resultado. Sigue el proceso paso a paso y busca qué lo cambió.',
base(['Una herramienta para comparar','Caso que duró','Caso que se rompió','Comparación']),
['Con dos casos no se demuestra una ley general.','Elegir solo los casos que te dan la razón arruina el trabajo.','Hay que decidir desde el principio qué significa «durar».'],['36.09','36.01'],['Base de acuerdos de paz PA-X','https://www.peaceagreements.org/'],['Programa de datos de conflictos de Uppsala','https://ucdp.uu.se/'])
tf('historiografia','Un acontecimiento y sus historiadores','Historia · Lectura crítica','No investigas el hecho, sino cómo se ha contado.',
['¿Cómo han cambiado los libros sobre la Reconquista en cien años?','¿Qué pesó más en las explicaciones de 1914, según la época?','¿Cómo cuentan 1492 los manuales de tres países?'],
'Escoge entre cuatro y seis obras de épocas distintas. Con la misma tabla para todas, mira pregunta, fuentes, tesis y contexto del autor.',
base(['El acontecimiento en breve','Primera generación','La ruptura','El debate actual']),
['Un autor no piensa algo solo por la época en que vive.','Hay que leer los libros, no las reseñas.','Lo más nuevo no siempre es lo mejor.'],['01.07','26.01','18.01'],dialnet,scholar)
tf('territorio','Agua, energía o vivienda en un territorio','Geografía · Trabajo de campo y mapas','Un conflicto por el uso del suelo, estudiado de cerca.',
['¿Quién gana y quién pierde con un gran parque solar?','¿Cómo se reparte el agua de una cuenca en años secos?','¿Qué ha cambiado el alquiler turístico en un barrio?'],
'Haz un mapa de usos y de actores. Visita el lugar, entrevista a partes distintas y contrasta sus cifras con las oficiales.',
base(['El territorio','Los actores y sus razones','Análisis de datos y mapas','Alternativas']),
['No confundas a quien más grita con la mayoría.','Las cifras de empresas y plataformas tienen intención.','Los permisos y planes cambian: pon fecha.'],['11.10','07.05','06.05'],['Centro de Descargas del IGN','https://centrodedescargas.cnig.es/CentroDescargas/'],['QGIS','https://qgis.org/'])
tf('europa','Una decisión europea por dentro','Política europea · Documentos','Abrir la caja de una negociación entre veintisiete.',
['¿Cómo se acordó el fondo de recuperación de 2020?','¿Por qué un Estado cambió de postura sobre migración?','¿Influyó el Parlamento en la ley de inteligencia artificial?'],
'Reconstruye el proceso con propuestas, enmiendas, votaciones y declaraciones. Haz una tabla con lo que pedía cada actor y lo que consiguió.',
base(['Los actores y lo que querían','La negociación, paso a paso','Quién logró qué']),
['Muchas reuniones del Consejo son opacas: parte de la historia no estará.','Las memorias de políticos sirven, pero se defienden a sí mismos.','No des por causa lo que solo ocurrió antes.'],['37.07','37.04','37.08'],['EUR-Lex','https://eur-lex.europa.eu/homepage.html?locale=es'],['Archivos históricos de la Unión Europea','https://www.eui.eu/en/academic-units/historical-archives-of-the-european-union'])
tf('conexiones','Historia global desde un producto','Historia · Escala mundial','Seguir el azúcar, la plata, el té o el coltán para contar el mundo.',
['¿Cómo unió la plata a Potosí, Sevilla y China?','¿Qué cambió el algodón en la India, Liverpool y Alabama?','¿Qué dice una ruta actual sobre quién manda?'],
'Sigue el producto por tres lugares y en un periodo corto. En cada lugar pregunta quién trabajaba, quién cobraba y quién decidía.',
base(['El lugar de origen','El camino','El lugar de consumo','Las conexiones y sus límites']),
['Quererlo contar todo: limita años y lugares.','Las monedas y medidas antiguas no se convierten sin más.','No borres a las personas detrás del producto.'],['16.05','16.04','07.07'],['PARES','https://pares.cultura.gob.es/'],['Base de datos del comercio de esclavos','https://www.slavevoyages.org/'])
tf('ideas','Una idea política y sus vidas','Teoría política · Textos','Libertad, pueblo o soberanía no significaban lo mismo hace dos siglos.',
['¿Qué quería decir «nación» en Cádiz en 1812?','¿Cómo ha cambiado la palabra «populismo»?','¿Qué toma Rawls de Kant, y qué le responde Nozick?'],
'Escoge pocos textos y léelos despacio. Mira a quién responde cada uno, qué palabras usa y qué da por supuesto.',
base(['La palabra y su origen','Texto y contexto','Críticas y cambios','Qué queda hoy']),
['No pongas en boca de un autor antiguo un debate de hoy.','Trabaja con la edición completa y una buena traducción.','Resumir no es analizar.'],['31.05','31.10','28.04'],['Biblioteca Virtual Miguel de Cervantes','https://www.cervantesvirtual.com/'],['Enciclopedia de filosofía de Stanford (en inglés)','https://plato.stanford.edu/'])
