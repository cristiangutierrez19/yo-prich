(function () {
  const baseRetos = `
Imita a un animal y que el grupo adivine cuál es.
Canta el estribillo de tu canción favorita.
Haz 10 sentadillas sin parar.
Cuenta un chiste. Si nadie ríe, cuenta otro.
Baila durante 15 segundos sin música.
Di el abecedario de la A a la Z en menos de 20 segundos.
Haz una pose de yoga y mantenla 15 segundos.
Habla con acento extranjero durante los próximos 3 turnos.
Nombra 5 frutas en 10 segundos.
Imita a alguien del grupo y que adivinen a quién.
Deletrea tu nombre al revés.
Haz 5 saltos de tijera.
Di un trabalenguas sin equivocarte.
Dibuja un animal en 20 segundos y que el grupo lo adivine.
Dale un elogio sincero a cada participante.
Haz una mueca y mantenla 10 segundos.
Di 3 palabras que rimen con 'corazón'.
Canta 'Cumpleaños feliz' como si fueras de ópera.
Mantén el equilibrio en un solo pie durante 20 segundos.
Nombra 5 países que empiecen con la letra M.
Haz los sonidos de 3 instrumentos musicales.
Cuenta del 1 al 20 en inglés.
Imita a un presentador de noticias leyendo algo inventado.
Haz una mini obra de teatro de 10 segundos.
Di un trabalenguas 3 veces seguidas, cada vez más rápido.
Habla con acento camba o chapaco durante las próximas 2 rondas.
Baila 'El Cholero' o una cueca sin música durante 15 segundos.
Imita a un político boliviano dando un discurso dramático sobre la salteña.
Haz una imitación exagerada de alguien del grupo hasta que adivinen quién es.
Llama a un contacto de tu celular y cántale el Himno de Bolivia en versión ópera.
Ponte un objeto de la sala en la cabeza y camina como modelo por 10 segundos.
Imita el sonido de una sirena de ambulancia cambiando de tono.
🔥 Llama a un amigo y dile algo bonito sin explicar por qué.
🔥 Manda un audio cantando al azar del chat de tu familia.
🔥 Publica un estado usando solo palabras raras.
🔥 Deja que el grupo revise tus últimos 5 emojis usados.
🔥 Cuenta tu momento más vergonzoso de la semana pasada.
🔥 Imita al profesor más estricto que hayas tenido.
🔥 Muestra la última foto que tomaste con tu celular.
🔥 Escribe un mensaje a tu crush o a un amigo diciendo 'hola' sin explicar.
🔥 Baila 20 segundos al ritmo que el grupo elija.
🔥 Cuenta un secreto inofensivo que nunca habías contado.
🔥 Imita a un compañero del grupo y que adivinen a quién.
🔥 Lee en voz alta el último mensaje que recibiste.
🔥 Deja que el grupo te haga una pregunta incómoda y respóndela.
🔥 Haz una confesión sobre algo que hiciste en la infancia.
🔥 Manda un meme al primer contacto de tu teléfono.
🔥 Cuenta cuál es tu mayor miedo frente al grupo.
🔥 Dale un apodo divertido a cada participante y explícalo.
🔥 Haz una imitación del último video viral que viste.
🔥 Di en voz alta el nombre de la persona que te parece más atractiva del salón o grupo.
🔥 Escribe con la nariz tu nombre en el aire.
🔥 Cuenta en 20 segundos tu peor cita o salida.
🔥 Deja que el grupo elija una foto tuya para publicar como estado sin publicar.
🔥 Imita a un influencer famoso durante 30 segundos.
🔥 Cuenta cuál es el rumor más divertido que has escuchado sobre ti.
🔥 Haz una promesa pública al grupo que debas cumplir esta semana.
🔥 Explica en 30 segundos por qué te gusta o no la persona a tu derecha.
🔥 Cuenta tu peor experiencia en el colegio.
🔥 Deja que el grupo te asigne un apodo por el resto del juego.
🔥 Dale un cumplido muy coqueto al oído a la persona que está a tu derecha.
🔥 Haz tu pose más seductora y mantente así 10 segundos mientras todos te miran fijamente.
🔥 Susúrrale al oído a la persona de tu izquierda algo que le harías si estuvieran solos.
🔥 Haz un piropo atrevido a alguien del grupo mirándole a los ojos.
🔥 Baila de forma súper sensual durante 10 segundos con una canción que elija el grupo.
🔥 Cuéntale a todos cuál es tu punto débil a la hora de besar o coquetear.
🔥 Hazle un masaje de hombros de 15 segundos a la persona de tu derecha.
🔥 Muerde suavemente tu labio inferior mirando fijamente a alguien del grupo por 5 segundos.
Haz una imitación dramática de alguien de la mesa intentando regatear una 'yapita' en un mercado sin que los demás digan quién es.
Habla usando acento o jerga de otra región de Bolivia durante los próximos 2 turnos.
Narra en voz alta y como relator de fútbol todo lo que haga la persona a tu derecha durante 45 segundos.
Haz un comercial de 20 segundos vendiendo el objeto más inútil que tengas a la mano como si fuera un invento revolucionario.
Mantén contacto visual serio sin parpadear ni reírte con la persona que elija el grupo durante 20 segundos.
Pon cara de 'estoy ch'aqui' un domingo a las 9 de la mañana y da un consejo de vida con esa misma expresión.
Haz el sonido de un minibús o trufi frenando de golpe, abriendo la puerta y cobrando el pasaje.
Camina o muévete en tu asiento como si estuvieras esquivando charcos o baches en hora pico durante 30 segundos.
Inventa un eslogan de campaña o de negocio para el jugador a tu izquierda en menos de 10 segundos.
Habla solo en preguntas o solo en exclamaciones hasta que vuelva a ser tu turno.
Haz como si estuvieras enviando una nota de voz de 30 segundos explicando por qué llegas tarde, pero sin decir palabras reales.
Baila o haz un paso de baile típico boliviano durante 15 segundos sin música.
Lee el último mensaje o notificación de tu celular con voz de locutor de noticias.
Haz una pose de modelo de revista con el objeto que te pasen y sostenla 15 segundos.
Dile un cumplido exagerado y teatral a cada persona de la mesa como si fuera un premio Nobel.
Muestra tu historial reciente de búsquedas o videos vistos por 5 segundos a la persona que está a tu lado.
Escríbele a un contacto al azar un '¿Estás despierto?' o 'Tenemos que hablar' y deja que todos vean si responde.
Asigna un apodo gracioso pero inofensivo a cada jugador de la mesa.
Elige a la persona de la mesa que consideres más dramática y haz un brindis en su honor.
Responde a las próximas 3 preguntas que te hagan en la mesa con total sinceridad, sin evasivas ni bromas.
Deja que la persona a tu derecha elija una foto de tu galería para mostrarla al resto.
Haz una lista rápida en voz alta de 3 defectos graciosos tuyos y 1 virtud real.
Cambia de asiento con la persona que elija el grupo y quédate ahí durante 2 rondas.
Di quién de la mesa crees que sobrevivirá menos tiempo sin celular y por qué.
Haz un 'juicio rápido' acusando a alguien de la mesa de un crimen absurdo y que esa persona se defienda.
Pon tu teléfono boca abajo en el centro de la mesa; si vibra antes de tu próximo turno, cumples un mini-reto extra.
Dile a la persona que tengas enfrente qué es lo primero que notaste de ella cuando la conociste.
Confiesa cuál es el peor consejo que has dado y cuál el peor que has seguido.
Haz un ranking rápido de 3 personas de la mesa según quién crees que mentiría mejor en un juego de cartas.
Deja que el grupo elija el tono de voz con el que debes hablar durante toda la siguiente ronda.
Tienes 10 segundos para decir 5 cosas que siempre pasan en una fiesta o reunión en Bolivia.
Deletrea tu propio nombre y apellido al revés en menos de 12 segundos sin equivocarte.
Di 3 canciones conocidas sin cantarlas ni tararearlas, solo describiéndolas.
Haz 10 sentadillas o flexiones ahí mismo mientras respondes qué desayunaste hoy.
Nombra 4 películas o series en 8 segundos sin repetir la letra inicial.
Di 3 excusas distintas para llegar tarde en menos de 10 segundos.
Cuenta del 1 al 20 saltándote todos los múltiplos de 3 y di '¡prich!' en su lugar.
Enumera 4 cosas que llevarías a un viaje largo por carretera en 10 segundos.
Haz una rima de 2 versos con el nombre de la persona a tu izquierda en menos de 15 segundos.
Aguanta la respiración durante 15 segundos mientras todos te intentan hacer reír.
Di el nombre de 3 comidas típicas en 5 segundos.
Haz 5 gestos distintos en menos de 10 segundos.
Responde rápidamente a 3 preguntas seguidas que te haga la persona a tu derecha sin decir 'eh', 'este' o 'bueno'.
Nombra 3 cosas que nunca deberían faltar en una previa o reunión en 8 segundos.
Haz el sonido de 3 animales diferentes en 6 segundos.
Dale un abrazo de 10 segundos a la persona que elija el grupo.
Susúrrale algo al oído a la persona a tu lado que haga que se ría o se ponga nerviosa.
Elige a alguien de la mesa y mírala fijamente a los ojos durante 15 segundos sin reírte.
Haz un comentario coqueto o halago atrevido dirigido a la persona que el grupo señale.
Deja que la persona a tu izquierda te haga un reto extra de su elección.
Di quién de este grupo te parece más atractivo o atractiva físicamente.
Baila pegado o haz un baile atrevido de 15 segundos con la persona que elija el grupo.
Dile a la persona que tengas a tu derecha qué es lo que más te llama la atención de su físico o estilo.
Haz una pose sensual o de película romántica frente al grupo durante 10 segundos.
Envía un emoji sugerente a la última persona con la que chateaste hoy, sin contexto.
Elige a alguien de la mesa y dile qué harías si quedaran atrapados juntos en un ascensor por 2 horas.
Haz un reto de miradas y sonrisa cómplice con la persona que elijas durante 15 segundos.
Cuéntale al oído a la persona de tu derecha cuál es tu mayor debilidad cuando alguien te gusta.
Ponte en el lugar de alguien de la mesa y haz como si estuvieras intentando conquistarla en 20 segundos.
Cierra los ojos y deja que la persona que elija el grupo te haga un toque suave en el hombro y adivina quién fue.
`.trim().split('\n').map(s => s.trim()).filter(Boolean);

  const out = [];
  const vistos = new Set();
  const add = (texto, t) => {
    if (!texto || vistos.has(texto)) return;
    vistos.add(texto);
    out.push(t ? { texto, t } : { texto });
  };

  baseRetos.forEach(s => add(s));

  const categorias = [
    "frutas","países","animales","colores","marcas de autos","películas",
    "cantantes","deportes","partes del cuerpo","comidas típicas de Bolivia",
    "departamentos de Bolivia","equipos de fútbol","superhéroes","profesiones",
    "cosas que hay en una cocina","prendas de ropa","bebidas","redes sociales",
    "videojuegos","flores","instrumentos musicales","cosas que llevas en la mochila",
    "canciones de moda","medios de transporte","cosas que ves en la calle"
  ];
  categorias.forEach(cat => {
    add(`Nombra 3 ${cat} en 10 segundos.`, 10);
    add(`Nombra 5 ${cat} en 15 segundos.`, 15);
  });

  const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
  letras.forEach(letra => {
    add(`Di 3 palabras que empiecen con la letra '${letra}' en 10 segundos.`, 10);
    add(`Di 5 palabras que empiecen con la letra '${letra}' en 15 segundos.`, 15);
  });

  const acentos = [
    "extranjero","camba","chapaco","paceño","cochabambino",
    "argentino","español","mexicano","brasileño","caribeño"
  ];
  acentos.forEach(ac => {
    for (let r = 1; r <= 3; r++) {
      add(`Habla con acento ${ac} durante los próximos ${r} turno${r > 1 ? 's' : ''}.`);
    }
  });

  const personajes = [
    "un político boliviano","un presentador de noticias","un relator de fútbol",
    "tu profesor más estricto","un influencer","un vendedor de mercado",
    "un turista perdido","un mimo","un robot","un niño de 5 años",
    "tu abuela","un galán de novela","un científico loco","un chef enojado",
    "un cantante de ópera","un youtuber","un abogado","un doctor",
    "un policía","un alienígena","un superhéroe","un villano",
    "un DJ","un comentarista deportivo","un actor dramático"
  ];
  personajes.forEach(per => {
    [10, 15, 20].forEach(t => {
      add(`Imita a ${per} durante ${t} segundos.`, t);
    });
  });

  const bailes = [
    "cueca","caporales","morenada","diablada","tinku",
    "salsa","merengue","reggaetón","cumbia","bachata",
    "rock and roll","flamenco","twist","ballet","dab"
  ];
  bailes.forEach(baile => {
    [10, 15, 20].forEach(t => {
      add(`Baila ${baile} durante ${t} segundos sin música.`, t);
    });
  });

  const ejercicios = [
    "sentadillas","flexiones","saltos de tijera","abdominales",
    "saltos en un pie","giros de cadera","patadas de karate","pasos de baile"
  ];
  const acciones = [
    "mientras cuentas hasta diez","mientras cantas una canción",
    "mientras dices el abecedario","mientras imitas a un animal",
    "mientras hablas con acento","mientras haces una pose",
    "mientras aplaudes","mientras guiñas un ojo",
    "mientras silbas","mientras dices tu nombre al revés"
  ];
  ejercicios.forEach(ej => {
    [5, 10, 15].forEach(n => {
      acciones.forEach(acc => {
        add(`Haz ${n} ${ej} ${acc}.`, 20);
      });
    });
  });

  const poses = [
    "superhéroe","modelo de revista","yoga","monstruo","estatua",
    "bailarín","boxeador","científico","político","sapo",
    "robot","pirata","payaso","gato","perro",
    "zombi","astronauta","chef","rockero","abuela"
  ];
  poses.forEach(pose => {
    add(`Haz una pose de ${pose} y mantenla 10 segundos.`, 10);
    add(`Haz una pose de ${pose} y mantenla 15 segundos.`, 15);
  });

  const temasCuento = [
    "miedo","amor","viaje","fiesta","colegio",
    "fútbol","familia","trabajo","superhéroes","misterio"
  ];
  const condiciones = [
    "voz de bebé","acento extranjero","solo con gestos","cantando",
    "susurrando","muy rápido","como relator deportivo","como abuela"
  ];
  temasCuento.forEach(tema => {
    condiciones.forEach(cond => {
      add(`Cuenta una historia de ${tema} con ${cond}.`);
    });
  });

  const lados = ["derecha","izquierda"];
  const tiposCumplido = [
    "un elogio exagerado","un piropo cómico","un cumplido dramático",
    "una declaración de amor teatral","un cumplido en verso","un halago digno de premio Nobel"
  ];
  const estilosVoz = [
    "voz de locutor","susurrando","con acento extranjero",
    "como robot","cantando","muy serio","con voz de villano"
  ];
  lados.forEach(lado => {
    tiposCumplido.forEach(tipo => {
      estilosVoz.forEach(estilo => {
        add(`Dile a la persona de tu ${lado} ${tipo} usando ${estilo}.`);
      });
    });
  });

  const personasMirada = [
    "la persona a tu derecha","la persona a tu izquierda",
    "la persona de enfrente","quien elija el grupo"
  ];
  personasMirada.forEach(per => {
    [10, 15, 20].forEach(t => {
      add(`Mantén contacto visual con ${per} durante ${t} segundos sin reírte.`, t);
    });
  });

  let i = 0;
  while (out.length < 560 && i < 600) {
    add(`Haz 5 saltos de tijera mientras dices el número ${i + 1} en voz alta.`, 10);
    i++;
  }

  window.DB_RETOS = out;
})();