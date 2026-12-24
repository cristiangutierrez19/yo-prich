(function () {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'rulesOverlay';

  overlay.innerHTML = `
    <div class="rules-modal" style="background:#121834;border:4px solid #ffd000;border-radius:26px;max-width:580px;width:100%;padding:26px 22px;max-height:88vh;overflow-y:auto;box-shadow:0 12px 0 #000,0 0 40px rgba(255,208,0,.3);">
      <h2 style="font-family:'Luckiest Guy',cursive;color:#ffd000;font-size:1.85rem;text-align:center;margin-bottom:14px;-webkit-text-stroke:1px #000;text-shadow:0 3px 0 #000;">📜 REGLAS DE YO PRICH!</h2>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #00d4ff;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">1. Objetivo del juego:</strong> Cada jugador comienza con <strong>5 fichas</strong>. Gana quien tenga <strong>más fichas al cierre de una ronda completa</strong>, siempre que tenga <strong>10 o más</strong>. Si hay empate en el máximo con 10+, se juega <strong>muerte súbita</strong>: la siguiente ronda define al ganador.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #ff1e78;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">2. Preparación:</strong> Coloquen la ruleta física (o usen la ruleta digital del juego) y la caja de <strong>YO PRICH!</strong> en el centro. Todos los jugadores se sientan alrededor. Cada uno empieza con <strong>5 fichas</strong>.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #00d4ff;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">3. El Turno:</strong> El jugador en turno gira la ruleta (física o digital) o pulsa el botón de la categoría que le toque: <strong>Verdad, Reto, Pregunta, Desafío o Comodín</strong>. Las cartas salen al azar y no se repiten hasta agotar el mazo.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #ff1e78;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">4. Comodín:</strong> Si sale <strong>COMODÍN</strong>, el jugador elige libremente entre <strong>Verdad, Reto, Pregunta o Desafío</strong> (respetando la regla de las 3 seguidas).</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #a855f7;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">5. ⚔️ Desafío:</strong> Carta de duelo objetivo. El grupo elige al <strong>rival</strong> del jugador. Se realiza el reto indicado (miradas, pulgares, trabalenguas, cadenas, aguante, etc.). El que <strong>pierde el duelo pierde 1 ficha</strong>; el ganador puede sumar <strong>+1</strong>. No hay votaciones: siempre hay una condición clara de victoria/derrota (el primero en reír, parpadear, fallar, rendirse, etc.).</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #ff1e78;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">6. Regla de las 3 seguidas:</strong> Ningún jugador podrá elegir <strong>tres veces seguidas</strong> Verdad o Pregunta. Si le corresponde una tercera vez consecutiva, deberá realizar <strong>obligatoriamente un Reto</strong>. El juego bloquea automáticamente Verdad, Pregunta y Desafío cuando llevas 2 Verdades/Preguntas seguidas.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #00d4ff;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">7. Preguntas y Cronómetro:</strong> Si la carta tiene <strong>cronómetro ⏱️</strong>, el jugador debe responder o cumplir el reto antes de que llegue a cero. Puedes pausar o reiniciar el tiempo con los botones del cronómetro. Luego se pulsa <strong>"👁️ Revelar Respuesta"</strong> para comprobar si acertó.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #ff1e78;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">8. Pérdida y ganancia de fichas:</strong> Si un jugador no responde una pregunta o verdad, o se niega a cumplir un reto o desafío, <strong>pierde automáticamente 1 ficha</strong>. Si cumple o acierta, <strong>gana 1 ficha</strong>. Usa los botones <strong>✅ Cumplió (+1)</strong>, <strong>❌ Falló (−1)</strong> o <strong>➡️ Pasar</strong> para registrar cada turno.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #00d4ff;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">9. Marcador:</strong> El marcador está oculto por defecto para que el logo se vea limpio. Pulsa <strong>📊 Marcador</strong> para mostrarlo y <strong>🙈 Ocultar</strong> para esconderlo. El turno actual y el puntaje del jugador siempre se muestran en la barra superior. Dentro del marcador puedes ajustar fichas manualmente con <strong>+1 / −1</strong> y tocar la tarjeta de un jugador para cambiar el turno.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #ff1e78;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">10. Cierre de ronda:</strong> Cuando todos los jugadores han tenido su turno, se verifica quién tiene más fichas. Si hay un <strong>único líder con 10 o más</strong>, gana. Si hay <strong>empate en el máximo con 10+</strong>, se juega una <strong>muerte súbita</strong>: la siguiente ronda define al ganador.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #00d4ff;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">11. Ganador:</strong> El primer jugador que quede como <strong>único líder con 10 o más fichas</strong> al cierre de una ronda será declarado <strong>ganador del juego</strong>. Se lanzará confeti y sonará la fanfarria.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #ff1e78;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">12. Jugadores:</strong> Se puede jugar de <strong>2 a 6 jugadores</strong>. Desde el botón <strong>👥 Jugadores</strong> puedes cambiar la cantidad y los nombres en cualquier momento.</div>
      </div>

      <div class="rule-item" style="display:flex;gap:12px;margin-bottom:12px;background:rgba(255,255,255,0.04);padding:11px 14px;border-radius:14px;border-left:4px solid #ffd000;font-size:0.95rem;line-height:1.4;color:#fff;">
        <div><strong style="color:#ffd000;">Créditos:</strong> Juego digital creado y desarrollado por <strong>Gutierrez Laruta Cristian Marcelo</strong>.</div>
      </div>

      <button class="btn-close-rules" onclick="cerrarReglas()" style="display:block;margin:18px auto 0;font-family:'Luckiest Guy',cursive;font-size:1.1rem;padding:11px 28px;border-radius:14px;border:3px solid #000;background:#ffd000;color:#060814;cursor:pointer;box-shadow:0 5px 0 #000;">¡ENTENDIDO, A JUGAR!</button>
    </div>
  `;

  document.body.appendChild(overlay);

  window.abrirReglas = function () {
    overlay.classList.add('active');
  };

  window.cerrarReglas = function () {
    overlay.classList.remove('active');
  };

  overlay.addEventListener('click', (e) => {
    if (e.target.id === 'rulesOverlay') window.cerrarReglas();
  });
})();