(function () {
  const out = [];
  const vistos = new Set();
  const add = (texto, t) => {
    if (!texto || vistos.has(texto)) return;
    vistos.add(texto);
    out.push(t ? { texto, t } : { texto });
  };

  // =========================================================
  // 1) DUELOS DE MIRADA, RISA Y CARA SERIA (OBJETIVOS)
  // =========================================================
  [
    [`⚔️ El grupo elige a tu rival. Duelo de miradas: mírense fijo a los ojos 20 segundos frente a frente. El primero en reír o apartar la mirada pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de pestañeo: mírense fijo 15 segundos sin parpadear. El primero en parpadear pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de caras serias: mírense 20 segundos sin sonreír ni reír. El primero en sonreír pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de hacer reír: intenten hacer reír al rival sin tocarlo durante 30 segundos. El primero en reír pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Duelo de hacer reír: intenten hacer reír al rival sin tocarlo durante 20 segundos. El primero en reír pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de hacer reír: intenten hacer reír al rival sin tocarlo durante 15 segundos. El primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de lengua afuera: mírense 15 segundos con la lengua afuera sin reír. El primero que se ría pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de cejas: mírense 15 segundos moviendo las cejas sin reír. El primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de ojos abiertos: aguanten 20 segundos sin parpadear ni reír. El primero que lo haga pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de "no me mires": mírense 10 segundos; el primero en desviar la mirada pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Duelo de muecas: se turnan para hacer muecas durante 25 segundos; el primero que ría pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Duelo de susurros: díganse algo al oído por turnos; el primero que ría pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de caras de enojo: mantengan cara de enojados 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de caras de sueño: mantengan cara de dormidos 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de caras de bebé: mantengan cara de bebé 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de hipos falsos: finjan tener hipo 20 segundos; el primero en reír pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de abejas imaginarias: espanten abejas imaginarias 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de gestos raros: hagan gestos raros 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de sonrisa cómplice: sonrían sin reírse 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de miradas con un ojo cerrado: 15 segundos; el primero en parpadear o reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de silencio: mírense en silencio 20 segundos; el primero en hablar o reír pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de caras raras: el primero que se ría pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de miradas con lengua afuera: 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de miradas con gestos raros: 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de miradas con cejas: 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de miradas con abejas imaginarias: 15 segundos; el primero en reír pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de "quien habla primero": mírense en silencio 20 segundos; el primero en hablar pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de "quien se mueve primero": quédense quietos 20 segundos; el primero en moverse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Duelo de "quien parpadea primero": mírense 15 segundos; el primero en parpadear pierde 1 ficha.`, 15]
  ].forEach(([txt, t]) => add(txt, t));

  // =========================================================
  // 2) DUELOS DE MANOS, DEDOS Y REFLEJOS (OBJETIVOS)
  // =========================================================
  [
    [`⚔️ El grupo elige a tu rival. Pulso de pulgares (thumb war): el primero en rendirse pierde 1 ficha.`],
    [`⚔️ El grupo elige a tu rival. Piedra, papel o tijera al mejor de 3: el que pierda pierde 1 ficha.`],
    [`⚔️ El grupo elige a tu rival. Piedra, papel o tijera al mejor de 5: el que pierda pierde 1 ficha.`],
    [`⚔️ El grupo elige a tu rival. Piedra, papel o tijera con los a un intento: el que pierda pierde 1 ficha.`],
    [`⚔️ El grupo elige a tu rival. Piedra, papel o tijera con los ojos cerrados: el que pierda pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Pulso de dedos (dedos entrelazados): el primero en rendirse pierde 1 ficha.`],
    [`⚔️ El grupo elige a tu rival. Pulso de muñeca con cuidado (sin hacerse daño): el primero en rendirse pierde 1 ficha.`],
    [`⚔️ El grupo elige a tu rival. Duelo de aplausos sincronizados: aplaudan al mismo ritmo 15 segundos; el primero en desincronizarse pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de palmadas al ritmo: el primero en perder el ritmo pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de "chocar los cinco" en cámara lenta: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de reflejos: a la cuenta de 3 ambos levantan la mano; el primero en levantar gana y el otro pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Duelo de reflejos: a la cuenta de 3 ambos dicen un número del 1 al 5; si coinciden, ganas; si no, pierdes 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Duelo de manos quietas: pongan las manos sobre la mesa; el primero en moverlas pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de "manos arriba": mantengan las manos arriba 15 segundos; el primero en bajarlas pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de pulgares arriba: mantengan los pulgares arriba 15 segundos; el primero en bajarlos pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de "dedos rápidos": a la cuenta de 3 ambos muestran del 1 al 5 dedos; el primero en sumar 10 gana y el otro pierde.`, 10],
    [`⚔️ El grupo elige a tu rival. Duelo de "puño cerrado": el primero en abrir la mano pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de "palmas quietas": palmas juntas frente al pecho; el primero en separarlas pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de "dedos en la nariz": el primero en tocarse la nariz pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Duelo de "brazos cruzados": mantengan los brazos cruzados 15 segundos; el primero en soltarlos pierde 1 ficha.`, 15]
  ].forEach(([txt, t]) => add(txt, t));

  // =========================================================
  // 3) AGUANTE FÍSICO Y EQUILIBRIO (OBJETIVOS)
  // =========================================================
  [
    [`⚔️ El grupo elige a tu rival. Aguante la respiración: el primero en soltar el aire pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Aguante la respiración: el primero en soltar el aire pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Equilibrio en un solo pie: el primero en bajar el pie pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Equilibrio en un solo pie con los ojos cerrados: el primero en caer o abrir los ojos pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Plancha: el primero en caer pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Plancha: el primero en caer pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Sentadilla contra la pared: el primero en caer pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Sentadilla contra la pared: el primero en caer pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Brazos en cruz: manténganlos extendidos 20 segundos; el primero en bajarlos pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Libro en la cabeza: el primero en que se caiga pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Cuchara en la nariz: el primero en que se caiga pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Almohada en la cabeza: el primero en que se caiga pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Quietos: el primero en moverse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Quietos con cara seria: el primero en moverse o reír pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Saltos de tijera: el primero en detenerse pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Saltos de tijera: el primero en detenerse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. 10 sentadillas: el primero en terminar gana; el otro pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. 15 sentadillas: el primero en terminar gana; el otro pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. 10 flexiones: el primero en terminar gana; el otro pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Caminar en línea recta: el primero en salirse de la línea pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Sostenerse en cuclillas: el primero en caer pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Sostenerse en puntitas de pie: el primero en bajar los talones pierde 1 ficha.`, 20]
  ].forEach(([txt, t]) => add(txt, t));

  // =========================================================
  // 4) INGENIO, MEMORIA Y VELOCIDAD (OBJETIVOS)
  // =========================================================
  [
    [`⚔️ El grupo elige a tu rival. Decir el abecedario al revés: el primero en equivocarse pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Decir el abecedario en inglés al revés: el primero en equivocarse pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Contar de 100 a 1 de 3 en 3: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Contar de 50 a 0 de 7 en 7: el primero en equivocarse pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Contar de 50 a 0 de 3 en 3: el primero en equivocarse pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Contar de 1 a 30 en inglés: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Contar de 1 a 20 en inglés y luego de 20 a 1: el primero en equivocarse pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Contar de 20 a 1: el primero en equivocarse pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Contar de 1 a 20 saltando múltiplos de 3: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Contar de 1 a 30 saltando múltiplos de 5: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Multiplicar en voz alta 7×8, luego 9×6, luego 8×8: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Resolver en voz alta 15+27, 32−14 y 8×6: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 5 países en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 departamentos de Bolivia en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 animales en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 colores en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 frutas en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 marcas de autos en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 equipos de fútbol bolivianos en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 canciones en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 películas en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 partes del cuerpo en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 planetas del sistema solar en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 océanos en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 instrumentos musicales en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 deportes en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 marcas de refrescos en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 presidentes de Bolivia en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 5 provincias o pueblos de Bolivia en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 5 animales de la fauna boliviana en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 5 platos típicos de Bolivia en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 5 danzas bolivianas en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Deletrear tu nombre al revés: el primero en equivocarse pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Deletrear tu nombre completo y apellido al revés: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Deletrear "murciélago" al revés: el primero en equivocarse pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Deletrear "hipopótamo" al revés: el primero en equivocarse pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Deletrear "otorrinolaringólogo" al revés: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Deletrear "electroencefalografista" al revés: el primero en equivocarse pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Decir 10 palabras que empiecen con B en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 palabras que empiecen con C en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 palabras que empiecen con M en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 palabras que empiecen con P en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 palabras que empiecen con S en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 palabras que terminen en "-ción" en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 palabras que terminen en "-dad" en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 5 palabras que rimen con "corazón" en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 palabras que rimen con "amor" en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 palabras que rimen con "sol" en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 palabras que rimen con "luna" en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 palabras que rimen con "flor" en 10 segundos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 10 países en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 animales en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 frutas en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir 10 colores en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir los 12 meses del año al revés: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Decir los 7 días de la semana al revés: el primero en equivocarse pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Decir los 9 departamentos de Bolivia en orden alfabético: el primero en fallar pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Decir 3 números primos seguidos: el primero en fallar pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Decir 5 números primos seguidos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Trabalenguas "tres tristes tigres tragaban trigo en un trigal" 3 veces: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Trabalenguas "el perro de San Roque no tiene rabo" 3 veces: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Trabalenguas "como poco coco como, poco coco compro" 3 veces: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Trabalenguas "Pepe Pecas pica papas con un pico" 3 veces: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Trabalenguas "el cielo está enladrillado" 3 veces: el primero en equivocarse pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Di un trabalenguas 5 veces seguidas: el primero en equivocarse pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Di un trabalenguas 3 veces seguidas: el primero en equivocarse pierde 1 ficha.`, 20]
  ].forEach(([txt, t]) => add(txt, t));

  // =========================================================
  // 5) MÍMICA Y ADIVINANZA (OBJETIVOS)
  // =========================================================
  [
    [`⚔️ El grupo elige a tu rival. Mímica de película: tu rival debe adivinar en 20 segundos; si no adivina, tú pierdes 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Mímica de animal: tu rival debe adivinar en 15 segundos; si no adivina, tú pierdes 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Mímica de oficio: tu rival debe adivinar en 15 segundos; si no adivina, tú pierdes 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Mímica de personaje famoso: tu rival debe adivinar en 20 segundos; si no adivina, tú pierdes 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Mímica de canción: tu rival debe adivinar en 20 segundos; si no adivina, tú pierdes 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Mímica de deporte: tu rival debe adivinar en 15 segundos; si no adivina, tú pierdes 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Mímica de comida: tu rival debe adivinar en 15 segundos; si no adivina, tú pierdes 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Mímica de país: tu rival debe adivinar en 15 segundos; si no adivina, tú pierdes 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Mímica de acción cotidiana: tu rival debe adivinar en 15 segundos; si no adivina, tú pierdes 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Tararea una canción: tu rival debe adivinar en 20 segundos; si no adivina, tú pierdes 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Silba una canción: tu rival debe adivinar en 20 segundos; si no adivina, tú pierdes 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Adivinanza: cada uno dice una adivinanza conocida; el rival debe responder en 10 segundos; si no responde, pierde 1 ficha.`, 10],
    [`⚔️ El grupo elige a tu rival. Palabra encadenada: cada uno dice una palabra que empiece con la última letra de la anterior; el primero que no encuentre pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Nombre encadenado: cada uno dice un nombre que empiece con la última letra del anterior; el primero que no encuentre pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Adivina la palabra: el rival dice una palabra y tú debes decir una que rime en 5 segundos; si fallas, pierdes 1 ficha.`, 5]
  ].forEach(([txt, t]) => add(txt, t));

  // =========================================================
  // 6) DESAFÍOS EN CADENA (TODOS EN ORDEN)
  // =========================================================
  [
    [`⚔️ EN CADENA: todos en orden dicen un departamento de Bolivia sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen un país sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen un animal sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una fruta sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen un color sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una marca de auto sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una película sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: todos en orden dicen una canción sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: todos en orden dicen un equipo de fútbol sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una ciudad de Bolivia sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen un plato típico de Bolivia sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una danza boliviana sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen un nombre de persona sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una palabra que empiece con B sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una palabra que empiece con C sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una palabra que empiece con M sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una palabra que empiece con P sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: todos en orden dicen una palabra que empiece con S sin repetir; el primero que repita, falle o tarde más de 3 segundos pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: palabras encadenadas (cada palabra empieza con la última letra de la anterior); el primero que no encuentre pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: nombres encadenados (cada nombre empieza con la última letra del anterior); el primero que no encuentre pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: cuentos (cada uno añade una frase a la historia); el primero que se quede callado o repita pierde 1 ficha.`, 30],
    [`⚔️ EN CADENA: gestos (cada uno repite el gesto del anterior y añade uno nuevo); el primero que falle pierde 1 ficha.`, 30],
    [`⚔️ EN CADENA: sonidos de animales sin repetir; el primero que repita o falle pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: muecas sin repetir; el primero que repita o ría pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: aplausos al ritmo; el primero que se desincronice pierde 1 ficha.`, 15],
    [`⚔️ EN CADENA: palmadas al ritmo; el primero que pierda el ritmo pierde 1 ficha.`, 15],
    [`⚔️ EN CADENA: "Simón dice" (el jugador del turno da 5 órdenes seguidas); el primero que se equivoque pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: números saltando múltiplos de 3; el primero que se equivoque pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: números de 5 en 5; el primero que se equivoque pierde 1 ficha.`, 15],
    [`⚔️ EN CADENA: números de 7 en 7; el primero que se equivoque pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: trabalenguas distintos; el primero que se equivoque pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: adivinanzas (cada uno dice una); el primero que no la acierte pierde 1 ficha.`, 30],
    [`⚔️ EN CADENA: no se puede decir "sí" ni "no"; el primero que lo diga pierde 1 ficha.`, 30],
    [`⚔️ EN CADENA: historias con una palabra (cada uno añade una); el primero que se quede callado pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: días de la semana sin repetir; el primero que falle pierde 1 ficha.`, 15],
    [`⚔️ EN CADENA: meses del año sin repetir; el primero que falle pierde 1 ficha.`, 15],
    [`⚔️ EN CADENA: números del 1 al 20 en orden; el primero que se equivoque pierde 1 ficha.`, 15],
    [`⚔️ EN CADENA: números del 20 al 1 en orden; el primero que se equivoque pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: palabras que terminen en "-ción"; el primero que falle pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: palabras que terminen en "-dad"; el primero que falle pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: palabras que rimen con "corazón"; el primero que falle pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: palabras que rimen con "amor"; el primero que falle pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: nombres de canciones; el primero que repita o falle pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: nombres de películas; el primero que repita o falle pierde 1 ficha.`, 25],
    [`⚔️ EN CADENA: colores en inglés; el primero que repita o falle pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: animales en inglés; el primero que repita o falle pierde 1 ficha.`, 20],
    [`⚔️ EN CADENA: frutas en inglés; el primero que repita o falle pierde 1 ficha.`, 20]
  ].forEach(([txt, t]) => add(txt, t));

  // =========================================================
  // 7) DESAFÍOS COMPLICADOS (OBJETIVOS)
  // =========================================================
  [
    [`⚔️ El grupo elige a tu rival. Cuenta de 100 a 1 restando 7 en voz alta: el primero en fallar pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Cuenta de 50 a 0 restando 7 en voz alta: el primero en fallar pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Cuenta de 100 a 1 restando 3 en voz alta: el primero en fallar pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Cuenta de 50 a 0 restando 3 en voz alta: el primero en fallar pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Di el abecedario al revés sin equivocarte: el primero en fallar pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Di el abecedario en inglés al revés sin equivocarte: el primero en fallar pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Di los 12 meses del año al revés sin equivocarte: el primero en fallar pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Di los 7 días de la semana al revés sin equivocarte: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Deletrea "otorrinolaringólogo" al revés: el primero en fallar pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Deletrea "electroencefalografista" al revés: el primero en fallar pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Deletrea "esternocleidomastoideo" al revés: el primero en fallar pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Deletrea "paralelepípedo" al revés: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Deletrea "inconstitucionalísimamente" al revés: el primero en fallar pierde 1 ficha.`, 25],
    [`⚔️ El grupo elige a tu rival. Nombra 10 países en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Nombra 10 animales en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Nombra 10 frutas en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Nombra 10 colores en 15 segundos: el primero en fallar pierde 1 ficha.`, 15],
    [`⚔️ El grupo elige a tu rival. Canta una canción sin respirar: el primero en respirar pierde 1 ficha.`, 30],
    [`⚔️ El grupo elige a tu rival. Silba una canción sin equivocarte: el primero en fallar pierde 1 ficha.`, 20],
    [`⚔️ El grupo elige a tu rival. Tararea una canción sin abrir la boca: el rival debe adivinar en 20 segundos; si no adivina, tú pierdes 1 ficha.`, 20]
  ].forEach(([txt, t]) => add(txt, t));

  window.DB_DESAFIOS = out;
})();