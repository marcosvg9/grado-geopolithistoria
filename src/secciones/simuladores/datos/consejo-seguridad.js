// Miembros en 2027. Fuente: nota de prensa GA/12762 de la ONU, 3 de junio de 2026.
// El caso de Zarania es inventado, y también los quince Estados que votan en él. Así se aprende el mecanismo sin atribuir votos a países reales.
dato('consejo-seguridad',{titulo:'Simulador del Consejo de Seguridad: votos, veto y negociación',
permanentes:['China','Estados Unidos','Francia','Reino Unido','Rusia'],
elegidos:['Austria','Baréin','Colombia','Kirguistán','Letonia','Liberia','Portugal','República Democrática del Congo','Trinidad y Tobago','Zimbabue'],
// Rasgos de cada opción: h protege a la población, p presiona al gobierno, i invade la soberanía, c cuesta dinero y tropas, j busca responsables.
clausulas:[
{id:'alto',t:'Alto el fuego',ops:[
['Pedirlo',{h:1},'Los combates bajan unos días. Pedir no obliga, y cada bando espera a que pare el otro.'],
['Exigirlo',{h:2,p:1},'La tregua es obligatoria. Se rompe en algunos frentes, pero hay una norma que invocar.']]},
{id:'ayuda',t:'Ayuda humanitaria',ops:[
['No mencionarla',{},'Los convoyes siguen parados en la frontera.'],
['Con permiso del gobierno',{h:1},'Entran camiones donde el gobierno quiere. A las zonas rebeldes llega poca ayuda.'],
['Por cualquier frontera, sin pedir permiso',{h:3,i:2,p:1},'La ayuda llega también a las zonas rebeldes. El gobierno denuncia una injerencia.']]},
{id:'sanciones',t:'Sanciones',ops:[
['Ninguna',{},'Siguen entrando armas para los dos bandos.'],
['Embargo de armas a todos',{h:1,p:1,i:1},'Llegan menos armas. El contrabando no desaparece.'],
['Embargo y cuentas congeladas a dirigentes',{h:1,p:3,i:2},'La cúpula del gobierno pierde dinero y viajes. Algunos ministros se plantean negociar y otros se enrocan.']]},
{id:'mision',t:'Misión sobre el terreno',ops:[
['Ninguna',{},'Nadie neutral comprueba quién dispara.'],
['Observadores sin armas',{h:1,c:1},'Hay informes diarios sobre las violaciones de la tregua. No pueden impedirlas.'],
['Fuerza de paz que pueda proteger a civiles',{h:3,c:3,i:2},'Los cascos azules protegen varias ciudades. Tardan meses en llegar y faltan helicópteros.']]},
{id:'culpa',t:'A quién se condena',ops:[
['A nadie',{},'El texto no dice quién hizo qué. Las víctimas protestan.'],
['A los abusos de las dos partes',{j:1},'Los dos bandos quedan señalados y ninguno se siente vencedor.'],
['Solo al gobierno',{p:2,j:1},'El gobierno queda aislado. Los rebeldes creen que tienen carta blanca.']]},
{id:'justicia',t:'Justicia',ops:[
['No mencionarla',{},'Las pruebas de los crímenes empiezan a perderse.'],
['Comisión que investigue',{j:1,i:1},'Se guardan pruebas y testimonios para un juicio futuro.'],
['Enviar el caso a la Corte Penal Internacional',{j:3,p:2,i:2},'La fiscalía abre una investigación. Los acusados tienen un motivo más para no dejar el poder.']]}],
// Peso que cada Estado da a cada rasgo y punto de partida. A favor si suma 1 o más; en contra si suma -1 o menos.
estados:[
['Averia',1,'Aliada del gobierno de Zarania. Le vende armas y tiene allí una base.',{h:.3,p:-1,i:-.35,j:-.2},1.6],
['Borelia',1,'Simpatiza con los rebeldes. Rechaza textos que no digan nada.',{h:.3,p:.5,j:.4},-1.9],
['Cordania',1,'Defiende la soberanía por encima de todo. Teme que un día le hagan lo mismo.',{h:.25,p:-.3,i:-.55},.8],
['Delmar',1,'Exige proteger a los civiles y juzgar los crímenes.',{h:.35,j:.5,p:.2},-2],
['Estoria',1,'Quiere ayudar, pero pagará buena parte de la misión.',{h:.4,c:-.6,j:.3},-.6],
['Fenaria',0,'Vecina de Zarania. Acoge a medio millón de refugiados.',{h:.6},-1.7],
['Galdia',0,'Vecina. Vive del comercio con el gobierno.',{h:.3,p:-.6},.6],
['Hestia',0,'Aporta soldados a las misiones de paz.',{h:.35,c:.3},-1],
['Istria del Sur',0,'Pasó por una guerra civil. Pide justicia.',{h:.25,j:.7},-1.2],
['Jovaria',0,'Sigue casi siempre a Averia.',{h:.25,p:-.7,i:-.3},1.2],
['Karelda',0,'No quiere injerencias de las grandes potencias.',{h:.25,i:-.5,p:-.2},.8],
['Lumbria',0,'Pequeña isla que confía en las normas internacionales.',{h:.35,j:.4},-.9],
['Morania',0,'Aliada de Borelia.',{h:.25,p:.5,j:.2},-1],
['Norvia',0,'Le preocupa el gasto. Prefiere textos cortos.',{h:.35,c:-.7},0],
['Ostania',0,'Busca acuerdos: vota lo que condena a los dos bandos.',{h:.3,j:.4,p:-.35},-.2]]})
