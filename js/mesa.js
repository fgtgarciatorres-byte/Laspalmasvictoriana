/* mesa.js · la mesa de redacción (Biblia §5.6–5.8): presupuesto del acto V, E1 titular, E2 entradilla, E3 cuerpo (C7 obligatorio),
   E4 fuentes, E5 protección (menores bloqueados), revisión del director, E6 cambios, `rigor` 0–3 (no cambia el desenlace),
   imprenta y plana impresa en papel. Los datos y las reglas de cada caso están en L.mesa (data/cN_logica.js). */
const Mesa = (() => {
  let ctxAct = null;
  const M = () => ctxAct.C.mesa;
  function asegurar(ctx) {
    ctxAct = ctx; const C = ctx.C;
    if (!C.mesa) C.mesa = { acciones: ctx.L.mesa.presupuesto(ctx), gastos: [], titular: null, entradilla: null, parrafos: [], fuentes: {}, proteccion: {}, rojas: [], azules: [], cambios: null, rehecho: false, tarde: false };
    return C.mesa;
  }
  function gastar(n, motivo) { const m = M(); m.acciones = Math.round((m.acciones - n) * 10) / 10; m.gastos.push(motivo + ' (' + String(n).replace('.', ',') + ')'); if (m.acciones < 0) m.tarde = true; save(); }
  function relojHTML() {
    const m = M(), tot = Math.max(0, m.acciones); let h = '<div class="mesa-reloj"><b>Reloj:</b> ';
    for (let i = 0; i < Math.ceil(Math.max(tot, 0)); i++) h += '<span class="acc ' + (tot - i >= 1 ? 'llena' : 'media') + '"></span>';
    h += ' <span>' + String(m.acciones).replace('.', ',') + ' acciones antes de las siete' + (m.tarde ? ' · <b class="marca-roja">ya es tarde</b>' : '') + '</span></div>';
    return h;
  }
  /* pantalla de la mesa: devuelve una promesa con lo elegido */
  function hoja(titulo, paso, cuerpoHTML, botones, alMontar) {
    return new Promise(res => {
      go('mesa'); const cont = $('#mesa');
      cont.innerHTML = '<div class="mesa-hoja"><div class="mesa-paso">' + esc(paso) + '</div><h2>' + md(titulo) + '</h2>' + relojHTML() + '<div class="mesa-cuerpo">' + cuerpoHTML + '</div><div class="mesa-botones"></div></div>';
      const bb = cont.querySelector('.mesa-botones');
      botones.forEach(b => { const x = document.createElement('button'); x.className = 'btn' + (b.sec ? ' btn-claro' : ''); x.textContent = b.t; if (b.id) x.id = b.id;
        x.addEventListener('click', () => { const r = b.fn(cont); if (r === false) return; Sonido.sfx('pagina'); go('escena'); res(r); }); bb.appendChild(x); });
      if (alMontar) alMontar(cont);
      cont.scrollTop = 0; const f = cont.querySelector('input:not([disabled])'); if (f) f.focus({ preventScroll: true });
    });
  }
  const opcion = (tipo, name, o, marcado) => '<label class="' + (o.bloq ? 'bloq' : '') + (o.oblig ? ' oblig' : '') + '"><input type="' + tipo + '" name="' + name + '" value="' + esc(o.c) + '"' + (o.bloq ? ' disabled' : '') + (marcado ? ' checked' : '') + (o.oblig ? ' checked disabled' : '') + '><span class="cod">' + esc(o.c) + '</span><span>' + md(o.t) + (o.nota ? '<small>' + md(o.nota) + '</small>' : '') + '</span></label>';
  function lista(defs, ctx) { return defs.map(d => { const ok = d.ok ? d.ok(ctx) : true; return Object.assign({}, d, { bloq: !ok, t: typeof d.texto === 'function' ? d.texto(ctx) : d.t, nota: !ok ? '🔒 ' + (d.porque || 'Te faltan pistas') : (typeof d.nota === 'function' ? d.nota(ctx) : d.nota) }); }); }
  /* ---------- pasos ---------- */
  async function eleccion(it, ctx) {
    const m = asegurar(ctx), L = ctx.L, ME = L.mesa;
    const paso = it.id;
    if (ME.antesDe && ME.antesDe[paso]) await ME.antesDe[paso](ctx);
    if (paso === 'E1') {
      let defs = lista(ME.titulares, ctx).filter(d => !d.oculto || !d.bloq);
      if (ME.soloDisponibles) defs = defs.filter(d => !d.bloq);
      if (ME.noEscribir && ME.noEscribir(ctx)) defs.push({ c: '—', t: 'No escribir hoy', nota: ME.notaNoEscribir || '' });
      const r = await hoja(it.t, 'Mesa de redacción · E1', '<div class="elec">' + defs.map(d => opcion('radio', 'tit', d, m.titular === d.c)).join('') + '</div>', [{ t: 'Elegir este titular', id: 'btnE1', fn: c => { const v = c.querySelector('input[name=tit]:checked'); if (!v) { toast('Elige un titular.'); return false; } return v.value; } }]);
      m.titular = r === '—' ? null : r; m.noEscribe = r === '—'; save();
      const com = (it.sec || []).flatMap(s => s.ops.flatMap(o => o.items || [])).find(x => x.k === 'di' && x.cond === r);
      if (com) await ctx.decir(com.q, com.x, { pens: !!com.p });
    } else if (paso === 'E2') {
      if (m.noEscribe) return;
      const defs = lista(ME.entradillas(ctx), ctx);
      if (!defs.some(d => !d.bloq)) { m.entradilla = null; return; }
      const r = await hoja(it.t, 'Mesa de redacción · E2', (ME.ayudaE2 ? '<p>' + md(ME.ayudaE2) + '</p>' : '') + '<div class="elec">' + defs.map(d => opcion('radio', 'ent', d, m.entradilla === d.c)).join('') + '</div>', [{ t: 'Elegir esta entradilla', id: 'btnE2', fn: c => { const v = c.querySelector('input[name=ent]:checked'); if (!v) { toast('Elige una entradilla.'); return false; } return v.value; } }]);
      m.entradilla = r; save();
    } else if (paso === 'E3') {
      if (m.noEscribe) return;
      const defs = lista(ME.parrafos, ctx), max = ME.max || 5, min = Math.max(1, Math.min(ME.min || 3, defs.filter(d => !d.bloq).length)); // con pocas pistas, el mínimo baja a lo disponible
      const r = await hoja(it.t, 'Mesa de redacción · E3', '<p>Elige de ' + min + ' a ' + max + ' párrafos. <b>C7 es obligatorio</b> y no se puede quitar.</p><div class="elec">' + defs.map(d => opcion('checkbox', 'par', d, m.parrafos.includes(d.c))).join('') + '</div>' + (ME.extrasE3 ? ME.extrasE3(ctx) : ''),
        [{ t: 'Así queda el cuerpo', id: 'btnE3', fn: c => { const v = Array.from(c.querySelectorAll('input[name=par]:checked')).map(x => x.value); defs.filter(d => d.oblig).forEach(d => { if (!v.includes(d.c)) v.push(d.c); }); if (v.length < min) { toast('Faltan párrafos: al menos ' + min + '.'); return false; } if (v.length > max) { toast('No cabe tanto: como mucho ' + max + '.'); return false; } return { v, extra: ME.leerExtrasE3 ? ME.leerExtrasE3(c) : null }; } }],
        c => { c.querySelectorAll('label.oblig').forEach(l => l.addEventListener('click', e => { e.preventDefault(); toast(ME.quitarC7 || 'C7 no se puede quitar.'); })); });
      m.parrafos = r.v; if (ME.aplicarExtrasE3) ME.aplicarExtrasE3(r.extra, ctx); save();
    } else if (paso === 'E4') {
      if (m.noEscribe) return;
      const filas = ME.fuentes(ctx);
      const html = '<table class="tabla-fuentes"><thead><tr><th>Fuente</th><th>Con nombre</th><th>Con descripción</th><th>Sin citar</th></tr></thead><tbody>' + filas.map(f => '<tr><td>' + md(f.f) + (f.aviso ? '<br><small>' + md(f.aviso) + '</small>' : '') + '</td>' + ['nombre', 'desc', 'sin'].map(o => '<td>' + (f.no && f.no.includes(o) ? '—' : '<label><input type="radio" name="f_' + f.id + '" value="' + o + '"' + ((m.fuentes[f.id] || f.defecto) === o ? ' checked' : '') + '> ' + (o === 'desc' ? md(f.desc || 'con descripción') : o === 'nombre' ? (f.warn ? '⚠ ' : '') + 'con nombre' : 'sin citar') + '</label>') + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
      const r = await hoja(it.t, 'Mesa de redacción · E4', html, [{ t: 'Fuentes listas', id: 'btnE4', fn: c => { const o = {}; filas.forEach(f => { const v = c.querySelector('input[name="f_' + f.id + '"]:checked'); o[f.id] = v ? v.value : (f.defecto || 'sin'); }); return o; } }]);
      m.fuentes = r; save();
      if (ME.trasE4) await ME.trasE4(ctx);
    } else if (paso === 'E5') {
      if (m.noEscribe && !ME.e5Siempre) return;
      if (ME.e5) { await ME.e5(it, ctx, hoja); save(); return; }
      const filas = ME.proteccion(ctx);
      const html = '<div class="elec">' + filas.map(f => '<label class="' + (f.fijo ? 'oblig' : '') + '"><input type="checkbox" name="p_' + f.id + '"' + ((m.proteccion[f.id] !== undefined ? m.proteccion[f.id] : f.marcado) || f.fijo ? ' checked' : '') + (f.fijo ? ' disabled' : '') + '><span><b>' + md(f.q) + '</b> · ' + md(f.estado) + '<small>' + md(f.porque || '') + '</small></span></label>').join('') + '</div>';
      const r = await hoja(it.t, 'Mesa de redacción · E5', '<p>Marcado = protegido (no sale en la plana).</p>' + html, [{ t: 'Protección decidida', id: 'btnE5', fn: c => { const o = {}; filas.forEach(f => { const v = c.querySelector('input[name="p_' + f.id + '"]'); o[f.id] = f.fijo ? true : !!(v && v.checked); }); return o; } }],
        c => filas.filter(f => f.fijo).forEach(f => { const l = c.querySelector('input[name="p_' + f.id + '"]').closest('label'); l.addEventListener('click', e => { e.preventDefault(); toast(f.bloqueo || 'No se puede desmarcar.'); }); }));
      m.proteccion = r; save();
      if (ME.trasE5) await ME.trasE5(ctx);
    } else if (paso === 'E6') {
      if (ME.e6) await ME.e6(it, ctx);
    }
  }
  /* imprenta + plana */
  function planaHTML(pl) {
    return '<div class="plana" role="img" aria-label="Primera plana de ' + esc(pl.cabecera) + '">' + (pl.sello ? '<span class="sello-rigor">' + esc(pl.sello) + '</span>' : '') +
      '<div class="cabecera"><b>' + esc(pl.cabecera) + '</b><small>' + esc(pl.subcabecera || '') + '</small></div>' +
      '<h3>' + md(pl.titular) + '</h3>' + (pl.entradilla ? '<p class="entradilla">' + md(pl.entradilla) + '</p>' : '') +
      (pl.grabado ? '<figure class="grabado"><img src="' + esc(pl.grabado.src) + '" alt="' + esc(pl.grabado.alt || '') + '"><figcaption>' + md(pl.grabado.pie || '') + '</figcaption></figure>' : '') + '<div class="cols">' + (pl.parrafos || []).map(p => '<p class="' + (p.c7 ? 'c7' : '') + (p.roja ? ' roja' : '') + (p.hueco ? ' hueco' : '') + '">' + md(p.t) + '</p>').join('') + '</div>' + (pl.pie ? '<p style="font-size:.72em;margin-top:8px;text-align:right">' + md(pl.pie) + '</p>' : '') + '</div>';
  }
  async function imprimir(ctx) {
    asegurar(ctx); const pl = ctx.L.mesa.plana(ctx); if (!pl) return;
    ctx.C.mesa.plana = pl; state.planas = state.planas || {}; state.planas[ctx.caso.id] = pl; save();
    Sonido.imprenta(true);
    await new Promise(res => {
      go('mesa'); const cont = $('#mesa');
      cont.innerHTML = '<div class="plana-envoltura"><div class="imprenta" aria-hidden="true"><div class="rodillo"></div><div class="pliego"></div></div><p style="color:#f7f4ee">La máquina de pliego en marcha…</p></div>';
      setTimeout(() => {
        Sonido.imprenta(false); Sonido.sfx('sello');
        cont.innerHTML = '<div class="plana-envoltura">' + planaHTML(pl) + '<button class="btn" id="btnPlana">Seguir</button></div>';
        $('#btnPlana').addEventListener('click', () => { go('escena'); res(); }); $('#btnPlana').focus({ preventScroll: true });
      }, state.rapido ? 50 : 2600);
    });
  }
  return { eleccion, gastar, asegurar, imprimir, planaHTML, relojHTML, hoja };
})();
window.Mesa = Mesa;
