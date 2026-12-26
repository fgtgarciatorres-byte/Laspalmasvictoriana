/* c6_logica.js · Caso 6 «Socio de mérito» (Las Palmas, junio de 1918 → diciembre de 1919). Reglas del guion v5:
   C6-P01 con DOS fechas y DOS etiquetas: 14/06/1918, Junta General extraordinaria, «por aclamación» (Dato, prensa: DLP 12 y
   15/06/1918, p. 2; LP 15/06/1918, p. 1) y 11/06/1918, acta del Libro 11, f. 227, citada por Campos Oramas (Documento citado,
   pendiente de cotejo). La aprobación del ensanche, por Real orden firmada por Cambó según la prensa del 7–8/06/1918 (texto de
   la R. O. pendiente). Personas reales (Cambó, Navarro, Masanet, Bello, Batllori, Ramonell) sin diálogo. Don Agustín Rivero y
   todo el conflicto de interés: Inventado. El empleado de la Junta de Obras es adulto (≈30) y Protegido.
   D1 primera vía (Junta, pág. 8 · Tato, pág. 4 · Juanillo, pág. 14; las págs. 5 y 7 se juegan siempre para que el par de D2
   exista), duelo con Rivero (7 asaltos, gana con 4; aula 4 asaltos, gana con 3; premio C6-P10), D2 (P03+P04), D3 la regla de
   Nerea (P06), Navidad o esperar, mesa E1–E5 + revisión (T1 nunca sale), plana con el dibujo de Juan Ojeda con su nombre,
   desenlaces first-match (págs. 40–43, todos con terraza) y la cartela 1927–1935 sin imágenes del puerto nuevo. */
(() => {
  const K = window.RI_COMUN;
  const P = n => 'C6-P' + String(n).padStart(2, '0');
  const has = (ctx, ...ids) => ids.every(i => ctx.tiene(i));
  const G = (window.RI_GUION || {}).c6;
  const EXTRA = {
    'C6-P01': { k: 'pista', id: 'C6-P01', nombre: 'Cambó, ministro de Fomento, socio de mérito del Gabinete Literario (junio de 1918): dos fechas', meta: ['Dato (prensa: DLP 12/06 y 15/06/1918, p. 2; LP 15/06/1918, p. 1)', 'Documento citado por Campos Oramas (*El Museo Canario* LV, 2000, pp. 210–211, n. 51–52), pendiente de cotejo', 'Público'],
      x: '**14/06/1918** · Junta General extraordinaria, la noche del viernes, a instancia de 68 socios: «por aclamación» — **Dato (prensa)**.<br>**11/06/1918** · acta del Libro 11, f. 227, que cita Campos: «... por el beneficio que supone para esta Ciudad con motivo de la aprobación del ensanche del Puerto de la Luz» — **Documento citado, pendiente de cotejo** (el libro de actas no se ha visto). Que fuera de la Junta Directiva es **Hipótesis**.<br>La aprobación del ensanche, por **Real orden firmada por Cambó**, según la prensa del 7–8/06/1918 (texto de la R. O. pendiente). No se atribuye a Rivero.' },
    'C6-P10': { k: 'pista', id: 'C6-P10', nombre: 'Rivero: vio los planos «como cualquier socio interesado»', meta: ['Testimonio', 'Inventado', 'Público'], x: 'Un desliz en el duelo. No prueba el vínculo de compra; con las compras de solares sostiene el titular en forma de pregunta (rigor ≤ 2).' }
  };
  if (G && G.pistas) Object.keys(EXTRA).forEach(id => { G.pistas[id] = Object.assign({}, G.pistas[id] || {}, EXTRA[id]); });
  async function frase(ctx, id, x) { if (ctx.C.frases[id]) return; ctx.C.frases[id] = x; Sonido.sfx('frase'); toast('✒ Frase que me guardo', 'pista'); await Escena.mostrar({ html: '<div class="frase">«' + md(x) + '»</div>', htmlTexto: 'Frase: ' + x, clase: 'narr', titulo: 'Frase que me guardo' }); }
  async function ficha(ctx, it) { if (ctx.tiene(it.id)) return; ctx.darPista(it); Sonido.sfx('sello'); const p = ctx.C.pistas[it.id]; await Escena.mostrar({ html: ctx.htmlFicha(p), texto: '', htmlTexto: 'Pista: ' + p.nombre, clase: 'narr', titulo: 'Pista para el cuaderno' }); }
  const fin = id => (state.fin && state.fin[id]) || null;
  const varDe = (cid, k) => { const f = fin(cid); if (f && f[k] != null) return f[k]; const c = state.casos && state.casos[cid]; return c && c.vars && c.vars[k] != null ? c.vars[k] : null; };
  const rompioEn4 = () => varDe('c4', 'nereaRompioRegla') === true;
  const firmaPrevia = () => { const c5 = varDe('c5', 'claraFirmaConNombre'); if (c5 != null) return !!c5; const c4 = varDe('c4', 'claraFirmaConNombre'); return c4 != null ? !!c4 : null; };
  const VIAS = { junta: { pags: [8], n: 'la Junta de Obras', abre: 'el empleado del pasillo' }, tato: { pags: [4], n: 'Tato, en el istmo', abre: 'la casa que le quisieron comprar' }, juanillo: { pags: [14], n: 'Juanillo, en la fachada', abre: 'el dibujo terminado' } };
  const PAG_VIA = { 8: 'junta', 4: 'tato', 14: 'juanillo' };
  const FONDOS = { 1: 'gabinete_fachada_1919', 2: 'gabinete_salon_exposicion_1919', 3: 'despacho_rivero', 4: 'istmo_solares', 5: 'registro_propiedad', 6: 'redaccion_istmo', 7: 'junta_obras_despacho', 8: 'junta_obras_despacho', 9: 'archivo_lectura', 10: 'gabinete_salon_lectura', 11: 'oficina_consignataria', 12: 'redaccion_istmo', 13: 'despacho_aleman', 14: 'gabinete_fachada_1919', 15: 'gabinete_salon_exposicion_1919', 16: 'redaccion_istmo', 17: 'redaccion_istmo', 18: 'gabinete_salon_lectura', 19: 'redaccion_istmo', 20: 'junta_obras_despacho', 21: 'taller_istmo', 22: 'gabinete_fachada_1919', 23: 'redaccion_istmo', 24: 'redaccion_istmo', 25: 'redaccion_istmo', 26: 'redaccion_istmo', 27: 'inspeccion_despacho', 28: 'taller_istmo', 29: 'inspeccion_despacho', 30: 'redaccion_istmo', 31: 'despacho_rivero', 32: 'redaccion_istmo', 33: 'redaccion_istmo', 34: 'redaccion_istmo', 35: 'redaccion_istmo', 36: 'redaccion_istmo', 37: 'taller_istmo', 38: 'taller_istmo', 39: 'gabinete_terraza_noche', 40: 'gabinete_terraza_noche', 41: 'gabinete_terraza_noche', 42: 'gabinete_terraza_noche', 43: 'gabinete_terraza_noche', 44: 'archivo_lectura', 45: 'gabinete_terraza_noche' };
  const RAMA_FONDO = { '13A': 'despacho_aleman', '13B': 'archivo_lectura', '23A': 'redaccion_istmo', '23B': 'gabinete_terraza_noche' };
  async function jugarPagina(ctx, n, titulo) {
    const p = ctx.pagina(n); if (!p) return;
    Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[n]);
    await ctx.narrar('', { titulo: titulo || 'Vía recuperada', html: '<b>Pág. ' + n + ' · «' + md(p.t) + '»</b>' });
    if (L.antes[n]) await L.antes[n](ctx);
    await ctx.jugar(p.items); if (L.despues[n]) await L.despues[n](ctx);
    Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[ctx.pag.n]);
  }
  const mesaPaso = (ctx, id, t) => Mesa.eleccion({ k: 'eleccion', id, t }, ctx);
  const empleadoIdentificado = ctx => { const m = ctx.C.mesa || {}; return !!(m.fuentes && m.fuentes.empleado === 'nombre'); };
  const p06Publicada = ctx => { const m = ctx.C.mesa || {}; return !m.noEscribe && !m.recuadro && (m.parrafos || []).includes('C6'); };
  const sinPlana = ctx => { const m = ctx.C.mesa || {}; return !!(m.noEscribe || m.recuadro); };
  const L = {
    varsIni: { via: null, vias: {}, recuperadas: [], deuda: [], contraste: null, pares: [], parValido: false, d3: null, navidad: null, borrador: false, firma: null, claraFirmaConNombre: null, pasillo2: false },
    fondoPorVin: false,
    fondos: FONDOS,
    fondosVin: { '1.2': 'gabinete_terraza_noche', '1.5': 'gabinete_fachada_1919', '14.1': 'gabinete_fachada_1919' },
    quien: { 'EMPLEADO': 'EMPLEADO DE LA JUNTA DE OBRAS' },
    prota(n, ctx) { const p = ctx.pagina(n); if (p && /^\s*\**\s*(Clara|Nerea)\b/i.test(p.cab || '')) return /^\s*\**\s*Clara/i.test(p.cab) ? 'CLARA' : 'NEREA'; const x = p && K.buscar(p, y => y.k === 'di' && (y.q === 'CLARA' || y.q === 'NEREA')); return x ? x.q : null; },
    pistasFix: { 'C6-P03': { meta: ['Dato (divulgación institucional; por cotejar con Quintana Navarro 1985)', 'Público'], x: 'La lista de obras aprobadas que publica *La Provincia* el 8/06/1918 (p. 1) no menciona esa vía.' },
      'C6-P09': { x: 'Contexto del suelo: por qué La Isleta es otra ciudad. Sin escena de noviembre de 1911 y sin cifras.' },
      'C6-P08': { x: 'Firmado **Juan Ojeda**, con su nombre entero, porque él lo quiere. Fachada **anterior** a la reforma.' } },
    reloj(ctx) { const m = ctx.C.mesa; if (m && ctx.pag.n >= 33 && ctx.pag.n <= 38) return '⧗ ' + String(m.acciones).replace('.', ',') + ' acciones · ' + (ctx.vars.navidad ? 'número de Navidad' : 'antes del cierre'); },
    condTexto: (c, ctx) => K.cond(c, ctx),
    agentePresente(ag, ctx) { if (ag === 'clara' || ag === 'nerea') return true; return !!ctx.vars.vias[ag]; },
    vale(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n, m = ctx.C.mesa || {};
      if (it.k === 'vin') {
        const pl = it.plano || '';
        if (n === 25 && /si sostiene la regla/.test(pl)) return v.d3 === 'regla';
        if (n === 25 && /si la rompe/.test(pl)) return v.d3 === 'rompe';
        if (n === 31 && /si sostuvo la regla/.test(pl)) return v.d3 !== 'rompe';
        if (n === 31 && /si rompió la regla/.test(pl)) return v.d3 === 'rompe';
        if (n === 36 && /si T1 se intentó/.test(pl)) return !!m.t1Intentado;
        if (n === 36 && /si se usó P06 sin otra fuente/.test(pl)) return false; // va dentro de la revisión
        if (n === 20 && /^Primer plano · si P07 ya estaba/.test(pl)) return !!v.p07Antes;
        if (/^\*?First-match/.test(pl)) return false;
      }
      if (it.k === 'texto' && /^\[FRASE QUE ME GUARDO/.test(it.x || '')) return false;
      if (it.k === 'nota' && /^Franja libre/.test(it.x || '')) return false;
    },
    textoDecisiones(C) { const v = C.vars, o = [];
      if (v.via) o.push('Primera vía: **' + VIAS[v.via].n + '**' + (v.recuperadas.length ? ' · recuperadas: ' + v.recuperadas.map(x => VIAS[x].n).join(', ') : ''));
      if (v.rama13) o.push('⧗A · **' + ({ A: 'el Dr. Alemán', B: 'la ficha de 1911' })[v.rama13] + '**');
      if (v.duelos && v.duelos.rivero) o.push('Duelo con Rivero: **' + (v.duelos.rivero.gana ? 'ganado' : 'perdido') + '** (' + v.duelos.rivero.aciertos + ' aciertos)');
      if (v.contraste !== null) o.push('Contraste: **' + (v.contraste ? 'contrastado (plano de 1916 y compras de 1918–1919)' : 'sin contrastar') + '**');
      if (v.pasillo2) o.push('Segunda vía: el empleado del pasillo (pág. 20, 0,5)');
      if (v.rama23) o.push('⧗B · **' + (v.rama23 === 'A' ? 'adelantar el borrador (+1 acción)' : 'la terraza, anticipada') + '**');
      if (v.d3) o.push('La regla: **' + (v.d3 === 'rompe' ? 'Nerea usa lo de la mesa (rompe la regla)' : 'Nerea sostiene la regla') + '**');
      if (v.navidad !== null) o.push('Calendario: **' + (v.navidad ? 'número de Navidad' : 'esperar') + '**');
      if (v.firma) o.push('Firma: **' + v.firma + '**' + (v.firmaHeredada ? ' (heredada)' : ''));
      if (C.mesa && (C.mesa.titular || C.mesa.noEscribe || C.mesa.recuadro)) o.push('Titular: **' + (C.mesa.noEscribe ? 'No escribir hoy' : C.mesa.recuadro ? 'solo un recuadro de la fachada' : C.mesa.titular) + '**' + (v.rigor != null ? ' · rigor ' + v.rigor : ''));
      return o; },
    saltar(n, ctx) {
      const v = ctx.vars;
      if (PAG_VIA[n] && v.via !== undefined && !v.vias[PAG_VIA[n]]) return true; // antes de D1 (pág. 4) también se salta: se juega si se elige
      if (state.aula && n === 9) return true; // recorte de aula: la ficha de 1911
      if (n >= 40 && n <= 43) return n !== v.desenlace;
    },
    siguiente(n, ctx) { if (n === 39) return L.desenlace(ctx); if (n >= 40 && n <= 43) return 44; },
    desenlace(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; let d;
      if (sinPlana(ctx)) d = 43;                       // cajón, no publicar o solo el recuadro mundano → desenlace 4 (pág. 43)
      else if (empleadoIdentificado(ctx)) d = 41;      // empleado identificado sin permiso en un texto que sale → 2
      else if (p06Publicada(ctx)) d = 41;              // P06 en un texto que sale (regla rota) → 2
      else if (m.titular === 'T2') d = 40;             // T2, regla sostenida, empleado protegido, P07 o P10+P04 → 1
      else d = 42;                                     // T3, T4 u otro publicable → 3
      v.desenlace = d; return d; },
    resumenFin(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; return { d: v.desenlace, titulo: (ctx.pagina(v.desenlace) || {}).t, rigor: v.rigor, titular: m.noEscribe ? 'No escribir hoy' : m.recuadro ? 'Recuadro de la fachada' : m.titular, tarde: !!m.tarde, via: v.via, contraste: v.contraste, d3: v.d3, nereaRompioRegla: v.d3 === 'rompe' || rompioEn4(), empleadoIdentificado: empleadoIdentificado(ctx), dibujoConNombre: !!m.dibujo, navidad: v.navidad, claraFirmaConNombre: v.claraFirmaConNombre }; },
    decision: {
      async D2(it, ctx) {
        const v = ctx.vars;
        for (let vuelta = 0; vuelta < 10; vuelta++) {
          const fichas = Object.values(ctx.C.pistas);
          const par = await Cuaderno.tablero({ titulo: 'El corcho', ayuda: 'El plano y las compras, con el acta de contexto. ' + (v.parValido ? '✅ Ya hay un par que se sostiene.' : '') + ' Deja el corcho cuando termines.', fichas });
          if (!par) break;
          const [a, b] = par, s = new Set([a, b]), valido = s.has(P(3)) && s.has(P(4));
          const mesa = s.has(P(6));
          if (!v.pares.some(p => (p.a === a && p.b === b) || (p.a === b && p.b === a))) v.pares.push({ a, b, tipo: valido ? 'valido' : 'flojo', texto: valido ? 'la traza de 1916 y las compras de 1918–1919' : mesa ? 'lo de la mesa no se clava' : 'este par no sostiene esa afirmación' });
          if (valido && !v.parValido) { v.parValido = true; await ctx.narrar('«Se puede preguntar. El plano es de 1916; las compras, de 1918 y 1919, en esa traza. El acta, de junio de 1918, es contexto: no se atribuye a Rivero.»', { titulo: 'El corcho' }); await frase(ctx, 'R5', 'La compra es de 1918. El plano, de 1916. El acta, de junio.'); }
          else if (mesa) await ctx.narrar('«Lo de la mesa de su padrino no se clava en este corcho. Es Reservado.»', { titulo: 'El corcho' });
          else if (!valido) await ctx.narrar('«Este par no sostiene esa afirmación.»', { titulo: 'El corcho' });
        }
        const k = await ctx.elegir('<b>Decisión · Contrastar compras y plano</b>', [{ t: 'Contrastar', bloq: !v.parValido, porque: 'Hace falta el par del plano de 1916 y las compras de solares.', tag: v.parValido ? '' : '🔒' }, { t: 'No contrastar' }], { cab: 'Decisión' });
        v.contraste = k === 0; v.D2 = v.contraste ? 'contrastar' : 'no';
      },
      async D3(it, ctx) {
        const v = ctx.vars, p07 = ctx.tiene(P(7)), p10 = ctx.tiene(P(10));
        const k = await ctx.elegir('<b>Decisión · Nerea · la regla</b><br><small>La fecha de los planos no da el vínculo de compra; ese solo lo da lo que se oyó en la mesa de la casa (Reservado). ' + (!p07 && !p10 ? 'Sin la fecha de los planos ni el testimonio del duelo, y sin lo de la mesa, el titular en forma de pregunta no está: quedan el de las casas o el de la fachada.' : '') + '</small>',
          [{ t: 'No usar lo de la mesa: la regla se sostiene', tag: p07 || p10 ? 'permite el titular en forma de pregunta' : 'quedan otros titulares' }, { t: 'Usar lo de la mesa: rompe la regla' + (rompioEn4() ? ' (otra vez)' : ''), tag: 'desenlace 2 si sale' }], { cab: 'Decisión' });
        v.d3 = k === 0 ? 'regla' : 'rompe'; v.D3 = v.d3; v.nereaRompioRegla = k === 1 || rompioEn4(); ctx.C.decisiones.D3 = v.d3 === 'regla' ? 'No usar P06' : 'Usar P06';
        save();
      }
    },
    intercept(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n;
      if (n === 20 && v.saltar20) return async () => {}; // no se vuelve al pasillo: la página no se juega
      if (it.k === 'eleccion' && !it.t) return () => mesaPaso(ctx, it.id, ({ E1: 'El titular', E2: 'La entradilla', E3: 'El cuerpo', E4: 'Las fuentes', E5: 'C7, condición previa' })[it.id] || it.id);
      if (it.k === 'pistaref' && it.id === 'C6-P01') return () => ficha(ctx, EXTRA['C6-P01']);
      if (it.k === 'pistaref' && it.id === 'C6-P08' && n === 1) return async () => {}; // preliminar: se cierra en las págs. 14 o 21
      if (it.k === 'pistaref' && it.id === 'C6-P09') return () => ficha(ctx, ctx.G.pistas[P(9)]);
      /* D1 */
      if (it.k === 'decision' && it.id === 'D1') return async () => {
        const ops = [{ t: 'Nerea, a la Junta de Obras', tag: 'la fecha', via: 'junta' }, { t: 'Tato, al istmo', tag: 'las casas', via: 'tato' }, { t: 'Juanillo, a la fachada', tag: 'el dibujo, pronto', via: 'juanillo' }];
        const k = await ctx.elegir('<b>Decisión · primera vía troncal</b><br><small>«Crucemos uno. El otro, si hace falta, nos costará horas.» El registro y el plano de 1916 se ven igual. Las vías no elegidas se recuperan en el acto V por 0,5.</small>', ops, { cab: 'Decisión' });
        v.via = ops[k].via; v.vias = { [v.via]: true }; v.D1 = v.via; ctx.C.decisiones.D1 = ops[k].t; save();
        if (v.via === 'tato') await jugarPagina(ctx, 4, 'Tato, al istmo');
      };
      /* pág. 3 y 25: la regla de Nerea arrastra nereaRompioRegla del caso 4 */
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && /^NEREA \*\(si nereaRompioRegla es no/.test(it.x || '')) return () => {
        if (rompioEn4()) return null;
        let tx = it.x.replace(/^NEREA \*\([^)]*\):\*\s*/, '');
        if (n === 25 && !ctx.tiene(P(7))) tx = tx.replace(/El empleado me ha dado una fecha, no las escrituras\.?/, 'Sin el empleado de la Junta, aquí solo está lo que vi en la mesa de mi padrino.');
        return ctx.decir('NEREA', tx);
      };
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && /^NEREA \*\(si nereaRompioRegla es sí/.test(it.x || '')) return () => rompioEn4() ? ctx.decir('NEREA', it.x.replace(/^NEREA \*\([^)]*\):\*\s*/, '')) : null;
      if (it.k === 'di' && n === 25 && /^Una vez\. Sé lo que cuesta\. \*\(Si ya la rompió/.test(it.x || '')) return () => ctx.decir('NEREA', rompioEn4() ? 'Otra vez. Sé lo que cuesta, y aun así.' : 'Una vez. Sé lo que cuesta.');
      /* pág. 26: Navidad o esperar, y la firma heredada */
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && n === 26 && /^CLARA \*\(si claraFirmaConNombre es sí/.test(it.x || '')) return async () => {
        const h = firmaPrevia();
        if (h === true) { v.claraFirmaConNombre = true; v.firma = 'Clara Ruiz'; v.firmaHeredada = true; await ctx.decir('CLARA', it.x.replace(/^CLARA \*\([^)]*\):\*\s*/, '')); }
        else {
          const t = ((K.buscar(ctx.pag, x => (x.k === 'nota' || x.k === 'narr' || x.k === 'texto') && /^CLARA \*\(si claraFirmaConNombre es no/.test(x.x || ''))) || {}).x || '';
          await ctx.decir('CLARA', t.replace(/^CLARA \*\([^)]*\):\*\s*/, ''));
          const k = await ctx.elegir('<b>Firma de Clara</b> <small>' + (h === false ? '(hasta ahora, *Juan de La Luz*)' : '(los casos 4 y 5 no se han jugado)') + '</small>', [{ t: 'Firmar Clara Ruiz', tag: 'ya no hay censor' }, { t: 'No firmar, y que conste' }], { cab: 'Decisión' });
          v.claraFirmaConNombre = k === 0; v.firma = k === 0 ? 'Clara Ruiz' : 'sin firma'; v.firmaHeredada = false;
        }
        ctx.C.decisiones.firma = v.firma; save();
      };
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && n === 26 && /^CLARA \*\(si claraFirmaConNombre es no/.test(it.x || '')) return async () => {};
      if (it.k === 'vin' && n === 26 && it.n === '5') return async () => {
        await ctx.jugar(it.items);
        const k = await ctx.elegir('<b>Navidad, o esperar</b>', [{ t: 'Número de Navidad', tag: 'vende; obliga' }, { t: 'Esperar a un número ordinario', tag: 'sin disfrazarlo de recuadro' }], { cab: 'Decisión' });
        v.navidad = k === 0; ctx.C.decisiones.navidad = v.navidad ? 'Navidad' : 'esperar'; save();
      };
      /* pág. 20: segunda vía de P07 (0,5) */
      if (it.k === 'di' && n === 20 && it.q === 'EMPLEADO' && /^Se lo digo una vez/.test(it.x || '')) return async () => { await ctx.decir('EMPLEADO', it.x.replace(/\s*\[PISTA[^\]]*\]?.*$/, '').trim()); await ficha(ctx, ctx.G.pistas[P(7)]); };
      /* pág. 21–22: las frases que el guion da en el arco */
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && n === 21 && /^\[FRASE QUE ME GUARDO R6/.test(it.x || '')) return () => frase(ctx, 'R6', 'La fachada se puede cambiar. Antes, se puede copiar.');
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && n === 22 && /^\[FRASE QUE ME GUARDO R3/.test(it.x || '')) return () => frase(ctx, 'R3', 'Lo que se dicta se escribe dos veces.');
      /* ⧗A y ⧗B */
      if (it.k === 'rama' && (n === 13 || n === 23) && !v['rama' + n]) return async () => {
        const ramas = ctx.pag.items.filter(x => x.k === 'rama');
        let key;
        if (state.aula) { key = 'A'; await ctx.nota('Ruta de aula: ' + (n === 13 ? 'el Dr. Alemán.' : 'se adelanta el borrador.'), 'aula'); }
        else {
          const ops = ramas.filter(r => !(n === 13 && r.key === 'B' && ctx.tiene(P(9)))).map(r => ({ t: r.t.replace(/\s*[\[(].*$/, '').trim(), tag: n === 23 && r.key === 'A' ? '+1 acción' : n === 23 ? 'arco' : '', key: r.key }));
          const k = await ctx.elegir('<b>Franja libre ' + (n === 13 ? '⧗A' : '⧗B') + '</b> · Se elige una escena; la otra se pierde.', ops, { cab: 'Franja libre' });
          key = ops[k].key;
        }
        v['rama' + n] = key; if (n === 23 && key === 'A') { v.borrador = true; toast('+1 acción en el presupuesto del cierre'); } save();
        if (RAMA_FONDO[n + key]) ctx.ponerFondo(RAMA_FONDO[n + key]);
        for (const r of ramas) if (r.key === key) await ctx.jugar(r.items);
      };
      if (it.k === 'rama' && (n === 13 || n === 23) && v['rama' + n]) return async () => {};
      /* duelo con Rivero */
      if (it.k === 'vin' && n === 18 && /barra partida, las pullas/.test(it.plano || '')) return async () => {
        await Duelo.jugar({ t: 'Don Agustín Rivero · «El progreso»', sec: [] }, ctx);
        if (v.duelos && v.duelos.rivero && v.duelos.rivero.gana) await ficha(ctx, EXTRA['C6-P10']);
      };
      if (it.k === 'vin' && n === 18 && /^Plano medio · réplicas/.test(it.plano || '')) return async () => {};
      if (it.k === 'vin' && n === 18 && /^Premio, si se gana/.test(it.plano || '')) return async () => { if (v.duelos && v.duelos.rivero && v.duelos.rivero.gana) await ctx.decir('DON AGUSTÍN', 'Los vi. Como cualquier socio interesado. ¿Eso le basta para un titular, o le falta un delito que yo no le voy a regalar?'); };
      if (it.k === 'nota' && n === 18) return async () => {};
      /* la mesa */
      if (it.k === 'vin' && n === 34 && it.n === '1') return () => mesaPaso(ctx, 'E1', 'El titular');
      if (it.k === 'vin' && n === 34 && /^Comentarios de Clara/.test(it.plano || '')) return async () => {
        const m = ctx.C.mesa || {}; if (m.noEscribe || m.recuadro) return;
        const c = ({ T1: 'Es lo que sentí a los veinte años. No es un periódico.', T2: 'Una pregunta que puedo sostener.', T3: 'Que empiece por las casas.', T4: 'Juanillo firma. La ciudad, también.' })[m.titular];
        if (c) await ctx.decir('CLARA', c, { pens: true });
      };
      if (it.k === 'vin' && n === 34 && /^Si falta P07/.test(it.plano || '')) return async () => { if (!ctx.tiene(P(7)) || v.d3 === 'rompe') await ctx.jugar(it.items); };
      if (it.k === 'vin' && n === 34 && /ELECCIÓN E2|^\*?\*?\[?E2/.test(it.plano || '')) return () => mesaPaso(ctx, 'E2', 'La entradilla');
      if (it.k === 'vin' && n === 35 && /ELECCIÓN E3|^\*?\*?E3/.test(it.plano || '')) return () => mesaPaso(ctx, 'E3', 'El cuerpo');
      if (it.k === 'vin' && n === 35 && /ELECCIÓN E4|^\*?\*?E4/.test(it.plano || '')) return () => mesaPaso(ctx, 'E4', 'Las fuentes');
      if (it.k === 'vin' && n === 35 && /ELECCIÓN E5|E5 · C7/.test(it.plano || '')) return () => mesaPaso(ctx, 'E5', 'C7, condición previa');
      if (it.k === 'vin' && n === 36 && /si se usó P06 sin otra fuente/.test(it.plano || '')) return () => L.revision(ctx);
      if (it.k === 'vin' && n === 37 && /LA PRIMERA PLANA/.test(it.plano || '')) return async () => {};
      if (it.k === 'vin' && n === 39 && /según el artículo y las decisiones/.test(it.plano || '')) return () => L.terraza(ctx);
      /* P2-N4: desenlace 41 cuando solo se identificó al empleado sin romper la regla (sin P06) */
      if (n === 41 && empleadoIdentificado(ctx) && !p06Publicada(ctx)) {
        if (it.k === 'narr' && /El artículo es más duro/.test(it.x || '')) return () => ctx.narrar('El artículo sale con el detalle que identifica al empleado de la Junta. Nerea sostuvo su regla, pero el daño es otro: un hombre sin puesto.');
        if (it.k === 'di' && it.q === 'DON AGUSTÍN' && /merendaba en mi casa/.test(it.x || '')) return () => ctx.decir('DON AGUSTÍN', 'En la Junta de Obras no sobran los puestos, señorita Ruiz. Alguien ha hablado de más, y ya se sabe quién.');
        if (it.k === 'di' && it.q === 'NEREA' && !it.p && /Una vez\. Sé lo que cuesta/.test(it.x || '')) return () => ctx.decir('NEREA', 'Sostuve mi regla, y dejé al descubierto a quien nos dio la fecha.');
        if (it.k === 'di' && it.q === 'NEREA' && it.p && /No lo voy a llamar oficio/.test(it.x || '')) return () => ctx.decir('NEREA', 'No lo voy a llamar oficio.', { pens: true });
      }
      return null;
    },
    async terraza(ctx) {
      const v = ctx.vars, m = ctx.C.mesa || {}, d = L.desenlace(ctx);
      const l = [];
      l.push(d === 40 ? 'Don Agustín Rivero dimite de la Junta de Obras (ficción de consecuencia).' : d === 41 ? 'Don Agustín Rivero corta la merienda de los jueves. No dimite: enfría.' : 'Don Agustín Rivero no dimite. El ensanche, «ya veremos».');
      l.push(m.dibujo ? 'Juanillo ha firmado: «Dibujo de Juan Ojeda», al pie.' : 'El dibujo de Juanillo se queda en un cajón, o colgado en el taller, con su nombre igual.');
      l.push(v.navidad ? 'Don Eladio anuncia, sin discurso largo, que este era su último número.' : 'Don Eladio no anuncia nada esta noche.');
      await ctx.narrar('', { html: l.map(md).join('<br>'), htmlTexto: l.join(' · '), titulo: 'La terraza, de noche' });
    },
    async revision(ctx) {
      const v = ctx.vars, m = Mesa.asegurar(ctx); if (m.noEscribe || m.recuadro) { L.rigor(ctx); return; }
      if (!m.revisado) Mesa.gastar(1, 'Revisión del director'); m.revisado = true; m.rojas = [];
      const puede = () => m.acciones >= 1;
      const okT = c => (L.mesa.titulares.find(t => t.c === c).ok || (() => true))(ctx);
      if (m.titular === 'T1') { // T1 nunca sale: se rehace (gratis si no queda reloj: el director lo tacha él)
        m.t1Intentado = true;
        await ctx.decir('DON ELADIO', 'Eso es lo que usted sintió a los veinte años. Hoy, un periódico.');
        const ops = ['T2', 'T3', 'T4'].map(c => ({ t: 'Pasar a ' + c + ': ' + L.mesa.titulares.find(t => t.c === c).t, tag: okT(c) ? (puede() ? '1 acción' : 'lo tacha él') : '🔒', bloq: !okT(c), porque: L.mesa.titulares.find(t => t.c === c).porque, c }))
          .concat([{ t: 'Solo un recuadro de la fachada (no se publica el caso)', tag: 'desenlace 4', r: 1 }, { t: 'No publicar: el cajón', tag: 'desenlace 4', x: 1 }]);
        const k = await ctx.elegir('El titular · T1 no sale', ops, { cab: 'Revisión del director' });
        if (ops[k].c) { if (puede()) Mesa.gastar(1, 'Rehacer el titular'); m.titular = ops[k].c; m.rehecho = true; m.cambios = 'aceptar'; }
        else if (ops[k].r) { m.recuadro = true; m.titular = null; } else { m.noEscribe = true; m.titular = null; }
        if (m.recuadro || m.noEscribe) { L.rigor(ctx); save(); return; }
      }
      if (m.entradilla === 'L4') {
        await ctx.decir('DON ELADIO', 'Eso llama delito a lo que no hemos establecido. Es su padrino, y es un socio de este salón: no le da impunidad, le da derecho a que no le pongamos un sambenito.');
        const k = await ctx.elegir('La entradilla', [{ t: 'Rehacer la entradilla', tag: puede() ? '1 acción' : '🔒', bloq: !puede(), porque: 'No queda tiempo para rehacer.' }, { t: 'Mantenerla' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Rehacer la entradilla'); m.entradilla = null; await mesaPaso(ctx, 'E2', 'La entradilla'); m.cambios = 'aceptar'; }
        if (m.entradilla === 'L4') m.rojas.push('Entradilla que afirma un delito');
      }
      if (p06Publicada(ctx)) {
        if (!ctx.tiene(P(7))) await ctx.decir('DON ELADIO', 'Esto lo vio usted en una casa, no en un registro. Baje, o asuma lo que rompe.');
        else await ctx.decir('DON ELADIO', '¿Las escrituras de su mesa? ¿De dónde sale esto, Quintero?');
        const k = await ctx.elegir('Lo de la mesa', [{ t: 'Bajarlo: quitar el párrafo de las escrituras', tag: puede() ? '1 acción' : '🔒', bloq: !puede(), porque: 'No queda tiempo para rehacer.' }, { t: 'Asumirlo: que salga' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Quitar lo de la mesa'); m.parrafos = m.parrafos.filter(c => c !== 'C6'); m.cambios = 'aceptar'; } else m.rojas.push('P06: la regla rota');
      }
      if (empleadoIdentificado(ctx)) {
        await ctx.decir('NEREA', 'Si cito al empleado, lo cito como «una fuente de la Junta, que no se identifica». Si no, no lo cito.');
        const k = await ctx.elegir('El empleado de la Junta', [{ t: 'Ponerlo de canto: «una fuente de la Junta, que no se identifica»', tag: puede() ? '1 acción' : '🔒', bloq: !puede(), porque: 'No queda tiempo para rehacer.' }, { t: 'Dejar el detalle que lo identifica' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Proteger al empleado'); m.fuentes.empleado = 'desc'; m.cambios = 'aceptar'; } else m.rojas.push('Empleado sin permiso');
      }
      if (m.titular === 'T2') {
        await ctx.decir('DON ELADIO', '¿Y la fecha? ¿Quién dice que vio los planos antes de que fueran públicos?');
        if (ctx.tiene(P(7))) await ctx.narrar('Una fuente de la Junta, protegida: 1918, planos aún no públicos. Pasa.');
        else { await ctx.narrar('Solo el desliz del duelo y el registro. Queda escrito, sin cláusula abierta: `rigor` ≤ 2.'); m.rojas.push('T2 sin P07'); }
        if (!v.contraste) { await ctx.narrar('El plano y las compras no se han cruzado en el corcho.'); m.rojas.push('T2 sin contraste'); }
      }
      if (!m.rojas.length && !m.cambios) m.cambios = 'limpia';
      L.rigor(ctx); save();
    },
    rigor(ctx) {
      const v = ctx.vars, m = ctx.C.mesa || {}; if (sinPlana(ctx)) { v.rigor = null; return null; }
      let r = 0; const t = m.titular;
      if (t !== 'T2' || v.contraste) r++;                                                       // contraste plano/compras, o titular que no lo pide
      if (!empleadoIdentificado(ctx) && !p06Publicada(ctx)) r++;                               // fuentes protegidas, regla sostenida
      if (m.cambios === 'aceptar' || !(m.rojas || []).length) r++;                             // revisión aceptada o limpia
      if (t === 'T2' && !ctx.tiene(P(7))) r = Math.min(r, 2);                                  // P10+P04 en lugar de P07
      if (m.entradilla === 'L4') r = Math.min(r, 1);
      v.rigor = r; return r;
    },
    antes: {
      10: async ctx => { const req = { 'compra en la traza': P(4), 'casa a alguien del istmo': P(5) }; (K.buscar(ctx.pag, x => x.k === 'nodo') || { ops: [] }).ops.forEach(o => { for (const [k, id] of Object.entries(req)) if ((o.dice || '').includes(k)) o.req = id; }); },
      20: async ctx => {
        const v = ctx.vars; v.p07Antes = ctx.tiene(P(7));
        if (!v.p07Antes) {
          const k = await ctx.elegir('<b>El pasillo, la segunda vez</b><br><small>Sin la fecha que dio el empleado no hay fecha de 1918. Volver a buscar al empleado no es gratis: cuesta horas.</small>', [{ t: 'Buscar al empleado otra vez', tag: '0,5 en el cierre' }, { t: 'No volver: no presionarlo' }], { cab: 'El pasillo, la segunda vez' });
          if (k === 1) { v.saltar20 = true; return; }
          v.pasillo2 = true; v.deuda.push({ n: 0.5, m: 'Segunda vía del empleado (pág. 20)' }); save();
        }
      },
      21: async ctx => { if (!ctx.tiene(P(8))) ctx.vars.p08En21 = true; },
      33: async ctx => {
        const m = Mesa.asegurar(ctx), v = ctx.vars;
        for (let i = 0; i < 3; i++) {
          const faltan = Object.keys(VIAS).filter(x => !v.vias[x]
            && !(x === 'juanillo' && ctx.tiene(P(8)))              // P2-N6: C6-P08 ya llega en la pág. 21
            && !(x === 'junta' && (ctx.tiene(P(7)) || v.saltar20))); // P2-N5: respetar «No volver» y no repetir si ya hay P07
          if (!faltan.length) break;
          const ops = faltan.map(x => ({ t: 'Recuperar la vía de ' + VIAS[x].n + ': ' + VIAS[x].abre, tag: '0,5 acciones', via: x })).concat([{ t: 'No recuperar nada más' }]);
          const k = await ctx.elegir('Antes de la mesa', ops, { cab: 'Recuperar una vía' });
          if (!ops[k].via) break;
          const x = ops[k].via; v.vias[x] = true; v.recuperadas.push(x); v.deuda.push({ n: 0.5, m: 'Recuperar la vía de ' + VIAS[x].n }); save();
          if (x === 'junta') {
            Escena.limpiarFiguras(); ctx.ponerFondo('junta_obras_despacho');
            await ctx.decir('EMPLEADO DE LA JUNTA DE OBRAS', 'Se lo digo una vez, antes de que cierren el número: le enseñé los planos a don Agustín en 1918, antes de que fueran públicos. A mí no me ponga en el papel.');
            await ctx.decir('NEREA', 'No va a salir su nombre ni su turno. Solo la fecha.');
            await ficha(ctx, ctx.G.pistas[P(7)]);
            Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[ctx.pag.n]);
          } else { for (const p of VIAS[x].pags) await jugarPagina(ctx, p); }
        }
        if (!m.deudaCobrada) { (v.deuda || []).forEach(d => Mesa.gastar(d.n, d.m)); m.deudaCobrada = true; save(); }
      }
    },
    despues: {
      3: async ctx => { await frase(ctx, 'R7', 'Lo que sé por esta casa no es lo que se publica. Lo que sé por otra fuente, sí.'); },
      4: async ctx => { await ctx.decir('TATO', 'Sin nosotros no habría carbón que cargar. Ni puerto que ensanchar.'); await frase(ctx, 'R1', 'Sin nosotros no habría carbón que cargar.'); },
      11: async ctx => { await frase(ctx, 'R3', 'Lo que no era público, alguien lo vio antes.'); },
      14: async ctx => { await frase(ctx, 'R6', 'La fachada se puede cambiar. Antes, se puede copiar.'); },
      21: async ctx => { if (!ctx.tiene(P(8))) await ficha(ctx, ctx.G.pistas[P(8)]); },
      37: async ctx => { L.rigor(ctx); await Mesa.imprimir(ctx); }
    },
    duelos: {
      'Don Agustín Rivero · «El progreso»': { clave: 'rivero', rival: 'DON AGUSTÍN', gana: 4, max: 7, aulaMax: 4, aulaGana: 3, aulaOmitir: [1, 2, 6], debilita: true, neutra: 'Eso no está establecido.',
        rondas: (() => {
          const R = { R1: '«Sin nosotros no habría carbón que cargar.»', R2: '«El que compra la casa del pobre antes del plano no es socio: es adivino.»', R3: '«Lo que no era público, alguien lo vio antes.»', R4: '«Nereíta ya no existe, padrino.»', R5: '«La compra es de 1918. El plano, de 1916. El acta, de junio.»', R6: '«La fachada se puede cambiar. Antes, se puede copiar.»', R7: '«Lo que sé por esta casa no es lo que se publica. Lo que sé por otra fuente, sí.»' };
          const pullas = [['El progreso tiene socios, no culpables.', ['R2']], ['Sin nosotros no habría puerto que ensanchar.', ['R1']], ['Usted, Nereíta, merienda todavía en mi casa.', ['R4', 'R7']], ['El Gabinete ha nombrado socio de mérito a quien aprobó el ensanche, no a un reo. Yo solo empujé el homenaje.', ['R5']], ['Los solares están en el registro, a la vista.', ['R3', 'R5']], ['¿Va a firmar esto en Navidad, Ruiz, junto a mi anuncio?', ['R7']], ['La fachada se cambia. Las ciudades que no se cambian, se mueren.', ['R6']]];
          return pullas.map(([x, bien], i) => ({ t: 'Asalto ' + (i + 1), rival: { q: 'DON AGUSTÍN', x: '«' + x + '»' },
            ops: Object.keys(R).map(r => ({ ok: bien.includes(r) ? 1 : 0, r, di: { q: r === 'R4' || r === 'R7' ? 'NEREA' : 'CLARA', x: R[r] } }))
              .concat([{ ok: 0, insulto: 1, di: { q: 'CLARA', x: '«Usted es un especulador.»' }, replica: { q: 'DON ELADIO', x: 'Eso no está establecido. Se pregunta; no se insulta.' } }]) }));
        })() }
    },
    mesa: {
      presupuesto: ctx => ctx.vars.borrador ? 3.5 : 2.5,
      titulares: [
        { c: 'T1', t: '«Rivero, el especulador del puerto»', nota: 'Ataque personal: el director lo rechaza. Nunca sale.' },
        { c: 'T2', t: '«¿Para quién se ensancha el puerto?»', ok: c => has(c, P(3), P(4)) && (c.tiene(P(7)) || c.tiene(P(10))), porque: 'Requiere el plano de Ramonell, las compras de solares y (los planos enseñados a don Agustín o lo que dijo Rivero en el duelo).', nota: 'Interrogativo con datos. Con lo que dijo Rivero en el duelo y las compras de solares, en lugar de la fecha de los planos, el rigor no pasa de 2.' },
        { c: 'T3', t: '«La Isleta, en venta antes del plano»', ok: c => has(c, P(4), P(5)), porque: 'Requiere las compras de solares y la oferta de compra de la casa.', nota: 'Centrado en las personas.' },
        { c: 'T4', t: '«La fachada que se va»', ok: c => has(c, P(2), P(8)), porque: 'Requiere los planos de la reforma y el dibujo de Juanillo.', nota: 'Patrimonio, con el dibujo de Juanillo.' }
      ],
      soloDisponibles: false,
      noEscribir: () => true,
      notaNoEscribir: 'Sin plana del caso: el cajón (desenlace 4). La terraza se juega igual.',
      ayudaE2: 'Sin diálogo de personas reales. Sin topónimos militares inseguros. Sin azulejos de 1922. Sin cifras de 1911. Sin llamar «delito» a lo no establecido.',
      entradillas: ctx => [
        { c: 'L1', t: 'La pregunta: «Un plano de 1916 traza una vía de San Telmo a La Isleta. En 1918 y 1919 se compraron solares en esa traza a nombre del yerno de un socio del Gabinete Literario. ¿Para quién se ensancha el puerto?»', ok: c => has(c, P(3), P(4)), porque: 'Requiere el plano de Ramonell y las compras de solares.' },
        { c: 'L2', t: 'Las casas: «En el istmo, a vecinos de casas bajas les han ofrecido comprar su casa a un precio que hace un año no había.»', ok: c => c.tiene(P(5)), porque: 'Requiere la oferta de compra de la casa.' },
        { c: 'L3', t: 'La fachada: «El Gabinete Literario expone los planos de la reforma de su fachada. Antes de que cambie, un tipógrafo de este periódico la ha dibujado tal como está.»', ok: c => c.tiene(P(2)) || c.tiene(P(8)), porque: 'Requiere los planos de la reforma o el dibujo de Juanillo.' },
        { c: 'L4', t: 'El sambenito: «Don Agustín Rivero especula con los solares del puerto.»', nota: 'Llama delito a lo no establecido: el director la para.' }
      ],
      parrafos: [
        { c: 'C1', t: '«En junio de 1918, el Gabinete Literario nombró socio de mérito al ministro de Fomento, Francisco Cambó: según la prensa de Las Palmas, por aclamación, en Junta General extraordinaria la noche del 14. Un acta del Gabinete del 11 de junio da como motivo «la aprobación del ensanche del Puerto de la Luz», que la prensa del 7 y 8 de junio atribuye a una Real orden firmada por el propio ministro.»', ok: c => c.tiene(P(1)), porque: 'Requiere el acta y la prensa de junio de 1918.', nota: 'El acta y la prensa: dos fechas, dos etiquetas.' },
        { c: 'C2', t: '«En diciembre, el Gabinete expone los planos de la reforma de su fachada.»', ok: c => c.tiene(P(2)), porque: 'Requiere los planos de la reforma.', nota: 'La reforma (Dato).' },
        { c: 'C3', t: '«Un plano de 1916, el de Ramonell, traza una vía de San Telmo a La Isleta.»', ok: c => c.tiene(P(3)), porque: 'Requiere el plano de Ramonell.', nota: 'El plano, con su calidad de fuente.' },
        { c: 'C4', t: '«En el Registro constan compras de solares en esa traza, en 1918 y 1919, a nombre de Matías Rivero, yerno de don Agustín Rivero.»', ok: c => c.tiene(P(4)), porque: 'Requiere las compras de solares.', nota: 'Las compras (Inventado).' },
        { c: 'C5', t: '«A un vecino del istmo le ofrecieron comprarle la casa «a un precio que hace un año no había».»', texto: ctx => ctx.C.mesa && ctx.C.mesa.fuentes && ctx.C.mesa.fuentes.tato === 'nombre' ? '«A Tato Medina, cargador y vecino del istmo, le ofrecieron comprarle la casa «a un precio que hace un año no había».»' : '«A un vecino del istmo le ofrecieron comprarle la casa «a un precio que hace un año no había».»', ok: c => c.tiene(P(5)), porque: 'Requiere la oferta de compra de la casa.', nota: 'Tato, como él diga.' },
        { c: 'C6', t: '«Las escrituras de esas compras estaban sobre la mesa de don Agustín Rivero.»', ok: c => c.tiene(P(6)) && c.vars.d3 === 'rompe', porque: 'Solo si Nerea rompe la regla.', nota: 'La regla rota.', oculto: true },
        { c: 'C8', t: '«Una fuente de la Junta de Obras, que no se identifica, asegura que en 1918 enseñó los planos, aún no públicos, a don Agustín Rivero.»', texto: ctx => ctx.C.mesa && ctx.C.mesa.fuentes && ctx.C.mesa.fuentes.empleado === 'nombre' ? '«Un empleado de la sección de planos de la Junta de Obras, del turno de mañana, enseñó en 1918 los planos, aún no públicos, a don Agustín Rivero.»' : '«Una fuente de la Junta de Obras, que no se identifica, asegura que en 1918 enseñó los planos, aún no públicos, a don Agustín Rivero.»', ok: c => c.tiene(P(7)), porque: 'Requiere los planos enseñados a don Agustín.', nota: 'El empleado, protegido.' },
        { c: 'C9', t: '«La fachada que se va: dibujo de Juan Ojeda, tipógrafo de este periódico.»', ok: c => c.tiene(P(8)), porque: 'Requiere el dibujo de Juanillo.', nota: 'El dibujo, con su nombre (se imprime en la plana).' },
        { c: 'C10', t: '«Don Agustín Rivero admite que vio los planos «como cualquier socio interesado».»', ok: c => c.tiene(P(10)), porque: 'Requiere lo que dijo Rivero en el duelo (el duelo).', nota: 'El desliz del duelo.' },
        { c: 'C11', t: '«La Isleta tiene su propia historia de suelo: en 1911, la de sus terrenos militares.»', ok: c => c.tiene(P(9)), porque: 'Requiere 1911 y los terrenos de La Isleta.', nota: 'Contexto, sin escena y sin cifras.' },
        { c: 'C7', t: '«**Lo que no se ha establecido:** si la conducta, tal como se cuenta, era un delito —no se afirma que lo sea—; si otros socios compraron igual; si el ensanche se hará, y cuándo.»', oblig: true, nota: 'Obligatorio' }
      ],
      min: 3, max: 6,
      quitarC7: 'Si lo quito, le pongo un sambenito en Navidad. Y eso no es un periódico.',
      leerExtrasE3: c => { const x = c.querySelector('#dibujoJuanillo'); return x ? !!x.checked : null; },
      extrasE3: ctx => ctx.tiene(P(8)) ? '<label style="display:flex;gap:8px;margin-top:10px;align-items:center"><input type="checkbox" id="dibujoJuanillo"' + (ctx.C.mesa.dibujo === false ? '' : ' checked') + '> Imprimir el dibujo de la fachada con el nombre de Juan Ojeda (cliché y su consentimiento: 0,5)</label>' : '',
      aplicarExtrasE3(extra, ctx) { const m = ctx.C.mesa; if (extra === null || extra === undefined) return; if (extra && !m.dibujoPagado) { Mesa.gastar(0.5, 'Cliché del dibujo y consentimiento de Juanillo'); m.dibujoPagado = true; } m.dibujo = !!extra; if (ctx.vars.d3 === 'rompe' && !m.parrafos.includes('C6')) { m.parrafos.push('C6'); toast('Nerea ha roto la regla: el párrafo de las escrituras entra.'); } },
      fuentes: ctx => [
        { id: 'acta', f: 'El acta y la prensa de junio de 1918', defecto: 'nombre', aviso: 'Dos fechas, dos etiquetas: 14/06 (prensa) y 11/06 (acta citada por Campos, pendiente de cotejo).', desc: '«la prensa de junio de 1918»', req: P(1) },
        { id: 'registro', f: 'El Registro de la Propiedad', defecto: 'nombre', aviso: 'Está a la vista. No dice lo que significa.', desc: '«un registro público»', req: P(4) },
        { id: 'tato', f: 'Tato Medina, vecino del istmo', defecto: 'desc', aviso: '«A mí, si me ha puesto, como yo le dije.»', desc: '«un vecino del istmo»', req: P(5) },
        { id: 'empleado', f: 'El empleado de la Junta de Obras · 🎗 Protegido', defecto: 'desc', warn: 1, aviso: '«El hecho, si lo sostiene otra cosa, sí. A mí, no.» Adulto, ≈30, con un sueldo.', desc: '«una fuente de la Junta, que no se identifica»', req: P(7) },
        { id: 'juanillo', f: 'Juan Ojeda, el dibujo', defecto: 'nombre', aviso: 'Quiere su nombre entero, al pie.', desc: '«un tipógrafo de este periódico»', req: P(8) },
        { id: 'rivero', f: 'Don Agustín Rivero, en el duelo', defecto: 'nombre', aviso: 'Habló ante testigos.', desc: '«un socio del Gabinete»', req: P(10) },
        { id: 'mesa', f: 'Las escrituras de la mesa · 🔒 Reservado', defecto: 'sin', aviso: ctx.vars.d3 === 'rompe' ? 'Nerea ha decidido usarlas.' : 'La regla de Nerea: no se publica.', desc: '«según ha podido saber este periódico»', no: ['nombre'], req: P(6) }
      ].filter(x => !x.req || ctx.tiene(x.req)),
      async e5(it, ctx, hoja) {
        const c7 = L.mesa.parrafos.find(p => p.c === 'C7');
        await hoja(it.t || 'C7, condición previa', 'Mesa de redacción · E5', '<p>' + md(c7.t) + '</p><p class="leyenda">Este párrafo no se puede quitar. Las personas reales del salón no han hablado en esta historia.</p><button class="btn" id="quitarC7" type="button">Intentar quitarlo</button>', [{ t: 'Dejarlo, y seguir', id: 'btnE5', fn: () => true }], c => c.querySelector('#quitarC7').addEventListener('click', () => toast('<i>' + L.mesa.quitarC7 + '</i>')));
      },
      plana(ctx) {
        const m = ctx.C.mesa || {}, v = ctx.vars;
        const base = { cabecera: v.navidad ? '✦ EL ISTMO ✦' : 'EL ISTMO', subcabecera: (v.navidad ? 'Número extraordinario de Navidad' : 'Diario de la mañana') + ' · Las Palmas de Gran Canaria · diciembre de 1919', pie: 'Plana de ficción: *El Istmo* es un diario inventado; Rivero, sus compras y el empleado son de ficción. Firma: ' + (v.firma || 'sin firma') + '.' };
        const grab = m.dibujo && ctx.tiene(P(8)) ? { src: 'img/fondos/gabinete_fachada_1919.webp', alt: 'Dibujo de la fachada del Gabinete Literario antes de la reforma', pie: 'La fachada que se va. Dibujo de Juan Ojeda.' } : null;
        if (m.noEscribe) return Object.assign(base, { titular: 'Sin plana de este tema', entradilla: '', parrafos: [{ t: 'Hoy no hay qué pregonar.' }] });
        if (m.recuadro) return Object.assign(base, { titular: 'Notas de sociedad', entradilla: 'El Gabinete Literario renueva su fachada.', grabado: grab, parrafos: [{ t: 'En diciembre se exponen los planos de la reforma. El puerto, en otra página que no ha salido.' }] });
        const td = L.mesa.titulares.find(t => t.c === m.titular), ent = L.mesa.entradillas(ctx).find(e => e.c === m.entradilla);
        const pars = L.mesa.parrafos.filter(p => (m.parrafos || []).includes(p.c));
        const limpia = s => s.replace(/^«|»\.?$/g, '').replace(/\*\*/g, '');
        const cuerpo = pars.filter(p => p.c !== 'C7').map(p => ({ t: limpia(p.texto ? p.texto(ctx) : p.t), roja: p.c === 'C6' || (p.c === 'C8' && empleadoIdentificado(ctx)) }));
        const c7 = pars.find(p => p.c === 'C7'); if (c7) cuerpo.push({ t: limpia(c7.t), c7: true });
        const pl = Object.assign(base, { titular: td ? td.t.replace(/[«»]/g, '') : '', entradilla: ent ? ent.t.replace(/^[^:]+:\s*/, '').replace(/^«|»$/g, '') : '', grabado: grab, parrafos: cuerpo });
        pl.sello = v.rigor != null ? 'rigor ' + v.rigor + '/3' : '';
        if (m.tarde) pl.subcabecera += ' · la pieza, dentro y más pequeña';
        return pl;
      }
    }
  };
  window.RI_LOGICA.c6 = L;
})();
