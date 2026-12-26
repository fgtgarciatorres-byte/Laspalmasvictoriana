/* escena.js · capa de presentación (adaptada del escena.js de Vida Aborigen, fase 16): barra inferior con retrato y gesto,
   figuras en escena, pensamiento con estilo propio (papel, cursiva, borde de puntos, retrato en gris), narración, cartelas,
   fichas de pista con sello y estado, opciones con teclado 1–9 y Espacio/Intro para seguir, historial. Todo devuelve promesas. */
const Escena = (() => {
  const ARTE = window.RI_ARTE || { figuras: [], retratos: [], fondos: [] };
  const tiene = (k, id) => ARTE[k].includes(id);
  let era = '1910', fondoAct = null, figs = { izq: null, der: null }, prota = 'NEREA', resolver = null, opcionesAct = null, cola = [];
  const historial = [];
  function pj(q) { return (window.RI_PJ || {})[q] || null; }
  function idEra(base, k) { if (!base) return null; if (era !== '1910' && era !== '1916' && tiene(k, base + '_' + era)) return base + '_' + era; if (era !== '1910' && tiene(k, base + '_1916')) return base + '_1916'; return base; }
  function nombre(q) { const p = pj(q); return p ? p.n : q.charAt(0) + q.slice(1).toLowerCase(); }
  /* gesto por heurística del texto (Biblia §8: neutral, duda, sonrisa, tensión, pensativa) */
  function gesto(texto, pens, mod) {
    const t = (texto || '') + ' ' + (mod || '');
    if (pens) return 'pensativa';
    if (/sonr[ií]|r[ií]e\b|riendo|divertid|\bja\b|jaja|gracias|bien jugado|me alegra|clever|qué gusto|guiñ/i.test(t)) return 'sonrisa';
    if (/¡|basta|cuidado|nunca|miedo|no\.|imposible|amenaza|t[eé]ns|seca|cort|enfad|furios|golpe/i.test(t)) return 'tension';
    if (/\?|¿|quiz[aá]|no s[eé]|duda|tal vez|a lo mejor/i.test(t)) return 'duda';
    return 'neutral';
  }
  function retrato(q, g) {
    const p = pj(q); if (!p || !p.id) return null;
    const cands = era === '1910' ? [p.id] : [p.id + '_' + era, p.id + '_1916', p.id];
    const base = cands.find(b => tiene('retratos', b + '_neutral')) || p.id;
    if (g && g !== 'neutral' && tiene('retratos', base + '_' + g)) return 'img/retratos/' + base + '_' + g + '.webp';
    if (tiene('retratos', base + '_neutral')) return 'img/retratos/' + base + '_neutral.webp';
    return null;
  }
  function figura(q) { const p = pj(q); if (!p || !p.id) return null; const id = idEra(p.id, 'figuras'); return tiene('figuras', id) ? 'img/figuras/' + id + '.webp' : null; }
  /* ---------- fondo ---------- */
  let fxAct = 'null';
  function fondo(id, opts = {}) {
    if (!id || !tiene('fondos', id)) return;
    if (id === fondoAct && !opts.forzar) { if (opts.fx !== undefined && JSON.stringify(opts.fx) !== fxAct) { fxAct = JSON.stringify(opts.fx); Anim.iniciar($('#animEscena'), id, opts.fx); } return; } fondoAct = id; fxAct = JSON.stringify(opts.fx === undefined ? null : opts.fx);
    const a = $('#fondo'), b = $('#fondoB'), src = 'img/fondos/' + id + '.webp';
    b.src = src; b.style.opacity = 0; b.onload = () => { b.style.opacity = 1; setTimeout(() => { a.src = src; b.style.opacity = 0; }, 620); };
    a.alt = id.replace(/_/g, ' ');
    Anim.iniciar($('#animEscena'), id, opts.fx);
    Sonido.ambiente(/muelle|cala|cubierta|isleta/.test(id) ? 'mar' : /noche|terraza/.test(id) ? 'noche' : /taller/.test(id) ? 'taller' : 'interior');
    document.body.dataset.fondo = id;
    const E = esc_(id); document.body.dataset.tono = E.tono || 'dia'; document.body.dataset.plano = E.plano || 'entero';
    const del = $('#figuras .delante'); if (del) del.remove();
    if (E.delante) { const d = document.createElement('img'); d.className = 'delante'; d.alt = ''; d.src = 'img/fondos/delante/' + E.delante + '.webp'; $('#figuras').appendChild(d); }
    /* si cambia el fondo, las figuras se recolocan en los puntos del nuevo escenario (la protagonista, en su lado) */
    const q = [figs.izq, figs.der].filter(Boolean); if (q.length) { const otro = q.find(x => x !== prota); limpiarFiguras(); if (otro) escenaPara(otro); else if (q[0]) escenaPara(q[0]); }
    layout();
  }
  /* ---------- colocación en el escenario (t143u) ---------- */
  const ESC_DEF = { izq: [.22, .97, .64], der: [.78, .97, .64], tono: 'dia' };
  function esc_(id) { return (window.RI_ESC || {})[id || fondoAct] || ESC_DEF; }
  function ladoProta() { return esc_().prota || 'izq'; }
  function miraFuente(q) { const p = pj(q); const id = p && idEra(p.id, 'figuras'); return ((window.RI_FIG_MIRA || {})[id]) || 'der'; }
  function layout() {
    const cont = $('#escenario'); if (!cont) return; const W = cont.clientWidth, H = cont.clientHeight; if (!W || !H) return;
    let E = esc_();
    /* el sitio "detrás" (p. ej. tras el mostrador) es solo para quien atiende; los demás se quedan delante */
    if (E.detrasSolo && E.detras) { const lado = E.detras, p = figs[lado] && pj(figs[lado]); if (!p || E.detrasSolo.indexOf(p.id) < 0) E = Object.assign({}, E, { detras: null, [lado]: E.fuera || E[lado] }); }
    const k = Math.max(W / 1280, H / 720), iw = 1280 * k, ih = 720 * k;
    const xs = [E.izq[0], E.der[0]], yf = Math.max(E.izq[1], E.der[1]), xm = (xs[0] + xs[1]) / 2;
    const ox = Math.min(0, Math.max(W - iw, W / 2 - xm * iw));
    const oy = Math.min(0, Math.max(H - ih, Math.min((H - ih) / 2, H * 0.985 - yf * ih)));
    const cv = $('#animEscena'); if (cv) cv.__geo = { s: k, ox, oy };
    [$('#fondo'), $('#fondoB'), $('#figuras .delante')].forEach(im => { if (!im) return; Object.assign(im.style, { left: ox + 'px', top: oy + 'px', width: iw + 'px', height: ih + 'px', right: 'auto', bottom: 'auto' }); });
    ['izq', 'der'].forEach(lado => {
      const el = $('#figuras .fig.' + lado); if (!el) return; const img = el.querySelector('img');
      const [px, py, ps] = E[lado]; const ratio = img.naturalWidth ? img.naturalWidth / img.naturalHeight : 0.42;
      /* plano americano (revisión de Fernando): en interiores de conversación la cámara está más cerca; la figura se corta
         por debajo de la rodilla (E.corte, fracción de la figura bajo el borde) y la escala sale de ps sobre la imagen */
      const am = E.plano === 'americano' && E.detras !== lado;
      let h = am ? ps * H : ps * ih; if (!am && (!E.detras || E.detras !== lado)) h = Math.min(h, H * 0.95);
      const w = h * ratio, mg = Math.max(2, W * 0.025); let x = ox + px * iw; x = Math.max(w / 2 + mg, Math.min(W - w / 2 - mg, x));
      let yb = oy + py * ih; if (am) yb = H + h * (E.corte || 0.24); else if (E.detras !== lado) yb = Math.min(yb, H - 2);
      Object.assign(el.style, { left: (x - w / 2) + 'px', top: (yb - h) + 'px', width: w + 'px', height: h + 'px', right: 'auto', bottom: 'auto' });
      el.classList.toggle('detras', E.detras === lado);
      /* las dos se miran: la figura fuente mira a la derecha; en el lado derecho se refleja */
      const fuente = miraFuente(figs[lado]); const refleja = (lado === 'izq') !== (fuente === 'der');
      img.style.transform = refleja ? 'scaleX(-1)' : ''; el.dataset.mira = refleja ? (fuente === 'der' ? 'izq' : 'der') : fuente;
    });
  }
  window.addEventListener('resize', () => layout());
  /* ---------- figuras ---------- */
  function ponerFig(lado, q, habla) {
    const cont = $('#figuras'); let el = cont.querySelector('.fig.' + lado);
    const src = q ? figura(q) : null;
    if (!src) { if (el) el.remove(); figs[lado] = null; return; }
    if (!el || figs[lado] !== q) { if (el) el.remove(); el = document.createElement('div'); el.className = 'fig entra ' + lado; el.innerHTML = '<img alt=""><span class="sombra"></span>'; el.dataset.q = q; el.firstChild.onload = () => layout(); el.firstChild.src = src; cont.appendChild(el); requestAnimationFrame(() => el.classList.remove('entra')); figs[lado] = q; }
    el.classList.toggle('calla', !habla); el.classList.toggle('habla', !!habla); layout();
  }
  function escenaPara(q) {
    if (!q || !figura(q)) { $$('#figuras .fig').forEach(f => f.classList.add('calla')); return; }
    const lp = ladoProta(), lo = lp === 'izq' ? 'der' : 'izq';
    if (figs[lp] && figs[lp] !== prota && figs[lp] !== q) { /* quedó alguien en el lado de la protagonista (cambio de fondo) */ const x = figs[lp]; ponerFig(lp, null); if (!figs[lo]) ponerFig(lo, x, false); }
    if (q === prota) { ponerFig(lp, q, true); if (figs[lo]) ponerFig(lo, figs[lo], false); }
    else { if (figs[lp] !== prota && figura(prota)) ponerFig(lp, prota, false); else if (figs[lp]) ponerFig(lp, figs[lp], false); ponerFig(lo, q, true); }
  }
  function limpiarFiguras() { $$('#figuras .fig').forEach(f => f.remove()); figs = { izq: null, der: null }; }
  /* ---------- barra ---------- */
  function trocear(t, max = 280) {
    if (!t || t.length <= max) return [t || ''];
    const ABBR = /(?:\b(?:p[aá]gs?|arts?|n|pp|p|ff?|Dr|D|Sra?|R|O|S|A|C[ií]a|Co|v|n[uú]m|cap|vol|etc|p[aá]rr)|(?<![A-Za-zÁÉÍÓÚÑÜ])[A-ZÁÉÍÓÚÑÜ])\.$/i;
    const frases = []; let buf = '', dPar = 0, dGuil = 0, inDq = false;
    for (let i = 0; i < t.length; i++) {
      const ch = t[i];
      if (ch === '(') dPar++; else if (ch === ')' && dPar > 0) dPar--;
      else if (ch === '«') dGuil++; else if (ch === '»' && dGuil > 0) dGuil--;
      else if (ch === '“') inDq = true; else if (ch === '”') inDq = false;
      buf += ch;
      if ('.!?…'.includes(ch) && dPar === 0 && dGuil === 0 && !inDq) {
        let j = i + 1;
        while (j < t.length && '»”"*'.includes(t[j])) { buf += t[j]; if (t[j] === '»' && dGuil > 0) dGuil--; else if (t[j] === '”') inDq = false; j++; }
        if (j < t.length && /\s/.test(t[j])) {
          let k = j; while (k < t.length && /\s/.test(t[k])) k++;
          const cur = buf.trim(), nxt = t.slice(k);
          const isAbbr = ch === '.' && (ABBR.test(cur.replace(/\*+$/, '')) || cur.endsWith('...'));
          const nxtBad = !nxt || /^[a-záéíóúñü0-9;,.:»)\]}]/.test(nxt);
          if (!isAbbr && !nxtBad) { frases.push(cur + ' '); buf = ''; i = k - 1; continue; }
        }
        i = j - 1;
      }
    }
    if (buf.trim()) frases.push(buf.trim());
    if (frases.length <= 1) return [t];
    const out = []; let cur = '';
    frases.forEach(f => { if ((cur + f).length > max && cur) { out.push(cur.trim()); cur = ''; } cur += f; });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function pintar(p) {
    const barra = $('#barra'); barra.className = 'barra ' + (p.clase || '');
    const r = $('.barra-retrato', barra), img = $('#barraImg'), ini = $('#barraIni');
    const src = p.quien ? retrato(p.quien, p.gesto) : null;
    if (p.quien) { r.classList.remove('vacio'); if (src) { img.hidden = false; img.src = src; img.alt = nombre(p.quien); ini.textContent = ''; } else { img.hidden = true; img.removeAttribute('src'); ini.textContent = nombre(p.quien).charAt(0); } }
    else r.classList.add('vacio');
    $('#barraQuien').innerHTML = p.quien ? esc(nombre(p.quien)) + (p.mod ? ' <small>(' + md(p.mod) + ')</small>' : '') + (p.pens ? ' <small>piensa</small>' : '') : md(p.titulo || '');
    $('#barraTexto').innerHTML = p.html || (p.opciones ? md(p.texto || '').replace(/&lt;(\/?)(b|i|br|small)&gt;/g, '<$1$2>').replace(/&lt;span class=&quot;(marca-(?:roja|azul))&quot;&gt;/g, '<span class="$1">').replace(/&lt;\/span&gt;/g, '</span>') : md(p.texto || '')); // las decisiones llevan <b>, <br> y <small> propios
    const ops = $('#barraOps'); ops.innerHTML = '';
    opcionesAct = p.opciones || null;
    if (opcionesAct) opcionesAct.forEach((o, i) => {
      const b = document.createElement('button'); b.className = 'op' + (o.vista ? ' vista' : '') + (o.bloq ? ' bloq' : '') + (o.tronco ? ' tronco' : '');
      b.innerHTML = '<span class="n">' + (i + 1) + '</span><span>' + md(o.t) + '</span>' + (o.tag ? '<span class="tag">' + esc(o.tag) + '</span>' : '');
      if (o.bloq) b.setAttribute('aria-disabled', 'true');
      b.addEventListener('click', () => elegir(i)); ops.appendChild(b);
    });
    $('#barraSeguir').hidden = !!opcionesAct;
    $('#barraTexto').parentElement.scrollTop = 0;
    if (opcionesAct) setTimeout(() => { const f = ops.querySelector('.op:not(.bloq)'); if (f && $('#modal').hidden) f.focus({ preventScroll: true }); }, 20);
  }
  function elegir(i) {
    const o = opcionesAct && opcionesAct[i]; if (!o) return;
    if (o.bloq) { toast(o.porque || 'Aún no puedes elegir esto.'); Sonido.sfx('clic'); return; }
    Sonido.sfx('clic'); const r = resolver; resolver = null; opcionesAct = null; if (r) r(i);
  }
  function seguir() { if (opcionesAct || !resolver) return; Sonido.sfx('pagina'); const r = resolver; resolver = null; r(); }
  /* mostrar un paso; resuelve al seguir (o con el índice de la opción) */
  async function mostrar(p) {
    if (p.quien && p.quien !== '' && !p.sinFigura) escenaPara(p.quien);
    const trozos = p.opciones ? [p.texto] : trocear(p.texto);
    for (let k = 0; k < trozos.length; k++) {
      const ult = k === trozos.length - 1;
      const paso = Object.assign({}, p, { texto: trozos[k], opciones: ult ? p.opciones : null });
      if (k === 0 || paso.texto) registrar(paso);
      pintar(paso);
      const r = await new Promise(res => { resolver = res; if (RI.auto && !paso.opciones) setTimeout(() => { if (resolver === res) seguir(); }, RI.auto); });
      if (ult) return r;
    }
  }
  function registrar(p) { if (!p.texto && !p.html) return; historial.push({ q: p.quien ? nombre(p.quien) : (p.titulo || ''), t: String(p.texto || p.htmlTexto || '').replace(/<br>/g, ' · ').replace(/<[^>]+>/g, ''), c: p.clase || '' }); if (historial.length > 400) historial.shift(); }
  function verHistorial() {
    const h = historial.slice(-120).map(x => '<p class="' + (x.c.includes('pens') ? 'h-pens' : '') + '"><b>' + esc(x.q) + '</b> ' + md(x.t) + '</p>').join('');
    openModal({ titulo: 'Historial', html: h || '<p>Aún no hay nada.</p>' }); const c = $('#modalCuerpo'); c.scrollTop = c.scrollHeight;
  }
  $('#barraSeguir').addEventListener('click', seguir);
  $('#barra').addEventListener('click', e => { if (e.target.closest('.op,button,a')) return; seguir(); });
  $('#escenario').addEventListener('click', () => seguir());
  document.addEventListener('keydown', e => {
    if (!$('#modal').hidden || RI.pantalla !== 'escena') return;
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if ((e.key === ' ' || e.key === 'Enter') && !opcionesAct) { if (e.target && e.target.closest && e.target.closest('.hbtn')) return; e.preventDefault(); seguir(); }
    else if (/^[1-9]$/.test(e.key) && opcionesAct) { e.preventDefault(); elegir(+e.key - 1); }
  });
  return { fondo, layout, mostrar, escenaPara, limpiarFiguras, ponerFig, verHistorial, historial, gesto, retrato, figura, nombre, pj,
    setEra: e => { era = e || '1910'; }, getEra: () => era, setProta: q => { prota = q; }, getProta: () => prota, fondoActual: () => fondoAct,
    seguir, elegir, soltar: () => { resolver = null; opcionesAct = null; }, esperando: () => !!resolver, opciones: () => opcionesAct, tiene };
})();
window.Escena = Escena;
