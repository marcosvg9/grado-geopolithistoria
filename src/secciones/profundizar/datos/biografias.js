const w=(n,t)=>[n+'. Wikipedia','https://es.wikipedia.org/wiki/'+encodeURI(t||n.replaceAll(' ','_'))]
const v=(id,titulo,fechas,entrada,vida,importa,sombras,pregunta,fichas,wiki,...libros)=>dato('v-'+id,{clase:'vida',titulo,fechas,entrada,vida,importa,sombras,pregunta,fichas,fuentes:[w(...(Array.isArray(wiki)?wiki:[wiki])),...libros.map(l=>[l])]})

v('hatshepsut','Hatshepsut','Egipto, siglo XV a. C.','Fue reina, regente y después **faraón**. Gobernó unos veinte años con barba postiza en las estatuas.',
[['Hija y esposa de faraones','Era hija de Tutmosis I y se casó con su medio hermano, Tutmosis II.'],['Hacia 1479 a. C.','Muere su marido. Gobierna en nombre de Tutmosis III, un niño.'],['Pocos años después','Toma los títulos completos de faraón.'],['Su reinado','Manda construir el templo de Deir el-Bahari y una expedición al país de Punt.'],['Hacia 1458 a. C.','Muere. Le sucede Tutmosis III.']],
'Muestra que el poder tenía forma masculina, no que fuera imposible para una mujer. Se adaptó a las imágenes de rey que todos conocían.',
'Muchos de sus nombres e imágenes fueron borrados al final del reinado de Tutmosis III. Durante mucho tiempo se habló de odio. Como ocurrió unos veinte años tarde, hoy pesa más la idea de proteger la línea de sucesión.',
'¿Qué nos dice que alguien se moleste en borrar un nombre?',['13.06','01.05'],'Hatshepsut','Tyldesley, J. (1996). Hatchepsut. The Female Pharaoh')

v('pericles','Pericles','Atenas, hacia 495 a. C. – 429 a. C.','Dirigió Atenas en su época más brillante sin ser rey. Lo **elegían** cada año.',
[['Hacia 495 a. C.','Nace en una familia poderosa.'],['Hacia 461 a. C.','Se convierte en la voz principal de los demócratas.'],['447 a. C.','Empieza el Partenón.'],['431 a. C.','Estalla la guerra con Esparta.'],['429 a. C.','Muere en una epidemia que arrasa la ciudad.']],
'Se pagó por servir como jurado, así que también podían los pobres. Sus discursos, que conocemos por Tucídides, siguen marcando cómo se habla de democracia.',
'El Partenón se construyó con ayuda del dinero de los aliados, que ya no podían irse. Mujeres, esclavos y extranjeros no votaban. Su propia pareja, **Aspasia**, era extranjera y sufrió burlas públicas.',
'¿Puede una ciudad ser democrática por dentro y dominadora por fuera?',['14.02','14.01'],'Pericles','Tucídides. Historia de la guerra del Peloponeso, libro II')

v('ashoka','Ashoka','India, hacia 304 a. C. – 232 a. C.','Conquistó un reino y luego mandó grabar en piedra que lo **lamentaba**.',
[['Hacia 268 a. C.','Sube al trono del imperio maurya.'],['Hacia 261 a. C.','Conquista Kalinga, en la costa este.'],['Después','Se acerca al budismo y manda grabar sus edictos en rocas y pilares.'],['Reinado','Envía misiones a Sri Lanka y a reinos griegos.'],['232 a. C.','Muere. El imperio se deshace en unas décadas.']],
'Intentó gobernar un territorio enorme y diverso con una moral común: respeto, tolerancia entre creencias, menos matanza de animales. Uno de sus capiteles es hoy el emblema de la India.',
'Lo que sabemos viene sobre todo de sus propios edictos: es también **propaganda**. Se arrepintió, pero no devolvió Kalinga, y mantuvo la pena de muerte.',
'¿Cambia algo un arrepentimiento que no renuncia a lo ganado?',['14.07','05.09'],'Ashoka','Thapar, R. (1961). Aśoka and the Decline of the Mauryas')

v('augusto','Augusto','Roma, 63 a. C. – 14 d. C.','Acabó con la república diciendo que la **restauraba**.',
[['44 a. C.','Asesinan a Julio César, que lo había adoptado.'],['31 a. C.','Vence a Marco Antonio y Cleopatra en Accio.'],['27 a. C.','El Senado le da el nombre de Augusto.'],['26-25 a. C.','Dirige en persona parte de la guerra contra cántabros y astures.'],['14 d. C.','Muere. Le sucede Tiberio.']],
'Dejó en pie el Senado, los cargos y las votaciones, y se quedó con el ejército, las provincias clave y el dinero. Es un ejemplo de cómo se vacía una institución sin cerrarla.',
'La paz llegó tras años de guerra civil y listas de enemigos a los que se podía matar. Fuera de Italia, la **paz romana** fue conquista.',
'¿Qué señales permiten ver que una institución sigue abierta pero ya no manda?',['14.06','14.05','32.09'],['Augusto'],'Goldsworthy, A. (2014). Augusto')

v('mansa-musa','Mansa Musa','Malí, gobernó hacia 1312 – 1337','Su peregrinación dio tanto oro a El Cairo que se dijo que bajó su **precio** durante años.',
[['Hacia 1312','Sube al trono de Malí.'],['1324','Sale hacia La Meca con una gran caravana y pasa por El Cairo.'],['A la vuelta','Trae sabios y arquitectos. Se levanta la mezquita Djinguereber en Tombuctú.'],['Hacia 1337','Muere.'],['1375','El Atlas catalán lo dibuja con una pepita de oro en la mano.']],
'Puso a África Occidental en los mapas de Europa y del mundo islámico. Recuerda que el oro que movía el comercio mediterráneo venía en gran parte del sur del Sáhara.',
'La frase «el más rico de la historia» no se puede comprobar: nadie puede calcular esa fortuna. Las cifras de la caravana vienen de cronistas y hablan también de miles de personas esclavizadas.',
'¿Por qué nos atrae más su riqueza que las universidades y el comercio de Malí?',['15.07','09.03'],'Mansa Musa','Fauvelle, F.-X. (2013). El rinoceronte de oro')

v('gengis','Gengis Kan','Mongolia, hacia 1162 – 1227','Unió a pueblos que se peleaban entre sí y creó el origen del mayor imperio de tierras **continuas**.',
[['Hacia 1162','Nace Temuyín. Pierde a su padre de niño.'],['1206','Una asamblea lo reconoce como Gengis Kan.'],['1211','Empieza la guerra contra los Jin, en el norte de China.'],['1219-1221','Arrasa el imperio de Corasmia, en Asia Central.'],['1227','Muere durante una campaña contra los xi xia.']],
'Organizó el ejército por decenas y miles, mezclando clanes. Premió la lealtad y la capacidad. Sus sucesores protegieron rutas por las que pasaron mercancías, ideas y también enfermedades.',
'Las conquistas mataron a poblaciones enteras. Las cifras de los cronistas son discutidas. En Mongolia es el padre de la patria; en Irán o Irak se recuerda otra cosa.',
'¿Se puede hablar de «paz mongola» sin contar cómo se consiguió?',['15.06','08.06'],'Gengis Kan','Weatherford, J. (2004). Genghis Khan and the Making of the Modern World')

v('leonor','Leonor de Aquitania','Francia e Inglaterra, hacia 1122 – 1204','Reina de Francia y luego de Inglaterra, y dueña por derecho propio de un territorio **enorme**.',
[['1137','Hereda Aquitania y se casa con el futuro Luis VII de Francia.'],['1147','Parte con él a la segunda cruzada.'],['1152','Se anula el matrimonio. A las pocas semanas se casa con Enrique, que será rey de Inglaterra.'],['1173','Apoya la rebelión de sus hijos. Enrique la encierra unos quince años.'],['1189-1199','Gobierna a menudo mientras su hijo Ricardo está fuera.'],['1204','Muere en Fontevraud.']],
'Enseña cómo funcionaba el poder medieval: tierras, matrimonios y familia. Su hija, también Leonor, fue reina de Castilla, y su nieta Blanca, reina de Francia.',
'Cronistas que no la querían contaron escándalos sin prueba. Las famosas «cortes de amor» son en buena parte literatura.',
'¿Cuánto de lo que sabemos de una mujer poderosa lo escribió alguien a quien le molestaba?',['21.08','21.04','21.06'],'Leonor de Aquitania','Turner, R. V. (2009). Eleanor of Aquitaine')

v('abderraman','Abderramán III','Córdoba, 891 – 961','Heredó un emirato roto y dejó un **califato**.',
[['912','Sube al poder con unos 21 años. Buena parte de al-Ándalus no obedece.'],['928','Cae Bobastro, el centro de la rebelión que empezó Omar ben Hafsún.'],['929','Se proclama califa.'],['Desde 936, aproximadamente','Se construye Medina Azahara.'],['939','Lo derrotan en Simancas.'],['961','Muere. Le sucede Alhakén II.']],
'El título de califa era un mensaje al norte de África, donde los fatimíes ya lo usaban. Córdoba fue una de las grandes ciudades del mundo, con embajadas de Bizancio y del Imperio.',
'La convivencia era real y desigual: cristianos y judíos pagaban un impuesto especial. Las fuentes cuentan también ejecuciones crueles. Y su madre era una esclava del norte, algo habitual en la dinastía.',
'¿Qué tienen en común una ciudad palacio y un discurso político?',['26.02','26.09','15.03'],'Abderramán III','Vallvé, J. (2003). Abderramán III')

v('jaldun','Ibn Jaldún','Túnez y El Cairo, 1332 – 1406','Quiso saber **por qué** caen los imperios, no solo contar cuándo.',
[['1332','Nace en Túnez, de familia sevillana.'],['1348-1349','La peste mata a sus padres.'],['1360-1370, aproximadamente','Trabaja para varias cortes. Visita Granada y negocia con Pedro I en Sevilla.'],['1377','Escribe la *Muqaddima*, la introducción a su historia universal.'],['1401','Se entrevista con Tamerlán a las puertas de Damasco.'],['1406','Muere en El Cairo, donde era juez.']],
'Explicó el poder por la **cohesión** de un grupo, que crece en la dureza y se pierde en el lujo. Miró también economía, clima y trabajo. Muchos lo ven como un antecesor de la sociología.',
'Llamarlo «el primer sociólogo» es leerlo desde hoy. Compartía prejuicios de su tiempo, por ejemplo contra los pueblos negros del sur.',
'¿Su idea de ciclos explica algo de hoy, o solo encaja si buscamos los casos que encajan?',['01.07','15.10','26.10'],'Ibn Jaldún','Ibn Jaldún. Introducción a la historia universal (Al-Muqaddimah)')

v('isabel','Isabel I de Castilla','Castilla, 1451 – 1504','No estaba previsto que reinara. Cambió el mapa y dejó decisiones muy **oscuras**.',
[['1469','Se casa con Fernando de Aragón sin permiso del rey Enrique IV.'],['1474','Se proclama reina. Empieza una guerra con los partidarios de Juana.'],['1479','Gana la guerra. Fernando hereda Aragón el mismo año.'],['1492','Cae Granada, se expulsa a los judíos y Colón cruza el Atlántico.'],['1504','Muere en Medina del Campo.']],
'Reforzó la justicia y la hacienda de la Corona y redujo el poder militar de los nobles. La unión fue de personas: cada reino guardó leyes y Cortes.',
'Pidió la Inquisición y firmó la expulsión de los judíos. En 1500 ordenó liberar a indígenas vendidos en Castilla, pero la explotación siguió. Santa para unos y símbolo de intolerancia para otros: el franquismo la usó mucho.',
'¿Qué se gana y qué se pierde al llamarla «fundadora de España»?',['27.01','27.02'],'Isabel I de Castilla','Pérez, J. (1997). Isabel y Fernando. Los Reyes Católicos')

v('malinche','Malinche','México, hacia 1500 – hacia 1529','La entregaron como esclava. Con su voz pasaron las **negociaciones** que cambiaron un continente.',
[['Hacia 1500','Nace en la zona del golfo. De niña acaba en manos de los mayas.'],['1519','La entregan a los españoles con otras mujeres. La bautizan Marina.'],['1519-1521','Traduce del náhuatl. Pronto domina también el castellano.'],['Hacia 1522','Tiene un hijo con Cortés, Martín.'],['1524','Se casa con el español Juan Jaramillo.'],['Hacia 1529','Muere, aún joven.']],
'Sin ella no se entienden las alianzas contra los mexicas. Los códices la dibujan en el centro, a veces más grande que Cortés, y le dan el trato de señora: Malintzin.',
'En México, «malinchismo» llegó a significar preferir lo extranjero. Muchas historiadoras responden que no podía traicionar a una nación que no existía, y que ella había sido vendida. No dejó nada escrito por su mano.',
'¿Qué opciones reales tenía?',['16.02','27.04'],['Malinche','La_Malinche'],'Townsend, C. (2006). Malintzin. Una mujer indígena en la conquista de México')

v('casas','Bartolomé de las Casas','Sevilla y América, 1484 – 1566','Tuvo indígenas a su servicio y se convirtió en su **defensor** más duro.',
[['1502','Llega a La Española.'],['1514','Renuncia a su encomienda.'],['1542','Su denuncia ayuda a que salgan las Leyes Nuevas.'],['1544','Lo consagran obispo de Chiapas. Los colonos lo reciben mal.'],['1550-1551','Debate con Sepúlveda en Valladolid.'],['1552','Publica la *Brevísima relación*.'],['1566','Muere en Madrid.']],
'Defendió que todos los pueblos son racionales y libres. Demuestra que la crítica a la conquista nació durante la propia conquista.',
'Propuso llevar esclavos africanos para aliviar a los indígenas. Más tarde se arrepintió por escrito. Algunas de sus cifras son exageradas, lo que no invalida lo principal.',
'¿Qué vale más para juzgarlo, el error o que lo reconociera?',['27.05','16.04'],'Bartolomé de las Casas','Las Casas, B. de (1552). Brevísima relación de la destrucción de las Indias')

v('maquiavelo','Nicolás Maquiavelo','Florencia, 1469 – 1527','Le dio nombre a la política sin escrúpulos. Él se consideraba **republicano**.',
[['1498','Entra al servicio de la República de Florencia. Viaja como enviado.'],['1512','Vuelven los Médici. Pierde el cargo.'],['1513','Lo detienen y torturan. Escribe *El príncipe* en su casa de campo.'],['Hasta 1519, aproximadamente','Escribe los *Discursos*, sobre las repúblicas.'],['1527','Muere. *El príncipe* se imprime cinco años después.']],
'Separó la pregunta de cómo se conserva el poder de la de cómo debería ser un buen gobernante. Miró lo que los poderosos hacen, no lo que dicen.',
'«El fin justifica los medios» no aparece así en su obra. Se sigue discutiendo si *El príncipe* es un manual, una petición de empleo o un aviso a los ciudadanos.',
'¿Describir una crueldad que funciona es recomendarla?',['31.03','22.01'],'Nicolás Maquiavelo','Maquiavelo, N. El príncipe')

v('njinga','Njinga de Angola','Ndongo y Matamba, hacia 1583 – 1663','Negoció y combatió a los portugueses durante casi **cuarenta** años.',
[['Hacia 1583','Nace en la familia real de Ndongo.'],['1622','Va a Luanda como embajadora. Se cuenta que, sin silla, se sentó sobre una sirvienta.'],['1624','Muere su hermano y toma el poder.'],['Hacia 1631','Conquista Matamba.'],['Años cuarenta','Se alía con los holandeses contra Portugal.'],['1656','Firma la paz.'],['1663','Muere con unos 80 años.']],
'Usó diplomacia, religión, guerra y alianzas según convenía. Recuerda que los reinos africanos no fueron espectadores del comercio atlántico.',
'También participó en la venta de cautivos, como otros gobernantes de la zona. Varias historias sobre su crueldad vienen de misioneros y enemigos.',
'¿Cómo contar la resistencia sin borrar su parte en la trata?',['16.04','09.05'],['Njinga de Ndongo y Matamba','Nzinga_de_Ndongo_y_Matamba'],'Heywood, L. (2017). Njinga of Angola')

v('humboldt','Alexander von Humboldt','Berlín, 1769 – 1859','Subió volcanes para entender que clima, plantas y altura forman un **conjunto**.',
[['1799','Sale de A Coruña con permiso de Carlos IV y con el botánico Bonpland.'],['1800','Recorre el Orinoco.'],['1802','Sube al Chimborazo casi hasta los 5.900 metros.'],['1804','Visita a Jefferson y vuelve a Europa.'],['1829','Viaja por Rusia hasta Siberia.'],['1845','Empieza a publicar *Cosmos*.']],
'Dibujó líneas que unen lugares con la misma temperatura, las **isotermas**, y pisos de vegetación según la altura. Es uno de los padres de la geografía moderna. Advirtió del daño de talar bosques.',
'Dependió de guías, remeros y sabios locales que rara vez se nombran. Condenó la esclavitud, pero sus mapas y datos sirvieron también a imperios y mineros.',
'¿Quién descubre un lugar en el que ya vive gente?',['01.01','04.05','09.09'],'Alexander von Humboldt','Wulf, A. (2015). La invención de la naturaleza')

v('gouges','Olympe de Gouges','Francia, 1748 – 1793','Leyó «derechos del hombre» y preguntó por las **mujeres**.',
[['1748','Nace en Montauban.'],['Años ochenta','Escribe teatro en París, también contra la esclavitud.'],['1791','Publica la *Declaración de los Derechos de la Mujer y de la Ciudadana*.'],['1793','La detienen por un cartel que proponía votar la forma de gobierno.'],['3 de noviembre de 1793','Muere en la guillotina.']],
'Copió la declaración de 1789 artículo por artículo y cambió el sujeto. Así mostró lo que faltaba. «La mujer tiene derecho a subir al cadalso; debe tener también el de subir a la tribuna».',
'Defendió una monarquía limitada y quiso ayudar en la defensa del rey. No la mataron solo por feminista: fue también por oponerse a los jacobinos.',
'¿Qué texto de hoy resistiría mal que le cambiaras el sujeto?',['23.01','31.09'],'Olympe de Gouges','Gouges, O. de (1791). Declaración de los Derechos de la Mujer y de la Ciudadana')

v('louverture','Toussaint Louverture','Haití, hacia 1743 – 1803','De la esclavitud a dirigir la única rebelión de esclavos que acabó en un **Estado**.',
[['Hacia 1743','Nace esclavizado en Saint-Domingue.'],['1791','Estalla la rebelión. Él ya era libre.'],['1794','Francia declara abolida la esclavitud. Él deja a los españoles y lucha con los franceses.'],['1801','Una constitución lo nombra gobernador de por vida.'],['1802','Napoleón manda un ejército. Lo detienen con engaño.'],['1803','Muere preso en los Alpes franceses.'],['1804','Dessalines proclama la independencia de Haití.']],
'Obligó a tomar en serio la palabra «todos» de la Revolución francesa. Su ejemplo asustó a los dueños de esclavos de toda América.',
'Para sostener la economía impuso trabajo obligatorio en las plantaciones. Gobernó con poder personal. Y de joven, ya libre, llegó a tener algún esclavo.',
'¿Por qué esta revolución aparece mucho menos en los libros que la francesa?',['17.02','23.02'],['Toussaint Louverture'],'James, C. L. R. (1938). Los jacobinos negros')

v('bolivar','Simón Bolívar','Venezuela, 1783 – 1830','Ganó las guerras y perdió la **unión** con la que soñaba.',
[['1783','Nace en Caracas, en una familia rica.'],['1813','Entra en Caracas. Le llaman Libertador.'],['1815','Escribe en el exilio la *Carta de Jamaica*.'],['1819','Cruza los Andes y vence en Boyacá. Nace la Gran Colombia.'],['1824','Victorias de Junín y Ayacucho en Perú.'],['1826','Reúne el Congreso de Panamá, con pocos resultados.'],['1830','Muere en Santa Marta. La Gran Colombia se rompe.']],
'Unió guerra y pensamiento político. Dudaba de copiar constituciones ajenas a sociedades divididas por raza y riqueza.',
'Decretó la guerra a muerte contra los españoles. Acabó tomando poderes de dictador en 1828 y propuso una presidencia de por vida. Gobiernos de signo opuesto lo han hecho suyo.',
'¿Se le puede citar para defender hoy cualquier cosa? Busca dos usos contrarios.',['17.03','28.05'],'Simón Bolívar','Lynch, J. (2006). Simón Bolívar')

v('marx','Karl Marx','Tréveris y Londres, 1818 – 1883','Quiso explicar el capitalismo y ayudar a **acabar** con él.',
[['1818','Nace en Tréveris.'],['1848','Publica con Engels el *Manifiesto comunista*.'],['1849','Se exilia en Londres. Vive años con apuros.'],['1864','Participa en la Primera Internacional.'],['1867','Sale el primer tomo de *El capital*.'],['1883','Muere. Engels publica los otros dos tomos.']],
'Puso el trabajo, la propiedad y la lucha entre clases en el centro de la historia. Hay que conocerlo también para discutirlo.',
'Esperaba revoluciones en los países más industriales, y llegaron en Rusia y China. Regímenes que usaron su nombre mataron a millones. Se discute cuánto de eso está en sus textos y cuánto en quienes los usaron. Predijo un empobrecimiento que en Europa occidental no se cumplió así.',
'¿Es justo juzgar una idea por lo que otros hacen con ella? ¿Aplicas lo mismo a las que te gustan?',['31.07','17.05','18.04'],'Karl Marx','Sperber, J. (2013). Karl Marx. Una vida decimonónica')

v('bismarck','Otto von Bismarck','Prusia, 1815 – 1898','Un conservador que cambió Europa y creó los primeros **seguros** obligatorios.',
[['1862','Es nombrado jefe del gobierno de Prusia.'],['1864-1871','Tres guerras: contra Dinamarca, Austria y Francia.'],['1871','Se proclama el Imperio alemán en Versalles.'],['1878','Leyes contra los socialistas.'],['1883-1889','Seguros de enfermedad, accidentes y vejez.'],['1884-1885','Conferencia de Berlín sobre África.'],['1890','Guillermo II fuerza su salida.']],
'Tras unificar Alemania prefirió no arriesgar y tejió alianzas para aislar a Francia. Sus seguros son la raíz de una de las grandes formas de Estado de bienestar.',
'Dio derechos sociales y quitó libertades políticas a la vez: quería restar votos al socialismo. Persiguió también a católicos y polacos.',
'¿Importa que una buena medida se tome por malas razones?',['23.04','23.07','24.03'],'Otto von Bismarck','Steinberg, J. (2011). Bismarck. A Life')

v('campoamor','Clara Campoamor','Madrid, 1888 – 1972','Defendió el voto de las mujeres aunque su propio partido **dudaba**.',
[['1888','Nace en una familia trabajadora. Empieza a trabajar de niña.'],['1924','Se licencia en Derecho con 36 años.'],['1931','Es elegida diputada. Las mujeres podían ser elegidas, pero no votar.'],['1 de octubre de 1931','Las Cortes aprueban el sufragio femenino: 161 a 121.'],['1933','Las españolas votan en unas generales. Ella pierde su escaño.'],['1936','Se exilia.'],['1972','Muere en Lausana.']],
'Defendió un principio frente al cálculo. **Victoria Kent** pedía aplazarlo por miedo a un voto conservador. El debate sigue siendo una lección sobre derechos y conveniencia.',
'Se culpó al voto femenino de la derrota de la izquierda en 1933. Los datos apuntan más a su división y a la abstención. Escribió también con dureza sobre la violencia en el Madrid republicano de 1936.',
'¿Debe depender un derecho de a quién se espera que beneficie?',['29.06','33.01'],'Clara Campoamor','Campoamor, C. (1936). El voto femenino y yo. Mi pecado mortal')

v('gandhi','Mahatma Gandhi','India, 1869 – 1948','Convirtió el no obedecer en una **fuerza** de masas.',
[['1893','Llega a Sudáfrica como abogado. Vive la discriminación.'],['1915','Vuelve a la India.'],['1920-1922','Primera gran campaña de no cooperación.'],['1930','Marcha de la Sal.'],['1942','Campaña «Abandonad la India». Lo encarcelan.'],['1947','Independencia y partición, que rechazaba.'],['30 de enero de 1948','Lo asesina un nacionalista hindú.']],
'La desobediencia sin violencia pone al poder ante un dilema: ceder o pegar a gente desarmada delante de todos. Inspiró a Martin Luther King y a otros.',
'En Sudáfrica escribió frases racistas sobre los africanos negros. Discutió con **Ambedkar**, que veía en él demasiada paciencia con las castas. Los experimentos de castidad con jóvenes de su entorno se critican con razón. La independencia tuvo además otras causas.',
'¿Funciona la no violencia contra un poder al que no le importa ser visto?',['19.04','17.08','19.08'],'Mahatma Gandhi','Guha, R. (2018). Gandhi. The Years That Changed the World')

v('roosevelt','Eleanor Roosevelt','Estados Unidos, 1884 – 1962','Presidió la comisión que escribió la **Declaración Universal** de Derechos Humanos.',
[['1884','Nace en Nueva York, sobrina de un presidente.'],['1933-1945','Primera dama. Da ruedas de prensa y escribe una columna casi diaria.'],['1939','Deja una asociación que vetó a la cantante negra Marian Anderson.'],['1946','Preside la comisión de derechos humanos de la ONU.'],['10 de diciembre de 1948','Se aprueba la Declaración: 48 a favor, ninguno en contra, 8 abstenciones.'],['1962','Muere en Nueva York.']],
'Logró que delegados de países y religiones muy distintos firmaran un mismo texto. Trabajó con el chino Peng Chun Chang, el libanés Charles Malik o la india Hansa Mehta, que cambió «todos los hombres» por «todos los seres humanos».',
'La Declaración no obligaba. Su propio gobierno frenó que la ONU tratara la segregación en Estados Unidos, y ella siguió esa línea en parte.',
'¿Sirve una promesa que nadie puede obligar a cumplir?',['18.10','34.06','19.08'],'Eleanor Roosevelt','Glendon, M. A. (2001). Un mundo nuevo')

v('arendt','Hannah Arendt','Alemania y Estados Unidos, 1906 – 1975','Huyó del nazismo y dedicó su obra a entender cómo fue **posible**.',
[['1906','Nace en una familia judía de Hannover.'],['1933','La detienen unos días. Escapa a París.'],['1941','Llega a Nueva York. Durante años no tiene nacionalidad.'],['1951','Publica *Los orígenes del totalitarismo*.'],['1961','Asiste en Jerusalén al juicio de Eichmann.'],['1963','Sale *Eichmann en Jerusalén*.'],['1975','Muere en Nueva York.']],
'Habló del «derecho a tener derechos»: sin Estado que te reconozca, los derechos humanos quedan en el aire. Y de la **banalidad del mal**: se puede hacer algo monstruoso sin pensar en ello.',
'Se le reprochó su dureza con los consejos judíos. Investigaciones posteriores, como la de Bettina Stangneth, muestran a un Eichmann nazi convencido, no un simple empleado. En 1959 escribió contra forzar la integración escolar en Little Rock, un texto muy criticado.',
'Si se equivocó con Eichmann, ¿deja de servir su idea?',['31.08','18.09','05.07'],'Hannah Arendt','Arendt, H. (1951). Los orígenes del totalitarismo')

v('mao','Mao Zedong','China, 1893 – 1976','Unificó China y llevó a su pueblo a la mayor **hambruna** conocida.',
[['1893','Nace en Hunan, en una familia campesina con tierras.'],['1934-1935','Larga Marcha. Gana peso en el partido.'],['1 de octubre de 1949','Proclama la República Popular.'],['1958','Gran Salto Adelante. Sigue una hambruna con decenas de millones de muertos.'],['1966','Lanza la Revolución Cultural.'],['1972','Recibe a Nixon.'],['1976','Muere en Pekín.']],
'Adaptó el marxismo a un país de campesinos. Al acabar su época habían mejorado la alfabetización y la esperanza de vida, aunque con un coste humano terrible.',
'El partido dijo en 1981 que sus méritos pesaban más que sus errores. Los estudios sobre la hambruna dan cifras de 15 a 45 millones o más. En China no se puede investigar con libertad.',
'¿Quién decide allí qué se puede recordar, y qué efecto tiene?',['19.02','42.04','32.04'],'Mao Zedong','Dikötter, F. (2010). La gran hambruna en la China de Mao')

v('mandela','Nelson Mandela','Sudáfrica, 1918 – 2013','Pasó 27 años preso y salió a **negociar** con quienes lo encerraron.',
[['1944','Entra en el Congreso Nacional Africano.'],['1961','Tras la matanza de Sharpeville, ayuda a crear su brazo armado.'],['1964','Lo condenan a cadena perpetua.'],['11 de febrero de 1990','Sale de la cárcel.'],['1993','Nobel de la Paz junto a De Klerk.'],['1994-1999','Es presidente.'],['2013','Muere en Johannesburgo.']],
'Evitó una guerra civil que muchos esperaban. Dejó el poder tras un solo mandato. La Comisión de la Verdad ofreció amnistía a cambio de contar lo hecho.',
'No fue siempre pacifista. Estados Unidos lo tuvo en una lista de terrorismo hasta 2008. Dentro de Sudáfrica hay quien cree que cedió demasiado: la igualdad ante la ley no trajo igualdad de riqueza. Él mismo reconoció que reaccionó tarde ante el sida.',
'¿Se puede tener reconciliación sin reparto?',['20.03','36.09'],'Nelson Mandela','Mandela, N. (1994). El largo camino hacia la libertad')

v('gorbachov','Mijaíl Gorbachov','Unión Soviética, 1931 – 2022','Quiso **reformar** la Unión Soviética y la Unión Soviética desapareció.',
[['1985','Llega a la dirección del partido con 54 años.'],['1986','Accidente de Chernóbil. Impulsa la transparencia.'],['1987','Firma con Reagan la retirada de misiles de alcance medio.'],['1989','No envía tanques cuando caen los gobiernos del Este.'],['1990','Nobel de la Paz.'],['Agosto de 1991','Fracasa un golpe contra él. Yeltsin sale reforzado.'],['25 de diciembre de 1991','Dimite.']],
'Su decisión más importante fue **no** usar la fuerza en Europa del Este. Pocas veces un imperio ha soltado tanto con tan poca guerra.',
'Sí hubo muertos por la represión en Tiflis, Vilna y Bakú. La economía se hundió. Admirado en Occidente, muchos rusos lo culpan del caos posterior. En 2014 apoyó la anexión de Crimea.',
'¿Fracasó, si lo que consiguió no era lo que buscaba?',['19.10','24.07','24.04'],['Mijaíl Gorbachov'],'Taubman, W. (2017). Gorbachov. Vida y época')

v('suarez','Adolfo Suárez','España, 1932 – 2014','Hombre del régimen, desmontó el **régimen** desde dentro.',
[['1932','Nace en Cebreros, Ávila.'],['1969-1973','Dirige la televisión pública.'],['Julio de 1976','El rey lo nombra presidente. Sorprende a casi todos.'],['Noviembre de 1976','Las Cortes franquistas votan la Ley para la Reforma Política.'],['Abril de 1977','Legaliza el Partido Comunista.'],['15 de junio de 1977','Gana las primeras elecciones libres.'],['29 de enero de 1981','Anuncia su dimisión.'],['2014','Muere en Madrid.']],
'Negoció deprisa y con todos: los Pactos de la Moncloa y la Constitución son de esos años. El 23 de febrero de 1981 fue de los pocos que no se tiraron al suelo.',
'Había sido ministro secretario general del Movimiento. Su partido se deshizo entre peleas. La Transición no fue solo cosa de dirigentes: hubo huelgas, manifestaciones y también cientos de muertos por violencia política.',
'¿Cuánto cambian la historia las personas y cuánto la presión de la calle?',['30.05','30.06'],'Adolfo Suárez','Cercas, J. (2009). Anatomía de un instante')

v('veil','Simone Veil','Francia, 1927 – 2017','Superviviente de Auschwitz y primera presidenta del Parlamento Europeo **elegido** por votación.',
[['1927','Nace en Niza, en una familia judía.'],['Primavera de 1944','La detienen en Niza y la deportan a Auschwitz con 16 años. Pierde a sus padres y a su hermano.'],['1974','Es ministra de Sanidad.'],['Enero de 1975','Entra en vigor la ley que despenaliza el aborto.'],['1979-1982','Preside el Parlamento Europeo.'],['2017','Muere en París. Un año después entra en el Panteón.']],
'Para ella, la unión con Alemania no era olvidar, sino la forma de que no se repitiera. Defendió la ley del aborto ante una cámara con nueve mujeres, entre insultos.',
'Fue de centroderecha y se la reclama desde muchos lados. La ley de 1975 era limitada y temporal al principio: ella misma presentaba el aborto como un último recurso. Quienes se oponen al aborto siguen discutiendo esa ley.',
'¿Qué autoridad da haber sufrido algo, y qué límites tiene?',['37.03','24.02','18.09'],'Simone Veil','Veil, S. (2007). Una vida')

v('maathai','Wangari Maathai','Kenia, 1940 – 2011','Empezó con siete **árboles** y acabó enfrentándose a un gobierno.',
[['1940','Nace en Ihithe, en las tierras altas de Kenia.'],['1971','Se doctora en Nairobi. Es la primera mujer de África Oriental y Central en lograrlo.'],['1977','Funda el Movimiento Cinturón Verde.'],['1989','Frena una torre en el parque Uhuru de Nairobi.'],['1999','La golpean cuando protesta en el bosque de Karura.'],['2002','Es elegida diputada.'],['2004','Nobel de la Paz, la primera mujer africana.'],['2011','Muere en Nairobi.']],
'Unió tres cosas: suelo, ingresos de las mujeres y democracia. Plantar daba leña y agua cerca de casa, y también enseñaba a organizarse. El movimiento cuenta más de cincuenta millones de árboles.',
'Se le atribuyeron en 2004 palabras que decían que el sida era un arma creada en un laboratorio, algo falso. Ella aclaró después que no lo creía. Contar árboles plantados tampoco dice cuántos siguen vivos.',
'¿Por qué plantar árboles podía molestar a un presidente?',['34.10','06.08','19.05'],'Wangari Maathai','Maathai, W. (2006). Con la cabeza bien alta')
