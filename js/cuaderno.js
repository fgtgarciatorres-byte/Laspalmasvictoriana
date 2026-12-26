/* cuaderno.js · el cuaderno de Clara (muro de pistas con sello y estado, frases que me guardo, decisiones, leyenda),
   el tablero de corcho (clavar pares de fichas: contraste) y la línea de tiempo (ordenar fichas). */
const Cuaderno = (() => {
  const LEYENDA = '<p class="leyenda"><span class="sello s-dato">Dato</span> hecho con fuente histórica · <span class="sello s-documento">Documento</span> papel que se puede enseñar · <span class="sello s-hipotesis">Hipótesis</span> lo que sospechamos · <span class="sello s-inventado">Inventado</span> ficción del juego · <span class="sello s-licencia">Licencia</span> ficción deliberada<br>🔒 Reservado (de Nerea, no se publica) · 📢 Público · 🎗 Protegido (una persona a la que no se expone)</p>';
  function pistasDe(cid) { const c = state.casos[cid]; return c ? Object.values(c.pistas || {}) : []; }
  function abrir(cid) {
    cid = cid || state.caso || (Object.keys(state.casos)[0]);
    const casos = Object.keys(state.casos).filter(k => Object.keys(state.casos[k].pistas || {}).length || k === cid);
    if (!cid || !state.casos[cid]) { openModal({ titulo: 'Cuaderno de Clara', html: '<p>El cuaderno está en blanco. Empieza un caso desde la terraza del Gabinete.</p>' + LEYENDA }); return; }
    const C = state.casos[cid], caso = RI_CASOS.find(c => c.id === cid);
    const nombrePista = id => ((C.pistas || {})[id] || {}).nombre || 'una ficha';
    const nodo = document.createElement('div');
    const tabs = [['muro', 'Muro de pistas'], ['tablero', 'Tablero'], ['frases', 'Frases que me guardo'], ['decisiones', 'Decisiones'], ['leyenda', 'Cómo leer el cuaderno']];
    nodo.innerHTML = (casos.length > 1 ? '<p>' + casos.map(k => '<button class="btn btn-mini" data-caso="' + k + '"' + (k === cid ? ' disabled' : '') + '>Caso ' + k.slice(1) + '</button>').join(' ') + '</p>' : '') +
      '<div class="cuaderno-tabs" role="tablist">' + tabs.map((t, i) => '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (i === 0) + '">' + t[1] + '</button>').join('') + '</div><div class="cuaderno-cuerpo"></div>';
    const cuerpo = nodo.querySelector('.cuaderno-cuerpo');
    const pintar = tab => {
      nodo.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab));
      const ps = pistasDe(cid).sort((a, b) => a.id.localeCompare(b.id, 'es', { numeric: true }));
      if (tab === 'muro') {
        const grupo = (est, tit) => { const l = ps.filter(p => p.estado === est); return l.length ? '<h3>' + tit + ' (' + l.length + ')</h3><div class="muro">' + l.map(p => Motor.htmlFicha(p)).join('') + '</div>' : ''; };
        cuerpo.innerHTML = (ps.length ? grupo('Público', '📢 Público') + grupo('Reservado', '🔒 Reservado · el sobre cerrado de Nerea') + grupo('Protegido', '🎗 Protegido') : '<p>Aún no hay pistas en este caso.</p>');
      } else if (tab === 'tablero') {
        const pares = (C.vars.pares || []);
        cuerpo.innerHTML = '<p>Hilos clavados en el corcho. Un par <b>válido</b> son dos fuentes independientes que dicen lo mismo; un hilo <b>flojo</b> es contexto, no prueba.</p><div class="tablero-pares">' + (pares.length ? pares.map(p => '<div class="par ' + (p.tipo === 'valido' ? '' : 'flojo') + '">🧵 <b>' + esc(nombrePista(p.a)) + '</b> + <b>' + esc(nombrePista(p.b)) + '</b> · ' + esc(p.texto || p.tipo) + '</div>').join('') : '<p><i>Todavía no se ha clavado ningún hilo.</i></p>') + '</div>';
      } else if (tab === 'frases') {
        const f = Object.entries(C.frases || {}); cuerpo.innerHTML = f.length ? f.map(([k, v]) => '<div class="frase">«' + md(v) + '»</div>').join('') + '<p class="leyenda">Las frases sirven de réplica en los duelos de ingenio.</p>' : '<p>Aún no has guardado ninguna frase.</p>';
      } else if (tab === 'decisiones') {
        const L = (window.RI_LOGICA || {})[cid] || {}; const d = L.textoDecisiones ? L.textoDecisiones(C) : [];
        cuerpo.innerHTML = d.length ? '<ul>' + d.map(x => '<li>' + md(x) + '</li>').join('') + '</ul>' : '<p>Todavía no has tomado decisiones en este caso.</p>';
      } else cuerpo.innerHTML = LEYENDA + '<p><b>Visto / Dicho / Supuesto.</b> Lo que vi con mis ojos, lo que me contaron y lo que sospecho. Una sospecha no cambia de columna porque la crea con fuerza: hace falta otra fuente independiente.</p><p><b>Antes de publicar, tres preguntas:</b> ¿quién lo dice? ¿lo podemos sostener mañana? ¿a quién le cae encima?</p>';
    };
    nodo.addEventListener('click', e => { const t = e.target.closest('[data-tab]'); if (t) pintar(t.dataset.tab); const c = e.target.closest('[data-caso]'); if (c) { closeModal(true); abrir(c.dataset.caso); } });
    openModal({ titulo: 'Cuaderno de Clara · Caso ' + caso.n + ' (' + caso.anio + ')', nodo });
    pintar('muro');
    const p = $('#scr-escena .hbtn[data-acc="cuaderno"] .punto'); if (p) p.hidden = true;
  }
  /* Tablero: el jugador elige dos fichas y clava un hilo. Devuelve [a,b] o null (dejar el corcho). */
  function tablero({ titulo, ayuda, fichas }) {
    return new Promise(res => {
      const nodo = document.createElement('div'); let sel = [];
      nodo.innerHTML = '<p>' + md(ayuda || 'Elige dos fichas y clava un hilo entre ellas.') + '</p><div class="muro">' + fichas.map(p => '<div class="ficha-sel" data-id="' + esc(p.id) + '" tabindex="0" role="button" aria-pressed="false">' + Motor.htmlFicha(p) + '</div>').join('') + '</div>';
      const marcar = () => { nodo.querySelectorAll('.ficha-sel').forEach(d => { const on = sel.includes(d.dataset.id); d.firstChild.classList.toggle('sel', on); d.setAttribute('aria-pressed', on); }); const b = $('#btnClavar'); if (b) b.disabled = sel.length !== 2; };
      const tocar = d => { const id = d.dataset.id; if (sel.includes(id)) sel = sel.filter(x => x !== id); else { sel.push(id); if (sel.length > 2) sel.shift(); } Sonido.sfx('clic'); marcar(); };
      nodo.addEventListener('click', e => { const d = e.target.closest('.ficha-sel'); if (d) tocar(d); });
      nodo.addEventListener('keydown', e => { const d = e.target.closest('.ficha-sel'); if (d && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tocar(d); } });
      openModal({ titulo: titulo || 'El tablero', nodo, botones: [{ t: 'Dejar el corcho', fn: () => res(null) }, { t: 'Clavar hilo', id: 'btnClavar', fn: () => { if (sel.length !== 2) return false; res(sel.slice()); } }], alCerrar: () => res(null) });
      marcar();
    });
  }
  /* Línea de tiempo: ordenar fichas con botones (accesible). Devuelve true si el orden es correcto en los intentos dados. */
  function linea({ titulo, ayuda, fichas, orden, intentos = 1 }) {
    return new Promise(res => {
      let lista = fichas.slice(); let quedan = intentos;
      // barajar sin dejar el orden correcto de salida
      for (let k = 0; k < 6 && lista.map(f => f.id).join() === orden.join(); k++) lista.sort(() => Math.random() - .5);
      if (lista.map(f => f.id).join() === orden.join()) lista.reverse();
      const nodo = document.createElement('div');
      const pintar = () => { nodo.innerHTML = '<p>' + md(ayuda) + '</p><p class="leyenda">Intentos: ' + quedan + '</p><ol class="linea">' + lista.map((f, i) => '<li class="ficha"><div style="flex:1"><b>' + esc(f.id) + '</b> · ' + md(f.t) + '</div><div><button class="btn btn-mini" data-sube="' + i + '" aria-label="Subir"' + (i ? '' : ' disabled') + '>▲</button> <button class="btn btn-mini" data-baja="' + i + '" aria-label="Bajar"' + (i < lista.length - 1 ? '' : ' disabled') + '>▼</button></div></li>').join('') + '</ol>'; };
      nodo.addEventListener('click', e => { const s = e.target.closest('[data-sube]'), b = e.target.closest('[data-baja]'); if (s) { const i = +s.dataset.sube; [lista[i - 1], lista[i]] = [lista[i], lista[i - 1]]; pintar(); } if (b) { const i = +b.dataset.baja; [lista[i + 1], lista[i]] = [lista[i], lista[i + 1]]; pintar(); } });
      pintar();
      const comprobar = () => { const ok = lista.map(f => f.id).join() === orden.join(); quedan--; if (ok) { res(true); return; } if (quedan <= 0) { res(false); return; } toast('No encaja. Te queda ' + quedan + ' intento.'); pintar(); return false; };
      openModal({ titulo: titulo || 'Línea de tiempo', nodo, botones: [{ t: 'Comprobar el orden', id: 'btnLinea', fn: comprobar }], alCerrar: () => res(false), sinX: true });
      RI.lineaActual = { lista: () => lista.map(f => f.id), ordenar: ids => { lista = ids.map(id => fichas.find(f => f.id === id)); pintar(); } };
    });
  }
  return { abrir, tablero, linea, LEYENDA };
})();
window.Cuaderno = Cuaderno;
