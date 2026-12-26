/* motor.js · intérprete de casos. Lee el guion convertido (data/cN_guion.js: páginas → viñetas → diálogo, pensamiento, acotación,
   cartela, pistas, nodos, decisiones, franjas, elecciones, duelos) y la lógica del caso (data/cN_logica.js: efectos de decisiones,
   saltos de página, desenlaces first-match, mesa de redacción). Nada del texto se resume: se reproduce tal cual, en orden. */
const Motor = (() => {
  let caso = null, G = null, L = null, C = null, pag = null, abortar = false, enCurso = false;
  const PAGS = () => G.paginas;
  const pagina = n => PAGS().find(p => p.n === n);
  /* ---------- condiciones ---------- */
  function tiene(r) {
    if (!r) return true;
    if (Array.isArray(r)) return r.every(tiene);
    if (typeof r === 'object' && r.o) return r.o.some(tiene);
    return !!(C.pistas[r] || C.pistas[normId(r)]);
  }
  /* requisito de una pregunta bloqueada: se nombra la pista por su nombre, no por su código */
  function textoReq(r) {
    if (Array.isArray(r)) return r.length > 1 ? r.slice(0, -1).map(textoReq).join(', ') + ' y ' + textoReq(r[r.length - 1]) : textoReq(r[0]);
    if (typeof r === 'object' && r && r.o) return 'una de estas pistas: ' + r.o.map(textoReq).join(' o ');
    const id = normId(r), p = C.pistas[id] || (G.pistas || {})[id] || (G.pistas || {})[r];
    const n = p && p.nombre ? String(p.nombre).replace(/[*_]/g, '') : '';
    return n ? 'la pista «' + n + '»' : 'otra pista';
  }
  const normId = id => caso && caso.id !== 'c1' && /^P\d/.test(id) ? caso.id.toUpperCase().replace('C', 'C') + '-' + id : id;
  function agentePresente(ag) {
    if (!ag) return true;
    if (L.agentePresente) { const r = L.agentePresente(ag, ctx()); if (r !== undefined) return r; }
    return C.vars.agente === ag;
  }
  function vale(it) {
    if (!it || typeof it !== 'object') return false;
    if (it.ag && !agentePresente(it.ag)) return false;
    if (it.req && !tiene(it.req)) return false;
    if (it.cond && L.condTexto) { const r = L.condTexto(it.cond, ctx(), it); if (r === false) return false; }
    if (L.vale) { const r = L.vale(it, ctx()); if (r === false) return false; }
    return true;
  }
  /* Texto de diseño del guion (indicaciones para el equipo, no para quien juega): se quita de la narración y, con las notas
     docentes activadas, se muestra como nota. */
  const DISENO = /^\s*\**\s*(Si |Nota:|Efecto en el juego|Plantilla común|Aviso del tablero|Insinuación del tablero|VARIANTE|Sin muestra|Semilla del Caso|Las elecciones|Presentación de Ño Bartolo|Regla \*?first-match|Segunda vía|Pasa al|Ño Bartolo, una frase por titular|🔸|▸)/i;
  function limpiarDiseno(x) {
    if (!x) return x;
    if (DISENO.test(x) || /\bel jugador\b/i.test(x) && x.length < 140 || /^\s*\**\s*VARIANTE/.test(x)) return '';
    let y = x.replace(/\s*\*?\((Si|si) el jugador[^)]*\)\*?/g, '');
    const i = y.indexOf('▸'); if (i > 0) y = y.slice(0, i).trim();
    return y;
  }
  /* ---------- pistas y frases ---------- */
  const ETQ = ['Dato', 'Documento', 'Hipótesis', 'Inventado', 'Testimonio', 'Observación', 'Licencia', 'Dato secundario'];
  const EST = ['Reservado', 'Público', 'Protegido'];
  function metaDe(meta) {
    const m = { etq: [], estado: null, otros: [] };
    (meta || []).forEach(x => { const t = x.trim(); const e = EST.find(s => t.toLowerCase().startsWith(s.toLowerCase())); if (e) m.estado = e; else { const b = ETQ.slice().sort((x, y) => y.length - x.length).find(s => t.startsWith(s)); if (b) { if (!m.etq.includes(b)) m.etq.push(b); if (/inventad/i.test(t) && !m.etq.includes('Inventado')) m.etq.push('Inventado'); if (t !== b) m.otros.push(t); } else if (t) { if (/inventad/i.test(t) && !m.etq.includes('Inventado')) m.etq.push('Inventado'); m.otros.push(t); } } });
    if (!m.estado) m.estado = 'Público';
    return m;
  }
  function darPista(it, silencio) {
    if (L.pistasFix && L.pistasFix[it.id]) it = Object.assign({}, it, L.pistasFix[it.id]);
    const id = it.id; const nueva = !C.pistas[id];
    const m = metaDe(it.meta);
    C.pistas[id] = { id, nombre: it.nombre || (G.pistas[id] || {}).nombre || id, etq: m.etq, estado: (C.pistas[id] && C.pistas[id].estadoFijado) || m.estado, otros: m.otros, x: it.x || (G.pistas[id] || {}).x || '', pag: pag ? pag.n : 0 };
    if (!state.journal.includes(caso.id + ':' + id)) state.journal.push(caso.id + ':' + id);
    if (nueva) { toast('🗂 Nueva pista en el cuaderno: <b>' + esc(C.pistas[id].nombre) + '</b>', 'pista'); Sonido.sfx('pista'); const p = $('#scr-escena .hbtn[data-acc="cuaderno"] .punto'); if (p) p.hidden = false; }
    return nueva;
  }
  const mdb = s => md(String(s == null ? '' : s).replace(/\*\*([^*]+)\*\*/g, '\u0001$1\u0002')).replace(/\u0001/g, '<b>').replace(/\u0002/g, '</b>').replace(/&lt;br&gt;/g, '<br>'); // negritas y saltos de las fichas
  function htmlFicha(p) {
    const etq = (p.etq && p.etq.length ? p.etq : ['Dato']).map(e => '<span class="sello s-' + selloClase(e) + '">' + esc(e) + '</span>').join(' ');
    const ic = p.estado === 'Reservado' ? '🔒' : p.estado === 'Protegido' ? '🎗' : '📢';
    return '<div class="ficha"><div>' + etq + '</div><div><b>' + esc(p.id) + ' · ' + md(p.nombre) + '</b> <span class="estado">' + ic + ' ' + esc(p.estado) + '</span>' + (p.x ? '<p>' + mdb(p.x) + '</p>' : '') + (p.otros && p.otros.length ? '<p class="fuente">' + mdb(p.otros.join(' · ')) + '</p>' : '') + '</div></div>';
  }
  const selloClase = e => e.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(' ')[0];
  /* ---------- fondos ---------- */
  function fondoPara(texto, defecto) {
    if (!texto) return defecto;
    const bgs = (window.RI_FONDOS_CLAVE || []); for (const [re, id] of bgs) if (re.test(texto)) return id; return defecto;
  }
  function ajustarNoche(id) {
    const noche = /noche|madrugada|anochec/i.test((pag && pag.cab) || '') || C.vars.noche;
    if (noche && id === 'muelle_carbonera_bruma') return 'muelle_carbonera_noche';
    if (caso.era !== '1910' && id === 'muelle_carbonera_bruma') return L.muelle1916 || 'muelle_vacio_dia';
    return id;
  }
  function ponerFondo(id) { if (!id) return; id = ajustarNoche(id); if (L.fondoMapa && L.fondoMapa[id]) id = L.fondoMapa[id]; Escena.fondo(id, L.fx ? { fx: L.fx(id, ctx()) || null } : {}); if (L.luz) L.luz(id, ctx()); }
  /* ---------- HUD ---------- */
  function hud() {
    const t = $('#hudTitulo'); t.querySelector('b').textContent = 'Caso ' + caso.n + ' · ' + caso.titulo;
    t.querySelector('span').textContent = 'Pág. ' + pag.n + ' · ' + pag.t.replace(/\*/g, '');
    const cab = (pag.cab || '').replace(/\*/g, '');
    const fr = cab.split('·').slice(1).join('·').trim().replace(/\.$/, '');
    $('#hudReloj').textContent = ((L.reloj ? L.reloj(ctx()) : '') || (fr ? '⧗ ' + fr.split('·')[0].trim() : '')).replace(/⧗/g, '⌛');
  }
  /* ---------- pasos de presentación ---------- */
  async function decir(q, texto, o = {}) { return Escena.mostrar(Object.assign({ quien: q, texto, gesto: Escena.gesto(texto, o.pens, o.mod), clase: o.pens ? 'pens' : '' , pens: o.pens }, o)); }
  async function narrar(texto, o = {}) { return Escena.mostrar(Object.assign({ texto, clase: 'narr', titulo: o.titulo || '' }, o)); }
  async function elegir(titulo, opciones, o = {}) { return Escena.mostrar(Object.assign({ texto: titulo, clase: o.clase || 'narr', titulo: o.cab || '', quien: o.quien || null, opciones }, o)); }
  async function nota(texto, t) { if (!state.notas) return; return Escena.mostrar({ texto, clase: 'nota', titulo: '✎ Nota para el docente' + (t ? ' · ' + t : '') }); }
  function ctx() { return { C, caso, G, L, pag, tiene, vars: C.vars, jugar: jugarItems, decir, narrar, elegir, nota, darPista, pagina, htmlFicha, vale, agentePresente, ponerFondo, motor: api }; }
  /* ---------- intérprete ---------- */
  async function jugarItems(items) { for (const it of items || []) { if (abortar) return; await item(it); } }
  async function item(it) {
    if (!it || abortar) return;
    if (L.intercept) { const f = L.intercept(it, ctx()); if (f) { await f(); return; } }
    switch (it.k) {
      case 'vin':
        if (!vale(it)) return;
        { const bg = it.bg || (L.fondosVin && L.fondosVin[pag.n + '.' + it.n]) || (L.fondoPorVin !== false && /^(Gran )?plano general|^Exterior/i.test(it.plano || '') ? fondoPara(it.plano, null) : null); if (bg) ponerFondo(bg); }
        $('#cartela').hidden = true;
        if (/^CARTELA/i.test(it.plano || '')) { // cartelas para el alumnado (de cierre, de aviso): se muestran a todos, no solo al docente
          const tit = it.plano.replace(/\s*\([^)]*\)/g, '').replace(/[:\s]+$/, '').replace(/\*/g, ''); const t = /^CARTELA DE AVISO/i.test(tit) ? 'Aviso' : tit.charAt(0) + tit.slice(1).toLowerCase();
          for (const x of it.items || []) { if (abortar) return; if (x.k === 'nota' && x.t === 'plana' && x.x && x.x.trim() && !/^Ficha Dato de aula/i.test(x.x.trim())) await Escena.mostrar({ texto: x.x, clase: 'cart', titulo: t }); else await item(x); }
          return;
        }
        await jugarItems(it.items); return;
      case 'rama':
        if (C.vars['rama' + pag.n] && C.vars['rama' + pag.n] !== it.key) return;
        if (it.t) await narrar('', { titulo: '⧗ ' + it.t, html: '<b>' + md(it.t) + '</b>' });
        await jugarItems(it.items); return;
      case 'di': {
        if (!vale(it)) return;
        if (/^[TLCRE]\d+$/.test(it.q) || it.q === 'TABLERO') { await narrar(it.x, { titulo: it.q === 'TABLERO' ? 'El tablero' : it.q }); return; }
        let q = it.alias && (window.RI_PJ || {})[it.alias] ? it.alias : it.q; if (L.quien && L.quien[q]) q = L.quien[q];
        let mod = it.m || '';
        if (!state.notas && /^(si |primera aparición|versión de pantalla|por escrito, o )/i.test(mod)) mod = ''; // acotación de diseño, no de interpretación
        if (it.cond && (!L.condTexto || L.condTexto(it.cond, ctx(), it) === undefined)) { if (it.cond.length > 48) { const lc = limpiarDiseno(it.cond); if (lc) await narrar(lc); else await nota(it.cond, 'condición'); } else mod = [mod, it.cond].filter(Boolean).join(' · '); }
        await decir(q, it.x, { pens: !!it.p, mod });
        if (it.sub) await jugarItems(it.sub); return;
      }
      case 'narr': {
        if (!vale(it)) return;
        if (it.x && it.x.trim()) await narrar(it.x);
        if (it.sub) await jugarItems(it.sub); return;
      }
      case 'acot': case 'texto': {
        if (!vale(it)) return;
        if (it.x && it.x.trim()) await nota(it.x, 'del guion');
        if (it.sub) await jugarItems(it.sub); return;
      }
      case 'cartela': {
        const ov = $('#cartela'); ov.textContent = it.x.replace(/\*/g, ''); ov.hidden = false;
        const bg = fondoPara(it.x, null); if (bg && !Escena.fondoActual()) ponerFondo(bg);
        await Escena.mostrar({ texto: it.x, clase: 'cart', titulo: it.tipo ? 'Cartela ' + it.tipo.toLowerCase() : 'Cartela' }); return;
      }
      case 'pista': {
        if (!vale(it)) return;
        darPista(it); Sonido.sfx('sello');
        await Escena.mostrar({ html: htmlFicha(C.pistas[it.id]), texto: '', htmlTexto: 'Pista: ' + it.nombre, clase: 'narr', titulo: 'Pista para el cuaderno' });
        if (it.sub) await jugarItems(it.sub); return;
      }
      case 'pistaref':
        if (G.pistas[it.id] && !C.pistas[it.id]) darPista(G.pistas[it.id]);
        return;
      case 'frase':
        C.frases[it.id] = it.x; Sonido.sfx('frase'); toast('✒ Frase que me guardo', 'pista');
        await Escena.mostrar({ html: '<div class="frase">«' + md(it.x) + '»</div>', htmlTexto: 'Frase: ' + it.x, clase: 'narr', titulo: 'Frase que me guardo' });
        return;
      case 'nota': case 'juego': case 'calculo': case 'tabla':
        if (it.k === 'juego' && it.x) { await nota(it.x, 'de juego'); return; }
        if (it.x) await nota(it.x, it.t); return;
      case 'nodo': await nodo(it); return;
      case 'decision': await decision(it); return;
      case 'franja': await franja(it); return;
      case 'eleccion': await Mesa.eleccion(it, ctx()); return;
      case 'duelo': await Duelo.jugar(it, ctx()); return;
      case 'linea': if (L.linea) await L.linea(it, ctx()); return;
      default:
        if (it.items) await jugarItems(it.items);
    }
  }
  /* ---------- nodos de conversación (preguntas; 🔸 = troncal) ---------- */
  async function nodo(it) {
    const vistos = C.nodos[it.id] = C.nodos[it.id] || [];
    if (it.pre) await jugarItems(it.pre);
    const ops = (it.ops || []).map((o, i) => Object.assign({ i }, o)).filter(o => (!o.ag || agentePresente(o.ag)) && !/^\((?!personal)|^Si |^\*/.test(o.t) && (!L.opVisible || L.opVisible(it, o, ctx()) !== false));
    if (!ops.length) return;
    const quien = Escena.getProta();
    for (let vueltas = 0; vueltas < 40; vueltas++) {
      const pend = ops.filter(o => !o.cerrar && !vistos.includes(o.i) && tiene(o.req));
      const visibles = ops.filter(o => !o.cerrar);
      if (!pend.length && vueltas > 0) break;
      const lista = visibles.map(o => ({ t: o.t.replace(/^\(personal\):?\s*/, ''), vista: vistos.includes(o.i), bloq: !tiene(o.req), porque: o.req ? 'Necesitas ' + textoReq(o.req) : '', tronco: !!o.tronco, tag: o.tronco ? '🔸 clave' : o.personal ? 'personal' : !tiene(o.req) ? '🔒 pista' : '', o }));
      lista.push({ t: 'Cerrar la conversación', tag: '', o: { cerrar: 1 } });
      const titulo = '<b>' + md(it.t || 'Conversación') + '</b>' + (state.notas && it.extra ? ' <small>' + md(it.extra) + '</small>' : '');
      const k = await Escena.mostrar({ html: titulo, htmlTexto: it.t, clase: 'narr', titulo: 'Preguntar', opciones: lista });
      const o = lista[k].o;
      if (o.cerrar) {
        const falta = ops.find(x => x.tronco && !vistos.includes(x.i) && tiene(x.req));
        if (falta) { toast('Antes de cerrar falta una pregunta clave 🔸'); continue; }
        break;
      }
      if (!vistos.includes(o.i)) vistos.push(o.i);
      if (o.habla) await decir(quien, o.dice || o.t);
      await jugarItems(o.items);
      if (o.repite) { const j = vistos.indexOf(o.i); if (j >= 0) vistos.splice(j, 1); }
      save();
    }
  }
  /* ---------- decisiones (efectos en data/cN_logica.js) ---------- */
  async function decision(it) {
    if (L.decision && L.decision[it.id]) { await L.decision[it.id](it, ctx()); C.decisiones[it.id] = C.vars[it.id]; save(); return; }
    if (it.pre) await jugarItems(it.pre.filter(x => x.k !== 'nota'));
    const ops = it.ops.filter(o => !o.ag || agentePresente(o.ag));
    const k = await elegir('<b>Decisión</b>' + (it.t ? ' · ' : '') + md(it.t), ops.map(o => ({ t: o.t.split('→')[0].trim() })), { html: '<b>Decisión</b>' + (it.t ? ' · ' : '') + md(it.t), cab: 'Decisión' });
    C.vars[it.id] = k; C.decisiones[it.id] = ops[k].t.split('→')[0].replace(/[*:]+$/, '').trim();
    if (L.efecto && L.efecto[it.id]) L.efecto[it.id](k, ctx(), ops[k]);
    await jugarItems(ops[k].items); save();
  }
  async function franja(it) {
    if (L.franja && L.franja[it.id]) { await L.franja[it.id](it, ctx()); save(); return; }
    const k = await elegir('<b>Franja libre ' + esc(it.id) + '</b> · ' + md(it.t), it.ops.map(o => ({ t: o.t })), { cab: 'Franja libre' });
    C.vars['franja' + it.id] = k; await jugarItems(it.ops[k].items); save();
  }
  /* ---------- páginas ---------- */
  function saltar(n) {
    const p = pagina(n); if (!p) return true;
    if (L.saltar) { const r = L.saltar(n, ctx()); if (r !== undefined) return r; }
    if (state.aula && p.aula && /omite/i.test(p.aula) && !/si aprieta|acortar/i.test(p.aula)) return true;
    return false;
  }
  function siguiente(n) { if (L.siguiente) { const r = L.siguiente(n, ctx()); if (r !== undefined) return r; } return n + 1; }
  async function jugarDesde(n) {
    enCurso = true; abortar = false;
    while (n && !abortar) {
      const p = pagina(n);
      if (!p) { await finCaso(); break; }
      if (saltar(n)) { n = siguiente(n); continue; }
      pag = p; C.pag = n; C.snap = clon({ vars: C.vars, pistas: C.pistas, frases: C.frases, nodos: C.nodos, decisiones: C.decisiones, mesa: C.mesa });
      if (!C.paginas.includes(n)) C.paginas.push(n);
      save(); hud();
      const pr = (L.prota && L.prota(n, ctx())) || (/^\s*\**\s*Clara\b/i.test(p.cab || '') ? 'CLARA' : 'NEREA'); Escena.setProta(pr);
      Escena.limpiarFiguras();
      const bg0 = (L.fondos && L.fondos[n]) || fondoPara((p.cab || '') + ' ' + p.t, null) || fondoPara(JSON.stringify(p.items).slice(0, 600), null);
      if (bg0) ponerFondo(bg0);
      if (state.aula && caso.aula && caso.aula.sesiones.some(s => s.recap === n) && !C.vars['recap' + n] && !abortar) { await recap(n); C.vars['recap' + n] = true; save(); }
      if (L.antes && L.antes[n]) await L.antes[n](ctx());
      if (p.desenlace && !abortar) await narrar('', { titulo: 'Desenlace', html: '<b>Desenlace ' + p.desenlace + ' · «' + md(p.t) + '»</b>' });
      if (!abortar) await jugarItems(p.items);
      if (L.despues && L.despues[n] && !abortar) await L.despues[n](ctx());
      if (abortar) break;
      const ses = state.aula && caso.aula && caso.aula.sesiones.find(s => s.hasta === n);
      n = siguiente(n);
      if (ses && pagina(n)) { C.pag = n; C.snap = null; save(); const r = await finSesion(ses); if (!r) { enCurso = false; return; } }
    }
    enCurso = false;
  }
  /* recapitulación al empezar una sesión de aula (casos.js: sesiones[].recap = página): la nota de aula del guion + lo que ha reunido el jugador */
  function recap(n) {
    const p = pagina(n), nt = K_buscar(p, x => x.k === 'nota' && /recap/i.test(x.x || '')), ses = caso.aula.sesiones.find(s => s.recap === n);
    const txt = nt ? nt.x.replace(/^\[?AULA:\s*/i, '').replace(/\]$/, '').replace(/^inicio de la sesión \d+ · recap\.\s*/i, '') : (caso.aula.sesiones.find(s => s.recap === n) || {}).recapTexto || '';
    /* v4b: la recapitulación de aula se lee sin códigos de pista ni de decisión */
    const limpiaRecap = t => t
      .replace(/\s*\((?:C\d-)?P\d{2}b?(?:,\s*([^)]*))?\)/g, (m, cola) => cola && !/^(Dato|Inventado|Protegido|Reservado|por cotejar|con calidad)/i.test(cola) && !/Dato|Inventado|ZH/.test(cola) ? '' : '')
      .replace(/;\s*(?:C\d-)?P\d{2}b? no se cita si se sostuvo la regla/g, '; lo de la mesa no se cita si se sostuvo la regla')
      .replace(/\bD1 \(día o noche primero\)/g, 'La decisión de empezar de día o de noche').replace(/\bD3 \(Perera\)/g, 'la decisión sobre Perera')
      .replace(/\bD3, la regla de Nerea/g, 'la regla de Nerea').replace(/\bD3\b/g, 'la decisión pendiente').replace(/\bD1\b/g, 'la primera decisión')
      .replace(/\bC7 está planteado/g, 'El párrafo de lo que no se ha establecido está planteado')
      .replace(/noche ya está tomado/g, 'noche ya está tomada');
    const txtLimpio = limpiaRecap(txt); const partes = txtLimpio.split(/\*{0,2}Lo que queda:\*{0,2}/i), cap = x => x.charAt(0).toUpperCase() + x.slice(1);
    const visto = cap((partes[0] || '').replace(/^Lo ya visto[^:]*:\s*/i, '').trim()), queda = cap((partes[1] || '').trim());
    const fichas = Object.values(C.pistas).map(x => '<li>' + htmlFicha(x) + '</li>').join('');
    const dec = (L.textoDecisiones ? L.textoDecisiones(C) : []).map(x => '<li>' + md(x) + '</li>').join('');
    const fr = Object.entries(C.frases || {}).map(([k, x]) => '<li>«' + md(x) + '»</li>').join('');
    const html = '<div class="recap"><p class="leyenda">' + esc(caso.titulo) + ' · ' + esc(ses.titulo) + ' · empieza en la pág. ' + n + '</p>' +
      (visto ? '<h3>Lo que ya sabíamos</h3><p>' + md(visto) + '</p>' : '') +
      '<h3>Tu cuaderno</h3>' + (fichas ? '<ul class="recap-fichas">' + fichas + '</ul>' : '<p>Sin fichas todavía.</p>') +
      (dec ? '<h3>Lo que habéis decidido</h3><ul>' + dec + '</ul>' : '') + (fr ? '<h3>Frases guardadas</h3><ul>' + fr + '</ul>' : '') +
      (queda ? '<h3>Lo que queda</h3><p>' + md(queda) + '</p>' : '') + '</div>';
    Sonido.sfx('pagina');
    return new Promise(res => openModal({ titulo: 'Recapitulación · ' + ses.titulo, html, ancho: '860px', botones: [{ t: 'Empezar la sesión', fn: () => res(true) }], alCerrar: () => res(true) }));
  }
  const K_buscar = (p, pred) => (window.RI_COMUN ? RI_COMUN.buscar(p, pred) : null);
  function finSesion(ses) {
    return new Promise(res => openModal({ titulo: 'Fin de la sesión · «' + ses.titulo + '»', html: '<p>La partida se ha guardado. Mañana se sigue desde aquí.</p>' + (ses.pregunta ? '<p><b>Pregunta para la salida:</b> ' + md(ses.pregunta) + '</p>' : ''),
      botones: [{ t: 'Volver al Gabinete', fn: () => { res(false); Hub.abrir(); } }, { t: 'Seguir jugando', fn: () => res(true) }], alCerrar: () => res(true) }));
  }
  async function finCaso() {
    const r = L.resumenFin ? L.resumenFin(ctx()) : {};
    state.fin[caso.id] = Object.assign({ fecha: Date.now(), d: C.vars.desenlace, rigor: C.vars.rigor, titular: C.mesa && C.mesa.titular }, r);
    C.terminado = true; state.caso = null; save();
    Sonido.sfx('campana');
    await new Promise(res => openModal({ titulo: 'Caso ' + caso.n + ' cerrado', html: Docente.fichaFin(caso.id), botones: [{ t: 'Volver al Gabinete', fn: res }], alCerrar: res }));
    Hub.abrir();
  }
  /* ---------- arranque ---------- */
  function preparar(cid) {
    caso = RI_CASOS.find(c => c.id === cid); G = RI_GUION[cid]; L = (window.RI_LOGICA || {})[cid] || {};
    if (!state.casos[cid] || state.casos[cid].terminado) state.casos[cid] = { pag: 1, vars: Object.assign({}, L.varsIni || {}), pistas: {}, frases: {}, nodos: {}, decisiones: {}, mesa: null, paginas: [], tiempo: 0 };
    delete document.body.dataset.luz;
    C = state.casos[cid]; ['frases', 'nodos', 'decisiones', 'paginas'].forEach(k => { if (!C[k]) C[k] = k === 'paginas' ? [] : {}; });
    Escena.setEra(caso.era);
  }
  async function iniciar(cid, opts = {}) {
    if (enCurso) salir();
    if (opts.nuevo) delete state.casos[cid];
    preparar(cid);
    if (C.snap) { Object.assign(C, clon(C.snap)); } // al reanudar se repite la página desde el principio, con el estado de entonces
    state.caso = cid; save(); go('escena');
    const p = $('#scr-escena .hbtn[data-acc="cuaderno"] .punto'); if (p) p.hidden = true;
    abortar = false; jugarDesde(C.pag || 1);
  }
  function salir() { abortar = true; enCurso = false; Escena.soltar(); } // la cadena pendiente se abandona (nunca se resuelve): no aplica efectos a medias
  const api = { iniciar, salir, ctx: () => (C ? ctx() : null), tiene: r => tiene(r), htmlFicha, darPista, pagina: n => pagina(n), estado: () => ({ caso: caso && caso.id, pag: pag && pag.n, enCurso }), metaDe, selloClase, jugarDesde: n => jugarDesde(n) };
  return api;
})();
window.Motor = Motor;
