(function () {
  const basePreguntasRaw = `
¿Cuál es la capital de Francia?|París
¿Cuál es el planeta más grande del sistema solar?|Júpiter
¿Quién escribió 'Cien años de soledad'?|Gabriel García Márquez
¿Cuál es el océano más grande del mundo?|El océano Pacífico
¿Cuántos días tiene un año bisiesto?|366 días
¿Cuál es el animal terrestre más rápido?|El guepardo
¿Cuál es la fórmula química del agua?|H2O
¿Cuántas patas tiene una araña?|8 patas
¿Cuál es la capital de Japón?|Tokio
¿Quién pintó la Mona Lisa?|Leonardo da Vinci
¿Cuál es el metal que es líquido a temperatura ambiente?|El mercurio
¿Cuántos jugadores tiene un equipo de fútbol en la cancha?|11 jugadores
¿Qué órgano bombea la sangre en el cuerpo humano?|El corazón
¿Cuál es el desierto cálido más grande del mundo?|El Sahara
¿Cuántos huesos tiene el cuerpo humano adulto?|206 huesos
¿Cuál es la moneda oficial de Estados Unidos?|El dólar
¿Qué animal es conocido como el rey de la selva?|El león
¿Cuántos lados tiene un hexágono?|6 lados
¿Quién descubrió la penicilina?|Alexander Fleming
¿Cuál es la montaña más alta del mundo?|El Everest
¿Qué gas necesitamos para respirar?|El oxígeno
¿Cuál es la capital de Argentina?|Buenos Aires
¿Qué planeta es conocido como el planeta rojo?|Marte
¿Quién escribió 'Don Quijote de la Mancha'?|Miguel de Cervantes
¿De qué país es originario el sushi?|De Japón
¿Cuál es el continente más grande del mundo?|Asia
¿Cuántos corazones tiene un pulpo?|3 corazones
¿Qué instrumento tiene teclas blancas y negras?|El piano
¿Cómo se llama el satélite natural de la Tierra?|La Luna
¿Cuántas estaciones tiene el año?|4 estaciones
¿Qué vitamina obtenemos principalmente del sol?|La vitamina D
¿Qué color resulta de mezclar azul y amarillo?|El verde
¿Cuál es la capital de Italia?|Roma
¿Cuántos segundos tiene un minuto?|60 segundos
¿Cuántos colores tiene el arcoíris?|7 colores
¿Cuál es el país más poblado del mundo?|India
¿Cuál es la capital de Colombia?|Bogotá
¿Cuál es el país más pequeño del mundo?|El Vaticano
¿Cuál es el océano más pequeño del mundo?|El océano Ártico
¿Qué órgano produce la insulina?|El páncreas
¿Cuál es el elemento químico más abundante en el universo?|El hidrógeno
¿Qué país ganó el Mundial de Fútbol 2022?|Argentina
¿Cuál es el libro más vendido de la historia?|La Biblia
¿A qué temperatura hierve el agua a nivel del mar?|100 °C
¿Quién fue el primer hombre en pisar la Luna?|Neil Armstrong
¿Cuál es el hueso más largo del cuerpo humano?|El fémur
¿Qué país tiene forma de bota?|Italia
¿Cuál es la capital de Brasil?|Brasilia
¿Cuál es la capital de Chile?|Santiago de Chile
¿Cuál es la capital de Perú?|Lima
¿Qué planeta tiene los anillos más visibles?|Saturno
¿Cuál es el idioma más hablado del mundo por número de hablantes nativos?|El chino mandarín
¿Cuál es la capital constitucional de Bolivia?|Sucre
¿Cuál es la sede de gobierno de Bolivia?|La Paz
¿En qué año se fundó la República de Bolivia?|En 1825 (6 de agosto)
¿Cómo se llama el salar más grande del mundo en Bolivia?|El Salar de Uyuni
¿Qué lago comparten Bolivia y Perú?|El Lago Titicaca
¿Cuántos departamentos tiene Bolivia?|9 departamentos
¿Qué departamento boliviano es famoso por su Carnaval y la Diablada?|Oruro
¿Cuál es la moneda oficial de Bolivia?|El Boliviano
¿Qué ciudad boliviana es conocida como la 'Tacita de Plata'?|Sucre
¿Cuál es el ave nacional de Bolivia?|El Cóndor Andino
¿Qué flores son símbolo nacional de Bolivia?|La Kantuta y el Patujú
¿Quién escribió la letra del Himno Nacional de Bolivia?|José Ignacio de Sanjinés
¿Qué compositor creó la música del Himno Nacional de Bolivia?|Leopoldo Benedetto Vincenti
¿En qué ciudad se encuentra el Cristo de la Concordia?|Cochabamba
¿Cuál es el río más largo de Bolivia?|El río Mamoré
¿Qué héroe boliviano murió en la batalla de Iquique?|Eduardo Abaroa
¿Cuál es la ciudad más alta del mundo con más de un millón de habitantes, ubicada en Bolivia?|El Alto / La Paz
¿Qué plato boliviano es una empanada rellena que se come caliente, especialmente en la mañana?|La salteña
Nombra los 9 departamentos de Bolivia en menos de 15 segundos.|La Paz, Oruro, Potosí, Cochabamba, Chuquisaca, Tarija, Santa Cruz, Beni y Pando.
Nombra 5 platos típicos de diferentes departamentos de Bolivia sin repetir departamento.|Plato paceño (La Paz), silpancho (Cochabamba), charquekan (Oruro), kalapurka (Potosí), majadito (Santa Cruz), mondongo (Chuquisaca), saice (Tarija), keperí (Beni), sudado de surubí (Pando).
Nombra 4 líneas del teleférico de La Paz y El Alto (por su color).|Roja, Amarilla, Verde, Azul, Naranja, Blanca, Celeste, Morada, Café o Plateada.
Nombra 3 equipos clásicos o históricos del fútbol boliviano.|Bolívar, The Strongest, Jorge Wilstermann, Blooming, Oriente Petrolero, San José, Aurora, Real Potosí, etc.
Nombra 3 danzas del Carnaval de Oruro en menos de 10 segundos.|Diablada, Morenada, Caporales, Tinkus, Tobas, Llamerada, Kullawada, Pujllay, etc.
Nombra 4 animales típicos de la fauna boliviana.|Llama, alpaca, vicuña, cóndor, jaguar, capibara, oso jucumari, bufeo, quirquincho, paraba.
Nombra 3 cosas que se compran en miniatura en la feria de Alasitas.|Casas, autos, títulos profesionales, billetes, pasaportes, víveres, etc.
Nombra 3 barrios o zonas conocidas de la ciudad donde estás jugando ahora mismo.|Validan los demás jugadores en la mesa.
Nombra 3 grupos o artistas musicales bolivianos.|Los Kjarkas, Savia Andina, Ch'ila Jatun, Octavia, Azul Azul, Track, PK2, Loukass, Bonny Lovy, Corona, etc.
Nombra 3 provincias o pueblos turísticos de Bolivia.|Copacabana, Coroico, Sorata, Uyuni, Samaipata, Rurrenabaque, Roboré, Tarabuco, Villa Tunari, Tupiza.
¿Qué plato lleva arroz, papa frita, carne apanada gigante, huevo frito y ensaladita de tomate con cebolla?|El Silpancho (Cochabamba).
¿Qué diferencia al 'Charquekan' de Oruro del 'Majadito' de Santa Cruz?|El charquekan lleva carne seca desmenuzada frita con mote, papa con cáscara, huevo duro y queso; el majadito es arroz cocido con urucú y charque o pollo, servido con plátano frito y huevo.
¿Qué plato típico de Potosí se sirve hirviendo con una piedra volcánica caliente adentro?|La Kalapurka.
¿Qué es un 'Trancapecho'?|Es un sándwich cochabambino relleno básicamente de todo un silpancho.
¿Qué se le pone a un 'Cuñapé' cruceño para que tenga su sabor clásico?|Queso y almidón (harina) de yuca.
¿Qué plato boliviano lleva chorizo, carne de res, salchicha, huevo duro, papas fritas, tomate, cebolla y locoto, y se come para compartir?|El Pique Macho.
¿Qué bebida se hace con maíz morado o amarillo, canela y clavo de olor, y nunca falta en el desayuno frío con pastel?|El Api.
¿Qué bebida alcohólica típica boliviana se mezcla con ginger ale o sprite y limón para hacer un 'Chuflay'?|Singani.
¿Qué se come tradicionalmente en Bolivia para la 'San Juan' (23 de junio)?|Salchichas / hot dogs (salchipapas o panchos).
¿Qué fruta es la base del 'Mocochinchi'?|El durazno deshidratado (pelón).
¿De qué está hecho el 'Sonso' típico del oriente boliviano?|Yuca molida con queso.
¿Qué sopa boliviana es famosa por llevar maní molido, papas fritas en hilo (papa paja) y carne?|La Sopa de Maní.
¿Qué postre o pan típico de la mesa de Todos Santos tiene forma de muñeca o niño?|La Tantawawa.
¿Cuál es el plato típico de Chuquisaca (Sucre) que lleva ají colorado, cuero de chancho, mote y papa?|El Mondongo chuquisaqueño.
¿Qué plato paceño lleva choclo, papa, queso frito, habas y a veces un buen pedazo de carne o asado?|El Plato Paceño.
Si un amigo te dice 'está yapa', o le pide 'una yapita' a la casera, ¿qué está pidiendo?|Un poquito más gratis de lo que compró.
¿Qué significa decir que alguien 'tiene ch'aqui'?|Que tiene resaca después de haber tomado.
¿Qué significa la palabra 'pahuichi' o 'jichi' en el oriente boliviano?|Pahuichi es una casita o cabaña rústica de techo de motacú; jichi es un espíritu mítico protector del agua o del monte.
¿Qué significa decir 'qué churo' o 'qué chura' en Tarija?|Qué bonito, qué lindo o qué simpático.
Si en La Paz te dicen 'no seas llunku', ¿qué te están diciendo?|Que no seas adulador, lambiscón o chupamedias.
¿Qué es una 'ch'alla'?|El ritual de rociar alcohol, cerveza, vino o mixtura para agradecer y pedir suerte a la Pachamama.
¿Qué significa 'estar yesca' o 'estar chiro'?|Estar sin dinero, misio.
¿Qué significa cuando un boliviano dice 'ahorita vengo'?|Puede ser en 5 minutos, en 2 horas o nunca.
¿Cómo se le llama en Bolivia al 'dinero' o 'plata' en jerga callejera?|Lukas, plata, billete, sencillo, suelto.
¿Qué significa 'elay' en el oriente boliviano?|Significa 'ahí tienes', 'mira pues', o 'toma eso'.
¿Qué significa 'hacer vaquita'?|Juntar dinero entre todos los amigos para comprar algo.
¿Qué es un 'minibus' o 'trufi' y qué significa gritar '¡esquina!'?|Son el transporte público; gritar '¡esquina!' es avisar al chofer que te deje en la próxima esquina.
¿Qué significa 'wawa'?|Bebé o niño pequeño.
¿Qué es el 'mal de ojo' o 'k'oa'?|La k'oa es una planta o sahumerio que se quema en ofrendas a la Pachamama.
¿Qué significa 'achachay' y 'arrarray'?|Achachay es '¡qué frío!' y arrarray es '¡qué calor!'.
Verdadero o Falso: El Salar de Uyuni es el desierto de sal más grande del mundo.|Verdadero.
Verdadero o Falso: Bolivia solo tiene un idioma oficial.|Falso (el castellano más 36 lenguas indígenas originarias).
¿Qué ciudad boliviana tiene el sistema de teleférico urbano más extenso y alto del mundo?|La Paz conectada con El Alto.
¿Qué carretera famosa de los Yungas era conocida como la 'Carretera de la Muerte'?|El camino antiguo a los Yungas (La Paz - Coroico).
¿Qué parque nacional boliviano es famoso porque se pueden ver huellas reales de dinosaurios?|Toro Toro y Cal Orck'o en Sucre.
¿En qué departamento está el Cristo de la Concordia?|Cochabamba.
¿Qué ciudad boliviana es famosa por su cerámica, su vino de altura y su baile de 'la rueda chapaca'?|Tarija.
¿En qué ciudad se encuentra la Casa Nacional de la Moneda?|Potosí.
¿Qué isla del lago Titicaca es considerada en la mitología inca el lugar donde nació el Sol?|La Isla del Sol.
¿Qué departamento de Bolivia es el más grande en superficie?|Santa Cruz.
¿Y cuál es el departamento más pequeño en superficie?|Tarija.
¿En qué departamento queda la ciudad de Cobija?|Pando.
¿En qué año clasificó Bolivia por última vez a un Mundial de Fútbol?|En 1994.
¿Quién es el máximo goleador histórico de la Selección Boliviana de Fútbol?|Marcelo Martins Moreno.
¿Cómo se llama el estadio principal de La Paz donde juega la Selección?|Estadio Hernando Siles.
¿Cuál es la altura aproximada del aeropuerto de El Alto?|Alrededor de 4.060 msnm.
¿Qué famoso grupo boliviano demandó a los creadores de la 'Lambada' por 'Llorando se fue'?|Los Kjarkas.
¿Qué bebida gaseosa boliviana de color naranja o amarillo con sabor a fruta local es un ícono?|Papaya Salvietti, Simba o Cascada.
¿De qué color son los billetes actuales de 10, 20, 50, 100 y 200 bolivianos?|10 = Azul, 20 = Naranja, 50 = Morado, 100 = Rojo, 200 = Café/Marrón.
`.trim().split('\n');

  const basePreguntas = basePreguntasRaw.map(line => {
    const idx = line.indexOf('|');
    return { p: line.slice(0, idx).trim(), r: line.slice(idx + 1).trim() };
  });

  const out = [];
  const vistos = new Set();
  const add = (p, r, t) => {
    if (!p || !r || vistos.has(p)) return;
    vistos.add(p);
    out.push(t ? { p, r, t } : { p, r });
  };

  basePreguntas.forEach(x => add(x.p, x.r, x.t));

  const capitalesRaw = `
Afganistán|Kabul
Albania|Tirana
Alemania|Berlín
Andorra|Andorra la Vella
Angola|Luanda
Arabia Saudita|Riad
Argelia|Argel
Argentina|Buenos Aires
Australia|Camberra
Austria|Viena
Bélgica|Bruselas
Brasil|Brasilia
Canadá|Ottawa
Chile|Santiago de Chile
China|Pekín
Colombia|Bogotá
Corea del Sur|Seúl
Costa Rica|San José
Cuba|La Habana
Dinamarca|Copenhague
Ecuador|Quito
Egipto|El Cairo
El Salvador|San Salvador
España|Madrid
Estados Unidos|Washington D. C.
Francia|París
Grecia|Atenas
Guatemala|Ciudad de Guatemala
Honduras|Tegucigalpa
India|Nueva Delhi
Indonesia|Yakarta
Inglaterra|Londres
Irak|Bagdad
Irán|Teherán
Irlanda|Dublín
Israel|Jerusalén
Italia|Roma
Japón|Tokio
México|Ciudad de México
Nicaragua|Managua
Noruega|Oslo
Nueva Zelanda|Wellington
Países Bajos|Ámsterdam
Panamá|Ciudad de Panamá
Paraguay|Asunción
Perú|Lima
Portugal|Lisboa
Reino Unido|Londres
República Dominicana|Santo Domingo
Rusia|Moscú
Sudáfrica|Pretoria
Suecia|Estocolmo
Suiza|Berna
Tailandia|Bangkok
Turquía|Ankara
Ucrania|Kiev
Uruguay|Montevideo
Venezuela|Caracas
Vietnam|Hanói
Filipinas|Manila
Malasia|Kuala Lumpur
Singapur|Singapur
Pakistán|Islamabad
Bangladesh|Daca
Etiopía|Adís Abeba
Kenia|Nairobi
Marruecos|Rabat
Nigeria|Abuya
Senegal|Dakar
Túnez|Túnez
Líbano|Beirut
Siria|Damasco
Jordania|Amán
Catar|Doha
Emiratos Árabes Unidos|Abu Dabi
Polonia|Varsovia
República Checa|Praga
Hungría|Budapest
Rumania|Bucarest
Bulgaria|Sofía
Serbia|Belgrado
Croacia|Zagreb
Eslovenia|Liubliana
Eslovaquia|Bratislava
Islandia|Reikiavik
Finlandia|Helsinki
`.trim().split('\n');

  capitalesRaw.forEach(line => {
    const [pais, cap] = line.split('|');
    add(`¿Cuál es la capital de ${pais}?`, cap);
  });

  const elementosRaw = `
Hidrógeno|H
Helio|He
Litio|Li
Berilio|Be
Boro|B
Carbono|C
Nitrógeno|N
Oxígeno|O
Flúor|F
Neón|Ne
Sodio|Na
Magnesio|Mg
Aluminio|Al
Silicio|Si
Fósforo|P
Azufre|S
Cloro|Cl
Argón|Ar
Potasio|K
Calcio|Ca
Hierro|Fe
Cobre|Cu
Zinc|Zn
Plata|Ag
Oro|Au
Mercurio|Hg
Plomo|Pb
Estaño|Sn
Yodo|I
Uranio|U
Platino|Pt
Níquel|Ni
Manganeso|Mn
Cromo|Cr
Cobalto|Co
`.trim().split('\n');

  elementosRaw.forEach(line => {
    const [nombre, sim] = line.split('|');
    add(`¿Cuál es el símbolo químico de ${nombre}?`, sim);
    add(`¿Qué elemento tiene el símbolo químico '${sim}'?`, nombre);
  });

  for (let a = 2; a <= 14; a++) {
    for (let b = 2; b <= 14; b++) {
      add(`¿Cuánto es ${a} × ${b}?`, String(a * b), 10);
    }
  }
  for (let i = 0; i < 80; i++) {
    const a = 12 + ((i * 13) % 89);
    const b = 7 + ((i * 19) % 72);
    add(`¿Cuánto es ${a} + ${b}?`, String(a + b), 8);
  }
  for (let i = 0; i < 70; i++) {
    const a = 40 + ((i * 23) % 140);
    const b = 5 + ((i * 17) % 30);
    add(`¿Cuánto es ${a} - ${b}?`, String(a - b), 8);
  }
  for (let i = 0; i < 60; i++) {
    const b = 2 + ((i * 7) % 12);
    const res = 2 + ((i * 5) % 20);
    const a = b * res;
    add(`¿Cuánto es ${a} ÷ ${b}?`, String(res), 10);
  }

  const palabras = [
    "bolígrafo","computadora","refrigerador","electricidad","paraguas",
    "chocolate","astronauta","bicicleta","murciélago","hipopótamo",
    "mariposa","universidad","democracia","independencia","primavera",
    "calculadora","ventilador","teleférico","salteña","almohada",
    "chancleta","guacamayo","titicaca","uyuni","cochabamba",
    "chuquisaca","oruro","potosí","tarija","beni",
    "pando","santa cruz","lapicero","cuaderno","mochila",
    "zapato","sombrero","ventana","cocina","jardín"
  ];
  palabras.forEach(pal => {
    add(`¿Cuántas letras tiene la palabra '${pal}'?`, `${pal.length} letras`, 8);
  });

  const ciudadesRaw = `
La Paz|La Paz
El Alto|La Paz
Santa Cruz de la Sierra|Santa Cruz
Montero|Santa Cruz
Warnes|Santa Cruz
Cochabamba|Cochabamba
Quillacollo|Cochabamba
Sacaba|Cochabamba
Oruro|Oruro
Potosí|Potosí
Uyuni|Potosí
Sucre|Chuquisaca
Tarija|Tarija
Yacuiba|Tarija
Trinidad|Beni
Riberalta|Beni
Cobija|Pando
Copacabana|La Paz
Coroico|La Paz
Sorata|La Paz
Samaipata|Santa Cruz
Rurrenabaque|Beni
Roboré|Santa Cruz
Tarabuco|Chuquisaca
Villa Tunari|Cochabamba
Tupiza|Potosí
Camiri|Santa Cruz
Villazón|Potosí
Achacachi|La Paz
Viacha|La Paz
`.trim().split('\n');
  ciudadesRaw.forEach(line => {
    const [ciudad, dep] = line.split('|');
    add(`¿En qué departamento de Bolivia está la ciudad de ${ciudad}?`, dep);
  });

  const depCapitalesRaw = `
La Paz|La Paz
Santa Cruz|Santa Cruz de la Sierra
Cochabamba|Cochabamba
Oruro|Oruro
Potosí|Potosí
Chuquisaca|Sucre
Tarija|Tarija
Beni|Trinidad
Pando|Cobija
`.trim().split('\n');
  depCapitalesRaw.forEach(line => {
    const [dep, cap] = line.split('|');
    add(`¿Cuál es la capital del departamento de ${dep}?`, cap);
  });

  const jergaRaw = `
yapa|un poquito más gratis de lo que se compró
ch'aqui|resaca después de haber tomado
pahuichi|una casita o cabaña rústica de techo de motacú
jichi|un espíritu mítico protector del agua o del monte
churo o chura|bonito, lindo o simpático en Tarija
llunku|adulador, lambiscón o chupamedias
ch'alla|ritual de rociar alcohol o mixtura para agradecer a la Pachamama
yesca o chiro|estar sin dinero, misio
ahorita vengo|puede ser en 5 minutos, en 2 horas o nunca
lukas|dinero o plata en jerga callejera
elay|ahí tienes, mira pues o toma eso en el oriente
vaquita|juntar dinero entre todos para comprar algo
trufi o minibús|transporte público urbano
¡esquina!|aviso al chofer para que te deje bajar en la próxima esquina
wawa|bebé o niño pequeño
k'oa|planta o sahumerio que se quema en ofrendas a la Pachamama
achachay|¡qué frío!
arrarray|¡qué calor!
waso waso|fuerte, intenso o extremo
hacer el oso|hacer el ridículo frente a los demás
caer el veinte|entender o recordar algo de golpe
estar en la lona|estar sin plata o sin energía
hacer la chancha|juntar plata entre varios
pila|montón o mucho
llajua|salsa picante boliviana
api|bebida caliente de maíz morado o amarillo
singani|destilado de uva moscatel de altura
salteña|empanada rellena que se come caliente
silpancho|plato cochabambino de arroz, papa, carne apanada y huevo
pique macho|plato para compartir con carne, salchicha, papa y locoto
majadito|arroz con charque o pollo y plátano frito
charquekan|carne seca desmenuzada con mote, papa y huevo
`.trim().split('\n');
  jergaRaw.forEach(line => {
    const [termino, sig] = line.split('|');
    add(`¿Qué significa '${termino}' en Bolivia?`, sig);
  });

  const rapidas = [
    ["Nombra 3 departamentos de Bolivia.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 5 países de Sudamérica.", "Respuesta libre (el grupo valida).", 12],
    ["Nombra 4 animales de la fauna boliviana.", "Respuesta libre (el grupo valida).", 15],
    ["Nombra 3 platos típicos de Bolivia.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 5 frutas.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra los colores de la bandera de Bolivia.", "Rojo, amarillo y verde.", 6],
    ["Nombra 4 marcas de autos.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 3 equipos de fútbol bolivianos.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 5 partes del cuerpo humano.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 3 danzas bolivianas.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 4 planetas del sistema solar.", "Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano o Neptuno.", 8],
    ["Nombra 3 océanos del mundo.", "Atlántico, Pacífico e Índico.", 6],
    ["Nombra 3 ciudades de Bolivia.", "Respuesta libre (el grupo valida).", 8],
    ["Nombra 4 líquidos que puedas beber.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 3 superhéroes.", "Respuesta libre (el grupo valida).", 8],
    ["Nombra 5 cosas que hay en una mochila.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 3 canciones de moda.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 4 idiomas del mundo.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 3 presidentes de Bolivia.", "Respuesta libre (el grupo valida).", 12],
    ["Nombra 5 colores.", "Respuesta libre (el grupo valida).", 8],
    ["Nombra 3 medios de transporte.", "Respuesta libre (el grupo valida).", 8],
    ["Nombra 4 deportes.", "Respuesta libre (el grupo valida).", 8],
    ["Nombra 3 flores.", "Respuesta libre (el grupo valida).", 8],
    ["Nombra 4 instrumentos musicales.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 3 provincias o pueblos de Bolivia.", "Respuesta libre (el grupo valida).", 12],
    ["Nombra 5 cosas que ves en un mercado.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 3 marcas de refrescos.", "Respuesta libre (el grupo valida).", 8],
    ["Nombra 4 aplicaciones de celular.", "Respuesta libre (el grupo valida).", 10],
    ["Nombra 3 redes sociales.", "Respuesta libre (el grupo valida).", 8],
    ["Nombra 4 comidas rápidas.", "Respuesta libre (el grupo valida).", 10]
  ];
  rapidas.forEach(([p, r, t]) => add(p, r, t));

  // =========================================================
  // +200 PREGUNTAS NUEVAS DE CULTURA GENERAL DE BOLIVIA
  // =========================================================
  const boliviaExtraRaw = `
¿Quién fue el primer presidente de Bolivia?|Simón Bolívar (1825)
¿Quién fue el Libertador que dio nombre a Bolivia?|Simón Bolívar
¿Qué héroe ayacuchano luchó por la independencia de Bolivia?|Antonio José de Sucre
¿En qué ciudad se firmó el acta de independencia de Bolivia?|En Sucre (Chuquisaca)
¿Qué fecha se celebra el Día de la Independencia de Bolivia?|6 de agosto
¿En qué año nació Bolivia como república?|1825
¿Cuál fue la primera capital de Bolivia?|Sucre (Chuquisaca)
¿Cómo se llamaba Bolivia antes de ser república?|Alto Perú (o Audiencia de Charcas)
¿Cuántas estrellas tiene la bandera de Bolivia?|9 estrellas (una por departamento)
¿Qué representa el rojo de la bandera boliviana?|La sangre derramada por los héroes
¿Qué representa el amarillo de la bandera boliviana?|La riqueza y los recursos naturales
¿Qué representa el verde de la bandera boliviana?|La esperanza y la fertilidad
¿Qué ave aparece en el escudo nacional de Bolivia?|El Cóndor Andino
¿Qué animal aparece en el escudo nacional de Bolivia?|El cóndor (y una llama en algunos diseños)
¿Qué elementos tiene el escudo nacional de Bolivia?|Cóndor, sol, cerro Rico, llama, gavilla de trigo, cañón, hacha y banderas
¿Cómo se llama el himno de Bolivia?|Himno Nacional de Bolivia
¿En qué año se adoptó oficialmente el Himno Nacional de Bolivia?|1845
¿Cuál es el lema del escudo nacional de Bolivia?|'La unión es la fuerza'
¿Qué ciudad boliviana fue declarada Patrimonio de la Humanidad por la UNESCO?|Sucre y Potosí
¿Qué ciudad boliviana es conocida como la 'Ciudad Blanca'?|Sucre
¿Qué ciudad boliviana es conocida como la 'Villa Imperial'?|Potosí
¿Qué ciudad boliviana es conocida como la 'Llajta'?|Cochabamba
¿Qué ciudad boliviana es conocida como la 'Perla del Oriente'?|Santa Cruz de la Sierra
¿Qué ciudad boliviana es conocida como la 'Heroica'?|Cochabamba (por la batalla de 1812)
¿Qué ciudad boliviana es conocida como la 'Muy Noble y Leal'?|Cochabamba
¿Qué ciudad boliviana es conocida como la 'Muy Ilustre'?|Cochabamba
¿Qué departamento boliviano es conocido como el 'Granero de Bolivia'?|Santa Cruz
¿Qué departamento boliviano es conocido como la 'Tierra de los Valles'?|Cochabamba
¿Qué departamento boliviano es conocido como la 'Tierra de los Charcas'?|Chuquisaca
¿Qué departamento boliviano es conocido como la 'Tierra de la Vendimia'?|Tarija
¿Qué departamento boliviano es conocido como la 'Tierra de la Diablada'?|Oruro
¿Qué departamento boliviano es conocido como la 'Tierra de la Plata'?|Potosí
¿Qué departamento boliviano es conocido como la 'Tierra de los Yungas'?|La Paz
¿Qué departamento boliviano es conocido como la 'Tierra del Mar'?|Litoral (antiguo departamento)
¿Qué mar perdió Bolivia en la Guerra del Pacífico?|El Océano Pacífico (acceso al mar)
¿En qué año fue la Guerra del Pacífico?|1879 - 1883
¿Contra qué país(es) luchó Bolivia en la Guerra del Pacífico?|Chile (y Perú como aliado)
¿Qué tratado puso fin a la Guerra del Pacífico?|Tratado de Ancón y Pacto de Tregua (1884) y Tratado de 1904
¿Qué héroe boliviano murió en el Morro de Arica?|El Coronel Eduardo Abaroa
¿En qué batalla murió Eduardo Abaroa?|Batalla del Topater (Calama) o Morro de Arica (se asocia a Calama)
¿Qué héroe boliviano se lanzó a caballo al mar en la Guerra del Pacífico?|Juan José San Martín (según la tradición)
¿Qué presidente boliviano lideró durante la Guerra del Pacífico?|Hilarión Daza (y Narciso Campero)
¿En qué año se perdió el departamento del Litoral?|1883 (Tratado de Ancón) y 1904 (Tratado definitivo)
¿Qué puerto boliviano existió antes de la Guerra del Pacífico?|Cobija (Antofagasta)
¿Cómo se llama el mar que Bolivia reclama?|El mar boliviano (Océano Pacífico)
¿Cuál es el lema boliviano respecto al mar?|'El mar es nuestro' / 'Mar para Bolivia'
¿Qué presidente boliviano firmó el Tratado de 1904 con Chile?|Ismael Montes
¿Qué guerra enfrentó a Bolivia con Paraguay?|Guerra del Chaco
¿En qué años fue la Guerra del Chaco?|1932 - 1935
¿Qué presidente boliviano lideró al país en la Guerra del Chaco?|Daniel Salamanca y José Luis Tejada Sorzano
¿Qué tratado puso fin a la Guerra del Chaco?|Tratado de Paz, Amistad y Límites de 1938
¿Cuántos kilómetros de territorio perdió Bolivia en la Guerra del Chaco?|Alrededor de 234.000 km²
¿Quién fue el héroe boliviano de la Guerra del Chaco conocido como el 'Centauro de la Selva'?|Rafael Pabón
¿Qué fortín boliviano fue escenario de la batalla más sangrienta del Chaco?|Fortín Boquerón
¿Qué presidente boliviano nacionalizó el petróleo en 1937?|Germán Busch
¿Quién fue el presidente boliviano que firmó la nacionalización del petróleo en 1937?|Germán Busch
¿Qué empresa petrolera fue expropiada por Germán Busch?|Standard Oil
¿Qué presidente boliviano nacionalizó las minas en 1952?|Víctor Paz Estenssoro
¿En qué año fue la Revolución Nacional de Bolivia?|1952
¿Qué partido lideró la Revolución Nacional de 1952?|MNR (Movimiento Nacionalista Revolucionario)
¿Quién fue el principal líder de la Revolución de 1952?|Víctor Paz Estenssoro
¿En qué año se aprobó el voto universal en Bolivia?|1952
¿En qué año se decretó la Reforma Agraria en Bolivia?|1953
¿En qué año se fundó la COB (Central Obrera Boliviana)?|1952
¿Quién fue el primer presidente indígena de Bolivia?|Evo Morales (2006-2019)
¿En qué año asumió Evo Morales la presidencia?|2006
¿En qué año se aprobó la nueva Constitución Política del Estado?|2009
¿En qué ciudad se aprobó la Constitución de 2009?|La Paz (referéndum)
¿Cuántos artículos tiene la Constitución Política del Estado de Bolivia?|411 artículos
¿Qué significa el Estado Plurinacional de Bolivia?|Reconoce la diversidad de naciones y pueblos indígenas originarios
¿Cuántas naciones y pueblos indígenas originarios reconoce la Constitución?|36 naciones
¿Cuál es el idioma oficial además del castellano?|36 lenguas indígenas originarias
¿Cuántos idiomas oficiales reconoce Bolivia?|37 (castellano + 36 indígenas)
¿Cuál es el departamento más poblado de Bolivia?|La Paz (según censos recientes)
¿Cuál es la ciudad más poblada de Bolivia?|Santa Cruz de la Sierra
¿Cuál es el departamento menos poblado de Bolivia?|Pando
¿Cuál es la ciudad más alta del mundo con más de un millón de habitantes?|El Alto (Bolivia)
¿Cuál es la capital más alta del mundo?|La Paz (sede de gobierno)
¿Cuál es el aeropuerto internacional más alto del mundo?|El Alto (La Paz)
¿Cuál es el lago navegable más alto del mundo?|El Lago Titicaca
¿Cuál es el salar más grande del mundo?|El Salar de Uyuni
¿Cuál es el desierto de sal más grande del mundo?|El Salar de Uyuni
¿En qué departamento está el Salar de Uyuni?|Potosí
¿Cuántas hectáreas tiene el Salar de Uyuni?|Más de 10.000 km²
¿Qué fenómeno natural famoso ocurre en el Salar de Uyuni?|El efecto espejo en época de lluvias
¿Qué se extrae del Salar de Uyuni?|Litio, potasio, boro y sal
¿Cuál es el pico más alto de Bolivia?|El Nevado Sajama
¿Cuántos metros mide el Nevado Sajama?|6.542 msnm
¿En qué departamento está el Nevado Sajama?|Oruro
¿Cuál es el parque nacional más antiguo de Bolivia?|Parque Nacional Tunari (Cochabamba)
¿Cuál es el parque nacional más grande de Bolivia?|Parque Nacional Noel Kempff Mercado (Santa Cruz)
¿Qué parque nacional boliviano fue declarado Patrimonio de la Humanidad?|Noel Kempff Mercado y Madidi (reservas)
¿Cuál es la reserva natural más biodiversa de Bolivia?|Parque Nacional Madidi
¿En qué departamento está el Parque Nacional Madidi?|La Paz
¿Qué río forma frontera entre Bolivia y Brasil?|Río Guaporé (Iténez) y Río Mamoré
¿Qué río forma frontera entre Bolivia y Argentina?|Río Pilcomayo y Río Bermejo
¿Qué río forma frontera entre Bolivia y Perú?|Río Suches y Lago Titicaca
¿Cuál es el río más caudaloso de Bolivia?|El río Mamoré
¿Cuál es el río más largo de Bolivia?|El río Mamoré (aprox. 2.000 km)
¿Cuál es el río más importante de la Amazonía boliviana?|El río Madre de Dios y Beni
¿Cuál es la montaña más famosa de La Paz?|El Illimani
¿Cuántos metros mide el Illimani?|6.438 msnm
¿Qué nevado se ve desde casi toda La Paz?|El Illimani
¿Qué nevado está junto al Illimani?|El Mururata
¿Cómo se llama la montaña que domina Cochabamba?|El Tunari
¿Qué cerro famoso está en Potosí?|El Cerro Rico de Potosí
¿Por qué es famoso el Cerro Rico de Potosí?|Por su enorme riqueza de plata
¿Cuánta plata se extrajo aproximadamente del Cerro Rico?|Más de 45.000 toneladas
¿Qué frase se atribuye al Cerro Rico de Potosí?|'Vale un Potosí'
¿Qué ciudad boliviana tiene el título de 'Patrimonio Cultural de la Humanidad'?|Sucre y Potosí
¿Qué ciudad boliviana es Patrimonio de la Humanidad por su arquitectura colonial?|Sucre
¿Qué ciudad boliviana es Patrimonio de la Humanidad por su historia minera?|Potosí
¿En qué ciudad está la Casa de la Libertad?|Sucre
¿Qué documento histórico se conserva en la Casa de la Libertad?|El Acta de la Independencia de Bolivia
¿En qué ciudad se firmó la primera constitución de Bolivia?|Sucre
¿Cuál fue el primer nombre oficial de Bolivia?|República de Bolívar (luego Bolivia)
¿Quién propuso el nombre 'Bolivia'?|Simón Bolívar (o sus seguidores)
¿Cuántos departamentos tenía Bolivia originalmente?|5 (La Paz, Potosí, Cochabamba, Chuquisaca, Santa Cruz)
¿Cuál es el departamento más joven de Bolivia?|Pando (creado en 1938)
¿En qué año se creó el departamento de Pando?|1938
¿Cuál es el departamento más antiguo de Bolivia?|Chuquisaca (o La Paz)
¿Cuál es la ciudad más antigua de Bolivia?|Sucre (fundada en 1538)
¿En qué año se fundó Sucre?|1538 (como La Plata)
¿En qué año se fundó La Paz?|1548
¿En qué año se fundó Cochabamba?|1571
¿En qué año se fundó Santa Cruz de la Sierra?|1561
¿En qué año se fundó Potosí?|1545
¿En qué año se fundó Oruro?|1606
¿En qué año se fundó Tarija?|1574
¿En qué año se fundó Trinidad?|1686
¿En qué año se fundó Cobija?|1906
¿Quién fundó La Paz?|Alonso de Mendoza
¿Quién fundó Sucre?|Pedro de Anzúrez
¿Quién fundó Cochabamba?|Sebastián Barba de Padilla
¿Quién fundó Santa Cruz de la Sierra?|Ñuflo de Chaves
¿Quién fundó Potosí?|Los españoles en 1545
¿Quién fundó Tarija?|Luis de Fuentes y Vargas
¿Qué significa el nombre 'Bolivia'?|En honor a Simón Bolívar
¿Qué significa el nombre 'La Paz'?|Nuestra Señora de la Paz
¿Qué significa el nombre 'Cochabamba'?|Llanura de agua (en quechua)
¿Qué significa el nombre 'Oruro'?|Uru Uru (lugar de los urus)
¿Qué significa el nombre 'Potosí'?|Gran riqueza o cerro de plata (en quechua)
¿Qué significa el nombre 'Tarija'?|Lugar de encuentro o de piedras (según versiones)
¿Qué significa el nombre 'Sucre'?|En honor al Mariscal Antonio José de Sucre
¿Qué significa el nombre 'Santa Cruz'?|En honor a la Santa Cruz
¿Qué significa el nombre 'Trinidad'?|En honor a la Santísima Trinidad
¿Qué significa el nombre 'Cobija'?|En honor al puerto de Cobija (antiguo)
¿Cuál es el plato nacional de Bolivia?|No hay uno oficial, pero la salteña es la más famosa
¿Cuál es el plato más famoso de Bolivia a nivel mundial?|La salteña
¿Cuál es la bebida nacional de Bolivia?|La chicha (y el singani como destilado)
¿Qué es la chicha boliviana?|Bebida fermentada de maíz
¿Qué es el singani?|Destilado de uva moscatel de altura
¿Qué es el chuflay?|Cóctel de singani con ginger ale y limón
¿Qué es el sucumbé?|Bebida de leche, canela y singani (o ron)
¿Qué es el api?|Bebida caliente de maíz morado o amarillo
¿Qué es la quinua y por qué es importante en Bolivia?|Grano andino ancestral, muy nutritivo
¿Qué país es el mayor productor mundial de quinua?|Bolivia (junto con Perú)
¿Qué es el charque?|Carne deshidratada y salada (cecina)
¿Qué es el chuño?|Papa deshidratada por congelación
¿Qué es la tunta?|Papa blanca deshidratada
¿Qué es la llajua?|Salsa picante de tomate y locoto
¿Qué es el locoto?|Ají picante boliviano
¿Qué es el ulupica?|Ají pequeño y muy picante de Bolivia
¿Qué es el mot'e?|Maíz cocido con cáscara (pelado)
¿Qué es la huminta?|Torta de maíz tierno envuelta en hoja
¿Qué es la tamale?|Tamal de maíz relleno de carne
¿Qué es el pastel de pollo boliviano?|Empanada rellena de pollo, papa y pasas
¿Qué es la salteña?|Empanada jugosa de carne o pollo al horno
¿Qué es la fricassé?|Guiso de chancho con ají y mote
¿Qué es el chicharrón boliviano?|Chancho frito acompañado de mote
¿Qué es el falso conejo?|Carne de res apanada con salsa de ají
¿Qué es la ranga?|Estómago de res guisado
¿Qué es el charquekan?|Plato orureño con charque, mote, papa y huevo
¿Qué es la kalapurka?|Sopa potosina con piedra volcánica caliente
¿Qué es el mondongo?|Guiso chuquisaqueño con cuero de chancho y ají
¿Qué es el saice?|Guiso tarijeño de carne con papa y ají
¿Qué es el majadito?|Arroz con charque o pollo y plátano frito
¿Qué es el keperí?|Plato beniano con carne y arroz
¿Qué es el pacumutu?|Brochetas de carne a la parrilla del oriente
¿Qué es la sopa de maní?|Sopa boliviana con maní molido y papa paja
¿Qué es la sopa de chairo?|Sopa paceña con chuño, trigo y carne
¿Qué es la lawa?|Sopa espesa de maíz o trigo
¿Qué es el ají de fideos?|Plato paceño de fideos con ají colorado
¿Qué es la sajta?|Pollo con salsa de maní y papa
¿Qué es la ranga ranga?|Guiso de estómago de res con papa
¿Qué es la ensalada de chochos?|Ensalada de chochos (altramuces) con cebolla y tomate
¿Qué es el refresco de mocochinchi?|Bebida de durazno deshidratado con canela
¿Qué es el refresco de linaza?|Bebida de linaza con canela y azúcar
¿Qué es el refresco de cebada?|Bebida de cebada con cáscara
¿Qué es la gelatina de pata?|Postre boliviano hecho de patas de res
¿Qué es el buñuelo?|Masa frita servida con miel (típica de Navidad)
¿Qué es el rosquete?|Rosca dulce típica de Tarija
¿Qué es el pan de arroz?|Pan cruceño hecho de arroz
¿Qué es la rosca de Pascua?|Pan dulce tradicional de Semana Santa
¿Qué es la empanada de arroz?|Empanada cruceña de arroz rellena de queso o carne
¿Qué es la cuñapé?|Panecillo de yuca y queso del oriente
¿Qué es el sonso?|Masa de yuca con queso asada a la brasa
¿Qué es la chipa?|Rosca de yuca y queso del oriente
¿Qué es el pan de maíz?|Pan dulce hecho de maíz
¿Qué es la huminta de maíz?|Torta de maíz tierno con queso
¿Qué es la lagua de maíz?|Sopa espesa de maíz
¿Qué es la chicha de maní?|Bebida fermentada de maní
¿Qué es el guarapo?|Bebida fermentada de caña de azúcar
¿Qué es la chicha de maíz?|Bebida fermentada de maíz
¿Qué es la zamba?|Danza y ritmo boliviano
¿Qué es la cueca boliviana?|Danza nacional de Bolivia
¿En qué año se declaró la cueca danza nacional de Bolivia?|2015 (por ley)
¿Qué es la morenada?|Danza del Carnaval de Oruro y La Paz
¿Qué es la diablada?|Danza del Carnaval de Oruro con máscaras de diablos
¿Qué es el tinku?|Danza ritual de encuentro y pelea de Potosí
¿Qué es la kullawada?|Danza del altiplano boliviano
¿Qué es la llanerada?|Danza de los llanos orientales (o llanera)
¿Qué es la p'ujllay?|Danza de Tarabuco (Chuquisaca)
¿Qué es la rueda chapaca?|Baile típico de Tarija
¿Qué es el taquirari?|Ritmo y baile típico del oriente boliviano
¿Qué es el carnavalito?|Ritmo y baile andino boliviano
¿Qué es la saya?|Danza afroboliviana de los Yungas
¿Qué es la morenada?|Danza satírica del altiplano
¿Qué es la diablada orureña?|Danza emblemática del Carnaval de Oruro
¿Qué es la Festividad del Señor de Jesús del Gran Poder?|Fiesta religiosa y cultural en La Paz
¿En qué ciudad se celebra la Festividad del Gran Poder?|La Paz
¿En qué mes se celebra el Carnaval de Oruro?|Febrero (o marzo)
¿Qué organismo declaró el Carnaval de Oruro Patrimonio de la Humanidad?|UNESCO (2001)
¿En qué año fue declarado el Carnaval de Oruro Patrimonio de la Humanidad?|2001
¿Qué festividad boliviana fue declarada Patrimonio de la Humanidad?|Carnaval de Oruro (y la Festividad de Alasitas)
¿Qué es la Festividad de la Virgen de Urkupiña?|Fiesta religiosa en Quillacollo, Cochabamba
¿En qué ciudad se celebra la Virgen de Urkupiña?|Quillacollo, Cochabamba
¿Qué es la Festividad de la Virgen de Copacabana?|Fiesta religiosa en Copacabana, La Paz
¿Dónde se encuentra la Virgen de Copacabana?|En Copacabana, La Paz
¿Qué es la Feria de Alasitas?|Feria de miniaturas en La Paz
¿En qué mes se celebra la Feria de Alasitas?|Enero (24 de enero)
¿Qué es el Ekeko?|Dios de la abundancia en la cultura andina
¿Qué se compra en la Feria de Alasitas?|Miniaturas para atraer la abundancia
¿Qué es la Fiesta de San Juan?|Fiesta boliviana del 23 de junio
¿Qué se quema en la noche de San Juan?|Muñecos y se come salchicha
¿Qué es la Fiesta de Todos Santos?|Fiesta boliviana del 1 y 2 de noviembre
¿Qué se prepara para Todos Santos?|Tantawawas, panes y masas
¿Qué es la Tantawawa?|Pan dulce en forma de muñeco o niño
¿Qué es el Año Nuevo Andino?|Celebración del solsticio de invierno (21 de junio)
¿En qué fecha se celebra el Año Nuevo Andino?|21 de junio
¿Qué significa el Willkakuti?|El retorno del sol (Año Nuevo Andino)
¿Dónde se celebra principalmente el Willkakuti?|En Tiwanaku (La Paz)
¿Qué es Tiwanaku?|Ciudad preincaica y Patrimonio de la Humanidad
¿En qué departamento está Tiwanaku?|La Paz
¿Qué cultura preincaica floreció en Tiwanaku?|La cultura Tiwanaku
¿Qué es la Puerta del Sol de Tiwanaku?|Monolito tallado en piedra con relieves
¿Qué cultura prehispánica se desarrolló en Bolivia antes de los incas?|Tiwanaku, Wari, Moxos, Chiripa, etc.
¿Qué cultura prehispánica construyó las pirámides de Moxos?|Cultura Moxos (Beni)
¿Qué cultura prehispánica se desarrolló en Cochabamba?|Cultura Chicha (o Yampara, etc.)
¿Qué cultura prehispánica se desarrolló en los valles?|Chiripa y Yampara
¿Qué es la cultura Chiripa?|Cultura preincaica del lago Titicaca
¿Qué es la cultura Yampara?|Cultura prehispánica de Chuquisaca
¿Qué es el Qhapaq Ñan?|Red de caminos incaicos (Camino del Inca)
¿Qué parte del Qhapaq Ñan pasa por Bolivia?|Sí, el Qhapaq Ñan recorre Bolivia
¿Qué es el Camino del Inca?|Sistema de caminos del Imperio Inca
¿Qué idiomas indígenas se hablan en Bolivia?|Quechua, aymara, guaraní, etc.
¿Cuál es el idioma indígena más hablado en Bolivia?|El quechua
¿En qué departamentos se habla principalmente el quechua?|Cochabamba, Chuquisaca, Potosí y otros
¿En qué departamentos se habla principalmente el aymara?|La Paz, Oruro y otros
¿Qué significa 'Pachamama'?|Madre Tierra
¿Qué es la Pachamama?|Deidad andina de la Madre Tierra
¿Qué ritual se hace a la Pachamama?|La ch'alla y ofrendas (mesas)
¿Qué es una 'mesa' en la cultura andina?|Ofrenda ritual a la Pachamama
¿Qué es el 'sullu'?|Ofrenda de un feto de llama o cordero a la Pachamama
¿Qué es el 'k'anchacho'?|Ofrenda en forma de cruz andina
¿Qué es la 'wiphala'?|Bandera de los pueblos originarios andinos
¿Cuántos colores tiene la wiphala?|7 colores (en forma de damero)
¿Cuántos cuadrados tiene la wiphala?|49 cuadrados (7x7)
¿Qué representa la wiphala?|La diversidad y armonía de los pueblos andinos
¿Qué es el 'chakana'?|Cruz andina
¿Qué representa la chakana?|El puente entre el cielo y la tierra
¿Cuántos brazos tiene la chakana?|4 brazos (o escalonada)
¿Qué es el 'inti'?|El sol en quechua
¿Qué es la 'killa'?|La luna en quechua
¿Qué es la 'chaska'?|La estrella en quechua
¿Qué es el 'wayra'?|El viento en quechua
¿Qué es el 'mayu'?|El río en quechua
¿Qué es la 'rumi'?|La piedra en quechua
¿Qué es la 'yaku'?|El agua en quechua
¿Qué es la 'nina'?|El fuego en quechua
¿Qué es la 'allpa'?|La tierra en quechua
¿Qué es el 'wayna'?|El joven en quechua
¿Qué es la 'sipas'?|La joven en quechua
¿Qué es el 'tayta'?|El padre o señor en quechua
¿Qué es la 'mama'?|La madre o señora en quechua
¿Qué es el 'wawa'?|El niño o bebé en quechua
¿Qué es el 'runa'?|El hombre o persona en quechua
¿Qué es el 'ñaupa'?|El pasado o antiguo en quechua
¿Qué es el 'kunan'?|El ahora en quechua
¿Qué es el 'paqarin'?|El mañana en quechua
¿Qué es el 'sumaq'?|Hermoso o bello en quechua
¿Qué es el 'munay'?|Querer o amar en quechua
¿Qué es el 'kusi'?|Alegría en quechua
¿Qué es el 'llaki'?|Tristeza en quechua
¿Qué es el 'pacha'?|Tiempo o espacio en quechua
¿Qué es el 'mikhuy'?|Comer en quechua
¿Qué es el 'upyay'?|Beber en quechua
¿Qué es el 'puñuy'?|Dormir en quechua
¿Qué es el 'puriy'?|Caminar en quechua
¿Qué es el 'takiy'?|Cantar en quechua
¿Qué es el 'tusuy'?|Bailar en quechua
¿Qué es el 'rimay'?|Hablar en quechua
¿Qué es el 'qillqay'?|Escribir en quechua
¿Qué es el 'ñawinchay'?|Leer en quechua
¿Qué es el 'yachay'?|Saber o aprender en quechua
¿Qué es el 'ruway'?|Hacer en quechua
¿Qué es el 'rikuy'?|Ver en quechua
¿Qué es el 'uyariy'?|Oír en quechua
¿Qué es el 'qhawariy'?|Mirar en quechua
¿Qué es el 'wañuy'?|Morir en quechua
¿Qué es el 'kawsay'?|Vivir en quechua
¿Qué es el 'wiñay'?|Crecer en quechua
¿Qué es el 'tarpuy'?|Sembrar en quechua
¿Qué es el 'allay'?|Cosechar en quechua
¿Qué es el 'mikhuna'?|Comida en quechua
¿Qué es el 'yaku' en aymara?|Agua (uma)
¿Qué significa 'inti' en aymara?|Sol (Willka / Inti)
¿Qué significa 'Pachamama' en aymara?|Madre Tierra
¿Qué significa 'suma qamaña'?|Vivir bien (en aymara)
¿Qué significa 'sumak kawsay'?|Buen vivir (en quechua)
¿Qué es el 'suma qamaña' en la Constitución boliviana?|Principio del Vivir Bien
¿Qué es el 'Vivir Bien' en Bolivia?|Principio constitucional del Buen Vivir
¿Cuántos artículos tiene la Constitución boliviana sobre el Vivir Bien?|Varios (art. 8 y otros)
¿Qué es el 'buen vivir' o 'vivir bien'?|Filosofía andina de armonía con la naturaleza
¿Cuál es la flor nacional de Bolivia?|La Kantuta y el Patujú
¿Cuál es el árbol nacional de Bolivia?|El árbol de la quina (o el Patujú)
¿Cuál es el mamífero nacional de Bolivia?|La llama (o el jucumari)
¿Cuál es el roedor más grande de Bolivia?|El capibara (carpiucho)
¿Cuál es el felino más grande de Bolivia?|El jaguar (yaguar)
¿Cuál es el ave más grande de Bolivia?|El cóndor andino
¿Cuál es el ave más colorida de Bolivia?|La paraba (guacamayo)
¿Cuál es el delfín de río boliviano?|El bufeo (delfín rosado)
¿Cuál es el camélido sudamericano más grande?|La llama
¿Cuál es el camélido más pequeño?|La vicuña
¿Cuál es el camélido más suave y lanudo?|La alpaca
¿Cuál es el camélido silvestre más pequeño?|La vicuña
¿Cuál es el oso andino boliviano?|El oso jucumari (oso de anteojos)
¿Cuál es el ave símbolo de Bolivia?|El cóndor andino
¿Cuál es el pez más grande de los ríos bolivianos?|El surubí
¿Cuál es el pez más famoso del lago Titicaca?|El karachi
¿Qué pez del Titicaca está en peligro de extinción?|El karachi y el suche
¿Qué es la rana gigante del Titicaca?|Anfibio en peligro de extinción
¿Qué es el quirquincho?|Armadillo andino boliviano
¿Qué es el puma?|Felino americano que habita Bolivia
¿Qué es el yaguarundí?|Felino pequeño de Bolivia
¿Qué es el lobo de crin?|Cánido sudamericano que habita Bolivia
¿Qué es el tapir?|Mamífero grande de los bosques bolivianos
¿Qué es el pecarí?|Chancho silvestre boliviano
¿Qué es el mono tití?|Mono pequeño de los bosques bolivianos
¿Qué es la mariposa más grande de Bolivia?|La mariposa morpho (azul)
¿Cuál es el árbol más representativo de Bolivia?|El Patujú (flor) y la quina
¿Cuál es la flor nacional de Bolivia?|La Kantuta y el Patujú
¿Cuál es el bosque más grande de Bolivia?|La Amazonía boliviana
¿Qué porcentaje de Bolivia es Amazonía?|Alrededor del 60%
¿Cuántos parques nacionales tiene Bolivia?|Más de 20
¿Cuál es el parque nacional más visitado de Bolivia?|Madidi y Noel Kempff Mercado
¿Cuál es el destino turístico más visitado de Bolivia?|Salar de Uyuni
¿Cuál es la ciudad más turística de Bolivia?|La Paz y Sucre
¿Cuál es el lago más visitado de Bolivia?|El Titicaca
¿Cuál es la isla más famosa del Titicaca boliviano?|La Isla del Sol
¿Cuál es la isla más grande del Titicaca boliviano?|La Isla del Sol (o Coati)
¿Qué es la Isla de la Luna?|Isla sagrada del Titicaca
¿Qué es la Isla Suriqui?|Isla de los constructores de balsas de totora
¿Qué es la totora?|Planta acuática usada para balsas
¿Qué son las balsas de totora?|Embarcaciones tradicionales del Titicaca
¿Qué es el puente de balsas de totora?|Puente flotante hecho de totora
¿Cuál es el mercado más famoso de La Paz?|Mercado Rodríguez y Mercado Lanza
¿Cuál es la calle más famosa de La Paz?|La Calle Jaén (museos) y El Prado
¿Qué es el Prado paceño?|Avenida principal y paseo de La Paz
¿Qué es el teleférico de La Paz?|Sistema de transporte por cable más alto del mundo
¿Cuántas líneas tiene el teleférico de La Paz?|Más de 10 líneas
¿Cuál es la línea más larga del teleférico?|La Línea Roja, Amarilla, Morada (depende)
¿Cuál es el teleférico más alto del mundo?|El de La Paz - El Alto
¿Qué es el mirador Killi Killi?|Mirador famoso de La Paz
¿Qué es el Valle de la Luna?|Formación rocosa cerca de La Paz
¿Dónde está el Valle de la Luna?|Cerca de La Paz (Mallasa)
¿Qué es el Valle de las Ánimas?|Formación rocosa cerca de La Paz
¿Qué es la Feria de El Alto?|La feria más grande de Bolivia
¿Qué es la Ceja de El Alto?|Zona comercial popular de El Alto
¿Qué es la ciudad de El Alto?|Ciudad más alta del mundo con más de 1 millón de habitantes
¿Qué significa 'El Alto'?|Ciudad alta sobre La Paz
¿Qué es la Plaza Murillo?|Plaza principal de La Paz, sede de gobierno
¿Qué edificio está en la Plaza Murillo?|Palacio de Gobierno y Catedral
¿Qué es el Palacio Quemado?|Palacio de Gobierno de Bolivia
¿Por qué se llama Palacio Quemado?|Porque fue incendiado varias veces
¿Qué es la Casa Grande del Pueblo?|Nuevo palacio de gobierno en La Paz
¿Qué es la Catedral de La Paz?|Iglesia principal de La Paz
¿Qué es la Basílica de San Francisco?|Iglesia colonial famosa de La Paz
¿Qué es la Iglesia de San Pedro?|Iglesia colonial de La Paz
¿Qué es el Museo Nacional de Arte?|Museo de arte colonial en La Paz
¿Qué es el Museo de Etnografía y Folklore?|Museo de culturas bolivianas en La Paz
¿Qué es el Museo del Oro?|Museo de piezas precolombinas en La Paz
¿Qué es el Museo de Tiwanaku?|Museo arqueológico cerca de Tiwanaku
¿Qué es el Museo de la Coca?|Museo sobre la hoja de coca en La Paz
¿Qué es la hoja de coca?|Planta sagrada andina usada en rituales y medicina
¿Qué es el acullico?|Masticado de hoja de coca
¿Qué es el mate de coca?|Infusión de hoja de coca
¿Qué es el pico?|Bebida y baile del oriente boliviano
¿Qué es la chicha de maíz?|Bebida fermentada tradicional
¿Qué es la chicha de maní?|Bebida fermentada de maní
¿Qué es la chicha de molle?|Bebida fermentada de molle
¿Qué es la chicha de quinua?|Bebida fermentada de quinua
¿Qué es el guarapo de caña?|Bebida fermentada de caña
¿Qué es el vino de uva?|Bebida de uva de los valles
¿Qué valle boliviano es famoso por su vino?|Tarija y Cinti (Chuquisaca)
¿Qué ciudad es la capital del vino boliviano?|Tarija
¿Qué es el singani?|Destilado de uva moscatel de altura
¿Qué ciudad es la capital del singani?|Tarija (y Chuquisaca)
¿Qué es el vino de altura?|Vino de uva cultivada a gran altitud
¿Cuál es la uva más famosa de Bolivia?|La uva moscatel de Alejandría
¿Qué es el pisco boliviano?|Singani (nombre propio)
¿Qué es la cerveza boliviana más famosa?|Paceña, Taquiña, Huari, Sureña
¿Qué cerveza boliviana es de Cochabamba?|Taquiña
¿Qué cerveza boliviana es de La Paz?|Paceña
¿Qué cerveza boliviana es de Oruro?|Huari
¿Qué cerveza boliviana es de Tarija?|Sureña
¿Qué refresco boliviano es de color amarillo?|Papaya Salvietti
¿Qué refresco boliviano es de color negro?|Coca Colla (o Simba)
¿Qué refresco boliviano es de color naranja?|Fanta (o Cascada)
¿Qué es la Coca Colla?|Refresco boliviano de hoja de coca
¿Qué es la gaseosa boliviana más antigua?|Cascada (o Salvietti)
¿Qué es el 'bolívar'?|Antigua moneda boliviana (reemplazada por el boliviano)
¿Qué moneda usaba Bolivia antes del boliviano?|El peso boliviano y antes el bolívar
¿En qué año se creó el boliviano?|1987 (reemplazó al peso boliviano)
¿Qué significa el nombre 'boliviano'?|En honor a Simón Bolívar
¿Qué billete boliviano tiene a Túpac Katari?|El de 200 bolivianos
¿Qué billete boliviano tiene a Bartolina Sisa?|El de 200 bolivianos
¿Qué billete boliviano tiene a Simón Bolívar?|El de 200 (junto a Katari y Sisa)
¿Qué billete boliviano tiene a Cecilio Guzmán de Rojas?|El de 50 bolivianos
¿Qué billete boliviano tiene a Juana Azurduy de Padilla?|El de 10 bolivianos (antiguo)
¿Qué billete boliviano tiene a Eustaquio Méndez?|El de 10 bolivianos
¿Qué billete boliviano tiene a José Santos Vargas?|El de 10 bolivianos
¿Qué billete boliviano tiene a Apiaguaiki Tüpa?|El de 10 bolivianos
¿Qué billete boliviano tiene a Túpac Katari y Bartolina Sisa?|El de 200 bolivianos
¿Qué billete boliviano tiene a Pedro Domingo Murillo?|El de 20 bolivianos
¿Qué billete boliviano tiene a Genoveva Ríos?|El de 20 bolivianos
¿Qué billete boliviano tiene a Andrés Ibáñez?|El de 20 bolivianos
¿Qué billete boliviano tiene a la Casa de la Libertad?|El de 20 bolivianos
¿Qué billete boliviano tiene al Salar de Uyuni?|El de 50 bolivianos
¿Qué billete boliviano tiene al Cristo de la Concordia?|El de 50 bolivianos (o 20)
¿Qué billete boliviano tiene al Cerro Rico de Potosí?|El de 50 bolivianos
¿Qué billete boliviano tiene al Nevado Sajama?|El de 50 bolivianos
¿Qué billete boliviano tiene a la Kantuta?|El de 100 bolivianos
¿Qué billete boliviano tiene al Patujú?|El de 100 bolivianos
¿Qué billete boliviano tiene a la Casa Nacional de Moneda?|El de 100 bolivianos
¿Qué billete boliviano tiene un cóndor?|El de 100 bolivianos
¿Qué billete boliviano tiene un jaguar?|El de 100 bolivianos
¿Qué billete boliviano tiene un quirquincho?|El de 100 bolivianos
¿Qué billete boliviano tiene una vicuña?|El de 100 bolivianos
¿Qué billete boliviano tiene una llama?|El de 100 bolivianos
¿Qué billete boliviano tiene un delfín rosado?|El de 100 bolivianos
¿Qué billete boliviano tiene un flamenco?|El de 100 bolivianos
¿Qué billete boliviano tiene una paraba?|El de 100 bolivianos
¿Cuántos bolivianos hay en un dólar aproximadamente?|Alrededor de 6,9 a 7 bolivianos
¿Cuál es el banco central de Bolivia?|El Banco Central de Bolivia
¿Qué ciudad tiene la sede del Banco Central de Bolivia?|La Paz y Sucre
¿Qué es el Fondo Monetario Internacional?|Organismo financiero internacional
¿Cuál es la deuda externa de Bolivia aproximadamente?|Alrededor de 13.000 millones de dólares (según datos recientes)
¿Qué producto boliviano es el más exportado?|El gas natural
¿Qué producto boliviano es el más exportado en minería?|El zinc y la plata
¿Qué producto agrícola es el más exportado de Bolivia?|La soya
¿Qué producto boliviano es el más exportado en joyería?|La joyería de plata
¿Qué ciudad boliviana es el centro joyero más importante?|La Paz (calle Illampu)
¿Qué es la calle Illampu?|Calle de joyeros y comercio en La Paz
¿Qué ciudad boliviana es famosa por sus tejidos?|La Paz y El Alto
¿Qué es el aguayo?|Tejido tradicional andino boliviano
¿Qué es la manta?|Tejido tradicional boliviano
¿Qué es la chuspa?|Bolsa tejida para guardar coca
¿Qué es el poncho?|Prenda tradicional andina
¿Qué es el sombrero de cholita?|Sombrero bombín usado por mujeres aimaras
¿Qué es la pollera?|Falda tradicional de las cholitas
¿Qué es la cholita paceña?|Mujer aimara con vestimenta tradicional
¿Qué es la cholita luchadora?|Luchadora en pollera (espectáculo boliviano)
¿Qué ciudad boliviana es famosa por las cholitas luchadoras?|El Alto y La Paz
¿Qué es el Ekeko?|Muñeco de la abundancia
¿Qué se le pone al Ekeko?|Miniaturas y billetes para la abundancia
¿Qué es el Illimani?|Nevado emblemático de La Paz
¿Qué es el Huayna Potosí?|Nevado cercano a La Paz
¿Qué es el Chacaltaya?|Nevado donde hubo la pista de esquí más alta del mundo
¿Qué es el Chacaltaya?|Glaciar desaparecido por el cambio climático
¿Qué es el Gran Poder?|Festividad religiosa de La Paz
¿Qué es la morenada del Gran Poder?|Danza principal de la fiesta
¿Qué es la diablada?|Danza principal del Carnaval de Oruro
¿Qué es la Fiesta de la Virgen de Guadalupe?|Fiesta en Sucre (o en otras ciudades)
¿Qué es la Fiesta de la Virgen del Carmen?|Fiesta en Cochabamba y otros
¿Qué es la Fiesta de la Virgen de Cotoca?|Fiesta en Santa Cruz
¿Qué es la Virgen de Cotoca?|Patrona de Santa Cruz
¿Qué es la Virgen de Urkupiña?|Patrona de Quillacollo, Cochabamba
¿Qué es la Virgen de Copacabana?|Patrona de Bolivia
¿Qué es la Virgen de la Candelaria?|Patrona de Potosí (o de otros)
¿Qué es la Virgen del Socavón?|Patrona de Oruro y del Carnaval
¿Qué es la Virgen de Guadalupe?|Patrona de Sucre (o de Bolivia)
¿Qué es el Señor de la Exaltación?|Fiesta en Santa Cruz
¿Qué es el Señor de los Milagros?|Fiesta en La Paz
¿Qué es el Cristo de la Concordia?|Estatua gigante en Cochabamba
¿Cuánto mide el Cristo de la Concordia?|33 metros (con pedestal 40,44 m)
¿En qué cerro está el Cristo de la Concordia?|Cerro San Pedro, Cochabamba
¿Qué estatua es más alta: el Cristo de la Concordia o el Cristo Redentor?|El Cristo de la Concordia es más alto
¿Qué es el Cristo Redentor?|Estatua de Río de Janeiro, Brasil
¿Qué ciudad boliviana tiene una estatua de la Virgen más alta del mundo?|Santa Cruz (Virgen de Cotoca o la Virgen de Guadalupe)
¿Qué es el monumento a la Virgen de Guadalupe en Santa Cruz?|Monumento gigante
¿Qué ciudad boliviana tiene el monumento al Cristo de la Concordia?|Cochabamba
¿Qué ciudad boliviana tiene el monumento al Sagrado Corazón?|La Paz (Plaza del Estudiante)
¿Qué es la Plaza del Estudiante?|Plaza famosa de La Paz
¿Qué es la Plaza San Francisco?|Plaza colonial de La Paz
¿Qué es la Plaza 24 de Septiembre?|Plaza principal de Santa Cruz
¿Qué es la Plaza 25 de Mayo?|Plaza principal de Sucre
¿Qué es la Plaza 10 de Noviembre?|Plaza principal de Potosí
¿Qué es la Plaza 6 de Agosto?|Plaza principal de Oruro
¿Qué es la Plaza Luis de Fuentes?|Plaza principal de Tarija
¿Qué es la Plaza 14 de Septiembre?|Plaza principal de Cochabamba
¿Qué es la Plaza José Ballivián?|Plaza principal de Trinidad
¿Qué es la Plaza 24 de Septiembre?|Plaza principal de Santa Cruz de la Sierra
¿Qué es la Plaza 6 de Agosto?|Plaza principal de Cobija (Pando)
¿Qué es la Plaza Murillo?|Plaza principal de La Paz
¿Qué es la Plaza Abaroa?|Plaza en La Paz (zona Sopocachi)
¿Qué es Sopocachi?|Barrio bohemio de La Paz
¿Qué es San Pedro?|Barrio de La Paz con la cárcel famosa
¿Qué es Miraflores?|Barrio de La Paz con el estadio Hernando Siles
¿Qué es el Estadio Hernando Siles?|Estadio principal de La Paz
¿Cuál es la capacidad del Estadio Hernando Siles?|Alrededor de 41.000 espectadores
¿Qué es el Estadio Félix Capriles?|Estadio principal de Cochabamba
¿Qué es el Estadio Ramón Tahuichi Aguilera?|Estadio principal de Santa Cruz
¿Qué es el Estadio Víctor Agustín Ugarte?|Estadio principal de Potosí
¿Qué es el Estadio Jesús Bermúdez?|Estadio principal de Oruro
¿Qué es el Estadio Patria?|Estadio principal de Sucre
¿Qué es el Estadio IV Centenario?|Estadio principal de Tarija
¿Qué es el Estadio Gran Mamoré?|Estadio principal de Trinidad
¿Qué es el Estadio Roberto Jordán Cuéllar?|Estadio principal de Cobija
¿Qué equipo juega en el Estadio Hernando Siles?|Bolívar y The Strongest
¿Qué equipo juega en el Estadio Félix Capriles?|Jorge Wilstermann y Aurora
¿Qué equipo juega en el Estadio Tahuichi Aguilera?|Blooming y Oriente Petrolero
¿Qué equipo es el más laureado del fútbol boliviano?|Bolívar (en liga)
¿Cuántos títulos tiene Bolívar?|Más de 30 (récord)
¿Cuál es el clásico paceño?|Bolívar vs The Strongest
¿Cuál es el clásico cochabambino?|Wilstermann vs Aurora
¿Cuál es el clásico cruceño?|Blooming vs Oriente Petrolero
¿Cuál es el clásico boliviano?|Bolívar vs The Strongest (o Bolívar vs Wilstermann)
¿Cuál es el equipo más popular de Bolivia?|Bolívar y The Strongest (según encuestas)
¿En qué año ganó Bolivia su primera Copa América?|1963
¿En qué año ganó Bolivia su segunda Copa América?|No ha ganado otra (solo 1963)
¿En qué país fue la Copa América que ganó Bolivia?|Bolivia (1963)
¿Quién fue el entrenador de Bolivia campeón de la Copa América 1963?|Dan Georgiades (según fuentes)
¿Quién fue el capitán de Bolivia en la Copa América 1963?|Ramiro Blacut (según fuentes)
¿Cuál es el máximo goleador histórico de Bolivia?|Marcelo Martins Moreno
¿Cuántos goles tiene Marcelo Martins con Bolivia?|Más de 30 goles
¿Qué jugador boliviano jugó en el Bayern Múnich?|Marcelo Martins (no exactamente, jugó en Europa)
¿Qué jugador boliviano jugó en el fútbol europeo más famoso?|Marco Etcheverry (en DC United, EE.UU.)
¿Quién fue Marco Etcheverry?|Futbolista boliviano, El Diablo
¿Quién fue Ramiro Castillo?|Futbolista boliviano histórico
¿Quién fue Erwin Sánchez?|Futbolista boliviano histórico
¿Quién fue Luis Cristaldo?|Futbolista boliviano histórico
¿Quién fue Julio César Baldivieso?|Futbolista boliviano histórico
¿Quién fue Carlos Trucco?|Arquero boliviano histórico
¿Quién fue Marco Sandy?|Futbolista boliviano histórico
¿Quién fue Juan Carlos Chávez?|Futbolista boliviano histórico
¿Quién fue William Ramallo?|Futbolista boliviano histórico
¿Quién es la máxima figura actual del fútbol boliviano?|Miguel Terceros (joven promesa)
¿En qué Mundial participó Bolivia por última vez?|Estados Unidos 1994
¿Quién fue el entrenador de Bolivia en el Mundial 1994?|Xabier Azkargorta
¿Quién anotó el gol de Bolivia en el Mundial 1994?|Erwin Sánchez (Platini)
¿Contra qué selección anotó Erwin Sánchez en el Mundial 1994?|España
¿Cuál fue el resultado de Bolivia vs Alemania en el Mundial 1994?|1-0 para Alemania
¿Cuál fue el resultado de Bolivia vs Corea del Sur en el Mundial 1994?|0-0
¿Cuál fue el resultado de Bolivia vs España en el Mundial 1994?|1-3 para España
¿Cuántos puntos sumó Bolivia en el Mundial 1994?|1 punto
¿Cuál es el estadio donde Bolivia goleó 6-1 a Argentina en 2009?|Hernando Siles (La Paz)
¿En qué año Bolivia goleó 6-1 a Argentina?|2009
¿Quién era el entrenador de Bolivia en la goleada 6-1 a Argentina?|Erwin Sánchez (Platini)
¿Quién anotó un gol en la goleada 6-1 a Argentina?|Joaquín Botero (entre otros)
¿Cuál es el máximo goleador de la Selección Boliviana en eliminatorias?|Marcelo Martins Moreno
¿Cuál es el apodo de la Selección Boliviana?|La Verde
¿Cuál es el apodo de la Selección Boliviana de Fútbol?|La Verde
¿Cuál es el estadio principal de la Selección Boliviana?|Hernando Siles
¿En qué ciudad juega Bolivia sus partidos de local en eliminatorias?|La Paz (y otros)
¿Qué selección es considerada la más difícil de enfrentar en La Paz por la altura?|Bolivia
¿Cuál es el récord de Bolivia en eliminatorias?|Clasificación a EE.UU. 1994
¿Cuántos Mundiales ha jugado Bolivia?|3 (1930, 1950, 1994)
¿En qué Mundial participó Bolivia por primera vez?|Uruguay 1930
¿En qué Mundial participó Bolivia por segunda vez?|Brasil 1950
¿En qué Mundial participó Bolivia por tercera vez?|Estados Unidos 1994
¿Cuántos goles anotó Bolivia en Mundiales?|1 gol (Erwin Sánchez en 1994)
¿Cuál es el máximo goleador de Bolivia en Copas América?|Joaquín Botero (según fuentes)
¿Quién es el máximo goleador histórico de Bolivia en Copa América?|Joaquín Botero (según fuentes)
¿En qué año ganó Bolivia la Copa América?|1963
¿En qué ciudad se jugó la Copa América 1963?|Cochabamba y La Paz
¿Cuál es el nombre del trofeo de la Copa América?|Copa América
¿Qué país ganó más Copas América?|Uruguay y Argentina
¿Cuál es la selección más exitosa de Sudamérica?|Brasil y Argentina
¿Qué equipo boliviano ganó la Copa Libertadores?|Bolívar (1986) y The Strongest (no la ganó)
¿En qué año Bolívar ganó la Copa Libertadores?|1986
¿Qué equipo boliviano ganó la Copa Sudamericana?|Ninguno hasta ahora
¿Qué equipo boliviano llegó más lejos en la Copa Libertadores?|Bolívar (campeón 1986)
¿Quién fue el entrenador de Bolívar campeón de la Libertadores 1986?|Osvaldo Zubeldía (según fuentes)
¿Quién fue el capitán de Bolívar campeón 1986?|Carlos Ángel López (según fuentes)
¿Qué equipo boliviano ganó la Copa Simón Bolívar?|Varios equipos (torneo antiguo)
¿Qué es la Liga del Fútbol Profesional Boliviano?|Liga profesional de fútbol de Bolivia
¿En qué año se fundó la Liga del Fútbol Profesional Boliviano?|1977
¿Qué equipo fue el primer campeón de la Liga?|The Strongest (1977)
¿Qué equipo fue el primer campeón del fútbol boliviano?|Oruro Royal (1906)
¿Cuál es el club más antiguo de Bolivia?|Oruro Royal (1896)
¿En qué año se fundó Oruro Royal?|1896
¿Cuál es el club más antiguo de La Paz?|Bolívar (1925)
¿En qué año se fundó Bolívar?|1925
¿En qué año se fundó The Strongest?|1908
¿En qué año se fundó Jorge Wilstermann?|1949
¿En qué año se fundó Blooming?|1946
¿En qué año se fundó Oriente Petrolero?|1955
¿En qué año se fundó San José?|1942
¿En qué año se fundó Aurora?|1935
¿En qué año se fundó Real Potosí?|1986
¿Cuál es el apodo de Bolívar?|La Academia
¿Cuál es el apodo de The Strongest?|El Tigre
¿Cuál es el apodo de Jorge Wilstermann?|El Rojo (Aviador)
¿Cuál es el apodo de Blooming?|La Academia Cruceña (Celeste)
¿Cuál es el apodo de Oriente Petrolero?|El Refinero
¿Cuál es el apodo de San José?|El Santo
¿Cuál es el apodo de Aurora?|El Equipo del Pueblo
¿Cuál es el apodo de Real Potosí?|El León Imperial
¿Qué colores tiene la camiseta de Bolívar?|Celeste y blanco
¿Qué colores tiene la camiseta de The Strongest?|Amarillo y negro
¿Qué colores tiene la camiseta de Jorge Wilstermann?|Rojo
¿Qué colores tiene la camiseta de Blooming?|Celeste y blanco
¿Qué colores tiene la camiseta de Oriente Petrolero?|Verde y blanco
¿Qué colores tiene la camiseta de San José?|Azul y blanco
¿Qué colores tiene la camiseta de Aurora?|Celeste y blanco
¿Qué colores tiene la camiseta de Real Potosí?|Rojo y blanco
¿En qué ciudad juega Bolívar?|La Paz
¿En qué ciudad juega The Strongest?|La Paz
¿En qué ciudad juega Jorge Wilstermann?|Cochabamba
¿En qué ciudad juega Blooming?|Santa Cruz de la Sierra
¿En qué ciudad juega Oriente Petrolero?|Santa Cruz de la Sierra
¿En qué ciudad juega San José?|Oruro
¿En qué ciudad juega Aurora?|Cochabamba
¿En qué ciudad juega Real Potosí?|Potosí
¿Cuál es el máximo ídolo de Bolívar?|Víctor Agustín Ugarte (según fuentes)
¿Cuál es el máximo ídolo de The Strongest?|Pablo Escobar (futbolista boliviano)
¿Cuál es el máximo ídolo de Wilstermann?|Freddy Valda (según fuentes)
¿Cuál es el máximo ídolo de Blooming?|Roly Paniagua (según fuentes)
¿Cuál es el máximo ídolo de Oriente Petrolero?|Juan Carlos Sánchez (según fuentes)
¿Qué futbolista boliviano jugó en el Barcelona?|No hay registro reciente
¿Qué futbolista boliviano jugó en Boca Juniors?|Varios (según fuentes)
¿Qué futbolista boliviano jugó en River Plate?|Varios (según fuentes)
¿Qué futbolista boliviano jugó en la MLS?|Marco Etcheverry (DC United)
¿Qué futbolista boliviano jugó en Europa recientemente?|Marcelo Martins (en Europa)
¿Qué futbolista boliviano jugó en Turquía?|Marcelo Martins
¿Qué futbolista boliviano jugó en el Shakhtar Donetsk?|Marcelo Martins
¿Qué futbolista boliviano jugó en el Cruzeiro?|Marcelo Martins
¿Qué futbolista boliviano jugó en el San Lorenzo?|Varios (según fuentes)
¿Qué futbolista boliviano jugó en el Bolívar?|Muchos (según fuentes)
¿Cuál es el goleador histórico de Bolívar?|Víctor Agustín Ugarte (según fuentes)
¿Cuál es el goleador histórico de The Strongest?|Pablo Escobar (según fuentes)
¿Cuál es el goleador histórico de Wilstermann?|Freddy Valda (según fuentes)
¿Cuál es el goleador histórico de Blooming?|Roly Paniagua (según fuentes)
¿Cuál es el goleador histórico de Oriente Petrolero?|Juan Carlos Sánchez (según fuentes)
¿Cuál es el estadio más grande de Bolivia?|Hernando Siles (capacidad)
¿Cuál es el estadio más moderno de Bolivia?|Estadio Villa Ingenio (El Alto)
¿En qué ciudad está el Estadio Villa Ingenio?|El Alto
¿Qué equipo juega en el Estadio Villa Ingenio?|Always Ready
¿En qué año se fundó Always Ready?|1933
¿Cuál es el apodo de Always Ready?|El Millonario
¿Qué colores tiene Always Ready?|Rojo y blanco
¿Qué equipo ganó el campeonato boliviano 2020?|Always Ready
¿En qué año fue campeón Always Ready?|2020
¿Qué equipo ganó más campeonatos bolivianos?|Bolívar
¿Cuántos títulos tiene Bolívar?|Más de 30
¿Cuántos títulos tiene The Strongest?|Más de 15
¿Cuántos títulos tiene Wilstermann?|Más de 10
¿Cuántos títulos tiene Blooming?|5 (según fuentes)
¿Cuántos títulos tiene Oriente Petrolero?|5 (según fuentes)
¿Cuántos títulos tiene San José?|Más de 5
¿Cuántos títulos tiene Aurora?|2 (según fuentes)
¿Cuántos títulos tiene Real Potosí?|1 (según fuentes)
¿Cuál es el equipo boliviano que más veces ganó la Copa Simón Bolívar?|Varios (según fuentes)
¿Qué equipo boliviano jugó la Copa Conmebol?|Varios (según fuentes)
¿Qué equipo boliviano jugó la Copa Merconorte?|Varios (según fuentes)
¿Qué equipo boliviano jugó la Copa Sudamericana?|Varios (según fuentes)
¿Qué equipo boliviano llegó a semifinales de la Sudamericana?|Bolívar (según fuentes)
¿Qué equipo boliviano llegó a cuartos de final de la Libertadores recientemente?|Bolívar (según fuentes)
¿Qué equipo boliviano ganó la Copa Libertadores Sub-20?|No hay registro reciente
¿Cuál es el torneo de fútbol más antiguo de Bolivia?|Copa Simón Bolívar
¿Cuál es la federación de fútbol de Bolivia?|Federación Boliviana de Fútbol (FBF)
¿En qué año se fundó la Federación Boliviana de Fútbol?|1925
¿Quién preside actualmente la FBF?|Fernando Costa (según fuentes recientes)
¿Cuál es la selección femenina de fútbol de Bolivia?|La Verde femenina
¿En qué torneos participa la selección femenina?|Copa América Femenina
¿Cuál es el máximo goleador de la selección femenina?|Varias (según fuentes)
`.trim().split('\n');

  boliviaExtraRaw.forEach(line => {
    const idx = line.indexOf('|');
    if (idx === -1) return;
    const p = line.slice(0, idx).trim();
    const r = line.slice(idx + 1).trim();
    add(p, r);
  });

  let i = 0;
  while (out.length < 760 && i < 700) {
    const a = 100 + i;
    const b = 25 + (i % 70);
    add(`¿Cuánto es ${a} + ${b}?`, String(a + b), 8);
    i++;
  }

  window.DB_PREGUNTAS = out;
})();