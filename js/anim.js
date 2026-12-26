/* anim.js · animaciones ligeras en canvas sobre el fondo (sin archivos): bruma, humo de vapores, olas, farolas, luces de la ciudad,
   parpadeo de la luz eléctrica (caso 5 y pruebas de 1910), brasas. Coordenadas en la imagen 1280×720 (se adaptan al recorte «cover»).
   Respeta «reducir movimiento»: entonces se pinta un único fotograma quieto. */
const Anim = (() => {
  const FX = {
    muelle_carbonera_bruma: { bruma: .5, humo: [[.70, .43]], olas: [.36, 1, .58, .78], polvo: 1 },
    muelle_carbonera_noche: { bruma: .25, farolas: [[.09, .27], [.18, .405], [.235, .43]], olas: [.36, 1, .55, .75], luces: [.25, 1, .43, .52, 18] },
    gabinete_terraza_noche: { farolas: [[.335, .53], [.92, .60], [.75, .62]], luces: [0, 1, .33, .58, 60], estrellas: 1 },
    muelle_vacio_dia: { olas: [.45, 1, .55, .75], bruma: .2 },
    cubierta_vapor_refugiado: { olas: [.45, 1, .5, .68], bruma: .15 },
    taller_istmo: { farolas: [[.055, .11], [.455, .215]], brasas: [.73, .6] },
    redaccion_istmo: { polvoLuz: 1 }, oficina_consignataria: { polvoLuz: 1 }, archivo_lectura: { polvoLuz: 1 },
    cala_muda_ficticia: { olas: [0, 1, .55, .85], bruma: .3 }, isleta_confital_mirador: { olas: [0, 1, .5, .8] },
    muelle_carbonera: { bruma: .4, humo: [[.70, .43]], olas: [.36, 1, .58, .78] },
    prenderia_cano: { polvoLuz: 1 }, consulta_cifuentes: { polvoLuz: 1 }, cuarto_convaleciente: { polvoLuz: 1 },
    plaza_triana: { parpadeo: .15 },
    /* G3 · caso 5: la luz eléctrica de 1919 (de día, tarde e irregular; de noche, con corriente) */
    central_electrica_sala: { parpadeo: .25 }, horno_nocturno: { parpadeo: .12, brasas: [.73, .43], farolas: [[.15, .27]] }, taller_istmo_quinque: { farolas: [[.14, .47]] },
    calle_tranvia_1919: { parpadeo: .08 }, central_electrica_ext: { humo: [[.59, .1]], olas: [0, .45, .52, .62] }, gabinete_salon_lectura: { polvoLuz: 1 },
    gabinete_salon_exposicion_1919: { polvoLuz: 1 }, despacho_rivero: { polvoLuz: 1 }, registro_propiedad: { polvoLuz: 1 }, junta_obras_despacho: { polvoLuz: 1 }, inspeccion_portal: {}, hospital_sala: { polvoLuz: 1 }, almacen_triana: { polvoLuz: 1 }
  };
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vivos = new Map(); // canvas -> {cfg, t0, raf, parts}
  function cover(c) { const W = c.clientWidth, H = c.clientHeight; if (c.__geo) return Object.assign({ W, H }, c.__geo); const s = Math.max(W / 1280, H / 720); return { W, H, s, ox: (W - 1280 * s) / 2, oy: (H - 720 * s) / 2 }; }
  function iniciar(canvas, clave, extra) {
    parar(canvas); if (!canvas) return;
    const cfg = Object.assign({}, FX[clave] || {}, extra || {});
    if (!Object.keys(cfg).length) { const ctx = canvas.getContext('2d'); ctx && ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
    const st = { cfg, t0: performance.now(), parts: [], raf: 0 };
    for (let i = 0; i < 14; i++) st.parts.push({ x: Math.random(), y: Math.random(), r: .08 + Math.random() * .18, v: .004 + Math.random() * .01, a: Math.random() });
    (cfg.humo || []).forEach(() => { for (let i = 0; i < 18; i++) st.parts.push({ humo: 1, k: i / 18 }); });
    st.luces = []; if (cfg.luces) { const [x0, x1, y0, y1, n] = cfg.luces; for (let i = 0; i < n; i++) st.luces.push([x0 + Math.random() * (x1 - x0), y0 + Math.random() * (y1 - y0), Math.random() * 6]); }
    st.estrellas = []; if (cfg.estrellas) for (let i = 0; i < 40; i++) st.estrellas.push([Math.random(), Math.random() * .22, Math.random() * 6]);
    vivos.set(canvas, st);
    const pinta = now => {
      if (!canvas.isConnected) return parar(canvas);
      const dpr = Math.min(2, devicePixelRatio || 1), cw = canvas.clientWidth, ch = canvas.clientHeight;
      if (!cw || !ch) { st.raf = requestAnimationFrame(pinta); return; }
      if (canvas.width !== Math.round(cw * dpr)) { canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr); }
      const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cw, ch);
      const t = (now - st.t0) / 1000, m = cover(canvas), P = (x, y) => [m.ox + x * 1280 * m.s, m.oy + y * 720 * m.s];
      if (cfg.estrellas) st.estrellas.forEach(([x, y, f]) => { const [px, py] = P(x, y); ctx.fillStyle = `rgba(255,250,230,${.25 + .35 * Math.abs(Math.sin(t * .8 + f))})`; ctx.fillRect(px, py, 1.4, 1.4); });
      if (cfg.luces) st.luces.forEach(([x, y, f]) => { const [px, py] = P(x, y); const a = .35 + .3 * Math.sin(t * 1.3 + f * 3) * Math.sin(t * .7 + f); ctx.fillStyle = `rgba(255,214,140,${Math.max(.05, a)})`; ctx.beginPath(); ctx.arc(px, py, 1.6 * m.s + .6, 0, 7); ctx.fill(); });
      if (cfg.farolas) cfg.farolas.forEach(([x, y], i) => { const [px, py] = P(x, y), r = 46 * m.s, fl = .55 + .12 * Math.sin(t * 9 + i) * Math.sin(t * 2.3 + i * 2); const g = ctx.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(255,220,150,${.55 * fl})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill(); });
      if (cfg.brasas) { const [px, py] = P(cfg.brasas[0], cfg.brasas[1]), r = 60 * m.s, fl = .5 + .2 * Math.sin(t * 7) * Math.sin(t * 3.1); const g = ctx.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(255,140,60,${.5 * fl})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill(); }
      if (cfg.humo) cfg.humo.forEach(([x, y]) => { const [px, py] = P(x, y); for (let i = 0; i < 18; i++) { const k = ((t * .06 + i / 18) % 1), rr = (6 + k * 46) * m.s; ctx.fillStyle = `rgba(70,66,64,${.28 * (1 - k)})`; ctx.beginPath(); ctx.arc(px - k * 170 * m.s + Math.sin(t + i) * 4, py - k * 120 * m.s, rr, 0, 7); ctx.fill(); } });
      if (cfg.olas) { const [x0, x1, y0, y1] = cfg.olas; ctx.strokeStyle = 'rgba(255,255,255,.11)'; ctx.lineWidth = 1.2; for (let i = 0; i < 9; i++) { const yy = y0 + (y1 - y0) * (i / 9), off = (t * .02 * (1 + i * .1) + i * .37) % 1; const [ax, ay] = P(x0 + (x1 - x0) * off * .8, yy), w = (40 + i * 8) * m.s; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + w / 2, ay - 2, ax + w, ay); ctx.stroke(); } }
      if (cfg.bruma) st.parts.forEach(p => { if (p.humo) return; const x = ((p.x + t * p.v * .3) % 1.3) - .15, [px, py] = P(x, .25 + p.y * .55), r = p.r * 1280 * m.s; const g = ctx.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(225,228,232,${.09 * cfg.bruma * (1 + Math.sin(t * .2 + p.a * 6))})`); g.addColorStop(1, 'rgba(225,228,232,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill(); });
      if (cfg.polvo || cfg.polvoLuz) st.parts.forEach((p, i) => { if (p.humo) return; const x = (p.x + Math.sin(t * .1 + i) * .02), y = ((p.y - t * p.v * .5) % 1 + 1) % 1, [px, py] = P(x, y); ctx.fillStyle = cfg.polvo ? 'rgba(30,26,22,.35)' : 'rgba(255,240,200,.25)'; ctx.fillRect(px, py, 1.6, 1.6); });
      /* caso 5: sin corriente (penumbra fija) y la corriente que llega (se aclara a tirones en unos segundos) */
      if (cfg.apagado) { ctx.fillStyle = `rgba(10,7,4,${cfg.apagado})`; ctx.fillRect(0, 0, cw, ch); }
      if (cfg.llega) { const k = Math.max(0, 1 - t / 3); if (k > 0) { const tir = (Math.sin(t * 21) > .2 ? 1 : .45); ctx.fillStyle = `rgba(10,7,4,${cfg.llega * k * tir})`; ctx.fillRect(0, 0, cw, ch); } }
      if (cfg.parpadeo) { const n = Math.sin(t * 13) * Math.sin(t * 3.7) * Math.sin(t * .9); if (n > .55) { ctx.fillStyle = `rgba(0,0,0,${cfg.parpadeo * (n - .55) * 4})`; ctx.fillRect(0, 0, cw, ch); } }
      if (!reducido) st.raf = requestAnimationFrame(pinta);
    };
    st.raf = requestAnimationFrame(pinta);
  }
  function parar(canvas) { const st = vivos.get(canvas); if (st) { cancelAnimationFrame(st.raf); vivos.delete(canvas); } }
  function pantalla(id) { // pausa lo que no se ve
    vivos.forEach((st, c) => { if (!c.closest('.scr.activa')) parar(c); });
    document.querySelectorAll('.scr.activa canvas.anim[data-anim]').forEach(c => { if (!vivos.has(c)) iniciar(c, c.dataset.anim === 'noche' ? 'gabinete_terraza_noche' : c.dataset.anim); });
  }
  return { iniciar, parar, pantalla, FX, activos: () => vivos.size };
})();
window.Anim = Anim;
