/* docente.js · panel docente y ficha de fin de caso: modo aula (rutas por sesiones con corte y pregunta de salida), notas para el
   docente, resumen imprimible por caso: decisiones, pistas (con etiqueta y estado), desenlace, `rigor`, tiempo jugado, plana. */
const Docente = (() => {
  const min = s => Math.round((s || 0) / 60) + ' min';
  const DES = { c1: { 40: 'Los gremios y la prueba', 41: 'Lo que se calla', 42: 'La plana sin contraste', 43: 'Sin muestra', 44: 'Publicado y contrastado', 45: 'La crónica del muelle' } };
  function resumenCaso(cid, enCierre) {
    const caso = RI_CASOS.find(c => c.id === cid), C = state.casos[cid], f = (state.fin || {})[cid];
    if (!C && !f) return '<p>Sin jugar.</p>';
    const L = (window.RI_LOGICA || {})[cid] || {};
    let h = '<h3>Caso ' + caso.n + ' · ' + esc(caso.titulo) + '</h3>';
    if (f) { const g = RI_GUION[cid] && RI_GUION[cid].paginas.find(p => p.n === f.d);
      h += '<p><b>Desenlace:</b> ' + (g ? 'pág. ' + g.n + ' · «' + md(g.t) + '»' + (g.desenlace ? ' (desenlace ' + g.desenlace + ')' : '') : '—') + ' · <b>rigor</b> ' + (f.rigor == null ? '— (sin plana)' : f.rigor + '/3') + (f.tarde ? ' · <b>salió un día tarde</b>' : '') + '</p>'; }
    else if (C) h += '<p><b>En curso:</b> página ' + C.pag + '.</p>';
    if (C) {
      const dec = L.textoDecisiones ? L.textoDecisiones(C) : [];
      if (dec.length) h += '<p><b>Decisiones</b></p><ul>' + dec.map(d => '<li>' + md(d).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/<i><\/i>/g, '') + '</li>').join('') + '</ul>';
      const ps = Object.values(C.pistas || {});
      h += '<p><b>Pistas reunidas:</b> ' + ps.length + ' de ' + Object.keys((RI_GUION[cid] || {}).pistas || {}).length + '</p>';
      if (ps.length) h += '<table><thead><tr><th>Pista</th><th>Etiqueta</th><th>Estado</th></tr></thead><tbody>' + ps.map(p => '<tr><td>' + md(p.nombre) + '</td><td>' + esc((p.etq || []).join(', ') || 'Dato') + '</td><td>' + esc(p.estado) + '</td></tr>').join('') + '</tbody></table>';
      const fr = Object.keys(C.frases || {}); if (fr.length) h += '<p><b>Frases guardadas:</b> ' + fr.length + '</p>';
      if (C.mesa && C.mesa.gastos && C.mesa.gastos.length) h += '<p><b>Mesa:</b> ' + esc(C.mesa.gastos.join(' · ')) + '. Quedan ' + String(C.mesa.acciones).replace('.', ',') + ' acciones.</p>';
      h += '<p><b>Tiempo jugado en el caso:</b> ' + min(C.tiempo) + ' · <b>páginas vistas:</b> ' + (C.paginas || []).length + '</p>';
    }
    if ((!enCierre || state.notas) && cid === 'c2') h += '<p class="leyenda">Nota: las entradillas y los párrafos C1–C6 y C8 del caso 2 los redacta la mesa del juego siguiendo la descripción del guion v5 (el guion solo trae literal C7).</p>';
    if ((!enCierre || state.notas) && cid === 'c3') h += '<p class="leyenda">Nota: en el caso 3, las entradillas L1–L4 y los párrafos C1–C6, C8 y C9 los redacta la mesa del juego siguiendo la descripción del guion v5 (el guion solo trae literal C7). También son de la mesa: la frase con que el Dr. Alemán entrega R5 (pág. 12, texto literal de la réplica R5 del guion), la variante de T3 «Sin peso, en un muelle parado» (el guion la propone sin redactarla) y el reparto pulla→réplica del duelo con Vega. La gripe es solo tarjeta de época; el decomiso es el del <i>Diario de Las Palmas</i>, 9/10/1918.</p>';
    if ((!enCierre || state.notas) && cid === 'c4') h += '<p class="leyenda">Nota: en el caso 4, las entradillas L1–L4 y los párrafos C1–C6 y C8–C10 los redacta la mesa del juego siguiendo la descripción del guion v5; C1 cita solo el arranque literal del manifiesto y C4 la fórmula literal de la patronal (Zurita, p. 254). C7 se adapta para que no adelante la R. O. de 15/01/1920. Son de la mesa, además: las entradillas de R5 y R6 (págs. 9 y 12, con el texto literal de las réplicas del guion), el reparto pulla→réplica del duelo con Lugo y la renumeración de la frase de Tato como R3 (el guion la llama R5 en la pág. 1 y R3 en el duelo).</p>';
    if ((!enCierre || state.notas) && cid === 'c5') h += '<p class="leyenda">Nota: en el caso 5, las entradillas L1–L4 y los párrafos C1–C6 y C8–C10 los redacta la mesa del juego siguiendo el guion v5 (literal: C7 y la cartela de cierre; C1 cita el <i>Diario de Las Palmas</i> del 19/09/1919, p. 2). Decisiones de diseño: turno de día = págs. 7, 8, 9, 12, 15 y 16; turno de noche = pág. 13; el turno no elegido se recupera una sola vez por 0,5 en ⧗A, ⧗B o el acto V (en el V, sin corriente al cierre: el número sale más tarde y el cuerpo pierde un párrafo, nunca C7). Perera es Andrés Perera (Biblia: encargado de turno en 1919). Duelo: 5 asaltos, gana con 3; en aula, 3 asaltos y gana con 2. Las frases R1 (pág. 7) y R5 (pág. 4) se dan antes del duelo para que sea ganable.</p>';
    if ((!enCierre || state.notas) && cid === 'c6') h += '<p class="leyenda">Nota: en el caso 6, las entradillas L1–L4 y los párrafos C1–C6 y C8–C11 los redacta la mesa del juego siguiendo el guion v5 (literal: C7 y las cartelas). C6-P01 lleva dos fechas con su etiqueta: 14/06/1918 (Dato, prensa) y 11/06/1918 (acta citada por Campos, pendiente de cotejo). Decisiones de diseño: las págs. 5 (registro) y 7 (plano) se juegan siempre para que el par de D2 exista; D1 elige Junta (pág. 8), Tato (pág. 4) o Juanillo (pág. 14); las no elegidas se recuperan en el acto V por 0,5; la segunda vía de P07 (pág. 20) cuesta 0,5. T1 no sale nunca: el director obliga a rehacer, o a un recuadro o al cajón (desenlace 4). Imprimir el dibujo de Juan Ojeda cuesta 0,5 (cliché y consentimiento). Frases R1 (pág. 4), R3 (variante, pág. 11), R6 (pág. 14) y R7 (pág. 3) se dan antes del duelo.</p>';
    return h;
  }
  function fichaFin(cid) {
    const f = (state.fin || {})[cid] || {}, C = state.casos[cid] || {};
    const pl = (state.planas || {})[cid];
    return '<div class="docente">' + resumenCaso(cid, true) + (pl ? Mesa.planaHTML(pl) : '') + '<p>La partida queda guardada en este perfil. Puedes volver a jugar el caso para ver otro desenlace.</p></div>';
  }
  function abrir() {
    const nodo = document.createElement('div'); nodo.className = 'docente';
    nodo.innerHTML = '<label class="interruptor"><input type="checkbox" id="dAula"' + (state.aula ? ' checked' : '') + '> <span><b>Modo aula</b>: rutas por sesiones (caso 1: cortes tras las págs. 15 y 26; caso 2: tras la 26; caso 3: tras la 24; caso 4: una sola sesión; caso 5: dos sesiones con corte en la 24 y recapitulación en la 25; caso 6: dos sesiones con corte en la 24 y recapitulación en la 25), duelos más cortos y franjas fijas.</span></label>' +
      '<label class="interruptor"><input type="checkbox" id="dNotas"' + (state.notas ? ' checked' : '') + '> <span><b>Notas para el docente</b> dentro de la escena (las del guion: «Nota de juego», «AULA»…).</span></label>' +
      '<label class="interruptor"><input type="checkbox" id="dAuto"' + (RI.auto ? ' checked' : '') + '> <span><b>Lectura automática</b> (para proyectar en clase).</span></label>' +
      '<hr><div id="dResumen">' + RI_CASOS.filter(c => c.jugable).map(c => resumenCaso(c.id)).join('<hr>') + '</div>' +
      '<p class="leyenda">Tiempo total jugado en este perfil: ' + min(state.tiempo) + '.</p>';
    nodo.querySelector('#dAula').addEventListener('change', e => { state.aula = e.target.checked; save(); toast(state.aula ? 'Modo aula activado' : 'Modo aula desactivado'); });
    nodo.querySelector('#dNotas').addEventListener('change', e => { state.notas = e.target.checked; save(); });
    nodo.querySelector('#dAuto').addEventListener('change', e => { RI.auto = e.target.checked; });
    openModal({ titulo: 'Panel docente', nodo, ancho: '820px', botones: [{ t: 'Imprimir el resumen', sec: true, fn: () => { imprimir(); return false; } }, { t: 'Cerrar' }] });
  }
  function imprimir() {
    let d = $('#impresion'); if (!d) { d = document.createElement('div'); d.id = 'impresion'; document.body.appendChild(d); }
    const p = Perfiles.activo();
    d.innerHTML = '<div class="docente"><h2>Las Palmas victoriana · resumen docente</h2><p>Perfil: <b>' + esc(p ? p.alias : '—') + '</b> · ' + new Date().toLocaleDateString('es-ES') + '</p>' + RI_CASOS.filter(c => c.jugable).map(c => resumenCaso(c.id)).join('<hr>') + '</div>';
    document.body.classList.add('imprimiendo'); setTimeout(() => { try { window.print(); } catch (e) {} document.body.classList.remove('imprimiendo'); }, 60);
  }
  return { abrir, fichaFin, resumenCaso, imprimir };
})();
window.Docente = Docente;
