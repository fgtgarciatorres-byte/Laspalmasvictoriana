/* duelo.js · duelo de ingenio al estilo Monkey Island (Biblia §5.5): barra partida, rival arriba con su pulla, réplicas abajo,
   marcador de tres botones de chaqueta. Las réplicas certeras salen de pistas (▸ requiere) o de las «Frases que me guardo» (R1…);
   sin ellas solo aparecen las flojas. Perder nunca bloquea: la pista llega por otro camino. */
const Duelo = (() => {
  function rondasDe(it) {
    const out = []; let cur = null;
    (it.sec || []).forEach(sc => {
      if (/^Asalto/i.test(sc.t)) { cur = { t: sc.t.replace(/\.$/, ''), rival: null, ops: [] }; out.push(cur); }
      else { cur = null; return; }
      sc.ops.forEach(o => {
        if (o.items && o.items[0] && (o.items[0].k === 'texto' || o.items[0].k === 'nota' || o.items[0].k === 'narr') && /^Asalto de reserva/i.test(o.items[0].x)) { cur = { t: o.items[0].x, rival: null, ops: [], reserva: true }; out.push(cur); return; }
        if (o.rival) { if (!cur.rival && o.rival.k === 'di') cur.rival = o.rival; return; }
        if (o.ok !== undefined && o.di) cur.ops.push(o);
      });
    });
    return out.filter(r => r.rival && r.ops.length);
  }
  function seccion(it, re) { const sc = (it.sec || []).find(s => re.test(s.t)); return sc ? sc.ops.flatMap(o => o.items || []) : null; }
  function marcador(g, p, total, nA, nB) {
    const m = $('#duelo .duelo-marcador'); m.querySelector('.duelo-nombre-a').textContent = nA; m.querySelector('.duelo-nombre-b').textContent = nB;
    m.querySelector('.botones-a').innerHTML = Array.from({ length: total }, (_, i) => '<i class="boton' + (i < g ? ' lleno' : '') + '"></i>').join('');
    m.querySelector('.botones-b').innerHTML = Array.from({ length: total }, (_, i) => '<i class="boton' + (i < p ? ' lleno' : '') + '"></i>').join('');
  }
  function rivalDice(q, texto) {
    const d = $('#duelo'); d.hidden = false; const img = d.querySelector('.duelo-rival img'), src = Escena.retrato(q, Escena.gesto(texto));
    if (src) { img.src = src; img.hidden = false; } else img.hidden = true;
    d.querySelector('.duelo-rival b').textContent = Escena.nombre(q); d.querySelector('.duelo-rival p').innerHTML = md(texto);
  }
  const barajar = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  /* conf: { clave, rival, gana, max, aleatorio, aulaMax, aulaOmitir:[índices 1..n], rondas (opcional, formato del caso 2) } */
  async function jugar(it, ctx) {
    const L = ctx.L, conf = Object.assign({}, (L.duelos || {})[it.t] || (L.duelos || {})[ctx.pag.n] || {});
    let rondas = conf.rondas || rondasDe(it);
    if (!rondas.length) { await ctx.narrar(it.t || 'Duelo'); return; }
    const C = ctx.C, rival = conf.rival || rondas[0].rival.q;
    const reserva = rondas.find(r => r.reserva); rondas = rondas.filter(r => !r.reserva);
    if (state.aula && conf.aulaOmitir) rondas = rondas.filter((r, i) => !conf.aulaOmitir.includes(i + 1));
    if (conf.aleatorio) rondas = barajar(rondas);
    const max = Math.min(rondas.length, state.aula && conf.aulaMax ? conf.aulaMax : (conf.max || rondas.length));
    const need = state.aula && conf.aulaGana ? conf.aulaGana : (conf.gana || Math.ceil(max / 2 + .01));
    const disponible = o => o.ok && ((!o.req || ctx.tiene(o.req)) && (!o.r || C.frases[o.r]));
    let g = 0, p = 0, jugadas = 0, usadas = {}, reservaUsada = false;
    const prota = Escena.getProta(), nA = Escena.nombre(prota).split(' ')[0], nB = Escena.nombre(rival).split(',')[0];
    marcador(0, 0, need, nA, nB); $('#duelo').hidden = false; document.body.classList.add('en-duelo');
    await ctx.narrar('', { titulo: 'Duelo de ingenio', html: '<b>Duelo · ' + md(it.t || '') + '</b><br>' + max + ' asaltos como máximo; gana quien acierte ' + need + '. Las réplicas certeras salen de tus pistas y de las frases que te has guardado.' });
    for (let i = 0; i < rondas.length && jugadas < max; i++) {
      if (g >= need || g + (max - jugadas) < need) break;
      let r = rondas[i];
      if (!r.ops.some(disponible) && reserva && !reservaUsada && reserva.ops.some(disponible)) { r = reserva; reservaUsada = true; }
      jugadas++;
      rivalDice(r.rival.q, r.rival.x);
      let ops = r.ops.filter(o => (!o.r || C.frases[o.r]) && (!o.ok || disponible(o)));
      if (!ops.some(o => o.ok)) ops = ops.filter(o => !o.ok).slice(0, 2);
      ops = barajar(ops);
      if (conf.neutra) ops.push({ ok: 0.5, di: { q: prota, x: conf.neutra }, neutra: 1 });
      const k = await Escena.mostrar({ quien: r.rival.q, texto: r.rival.x, gesto: Escena.gesto(r.rival.x), clase: '', opciones: ops.map(o => ({ t: o.di.x, tag: o.r && usadas[o.r] ? 'ya usada' : '' })), sinFigura: false, titulo: r.t });
      const o = ops[k]; const q = o.di.q && (window.RI_PJ || {})[o.di.q] ? o.di.q : prota;
      await ctx.decir(q, o.di.x);
      let gana = o.ok === 1 || o.ok === true;
      if (gana && o.r && usadas[o.r] && conf.debilita) gana = false; // una réplica usada dos veces se debilita
      if (o.r) usadas[o.r] = 1;
      if (o.neutra) { Sonido.asalto(false); await ctx.narrar('Ni gana ni pierde el asalto: no insulta, pero no responde.'); }
      else if (gana) { g++; Sonido.asalto(true); marcador(g, p, need, nA, nB); toast('Asalto para ' + nA); if (o.replica) await ctx.decir(o.replica.q, o.replica.x); else if (conf.alGanarAsalto) await ctx.decir(rival, conf.alGanarAsalto[(g - 1) % conf.alGanarAsalto.length]); }
      else { p++; Sonido.asalto(false); marcador(g, Math.min(p, need), need, nA, nB); if (o.replica) await ctx.decir(o.replica.q, o.replica.x); if (o.items && o.items.length) await ctx.jugar(o.items); }
      if (o.items && o.items.length && gana) await ctx.jugar(o.items);
    }
    const gano = g >= need;
    $('#duelo').hidden = true; document.body.classList.remove('en-duelo');
    C.vars.duelos = C.vars.duelos || {}; C.vars.duelos[conf.clave || rival] = { gana: gano, aciertos: g, asaltos: jugadas };
    toast(gano ? 'Duelo ganado' : 'Duelo perdido: no pasa nada, la pista llegará por otro camino');
    const sec = gano ? (seccion(it, /^Si (Nerea|Clara) gana/i) || conf.siGana) : (seccion(it, /^Si (Nerea|Clara) pierde|^Pierde/i) || conf.siPierde);
    if (sec) await ctx.jugar(sec);
    if (conf.despues) await conf.despues(gano, ctx);
    save();
    return gano;
  }
  return { jugar, rondasDe };
})();
window.Duelo = Duelo;
