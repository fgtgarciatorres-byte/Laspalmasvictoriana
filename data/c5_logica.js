/* c5_logica.js · Caso 5 «La luz que comía carbón» (Las Palmas, septiembre–octubre de 1919). Reglas del guion v5:
   D1 día o noche primero (la mecánica de la corriente: de día, la central y la consignataria con la luz tarde y a tirones,
   DLP 19/09/1919, p. 2; de noche, con corriente, el taller). El turno no elegido se recupera una sola vez por 0,5 en ⧗A (pág. 11),
   ⧗B (pág. 23) o en el acto V (pág. 33); si se recupera en el acto V, a la hora de cierre no hay corriente: el número sale más
   tarde y el cuerpo pierde un párrafo (nunca C7). Duelo con Ruano (5 asaltos, gana con 3; aula 3 asaltos, gana con 2; premio
   C5-P09). D2 en el corcho (par P03+P04). D3 Perera (Andrés Perera, Protegido). Mesa E1–E5 lanzada desde la lógica; revisión
   del director; `rigor`; desenlaces first-match (págs. 40–43). La Sociedad de Electricidad es una empresa real y es víctima:
   ningún texto del juego le atribuye el fraude. Entradillas y párrafos los redacta la mesa del juego (marcados en el docente). */
(() => {
  const K = window.RI_COMUN;
  const P = n => 'C5-P' + String(n).padStart(2, '0');
  const has = (ctx, ...ids) => ids.every(i => ctx.tiene(i));
  const G = (window.RI_GUION || {}).c5;
  /* pistas que el guion da en prosa (pistaref o premio) */
  const EXTRA = {
    'C5-P05': { k: 'pista', id: 'C5-P05', nombre: 'La muestra de 1910, conservada: el mismo truco', meta: ['Documento', 'Inventado', 'Reservado'], x: 'Solo si en el caso 1 se llegó a tomar la muestra. Refuerza «el mismo truco»; no prueba nada de 1919 por sí sola.' },
    'C5-P06b': { k: 'pista', id: 'C5-P06b', nombre: 'La Junta Local pide al Instituto la excepción para las panaderías (17/09/1919)', meta: ['Dato (ZH 258)', 'Público'], x: 'El Instituto responde que el motivo entra en el art. 3 y que, mientras no desaparezca la causa, se permita el trabajo nocturno. Cronología: 9/09 convocatoria; 17/09 comunicación. El art. 4 sigue siendo el cauce general del R. D. de 3/04/1919 (*Gaceta* n.º 94, 4/04/1919).' },
    'C5-P02b': { k: 'pista', id: 'C5-P02b', nombre: 'Tato vio salir medio el lanchón de la central hacia un vapor', meta: ['Observación', 'Inventado', 'Público'], x: 'Segunda vía del nexo: sostiene el nexo con la luz sin nombrar a Perera.' },
    'C5-P09': { k: 'pista', id: 'C5-P09', nombre: 'Ruano: «el contrato no dice la humedad que yo entrego a la reserva»', meta: ['Testimonio', 'Inventado', 'Reservado'], x: 'Un desliz en el duelo, no una confesión penal. Sirve para el cuerpo, con prudencia.' }
  };
  if (G && G.pistas) Object.keys(EXTRA).forEach(id => { if (!G.pistas[id]) G.pistas[id] = EXTRA[id]; });
  async function frase(ctx, id, x) { if (ctx.C.frases[id]) return; ctx.C.frases[id] = x; Sonido.sfx('frase'); toast('✒ Frase que me guardo', 'pista'); await Escena.mostrar({ html: '<div class="frase">«' + md(x) + '»</div>', htmlTexto: 'Frase: ' + x, clase: 'narr', titulo: 'Frase que me guardo' }); }
  async function ficha(ctx, it) { if (ctx.tiene(it.id)) return; ctx.darPista(it); Sonido.sfx('sello'); const p = ctx.C.pistas[it.id]; await Escena.mostrar({ html: ctx.htmlFicha(p), texto: '', htmlTexto: 'Pista: ' + p.nombre, clase: 'narr', titulo: 'Pista para el cuaderno' }); }
  /* saga: el caso 1 (muestra de 1910), el caso 3 (Mercedes, Vega) y el caso 4 (firma de Clara) */
  const fin = id => (state.fin && state.fin[id]) || null;
  const muestra1910 = () => { const f = fin('c1'); return !!(f && f.d && f.d !== 43); };
  const firmaC4 = () => { const f = fin('c4'); if (f && f.claraFirmaConNombre != null) return !!f.claraFirmaConNombre; const c = state.casos && state.casos.c4; return c && c.vars && c.vars.claraFirmaConNombre != null ? !!c.vars.claraFirmaConNombre : null; };
  /* la corriente: turnos */
  const TURNOS = { dia: { pags: [7, 8, 9, 12, 15, 16], n: 'el turno de día', abre: 'la central, la consignataria, Ruano y el muelle' }, noche: { pags: [13], n: 'el turno de noche', abre: 'el taller cuando hay corriente (Cirilo y Juanillo)' } };
  const PAG_TURNO = { 7: 'dia', 8: 'dia', 9: 'dia', 12: 'dia', 15: 'dia', 16: 'dia', 13: 'noche' };
  const NOCHE = { 4: 1, 13: 1, 22: 1, 27: 1, 37: 1, 38: 1 };
  const INTERIOR_ELECTRICO = /taller_istmo|redaccion_istmo|central_electrica_sala|oficina_consignataria|gabinete_salon_lectura|inspeccion_despacho|archivo_lectura/;
  const FONDOS = { 1: 'taller_istmo_quinque', 2: 'central_electrica_sala', 3: 'inspeccion_despacho', 4: 'horno_nocturno', 5: 'archivo_lectura', 6: 'redaccion_istmo', 7: 'central_electrica_sala', 8: 'oficina_consignataria', 9: 'gabinete_salon_lectura', 10: 'archivo_lectura', 11: 'horno_nocturno', 12: 'central_electrica_ext', 13: 'taller_istmo', 14: 'calle_tranvia_1919', 15: 'oficina_consignataria', 16: 'central_electrica_sala', 17: 'redaccion_istmo', 18: 'gabinete_salon_lectura', 19: 'redaccion_istmo', 20: 'gabinete_salon_lectura', 21: 'inspeccion_despacho', 22: 'horno_nocturno', 23: 'redaccion_istmo', 24: 'redaccion_istmo', 25: 'redaccion_istmo', 26: 'oficina_consignataria', 27: 'horno_nocturno', 28: 'redaccion_istmo', 29: 'taller_istmo_quinque', 30: 'redaccion_istmo', 31: 'inspeccion_despacho', 32: 'redaccion_istmo', 33: 'redaccion_istmo', 34: 'redaccion_istmo', 35: 'redaccion_istmo', 36: 'redaccion_istmo', 37: 'taller_istmo', 38: 'taller_istmo', 39: 'calle_tranvia_1919', 40: 'central_electrica_ext', 41: 'redaccion_istmo', 42: 'horno_nocturno', 43: 'redaccion_istmo', 44: 'inspeccion_despacho', 45: 'gabinete_terraza_noche' };
  const RAMA_FONDO = { '11A': 'horno_nocturno', '11B': 'archivo_lectura', '23A': 'redaccion_istmo', '23B': 'horno_nocturno' };
  const sinCorriente = ctx => ctx.vars.recuperado === 'V';
  const franjaDe = (ctx, n) => (n === 38 || n === 37) ? (sinCorriente(ctx) ? 'sin' : 'noche') : NOCHE[n] || (n === 23 && ctx.vars.rama23) ? 'noche' : 'dia';
  async function jugarPagina(ctx, n, titulo) {
    const p = ctx.pagina(n); if (!p) return;
    Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[n]);
    await ctx.narrar('', { titulo: titulo || 'Turno recuperado', html: '<b>Pág. ' + n + ' · «' + md(p.t) + '»</b>' });
    if (L.antes[n]) await L.antes[n](ctx);
    await ctx.jugar(p.items); if (L.despues[n]) await L.despues[n](ctx);
    Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[ctx.pag.n]);
  }
  async function recuperarTurno(ctx, donde) {
    const v = ctx.vars, t = v.turno === 'dia' ? 'noche' : 'dia';
    if (v.turnos[t]) return;
    v.turnos[t] = true; v.recuperado = donde; v.deuda.push({ n: 0.5, m: 'Recuperar ' + TURNOS[t].n + (donde === 'V' ? ' (acto V)' : ' (⧗' + donde + ')') }); save();
    if (donde === 'V') await ctx.narrar('Se recupera ' + TURNOS[t].n + ' en el último tramo' + (t === 'dia' ? ' (ya pasado el corcho y el duelo)' : '') + ': a la hora de cierre no habrá corriente; el número saldrá más tarde y el cuerpo perderá un párrafo (nunca C7).', { titulo: 'La corriente' });
    const yaPasadas = TURNOS[t].pags.filter(n => n < ctx.pag.n && !(n === 12 && v.pag12Jugada));
    for (const n of yaPasadas) await jugarPagina(ctx, n, 'Turno recuperado · ' + TURNOS[t].n);
  }
  const mesaPaso = (ctx, id, t) => Mesa.eleccion({ k: 'eleccion', id, t }, ctx);
  const identificado = ctx => { const m = ctx.C.mesa || {}; return !!(m.fuentes && m.fuentes.perera === 'nombre'); };
  const culpaSociedad = ctx => { const m = ctx.C.mesa || {}; return m.titular === 'T1' || (m.entradilla === 'L4'); };
  const nexo = ctx => ctx.tiene('C5-P02b');
  const L = {
    varsIni: { turno: null, turnos: {}, recuperado: null, deuda: [], contraste: null, pares: [], parValido: false, d3: null, permisoPerera: false, borrador: false, t1Forzado: false, firma: null, claraFirmaConNombre: null, permisoHorno: false },
    fondoPorVin: false,
    fondos: FONDOS,
    fondosVin: { '7.5': 'central_electrica_ext', '20.5': 'calle_tranvia_1919', '14.1': 'calle_tranvia_1919', '1.5': 'calle_tranvia_1919', '43.5': 'calle_tranvia_1919', '45.2': 'gabinete_salon_lectura', '45.3': 'taller_istmo_quinque', '45.4': 'redaccion_istmo' },
    pistasFix: { 'C5-P01': { meta: ['Dato (ZH 258; *Diario de Las Palmas*, 19/09/1919, p. 2)', 'Público'], x: 'De día, el fluido llega «tarde» a los talleres: suena el pito de aviso y «pasa una hora ó más y aquél no llega» (*Diario de Las Palmas*, 19/09/1919, p. 2). La nota de prensa no da la causa; la escasez de carbón la da Zurita (p. 258).' },
      'C5-P08': { x: 'La concesión es anterior a 1899 (el año no consta en lo leído); la Sociedad se constituye en Bruselas en 1899, promovida por Eusebio Navarro, **después** de obtenerla (ZH 258 n. 55).' },
      'C5-P03': { x: 'Cifras de ficción: el contrato admite un 8 % de humedad; la muestra, pesada y secada por el Dr. Alemán, marca un 15 % (no un higrómetro, que mide el aire).' },
      'C5-P04': { x: 'Cifras y fecha de ficción. Prueba una venta a un vapor, no por sí sola que el carbón saliera del lanchón de la central.' } },
    /* la luz: HUD, parpadeo y penumbra (Anim) según la franja */
    fx(id, ctx) {
      const f = franjaDe(ctx, ctx.pag ? ctx.pag.n : 1);
      if (f === 'sin') return { apagado: .5 };
      if (f === 'noche') return ctx.pag && (ctx.pag.n === 13 || ctx.pag.n === 37) ? { llega: .65, parpadeo: .08 } : { parpadeo: .08 };
      if (INTERIOR_ELECTRICO.test(id)) return { parpadeo: .32, apagado: .18 };
      return null;
    },
    luz(id, ctx) { document.body.dataset.luz = franjaDe(ctx, ctx.pag ? ctx.pag.n : 1); },
    reloj(ctx) {
      const m = ctx.C.mesa, n = ctx.pag.n;
      if (m && n >= 33 && n <= 38) return '⧗ ' + String(m.acciones).replace('.', ',') + ' acciones · ' + (sinCorriente(ctx) ? 'sin corriente al cierre' : 'se imprime cuando hay corriente');
      const f = franjaDe(ctx, n);
      return f === 'noche' ? '☾ De noche · hay corriente' : f === 'sin' ? '☾ Madrugada · sin corriente' : '☀ De día · la luz llega tarde y a tirones';
    },
    condTexto: (c, ctx) => K.cond(c, ctx),
    quien: {},
    /* protagonista de la página: la primera de las dos que habla (el guion no siempre trae cabecera) */
    prota(n, ctx) { const p = ctx.pagina(n); if (p && /^\s*\**\s*(Clara|Nerea)\b/i.test(p.cab || '')) return /^\s*\**\s*Clara/i.test(p.cab) ? 'CLARA' : 'NEREA'; const x = p && K.buscar(p, y => y.k === 'di' && (y.q === 'CLARA' || y.q === 'NEREA')); return x ? x.q : null; },
    vale(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n;
      if (it.k === 'vin') {
        const pl = it.plano || '';
        if (n === 7 && /^Si existe C5-P05/.test(pl)) return muestra1910();
        if (n === 18 && /^Premio/.test(pl)) return false;
        if (n === 38 && /^Si no hay corriente/.test(pl)) return sinCorriente(ctx);
        if (n === 41 && /^Si Perera es identificado/.test(pl)) return identificado(ctx);
        if (/^\*?First-match/.test(pl)) return false;
      }
      if (it.k === 'nota' && /^Franja libre/.test(it.x || '')) return false;
    },
    textoDecisiones(C) { const v = C.vars, o = [];
      if (v.turno) o.push('Primero **' + (v.turno === 'dia' ? 'el día' : 'la noche') + '**' + (v.recuperado ? ' · el otro turno, recuperado en ' + (v.recuperado === 'V' ? '**el acto V** (sin corriente al cierre)' : '⧗' + v.recuperado) : ' · el otro turno, sin recuperar'));
      if (v.rama11) o.push('⧗A · **' + ({ A: 'Vega', B: 'la ficha del 17/09', R: 'recuperar el otro turno' })[v.rama11] + '**');
      if (v.duelos && v.duelos.ruano) o.push('Duelo con Ruano: **' + (v.duelos.ruano.gana ? 'ganado' : 'perdido') + '** (' + v.duelos.ruano.aciertos + ' aciertos)');
      if (v.contraste !== null) o.push('Contraste: **' + (v.contraste ? 'contrastado (8 % / 15 %, 45 / 28 ptas)' : 'sin contrastar') + '**');
      if (v.rama23) o.push('⧗B · **' + ({ A: 'adelantar el borrador (+1 acción)', B: 'volver al horno', R: 'recuperar el otro turno' })[v.rama23] + '**');
      if (v.d3) o.push('Perera: **' + ({ tato: 'no identificarlo; Tato sostiene el nexo', pagaTato: 'no identificarlo; se paga 0,5 para ir con Tato', sinTato: 'no identificarlo, sin Tato (cuerpo más débil)', permiso: 'pedir permiso: sin apellido ni turno', publicar: 'publicar el detalle sin permiso' })[v.d3] + '**');
      if (v.firma) o.push('Firma: **' + v.firma + '**' + (v.firmaHeredada ? ' (del caso 4)' : ''));
      if (C.mesa && (C.mesa.titular || C.mesa.noEscribe)) o.push('Titular: **' + (C.mesa.noEscribe ? 'No escribir hoy' : C.mesa.titular + (v.t1Forzado ? ' (forzado)' : '')) + '**' + (v.rigor != null ? ' · rigor ' + v.rigor : ''));
      return o; },
    saltar(n, ctx) {
      const v = ctx.vars;
      if (PAG_TURNO[n] && v.turno && !v.turnos[PAG_TURNO[n]]) return true;
      if (state.aula && (n === 14 || n === 27)) return true; // recortes opcionales de aula (D–G)
      if (n >= 40 && n <= 43) return n !== v.desenlace;
    },
    siguiente(n, ctx) { if (n === 39) return L.desenlace(ctx); if (n >= 40 && n <= 43) return 44; },
    desenlace(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; let d;
      if (m.noEscribe) d = 43;                          // 1. cajón
      else if (identificado(ctx)) d = 41;               // 2. Perera identificado sin permiso en un texto que sale
      else if (culpaSociedad(ctx)) d = 41;              // 3. T1 o un texto que culpa a la Sociedad
      else if (m.titular === 'T2' && (v.rigor != null ? v.rigor : L.rigor(ctx)) >= 2) d = 40; // 4. T2 + Perera protegido + rigor suficiente
      else d = 42;                                      // 5. T3 o T4
      v.desenlace = d; return d; },
    resumenFin(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; return { d: v.desenlace, titulo: (ctx.pagina(v.desenlace) || {}).t, rigor: v.rigor, titular: m.noEscribe ? 'No escribir hoy' : m.titular, tarde: sinCorriente(ctx), turno: v.turno, recuperado: v.recuperado, contraste: v.contraste, d3: v.d3, pereraIdentificado: identificado(ctx), claraFirmaConNombre: v.claraFirmaConNombre }; },
    decision: {
      async D2(it, ctx) {
        const v = ctx.vars;
        for (let vuelta = 0; vuelta < 10; vuelta++) {
          const fichas = Object.values(ctx.C.pistas);
          const par = await Cuaderno.tablero({ titulo: 'El corcho', ayuda: 'Cruza dos fichas: las cifras están a la vista (8 % / 15 %; 45 / 28 ptas y la fecha). ' + (v.parValido ? '✅ Ya hay un par que se sostiene.' : '') + ' Deja el corcho cuando termines.', fichas });
          if (!par) break;
          const [a, b] = par, s = new Set([a, b]);
          const valido = s.has(P(3)) && s.has(P(4)), escasez = s.has(P(1)) && (s.has(P(2)) || s.has('C5-P02b') || s.has(P(4)) || s.has(P(3)));
          const tipo = valido ? 'valido' : 'flojo';
          if (!v.pares.some(p => (p.a === a && p.b === b) || (p.a === b && p.b === a))) v.pares.push({ a, b, tipo, texto: valido ? 'humedad y venta del mismo día' : escasez ? 'la escasez es real; el desvío no la borra' : 'este par no sostiene esa afirmación' });
          if (valido && !v.parValido) { v.parValido = true; await ctx.narrar('«Humedad y venta, el mismo día, con cifras. Eso prueba la venta al vapor; no, por sí solo, que el carbón saliera del lanchón de la central.»', { titulo: 'El corcho' }); if (ctx.tiene(P(5))) await ctx.narrar('La muestra de 1910 refuerza «el mismo truco».', { titulo: 'El corcho' }); }
          else if (escasez && !valido) await ctx.narrar('«La escasez es real. El desvío, si se prueba el lanchón, no la inventa ni la borra.»', { titulo: 'El corcho' });
          else if (!valido) await ctx.narrar('«Este par no sostiene esa afirmación.»', { titulo: 'El corcho' });
        }
        const k = await ctx.elegir('<b>Decisión · Contrastar</b>', [{ t: 'Contrastar humedad y recibos', bloq: !v.parValido, porque: 'Hace falta el par de la humedad de la muestra y el recibo de Ruano.', tag: v.parValido ? '' : '🔒' }, { t: 'No contrastar' }], { cab: 'Decisión' });
        v.contraste = k === 0; v.D2 = v.contraste ? 'contrastar' : 'no';
      },
      async D3(it, ctx) {
        const v = ctx.vars, tato = ctx.tiene('C5-P02b');
        const ops = tato ? [{ t: 'No identificarlo: Tato sostiene el nexo', tag: 'recomendada', d: 'tato' }]
          : [{ t: 'No identificarlo, y pagar 0,5 para ir al muelle con Tato (pág. 12)', tag: '0,5 en el cierre', d: 'pagaTato' }, { t: 'No identificarlo, sin Tato', tag: 'rigor ≤ 2', d: 'sinTato' }];
        ops.push({ t: 'Pedir permiso: sin apellido ni turno', tag: '0,5 en el cierre', d: 'permiso' }, { t: 'Publicar el detalle sin permiso', tag: 'turno o apellido', d: 'publicar' });
        const k = await ctx.elegir('<b>Decisión · Perera</b><br><small>El recibo no basta para unir el desvío a la luz. El nexo es Perera (Protegido) o lo que vio Tato.</small>', ops, { cab: 'Decisión' });
        v.d3 = ops[k].d; v.D3 = v.d3; ctx.C.decisiones.D3 = ops[k].t;
        if (v.d3 === 'pagaTato') { v.pag12Jugada = true; v.deuda.push({ n: 0.5, m: 'Ir al muelle con Tato' }); save(); await jugarPagina(ctx, 12, 'Tato, en el muelle'); }
        if (v.d3 === 'permiso') { v.permisoPerera = true; v.deuda.push({ n: 0.5, m: 'Consentimiento de Perera' }); }
        if (v.d3 === 'publicar') await ctx.narrar('El detalle (el turno, el apellido) va en el borrador. Perera no ha dado permiso.', { titulo: 'Decisión · Perera' });
        if (v.d3 === 'sinTato') await ctx.narrar('El artículo se apoya en las cifras, la escasez y la excepción del horno. Queda más débil en el nexo con la luz (rigor ≤ 2).', { titulo: 'Decisión · Perera' });
        save();
      }
    },
    intercept(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n;
      if (it.k === 'eleccion' && !it.t) return () => mesaPaso(ctx, it.id, ({ E1: 'El titular', E2: 'La entradilla', E3: 'El cuerpo', E4: 'Las fuentes', E5: 'C7, condición previa' })[it.id] || it.id);
      /* pistas en prosa */
      if (it.k === 'pistaref' && EXTRA[it.id]) return () => (it.id === 'C5-P05' && !muestra1910()) ? null : ficha(ctx, EXTRA[it.id]);
      if (it.k === 'pista' && it.id === P(3)) return async () => { await ficha(ctx, ctx.G.pistas[P(3)]); await frase(ctx, 'R1', 'El contrato dice ocho por ciento. El libro dice quince.'); };
      /* D1: día o noche primero */
      if (it.k === 'decision' && it.id === 'D1') return async () => {
        if (it.pre) await ctx.jugar(it.pre.filter(x => x.k !== 'nota'));
        const ops = [{ t: 'Día primero: la central, la consignataria, Ruano y el muelle', tag: 'luz tarde y a tirones' }, { t: 'Noche primero: el taller, cuando hay corriente', tag: 'el día, después, a 0,5' }];
        const k = await ctx.elegir('<b>Decisión · Día o noche primero</b><br><small>«Elijamos la hora. La corriente, no la elegimos nosotros.» El otro turno se recupera una sola vez, a 0,5.</small>', ops, { cab: 'Decisión' });
        v.turno = k === 0 ? 'dia' : 'noche'; v.turnos = { [v.turno]: true }; v.D1 = v.turno; ctx.C.decisiones.D1 = ops[k].t; save();
        await ctx.narrar(k === 0 ? 'Se juegan ahora la central, la consignataria, Ruano y el muelle. El taller de madrugada, si se quiere, más tarde (0,5).' : 'Se juega ahora el taller, de madrugada, con corriente. La central y la consignataria, de día, más tarde (0,5): sin ellas no hay humedad de la muestra ni recibo de Ruano.', { titulo: 'Decisión · día o noche' });
      };
      /* ⧗A y ⧗B */
      if (it.k === 'rama' && (n === 11 || n === 23) && !v['rama' + n]) return async () => {
        const ramas = ctx.pag.items.filter(x => x.k === 'rama'), otro = v.turno === 'dia' ? 'noche' : 'dia', falta = v.turno && !v.turnos[otro];
        let key;
        if (state.aula) {
          key = n === 23 ? 'A' : falta ? 'R' : 'A';
          await ctx.nota('Ruta de aula: ' + (n === 23 ? 'se adelanta el borrador.' : key === 'R' ? 'se recupera ' + TURNOS[otro].n + ', para que la clase lo vea todo y haya corriente al cierre.' : 'Vega, un caso por vez.'), 'aula');
        } else {
          const ops = ramas.filter(r => !(n === 11 && r.key === 'B' && ctx.tiene('C5-P06b'))).map(r => ({ t: r.t.replace(/\.$/, ''), tag: n === 23 && r.key === 'A' ? '+1 acción' : '', key: r.key }));
          if (falta) ops.push({ t: 'Recuperar ' + TURNOS[otro].n + ': ' + TURNOS[otro].abre, tag: '0,5 en el cierre · habrá corriente', key: 'R' });
          const k = await ctx.elegir('<b>Franja libre ' + (n === 11 ? '⧗A' : '⧗B') + '</b> · Se elige una escena; la otra se pierde.', ops, { cab: 'Franja libre' });
          key = ops[k].key;
        }
        v['rama' + n] = key;
        if (n === 23 && key === 'A') { v.borrador = true; toast('+1 acción en el presupuesto del cierre'); }
        if (n === 23 && key === 'B') v.permisoHorno = true;
        save();
        if (key === 'R') await recuperarTurno(ctx, n === 11 ? 'A' : 'B');
        else { if (RAMA_FONDO[n + key]) ctx.ponerFondo(RAMA_FONDO[n + key]); for (const r of ramas) if (r.key === key) await ctx.jugar(r.items); }
        if (key === 'B' && n === 11) await ficha(ctx, EXTRA['C5-P06b']);
        v['rama' + n + 'Hecha'] = true;
      };
      if (it.k === 'rama' && (n === 11 || n === 23) && v['rama' + n]) return async () => {};
      /* «Si X» / «Si no X» en una misma viñeta */
      const parte = (items, si) => { const i = items.findIndex(x => x.k === 'nota' && /^Si (no|Tato no)/.test(x.x || '')); return i < 0 ? (si ? items : []) : si ? items.slice(0, i) : items.slice(i + 1); };
      if (it.k === 'vin' && n === 21 && /^Si Tato está/.test(it.plano || '')) return () => ctx.jugar(parte(it.items, nexo(ctx)));
      if (it.k === 'vin' && n === 36 && /^Si hay T1/.test(it.plano || '')) return () => ctx.jugar(parte(it.items, (ctx.C.mesa || {}).titular === 'T1'));
      /* pág. 28: la firma de Clara arrastra claraFirmaConNombre del caso 4 */
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && n === 28 && /^CLARA \*\(si claraFirmaConNombre es sí\)/.test(it.x || '')) return async () => {
        const h = firmaC4();
        if (h === true) { v.claraFirmaConNombre = true; v.firma = 'Clara Ruiz'; v.firmaHeredada = true; await ctx.decir('CLARA', it.x.replace(/^CLARA \*\([^)]*\):\*\s*/, '')); }
        else {
          const t = (C => (C && C.x) || '')(K.buscar(ctx.pag, x => (x.k === 'nota' || x.k === 'narr' || x.k === 'texto') && /^CLARA \*\(si es no/.test(x.x || '')));
          await ctx.decir('CLARA', t.replace(/^CLARA \*\([^)]*\):\*\s*/, ''));
          const k = await ctx.elegir('<b>Firma de Clara</b> <small>' + (h === false ? '(en el caso 4 firmó *Juan de La Luz*)' : '(el caso 4 no se ha jugado)') + '</small>', [{ t: 'Firmar Clara Ruiz', tag: 'riesgo: una denuncia' }, { t: 'Seguir como *Juan de La Luz*' }], { cab: 'Decisión' });
          v.claraFirmaConNombre = k === 0; v.firma = k === 0 ? 'Clara Ruiz' : 'Juan de La Luz'; v.firmaHeredada = false;
        }
        ctx.C.decisiones.firma = v.firma; save();
        await ctx.nota('Variable de saga: claraFirmaConNombre = ' + (v.claraFirmaConNombre ? 'sí' : 'no') + (v.firmaHeredada ? ' (heredada del caso 4: no se reabre).' : '.'), 'saga');
      };
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && n === 28 && /^CLARA \*\(si es no/.test(it.x || '')) return async () => {};
      /* duelo con Ruano */
      if (it.k === 'vin' && n === 18 && /^Pullas/.test(it.plano || '')) return async () => {
        await Duelo.jugar({ t: 'Adolfo Ruano · «El contrato»', sec: [] }, ctx);
        if (v.duelos && v.duelos.ruano && v.duelos.ruano.gana) { await ctx.decir('RUANO', 'El contrato no dice la humedad que yo entrego a la reserva.', { mod: 'con una sonrisa' }); await ficha(ctx, EXTRA['C5-P09']); }
      };
      if (it.k === 'vin' && n === 18 && /^Réplicas/.test(it.plano || '')) return async () => {};
      if (it.k === 'nota' && n === 18) return async () => {};
      /* la mesa: el guion trae E1 en tabla y E2–E5 en prosa; se lanzan aquí */
      if (it.k === 'vin' && n === 34 && it.n === '1') return () => mesaPaso(ctx, 'E1', 'El titular');
      if (it.k === 'vin' && n === 34 && /^Comentarios de Clara/.test(it.plano || '')) return async () => {
        const m = ctx.C.mesa || {}; if (m.noEscribe) return;
        const c = ({ T1: 'T1: una mentira fácil. La Eléctrica no es el ladrón.', T2: 'T2: dos ventas, y la escasez en el cuerpo, no olvidada.', T3: 'T3: la verdad grande. No señala a Ruano.', T4: 'T4: que empiece por quien amasa.' })[m.titular];
        if (c) await ctx.decir('CLARA', c, { pens: true });
      };
      if (it.k === 'vin' && n === 34 && /^\*?\*?E2/.test(it.plano || '')) return () => mesaPaso(ctx, 'E2', 'La entradilla');
      if (it.k === 'vin' && n === 35 && /^\*?\*?E3/.test(it.plano || '')) return () => mesaPaso(ctx, 'E3', 'El cuerpo');
      if (it.k === 'vin' && n === 35 && /^\*?\*?E4/.test(it.plano || '')) return () => mesaPaso(ctx, 'E4', 'Las fuentes');
      if (it.k === 'vin' && n === 35 && /^Advertencia/.test(it.plano || '')) return () => (v.d3 === 'sinTato' || !nexo(ctx)) ? ctx.narrar('Advertencia: falta el nexo del lanchón con la central. El cuerpo lo dice, o el `rigor` cae.', { titulo: 'Mesa de redacción' }) : null;
      if (it.k === 'vin' && n === 35 && /E5 · C7/.test(it.plano || '')) return () => mesaPaso(ctx, 'E5', 'C7, condición previa');
      if (it.k === 'vin' && n === 35 && /Ya está/.test(it.plano || '')) return () => ctx.decir('CLARA', 'Ya está. Ahora, el que manda.');
      if (it.k === 'vin' && n === 36 && /si se quema a Perera/.test(it.plano || '')) return async () => { if (identificado(ctx)) await ctx.jugar(it.items); await L.revision(ctx); };
      if (it.k === 'vin' && n === 37 && /^LA PRIMERA PLANA/.test(it.plano || '')) return async () => {};
      /* P2-N1: si el turno de día se recupera después de D2, no anunciar que el par «ya puede mirarse» */
      if (it.k === 'di' && v.D2 && /par P03 y P04 ya puede mirarse/i.test(it.x || '')) return async () => {};
      /* P2-N2: pág. 37, Cirilo sigue el estado real de la corriente */
      if (it.k === 'di' && n === 37 && it.q === 'MAESTRO CIRILO') {
        if (/Ahora hay rayo/.test(it.x || '')) return () => ctx.decir('MAESTRO CIRILO', sinCorriente(ctx) ? 'Todavía no hay rayo. El original, si está firmado, espera aquí, compuesto en frío.' : it.x);
        if (/Si no hay corriente/.test(it.x || '')) return () => ctx.decir('MAESTRO CIRILO', sinCorriente(ctx) ? 'El nombre que eligió, el que sea. No me lo cambie a estas horas. Sin corriente, esto espera, y sale más flaco.' : 'El nombre que eligió, el que sea. No me lo cambie a estas horas. Con corriente, entra entero.');
        if (/Cuando haya un rayo/.test(it.x || '')) return () => ctx.decir('MAESTRO CIRILO', sinCorriente(ctx) ? it.x : 'Lo que pone. Ya hay rayo: lo pregonas entero.');
      }
      /* P2-N3: desenlaces 41 y 42 adaptados a la causa real */
      if (it.k === 'di' && n === 41) {
        const m = ctx.C.mesa || {}, esT1 = m.titular === 'T1', esL4 = m.entradilla === 'L4', esPer = identificado(ctx);
        if (it.q === 'DOÑA ROSARIO' && /Si T1 le quita/.test(it.x || '')) return () => ctx.decir('DOÑA ROSARIO', esT1 ? 'Si ese titular le quita el anuncio de la Eléctrica, habremos mentido.' : esL4 ? 'Si esa entradilla le quita el anuncio de la Eléctrica, habremos mentido.' : 'No hemos mentido sobre la Eléctrica, pero hemos dejado al descubierto a quien nos habló.');
        if (it.q === 'DON ELADIO' && /La ley no le pide/.test(it.x || '')) return () => ctx.decir('DON ELADIO', (esT1 || esL4) ? it.x : 'No habrá rectificación de la Sociedad, Ruiz. Habrá un hombre sin turno.');
        if (it.q === 'CLARA' && /apuntado al sitio fácil/.test(it.x || '')) return () => ctx.decir('CLARA', (esT1 || esL4) && esPer ? 'He apuntado al sitio fácil y he quemado a quien me habló.' : (esT1 || esL4) ? 'He apuntado al sitio fácil.' : 'He quemado a quien me habló.', { pens: true });
      }
      if (it.k === 'di' && n === 42 && it.q === 'CLARA' && /No se pesó el lanchón/.test(it.x || '')) return () => ctx.decir('CLARA', has(ctx, P(3), P(4)) ? 'Se leyó. El lanchón se quedó fuera del titular.' : 'Se leyó. No se llegó a pesar el lanchón.');
      /* P2-N8: resolver «si lo elegí / si lo eligió» según claraFirmaConNombre */
      if (it.k === 'di' && n === 23 && it.q === 'CLARA' && /si lo elegí/.test(it.x || '')) return () => ctx.decir('CLARA', firmaC4() === true ? 'El nombre que ya elegí en las ocho horas aguanta. No lo decido otra vez como si el caso 4 no hubiera existido.' : 'El nombre con el que firme esta vez tendrá que aguantar.');
      if (it.k === 'di' && n === 24 && it.q === 'DON ELADIO' && /si lo eligió/.test(it.x || '')) return () => ctx.decir('DON ELADIO', it.x.replace(/con el nombre que ya eligió, en las ocho horas, si lo eligió\.?/, firmaC4() === true ? 'con el nombre que ya eligió en las ocho horas.' : 'con el nombre que elija sostener.'));
      if (it.k === 'di' && n === 28 && it.q === 'DON ELADIO' && /si lo eligió/.test(it.x || '')) return () => ctx.decir('DON ELADIO', 'El nombre que ha elegido, que aguante mañana. Yo no se lo voy a pedir otra vez para entretener la mesa.');
      return null;
    },
    async revision(ctx) {
      const v = ctx.vars, m = Mesa.asegurar(ctx); if (m.noEscribe) return;
      if (!m.revisado) Mesa.gastar(1, 'Revisión del director'); m.revisado = true; m.rojas = [];
      const puede = () => m.acciones >= 1;
      const okT = c => (L.mesa.titulares.find(t => t.c === c).ok || (() => true))(ctx);
      if (m.titular === 'T1') {
        const ops = ['T2', 'T3', 'T4'].map(c => ({ t: 'Pasar a ' + c, tag: '1 acción', bloq: !okT(c) || !puede(), porque: !okT(c) ? L.mesa.titulares.find(t => t.c === c).porque : 'No queda tiempo.', c })).concat([{ t: 'Forzar T1', tag: 'la plana lo imprime' }]);
        const k = await ctx.elegir('El titular', ops, { cab: 'Revisión del director' });
        if (ops[k].c) { Mesa.gastar(1, 'Rehacer el titular'); m.titular = ops[k].c; m.rehecho = true; m.cambios = 'aceptar'; } else { v.t1Forzado = true; m.rojas.push('T1 forzado'); }
      }
      if (m.entradilla === 'L4') {
        await ctx.decir('DON ELADIO', 'Esa entradilla culpa a la Sociedad. Es una empresa real, y en este caso es víctima.');
        const k = await ctx.elegir('La entradilla', [{ t: 'Rehacer la entradilla', tag: puede() ? '1 acción' : '🔒', bloq: !puede(), porque: 'No queda tiempo para rehacer.' }, { t: 'Mantenerla' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Rehacer la entradilla'); m.entradilla = null; await mesaPaso(ctx, 'E2', 'La entradilla'); m.cambios = 'aceptar'; }
        if (m.entradilla === 'L4') m.rojas.push('Entradilla que culpa a la Sociedad');
      }
      if (identificado(ctx)) {
        const k = await ctx.elegir('Perera', [{ t: 'Ponerlo de canto: «un encargado de la central, que no se identifica»', tag: puede() ? '1 acción' : '🔒', bloq: !puede(), porque: 'No queda tiempo para rehacer.' }, { t: 'Dejar el turno y el apellido' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Quitar el apellido de Perera'); m.fuentes.perera = 'desc'; m.cambios = 'aceptar'; } else m.rojas.push('Perera sin permiso');
      }
      if (m.titular === 'T2') {
        await ctx.decir('DON ELADIO', '¿Y el lanchón? El recibo dice una venta. ¿Quién vio salir el carbón de la central?');
        if (nexo(ctx)) await ctx.narrar('Lo vio Tato, en el muelle. El nexo se sostiene sin el apellido de Perera. Pasa.');
        else { await ctx.narrar('Solo lo dice Perera, que no puede salir. El cuerpo lo dice; el `rigor` lo nota.'); m.rojas.push('T2 sin nexo'); }
        if (!v.contraste) { await ctx.narrar('Las cifras están, pero no se han cruzado en el corcho.'); m.rojas.push('T2 sin contraste'); }
      }
      if (!m.rojas.length && !m.cambios) m.cambios = 'limpia';
      L.rigor(ctx); save();
    },
    rigor(ctx) {
      const v = ctx.vars, m = ctx.C.mesa || {}; if (m.noEscribe) { v.rigor = null; return null; }
      let r = 0; const t = m.titular;
      if (t !== 'T1' && (t !== 'T2' || v.contraste)) r++;                                     // cifras cruzadas, o titular que no las necesita
      if (!identificado(ctx) && !(m.rojas || []).some(x => /sin permiso/.test(x))) r++;      // la fuente protegida
      if (m.cambios === 'aceptar' || !(m.rojas || []).length) r++;                          // revisión aceptada o limpia
      if (t === 'T2' && !nexo(ctx)) r = Math.min(r, 2);                                     // T2 sin nexo: rigor ≤ 2 (guion)
      if (v.d3 === 'sinTato') r = Math.min(r, 2);
      if (culpaSociedad(ctx)) r = Math.min(r, 1);
      v.rigor = r; return r;
    },
    antes: {
      12: async ctx => { ctx.vars.pag12Jugada = true; },
      9: async ctx => { const req = { 'mismo día vendió': P(4), 'ocho por ciento': P(3) }; (K.buscar(ctx.pag, x => x.k === 'nodo') || { ops: [] }).ops.forEach(o => { for (const [k, id] of Object.entries(req)) if ((o.dice || '').includes(k)) o.req = id; }); },
      16: async ctx => { (K.buscar(ctx.pag, x => x.k === 'nodo') || { ops: [] }).ops.forEach(o => { if (/^Tato ha visto/.test(o.dice || '')) o.req = 'C5-P02b'; }); },
      33: async ctx => {
        const m = Mesa.asegurar(ctx), v = ctx.vars, otro = v.turno === 'dia' ? 'noche' : 'dia';
        if (v.turno && !v.turnos[otro]) {
          const k = await ctx.elegir('Antes de la mesa', [{ t: 'Recuperar ' + TURNOS[otro].n + ' ahora: ' + TURNOS[otro].abre, tag: '0,5 · sin corriente al cierre' }, { t: 'No recuperar nada más' }], { cab: 'Recuperar un turno' });
          if (k === 0) await recuperarTurno(ctx, 'V');
        }
        if (!m.deudaCobrada) { (v.deuda || []).forEach(d => Mesa.gastar(d.n, d.m)); m.deudaCobrada = true; save(); }
      }
    },
    despues: {
      7: async ctx => { await frase(ctx, 'R1', 'El contrato dice ocho por ciento. El libro dice quince.'); },
      4: async ctx => { await frase(ctx, 'R5', 'Nosotras amasamos de noche porque usted nos deja sin día.'); },
      37: async ctx => { L.rigor(ctx); await Mesa.imprimir(ctx); }
    },
    duelos: {
      'Adolfo Ruano · «El contrato»': { clave: 'ruano', rival: 'RUANO', gana: 3, max: 5, aulaMax: 3, aulaGana: 2, debilita: true, neutra: 'Eso no está establecido.',
        rondas: (() => {
          const R = { R1: '«El contrato dice ocho por ciento. El libro dice quince.»', R2: '«Usted vende la noche dos veces.»', R3: '«En 1910 también se mojó para cuadrar.»', R4: '«El recibo del vapor es del mismo día, a cuarenta y cinco.»', R5: '«Nosotras amasamos de noche porque usted nos deja sin día.»' };
          const pullas = [['Un contrato es un contrato.', ['R1']], ['La caridad no enciende bombillas.', ['R5']], ['La escasez es de la guerra, no mía.', ['R2']], ['Usted no ha visto un vapor pagar al contado.', ['R4']], ['La central no se queja. ¿Va a quejarse un periódico?', ['R3', 'R1']]];
          return pullas.map(([x, bien], i) => ({ t: 'Asalto ' + (i + 1), rival: { q: 'RUANO', x: '«' + x + '»' },
            ops: Object.keys(R).map(r => ({ ok: bien.includes(r) ? 1 : 0, r, di: { q: 'CLARA', x: R[r] } }))
              .concat([{ ok: 0, insulto: 1, di: { q: 'CLARA', x: '«Usted es un ladrón.»' }, replica: { q: 'DON ELADIO', x: 'Se responde. No se insulta. Y un juez, si acaso, lo pone un juez.' } }]) }));
        })() }
    },
    mesa: {
      presupuesto: ctx => ctx.vars.borrador ? 3.5 : 2.5,
      titulares: [
        { c: 'T1', t: '«¡La Eléctrica nos deja a oscuras!»', nota: 'Falso: culpa a la empresa víctima. El director lo rechaza; si sale, desenlace 2.' },
        { c: 'T2', t: '«La luz que se vende dos veces»', ok: c => has(c, P(3), P(4)), porque: 'Requiere la humedad de la muestra y el recibo de Ruano.', nota: 'Sobrio, sobre el desvío, sin dejar de decir la escasez. Sin el nexo de Tato, `rigor` ≤ 2.' },
        { c: 'T3', t: '«Una ciudad que vivió del carbón se queda sin él»', ok: c => c.tiene(P(1)), porque: 'Requiere la luz solo de noche.', nota: 'De contexto. No señala a Ruano.' },
        { c: 'T4', t: '«Las que amasan de noche»', ok: c => c.tiene(P(6)) || c.tiene('C5-P06b'), porque: 'Requiere las trabajadoras del horno o la comunicación de la Junta Local.', nota: 'Centrado en las personas y en la excepción (seis horas seguidas).' }
      ],
      soloDisponibles: false,
      noEscribir: () => true,
      notaNoEscribir: 'Sin plana de este tema: el cajón.',
      ayudaE2: 'Sin acusar a la Sociedad. Sin nombres protegidos. El art. 1, si se cita, dice **seis horas consecutivas entre las ocho de la noche y las cinco de la mañana**, no un veto de toda la noche.',
      entradillas: ctx => [
        { c: 'L1', t: 'El desvío: «El mismo día en que el agente que abastece a la central eléctrica le entregaba carbón con un 15 % de humedad —el contrato admite un 8 %— a 28 pesetas la tonelada, vendía carbón a un vapor a 45. La luz, mientras, solo llega de noche.»', ok: c => has(c, P(3), P(4)), porque: 'Requiere la humedad de la muestra y el recibo de Ruano.' },
        { c: 'L2', t: 'La escasez: «Desde septiembre, la ciudad solo tiene luz eléctrica de noche: no hay carbón bastante. De día, el fluido llega tarde y a tirones a los talleres.»', ok: c => c.tiene(P(1)), porque: 'Requiere la luz solo de noche.' },
        { c: 'L3', t: 'El horno: «En los hornos de Las Palmas se amasa de noche porque de día no hay luz. El 17 de septiembre, la Junta Local pidió una excepción a la regla de las seis horas seguidas de descanso nocturno.»', ok: c => c.tiene(P(6)) || c.tiene('C5-P06b'), porque: 'Requiere las trabajadoras del horno o la comunicación de la Junta Local.' },
        { c: 'L4', t: 'La culpa fácil: «La Sociedad de Electricidad deja a la ciudad a oscuras mientras cobra el alumbrado.»', nota: 'Culpa a la Sociedad, que es víctima: el director la para.' }
      ],
      parrafos: [
        { c: 'C1', t: '«La Sociedad de Electricidad solo da corriente de noche, por la escasez de carbón. De día, el fluido llega «tarde» a los talleres: suena el pito de aviso y «pasa una hora ó más y aquél no llega» (*Diario de Las Palmas*, 19 de septiembre).»', ok: c => c.tiene(P(1)), porque: 'Requiere la luz solo de noche.', nota: 'La escasez (Dato).' },
        { c: 'C2', t: '«Un lanchón de carbón destinado a la central salió del muelle a medio cargar, camino de un vapor.»',
          texto: ctx => { const f = (ctx.C.mesa && ctx.C.mesa.fuentes) || {}; if (f.perera === 'nombre') return '«Andrés Perera, encargado de turno en la central, vio entrar un lanchón de carbón y salir medio, camino de un vapor.»'; if (ctx.tiene('C5-P02b')) return '«Un lanchón de carbón destinado a la central salió del muelle a medio cargar, camino de un vapor, según ha visto un cargador del muelle.»'; return '«Un encargado de la central, que no se identifica, asegura que un lanchón destinado a la central salió medio. No ha podido confirmarse con una segunda voz.»'; },
          ok: c => c.tiene(P(2)) || c.tiene('C5-P02b'), porque: 'Requiere el lanchón de Perera o la observación de Tato.', nota: 'El lanchón: el nexo con la luz.' },
        { c: 'C3', t: '«El contrato de la central admite un 8 % de humedad como máximo; una muestra del carbón entregado, pesada y secada, marca un 15 %.»', texto: ctx => ctx.tiene(P(5)) ? '«El contrato de la central admite un 8 % de humedad como máximo; una muestra del carbón entregado, pesada y secada, marca un 15 %. En 1910 se vio el mismo truco.»' : '«El contrato de la central admite un 8 % de humedad como máximo; una muestra del carbón entregado, pesada y secada, marca un 15 %.»', ok: c => c.tiene(P(3)), porque: 'Requiere la humedad de la muestra.', nota: 'La humedad (cifras de ficción).' },
        { c: 'C4', t: '«El mismo día, *Carbones del Istmo* vendió carbón a un vapor a 45 pesetas la tonelada; a la central se lo cobra a 28, por contrato.»', ok: c => c.tiene(P(4)), porque: 'Requiere el recibo de Ruano.', nota: 'Los recibos (cifras de ficción).' },
        { c: 'C5', t: '«En los hornos se amasa de noche, cuando hay corriente. «Amasamos de noche porque de día no hay luz», dicen las trabajadoras de uno de ellos.»', ok: c => c.tiene(P(6)), porque: 'Requiere las trabajadoras del horno.', nota: 'El horno, sin nombres si no los dan.' },
        { c: 'C6', t: '«El 17 de septiembre, la Junta Local planteó al Instituto de Reformas Sociales la situación y pidió la excepción para las panaderías, que deben parar seis horas seguidas entre las ocho de la noche y las cinco de la mañana. El Instituto respondió que, mientras dure la causa, se permita el trabajo nocturno.»', ok: c => c.tiene('C5-P06b'), porque: 'Requiere la comunicación de la Junta Local.', nota: 'La petición del 17/09 (Dato, ZH 258).' },
        { c: 'C8', t: '«Este periódico se imprime cuando hay corriente: de madrugada.»', ok: c => c.tiene(P(7)), porque: 'Requiere la corriente de la imprenta.', nota: 'El taller.' },
        { c: 'C9', t: '«El alumbrado funciona por una concesión municipal de cuarenta años; la Sociedad que lo explota se constituyó en Bruselas en 1899, después de obtenerla.»', ok: c => c.tiene(P(8)), porque: 'Requiere la concesión municipal.', nota: 'La concesión y Bruselas (Dato).' },
        { c: 'C10', t: '«"El contrato no dice la humedad que yo entrego a la reserva", admitió el agente, Adolfo Ruano, ante este periódico.»', ok: c => c.tiene('C5-P09'), porque: 'Requiere lo que dijo Ruano en el duelo (el duelo).', nota: 'El desliz de Ruano.' },
        { c: 'C7', t: '«**Lo que no se ha establecido:** qué parte de la oscuridad se debe al desvío y qué parte a la escasez general, que es real. Y lo que la central no ha denunciado por sí misma.»', oblig: true, nota: 'Obligatorio' }
      ],
      min: 3, max: 6,
      quitarC7: 'Si lo quito, culpo de toda la oscuridad a un agente. Y la escasez es real.',
      fuentes: ctx => {
        const v = ctx.vars;
        return [
          { id: 'perera', f: 'Andrés Perera, encargado de turno · 🎗 Protegido', defecto: v.d3 === 'publicar' ? 'nombre' : 'desc', warn: 1, aviso: v.d3 === 'publicar' ? 'Se decidió publicar el detalle sin permiso.' : v.permisoPerera ? 'Permiso: «Diga el lanchón. No diga mi turno.» Sin apellido ni turno.' : 'Protegido por defecto: «un encargado de la central».', desc: '«un encargado de la central, que no se identifica»', req: P(2) },
          { id: 'tato', f: 'Tato Medina, cargador', defecto: 'desc', aviso: '«No me ponga a mí en lugar de un encargado. Yo cargo.»', desc: '«un cargador del muelle»', req: 'C5-P02b' },
          { id: 'evelyn', f: 'Los recibos de la consignataria', defecto: 'desc', aviso: '«Úselo. No convierta a mi casa en el único papel.»', desc: '«recibos de una consignataria»', req: P(4) },
          { id: 'aleman', f: 'Dr. Gregorio Alemán, la muestra', defecto: 'nombre', aviso: 'Pesa y seca; no jura.', desc: '«un análisis de la muestra»', req: P(3) },
          { id: 'horno', f: 'Mercedes y Candela, el horno', defecto: 'desc', aviso: v.permisoHorno ? 'Mercedes lo ha pensado: sin apellido, o con él, si lo dice ella.' : 'Sin apellido, si no lo piden.', desc: '«las trabajadoras de un horno»', no: v.permisoHorno ? [] : ['nombre'], req: P(6) },
          { id: 'junta', f: 'Comunicación de la Junta Local, 17/09', defecto: 'nombre', aviso: 'Dato público (ZH 258).', desc: '«la Junta Local»', req: 'C5-P06b' },
          { id: 'ruano', f: 'Adolfo Ruano', defecto: 'nombre', aviso: 'Habló en el duelo, ante testigos.', desc: '«el agente»', req: 'C5-P09' }
        ].filter(x => !x.req || ctx.tiene(x.req));
      },
      async e5(it, ctx, hoja) {
        const c7 = L.mesa.parrafos.find(p => p.c === 'C7');
        await hoja(it.t || 'C7, condición previa', 'Mesa de redacción · E5', '<p>' + md(c7.t) + '</p>' + (nexo(ctx) ? '' : '<p class="leyenda">Sin Tato, el nexo del lanchón queda de canto: C7 lo dice.</p>') + '<p class="leyenda">Este párrafo no se puede quitar. La Sociedad de Electricidad es una empresa real: no se le atribuye el fraude.</p><button class="btn" id="quitarC7" type="button">Intentar quitarlo</button>', [{ t: 'Dejarlo, y seguir', id: 'btnE5', fn: () => true }], c => c.querySelector('#quitarC7').addEventListener('click', () => toast('<i>' + L.mesa.quitarC7 + '</i>')));
      },
      plana(ctx) {
        const m = ctx.C.mesa || {}, v = ctx.vars;
        const base = { cabecera: 'EL ISTMO', subcabecera: 'Diario de la mañana · Las Palmas de Gran Canaria · septiembre de 1919', pie: 'Plana de ficción: *El Istmo* es un diario inventado; Ruano, Perera y las cifras 8/15 y 45/28 son de ficción. Firma: ' + (v.firma || 'Juan de La Luz') + '.' };
        if (m.noEscribe) return Object.assign(base, { titular: 'Sin plana de este tema', entradilla: '', parrafos: [{ t: 'Hoy no hay qué pregonar.' }] });
        const td = L.mesa.titulares.find(t => t.c === m.titular), ent = L.mesa.entradillas(ctx).find(e => e.c === m.entradilla);
        const pars = L.mesa.parrafos.filter(p => (m.parrafos || []).includes(p.c));
        const limpia = s => s.replace(/^«|»\.?$/g, '').replace(/\*\*/g, '');
        let cuerpo = pars.filter(p => p.c !== 'C7').map(p => ({ c: p.c, t: limpia(p.texto ? p.texto(ctx) : p.t), roja: p.c === 'C2' && identificado(ctx) }));
        if (sinCorriente(ctx) && cuerpo.length) { const i = cuerpo.length - 1; m.perdido = cuerpo[i].c; cuerpo[i] = { t: 'Aquí iba un párrafo. No entró: a la hora de cierre no había corriente.', hueco: true }; }
        const c7 = pars.find(p => p.c === 'C7'); if (c7) cuerpo.push({ t: limpia(c7.t) + (nexo(ctx) ? '' : ' Sin un segundo testigo, el nexo del lanchón con la central queda de canto.'), c7: true });
        const pl = Object.assign(base, { titular: td ? td.t.replace(/[«»]/g, '') : '', entradilla: ent ? ent.t.replace(/^[^:]+:\s*/, '').replace(/^«|»$/g, '') : '', parrafos: cuerpo });
        pl.sello = v.rigor != null ? 'rigor ' + v.rigor + '/3' : '';
        if (sinCorriente(ctx)) pl.subcabecera += ' · sale más tarde, cuando volvió la corriente';
        if (m.tarde) pl.subcabecera += ' · un día tarde';
        return pl;
      }
    }
  };
  window.RI_LOGICA.c5 = L;
})();
