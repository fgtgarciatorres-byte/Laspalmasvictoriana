/* c4_logica.js · Caso 4 «Ocho horas» (Las Palmas, marzo–octubre de 1919). Reglas del guion v5:
   D1 primera vía (Tato / Clara / sola a la Junta; las otras se recuperan por 0,5 en ⧗A o en la pág. 33), ⧗A (Leandro / Ramón),
   duelo con Lugo (6 asaltos, gana con 4; aula 4 y 3; premio C4-P11), D2 contraste (par P05+P06, da la frase R1),
   ⧗B (borrador / Sindicato), firma de Clara (claraFirmaConNombre), D3 el expediente (nereaRompioRegla), mesa E1–E5 (lanzada
   desde la lógica: el guion trae E2–E5 en prosa), revisión del director (T1 se rechaza y se puede forzar), `rigor`,
   desenlaces first-match (págs. 40–43). Literales: el manifiesto «Al pueblo de Las Palmas» (pág. 1) y la fórmula de la
   patronal citada por Zurita, p. 254 (pág. 5). Las personas reales no hablan: Tato lee el manifiesto; la patronal se copia.
   Entradillas y párrafos C1–C6 y C8–C10 los redacta la mesa del juego siguiendo el guion (marcados en el resumen docente). */
(() => {
  const K = window.RI_COMUN;
  const P = n => 'C4-P' + String(n).padStart(2, '0');
  const has = (ctx, ...ids) => ids.every(i => ctx.tiene(i));
  async function frase(ctx, id, x) { ctx.C.frases[id] = x; Sonido.sfx('frase'); toast('✒ Frase que me guardo', 'pista'); await Escena.mostrar({ html: '<div class="frase">«' + md(x) + '»</div>', htmlTexto: 'Frase: ' + x, clase: 'narr', titulo: 'Frase que me guardo' }); }
  async function ficha(ctx, it) { ctx.darPista(it); Sonido.sfx('sello'); const p = ctx.C.pistas[it.id]; await Escena.mostrar({ html: ctx.htmlFicha(p), texto: '', htmlTexto: 'Pista: ' + p.nombre, clase: 'narr', titulo: 'Pista para el cuaderno' }); }
  const VIAS = { tato: { pags: [7, 11], n: 'Tato', abre: 'la plancha, Batista y Ramón' }, clara: { pags: [10], n: 'Clara', abre: 'la colección y el expediente' }, junta: { pags: [8], n: 'la Junta', abre: 'la nota de Lugo' } };
  const PAG_VIA = { 7: 'tato', 11: 'tato', 10: 'clara', 8: 'junta' };
  const P11 = { k: 'pista', id: 'C4-P11', nombre: 'La nota la pidió don Agustín', meta: ['Testimonio', 'Inventado', 'Reservado'], x: 'No obliga a un titular de ataque personal (el director lo rechaza).' };
  const c1d4 = () => (state.fin && state.fin.c1 && state.fin.c1.d4) || (state.casos && state.casos.c1 && state.casos.c1.vars && state.casos.c1.vars.d4) || null;
  const divisiva = ctx => { const m = ctx.C.mesa || {}; return m.entradilla === 'L4' && !m.rehizoEntradilla; };
  const FONDOS = { 1: 'casa_del_pueblo_1919', 2: 'inspeccion_despacho', 3: 'redaccion_istmo', 4: 'plancha_carboneo_dia', 5: 'junta_despacho', 6: 'plaza_triana', 7: 'sindicato_catolico', 8: 'junta_despacho', 9: 'archivo_lectura', 10: 'inspeccion_despacho', 11: 'plancha_carboneo_dia', 12: 'archivo_lectura', 13: 'archivo_lectura', 14: 'redaccion_istmo', 15: 'redaccion_istmo', 16: 'junta_despacho', 17: 'plancha_carboneo_dia', 18: 'redaccion_istmo', 19: 'redaccion_istmo', 20: 'redaccion_istmo', 21: 'redaccion_istmo', 22: 'redaccion_istmo', 23: 'inspeccion_despacho', 24: 'plancha_carboneo_dia', 25: 'junta_despacho', 26: 'inspeccion_despacho', 27: 'redaccion_istmo', 28: 'taller_istmo', 29: 'plancha_carboneo_dia', 30: 'redaccion_istmo', 31: 'oficina_consignataria', 32: 'redaccion_istmo', 33: 'redaccion_istmo', 34: 'redaccion_istmo', 35: 'redaccion_istmo', 36: 'redaccion_istmo', 37: 'taller_istmo', 38: 'redaccion_istmo', 39: 'plaza_triana', 40: 'junta_despacho', 41: 'sindicato_catolico', 42: 'casa_del_pueblo_1919', 43: 'redaccion_istmo', 44: 'inspeccion_despacho', 45: 'plancha_carboneo_dia' };
  const RAMA_FONDO = { '14A': 'redaccion_istmo', '14B': 'plancha_carboneo_dia', '21A': 'redaccion_istmo', '21B': 'sindicato_catolico' };
  async function jugarPagina(ctx, n) {
    const p = ctx.pagina(n); if (!p) return;
    Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[n]);
    await ctx.narrar('', { titulo: 'Vía recuperada', html: '<b>Pág. ' + n + ' · «' + md(p.t) + '»</b>' });
    await ctx.jugar(p.items); if (L.despues[n]) await L.despues[n](ctx);
    Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[ctx.pag.n]);
  }
  const mesaPaso = (ctx, id, t) => Mesa.eleccion({ k: 'eleccion', id, t }, ctx);
  const L = {
    varsIni: { via: null, vias: {}, agente: null, deuda: [], recuperadas: [], contraste: null, pares: [], parValido: false, d3: null, nereaRompioRegla: false, claraFirmaConNombre: null, permisoBatista: false, borrador: false, t1Forzado: false, firma: null },
    muelle1916: 'plancha_carboneo_dia',
    fondoPorVin: false,
    fondos: FONDOS,
    fondosVin: { '10.2': 'archivo_lectura' },
    pistasFix: { 'C4-P05': { nombre: 'Nota de tráfico de Lugo: 4.976 vapores (el año, en el encabezado, a la vista)', meta: ['Documento', 'Inventado', 'Reservado'] } },
    reloj(ctx) { const m = ctx.C.mesa; if (m && ctx.pag.n >= 33 && ctx.pag.n <= 38) return '⧗ ' + String(m.acciones).replace('.', ',') + ' acciones · antes del cierre'; },
    condTexto: (c, ctx) => K.cond(c, ctx),
    agentePresente(ag, ctx) { if (ag === 'clara') return true; return !!ctx.vars.vias[ag]; },
    vale(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n, m = ctx.C.mesa || {};
      if (it.k === 'vin') {
        const pl = it.plano || '';
        if (n === 10 && /^Variante A/.test(pl)) return c1d4() === 'silencio';
        if (n === 10 && /^Variante B/.test(pl)) return c1d4() === 'publish';
        if (n === 10 && /^Variante C/.test(pl)) return !c1d4();
        if (n === 18 && /^Premio si gana/.test(pl)) return !!(v.duelos && v.duelos.lugo && v.duelos.lugo.gana);
        if (n === 26 && /^Si lo saca/.test(pl)) return v.d3 === 'publicar';
        if (n === 26 && /^Si no/.test(pl)) return v.d3 !== 'publicar';
        if (n === 40 && /^Plano medio · Nerea, si firmó/.test(pl)) return v.d3 === 'publicar';
        if (/^Si se llega a tiempo/.test(pl)) return !m.tarde;
        if (/^Si se llega tarde/.test(pl)) return !!m.tarde;
        if (/^\*?First-match/.test(pl)) return false;
      }
      if ((it.k === 'texto' || it.k === 'acot') && /^Ficha Documento\/Dato\.?$|^Esta página no da pista nueva/.test(it.x || '')) return false;
    },
    textoDecisiones(C) { const v = C.vars, o = [];
      if (v.via) o.push('Primera vía: **' + VIAS[v.via].n + '**' + (v.recuperadas.length ? ' · recuperadas: ' + v.recuperadas.map(x => VIAS[x].n).join(', ') : ''));
      if (v.rama14) o.push('⧗A · **' + ({ A: 'Leandro', B: 'Ramón', R: 'recuperar una vía' })[v.rama14] + '**');
      if (v.duelos && v.duelos.lugo) o.push('Duelo con Lugo: **' + (v.duelos.lugo.gana ? 'ganado' : 'perdido') + '** (' + v.duelos.lugo.aciertos + ' aciertos)');
      if (v.contraste !== null) o.push('Contraste: **' + (v.contraste ? 'contrastado (1913 frente a 1918)' : 'sin contrastar') + '**');
      if (v.rama21) o.push('⧗B · **' + (v.rama21 === 'A' ? 'adelantar el borrador (+1 acción)' : 'Sindicato, segunda conversación') + '**');
      if (v.claraFirmaConNombre !== null) o.push('Firma: **' + (v.claraFirmaConNombre ? 'Clara Ruiz' : 'Juan de La Luz') + '**');
      if (v.d3) o.push('Expediente: **' + ({ publicar: 'publicarlo con la firma de Nerea', ramon: 'que lo cuente Ramón', no: 'no usarlo' })[v.d3] + '** ' + (v.nereaRompioRegla ? '(Nerea rompió su regla)' : '(Nerea sostuvo su regla)') + '');
      if (C.mesa && (C.mesa.titular || C.mesa.noEscribe)) o.push('Titular: **' + (C.mesa.noEscribe ? 'No escribir hoy' : C.mesa.titular + (v.t1Forzado ? ' (forzado)' : '')) + '**' + (v.rigor != null ? ' · rigor ' + v.rigor : ''));
      return o; },
    saltar(n, ctx) {
      const v = ctx.vars;
      if (PAG_VIA[n] && v.via && !v.vias[PAG_VIA[n]]) return true;
      if (n === 29) return !(v.d3 === 'ramon' || (ctx.tiene(P(8)) && !state.aula));
      if (n >= 40 && n <= 43) return n !== v.desenlace;
    },
    siguiente(n, ctx) { if (n === 39) return L.desenlace(ctx); if (n >= 40 && n <= 43) return 44; },
    desenlace(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; const t = m.noEscribe ? null : m.titular; let d;
      if (!m.noEscribe && ((t === 'T1') || divisiva(ctx))) d = 41; // 1. T1 forzado o gacetilla divisiva
      else if (t === 'T2') d = 40;                                  // 2. T2
      else if (t === 'T3' || t === 'T4') d = 42;                   // 3. T3 o T4
      else d = 43;                                                  // 4. cajón / no escribir
      v.desenlace = d; return d; },
    resumenFin(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; return { d: v.desenlace, titulo: (ctx.pagina(v.desenlace) || {}).t, rigor: v.rigor, titular: m.noEscribe ? 'No escribir hoy' : m.titular, tarde: !!m.tarde, via: v.via, contraste: v.contraste, d3: v.d3, claraFirmaConNombre: v.claraFirmaConNombre, nereaRompioRegla: v.nereaRompioRegla }; },
    decision: {
      async D2(it, ctx) {
        const v = ctx.vars;
        for (let vuelta = 0; vuelta < 10; vuelta++) {
          const fichas = Object.values(ctx.C.pistas);
          const par = await Cuaderno.tablero({ titulo: 'El tablero', ayuda: 'Pon juntas dos fichas que digan lo mismo, o que se desmientan. ' + (v.parValido ? '✅ Ya hay un par válido.' : 'Aún no hay par válido.') + ' Deja el corcho cuando termines.', fichas });
          if (!par) break;
          const [a, b] = par, valido = [a, b].includes(P(5)) && [a, b].includes(P(6));
          if (!v.pares.some(p => (p.a === a && p.b === b) || (p.a === b && p.b === a))) v.pares.push({ a, b, tipo: valido ? 'valido' : 'flojo', texto: valido ? '1913 frente a 1918' : 'este par no sostiene esa afirmación' });
          if (valido && !v.parValido) { v.parValido = true; await ctx.narrar('«Un dato de un año no sirve para razonar sobre otro.»', { titulo: 'El tablero' }); await ctx.decir('CLARA', 'El truco es el año.'); await ctx.decir('NEREA', 'Los números no, pero los años sí.'); await frase(ctx, 'R1', 'Los números no, pero los años sí.'); }
          else if (!valido) await ctx.narrar('«Este par no sostiene esa afirmación.»', { titulo: 'El tablero' });
        }
        const k = await ctx.elegir('<b>Decisión · Contrastar</b>', [{ t: 'Contrastar', bloq: !v.parValido, porque: 'Hace falta el par válido: las cifras de 1913 y las de 1918.', tag: v.parValido ? '' : '🔒' }, { t: 'No contrastar' }], { cab: 'Decisión' });
        v.contraste = k === 0; v.D2 = v.contraste ? 'contrastar' : 'no';
      },
      async D3(it, ctx) {
        const v = ctx.vars;
        const k = await ctx.elegir('<b>Decisión · El expediente</b>', [
          { t: 'Publicarlo con la firma de Nerea', bloq: !ctx.tiene(P(7)), porque: 'Hace falta el expediente del *Meridian*.', tag: ctx.tiene(P(7)) ? 'una prueba de 1910' : '🔒' },
          { t: 'Pedir a Ramón que lo cuente él', bloq: !ctx.tiene(P(8)), porque: 'Hace falta haber oído a Ramón.', tag: ctx.tiene(P(8)) ? 'segunda vía pública' : '🔒' },
          { t: 'No usarlo' }], { cab: 'Decisión' });
        v.d3 = ['publicar', 'ramon', 'no'][k]; v.nereaRompioRegla = k === 0; v.D3 = v.d3;
        if (k === 0) await ctx.narrar('Si estaba en el cajón, Nerea teme por el puesto. El artículo gana una prueba de 1910.');
        if (k === 1) await ctx.narrar('Segunda vía pública, si Ramón acepta. La regla de Nerea se sostiene.');
        if (k === 2) await ctx.narrar('El artículo se apoya en la nota de 1913, en el contraste con 1918' + (ctx.tiene(P(8)) ? ' y en lo que dijo Ramón.' : '.'));
        await ctx.nota('Variable de saga: nereaRompioRegla = ' + (v.nereaRompioRegla ? 'sí' : 'no') + ' (el caso 6 lo recoge).', 'saga');
      }
    },
    intercept(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n;
      if (it.k === 'eleccion' && !it.t) return () => Mesa.eleccion(Object.assign({}, it, { t: ({ E1: 'El titular', E2: 'La entradilla', E3: 'El cuerpo', E4: 'Las fuentes', E5: 'C7, condición previa' })[it.id] || it.id }), ctx);
      /* pág. 1: el manifiesto, literal; la frase de Tato se guarda con el número que le da el duelo (R3) */
      if ((it.k === 'narr' || it.k === 'nota' || it.k === 'acot') && n === 1 && /^Se oye el arranque literal/.test(it.x || '')) return async () => {
        await ctx.decir('TATO', '«Urge, pues, poner remedio sin dilación ni espera; proporcionar trabajo por todos los medios que estén a la mano; abaratar a todo trance las subsistencias y dar de comer a tantas familias que viven en la miseria.»');
        await ctx.decir('TATO', 'Sigue. Lo leo entero, no solo la primera línea.');
        await ctx.narrar('Manifiesto «Al pueblo de Las Palmas», fechado el 12/03/1919 y publicado en *La Provincia* el 14/03/1919, p. 1.', { titulo: 'Documento real' });
        await ctx.nota(it.x, 'del guion');
      };
      if (it.k === 'frase' && n === 1) return () => frase(ctx, 'R3', it.x);
      if (it.k === 'frase' && n === 8 && it.id === 'R1') return async () => {}; // «solo después de D2»
      if (it.k === 'pista' && n === 10 && it.id === P(7)) return async () => {};   // la da la variante A/B (después)
      if ((it.k === 'narr' || it.k === 'nota' || it.k === 'texto') && n === 43 && /^Ño BARTOLO:/.test(it.x || '')) return () => ctx.decir('ÑO BARTOLO', it.x.replace(/^Ño BARTOLO:\s*/, ''));
      if (it.k === 'vin' && n === 6 && /DECISIÓN D1/.test(it.plano || '')) return async () => {
        const ops = [{ t: 'Tato: la plancha, Batista y Ramón', tag: 'Batista y Ramón' }, { t: 'Clara: la colección y, si salió en 1910, el expediente', tag: 'el expediente' }, { t: 'Sola, hacia la Junta: la nota de Lugo', tag: 'la nota de Lugo · sin ella no hay contraste' }];
        const k = await ctx.elegir('<b>Decisión · primera vía</b><br><small>Se elige una. Las no elegidas se recuperan más tarde a coste 0,5.</small>', ops, { cab: 'Decisión' });
        v.via = ['tato', 'clara', 'junta'][k]; v.vias = { [v.via]: true }; v.agente = v.via; v.D1 = v.via; ctx.C.decisiones.D1 = ops[k].t; save();
      };
      if (it.k === 'rama' && (n === 14 || n === 21) && !v['rama' + n]) return async () => {
        const ramas = ctx.pag.items.filter(x => x.k === 'rama');
        let key, via = null;
        if (state.aula) {
          if (n === 21) key = 'A'; else if (!ctx.tiene(P(8))) key = 'B'; else if (!ctx.tiene(P(5)) && !v.vias.junta) { key = 'R'; via = 'junta'; } else key = 'A';
          await ctx.nota('Ruta de aula: ' + (n === 21 ? 'se adelanta el borrador.' : key === 'B' ? 'Ramón, porque falta C4-P08.' : key === 'R' ? 'se recupera la Junta, porque falta C4-P05.' : 'Leandro.'));
        } else {
          const ops = ramas.map(r => ({ t: r.t, tag: n === 21 && r.key === 'A' ? '+1 acción' : n === 14 && r.key === 'B' && v.via !== 'tato' ? '0,5 en el cierre' : '', key: r.key }));
          if (n === 14) Object.keys(VIAS).filter(x => !v.vias[x]).forEach(x => ops.push({ t: 'Recuperar la vía de ' + VIAS[x].n + ': ' + VIAS[x].abre, tag: '0,5 en el cierre', key: 'R', via: x }));
          const k = await ctx.elegir('<b>Franja libre ' + (n === 14 ? '⧗A' : '⧗B') + '</b> · Se elige una escena; la otra se pierde.', ops, { cab: 'Franja libre' });
          key = ops[k].key; via = ops[k].via;
        }
        v['rama' + n] = key;
        if (n === 21 && key === 'A') { v.borrador = true; toast('+1 acción en el presupuesto del cierre'); }
        if (n === 21 && key === 'B') v.permisoBatista = true;
        if (n === 14 && key === 'B' && v.via !== 'tato') v.deuda.push({ n: 0.5, m: 'Ramón, segunda vía (⧗A)' });
        save();
        if (key === 'R') { v.vias[via] = true; v.recuperadas.push(via); v.deuda.push({ n: 0.5, m: 'Recuperar la vía de ' + VIAS[via].n + ' (⧗A)' }); save(); for (const p of VIAS[via].pags) await jugarPagina(ctx, p); }
        else { if (RAMA_FONDO[n + key]) ctx.ponerFondo(RAMA_FONDO[n + key]); for (const r of ramas) if (r.key === key) await ctx.jugar(r.items); if (n === 14 && key === 'B' && !ctx.C.frases.R4) await frase(ctx, 'R4', 'De noche no se ve el agua.'); }
        v['rama' + n + 'Hecha'] = true;
      };
      if (it.k === 'rama' && (n === 14 || n === 21) && v['rama' + n]) return async () => {};
      if (it.k === 'vin' && n === 14 && /^\[PISTA C4-P08/.test(it.plano || '')) return async () => { if (!ctx.tiene(P(8))) await ficha(ctx, ctx.G.pistas[P(8)]); };
      if (it.k === 'vin' && n === 18 && /^Pullas/.test(it.plano || '')) return () => Duelo.jugar({ t: 'Isidro Lugo · «Los números»', sec: [] }, ctx);
      if (it.k === 'vin' && n === 18 && /^Réplicas/.test(it.plano || '')) return async () => {};
      if (it.k === 'pistaref' && it.id === 'C4-P11') return async () => { if (!ctx.tiene('C4-P11')) await ficha(ctx, P11); };
      if (it.k === 'decision' && n === 22) return () => L.firma(ctx);
      /* la mesa: el guion trae E2–E5 en prosa; se lanzan aquí */
      if (it.k === 'vin' && n === 34 && /^Clara tacha y escribe/.test(it.plano || '')) return async () => {
        const m = ctx.C.mesa || {}; if (m.noEscribe) return; const nt = (it.items || []).find(x => x.k === 'nota' && new RegExp('^' + m.titular + '\\b').test(x.x || ''));
        if (nt) await ctx.decir('CLARA', nt.x.replace(/^T\d\s*—\s*/, '').replace(/^\*|\*$/g, ''), { pens: true });
      };
      if (it.k === 'vin' && n === 34 && /^Si se elige T1/.test(it.plano || '')) return async () => {};
      if (it.k === 'vin' && n === 34 && /E2 · Entradilla/.test(it.plano || '')) return () => mesaPaso(ctx, 'E2', 'La entradilla');
      if (it.k === 'vin' && n === 35 && /^\*?\*?E3:/.test(it.plano || '')) return () => mesaPaso(ctx, 'E3', 'El cuerpo');
      if (it.k === 'vin' && n === 35 && /^\*?\*?E4:/.test(it.plano || '')) return () => mesaPaso(ctx, 'E4', 'Las fuentes');
      if (it.k === 'vin' && n === 35 && /^Advertencia/.test(it.plano || '')) return () => ctx.narrar(it.plano.replace(/\*/g, ''), { titulo: 'Mesa de redacción' });
      if (it.k === 'vin' && n === 35 && /E5 · C7/.test(it.plano || '')) return () => mesaPaso(ctx, 'E5', 'C7, condición previa');
      if (it.k === 'vin' && n === 35 && /^Clara: «Ya está/.test(it.plano || '')) return () => ctx.decir('CLARA', 'Ya está. Ahora, el que manda.');
      if (it.k === 'vin' && n === 36 && /^T1 se rechaza/.test(it.plano || '')) return () => L.revision(ctx);
      return null;
    },
    async firma(ctx) {
      const v = ctx.vars;
      const k = await ctx.elegir('<b>Firma de Clara</b> <small>(se confirma en la mesa)</small>', [{ t: 'Firmar Clara Ruiz', tag: 'riesgo: una denuncia' }, { t: 'Seguir como *Juan de La Luz*' }], { cab: 'Decisión' });
      v.claraFirmaConNombre = k === 0; v.firma = k === 0 ? 'Clara Ruiz' : 'Juan de La Luz'; ctx.C.decisiones.firma = v.firma;
      if (k === 0) await ctx.narrar('El riesgo es una denuncia, o que recojan la edición.'); else await ctx.narrar('El seudónimo no es un escondite (Cirilo ya lo dijo); es un estilo. En el caso 6 podrá firmar, si quiere.');
      await ctx.nota('Variable de saga: claraFirmaConNombre = ' + (k === 0 ? 'sí' : 'no') + '.', 'saga'); save();
    },
    async revision(ctx) {
      const v = ctx.vars, m = Mesa.asegurar(ctx); if (m.noEscribe) return;
      if (!m.revisado) Mesa.gastar(1, 'Revisión del director'); m.revisado = true; m.rojas = [];
      const puede = () => m.acciones >= 1;
      if (m.titular === 'T1') {
        await ctx.decir('DON ELADIO', 'Eso no sale, Ruiz. Es falso, y parte el puerto.');
        const okT = c => (L.mesa.titulares.find(t => t.c === c).ok || (() => true))(ctx);
        const ops = [{ t: 'Pasar a T2', tag: '1 acción', bloq: !okT('T2') || !puede(), porque: !okT('T2') ? 'Ese titular pide la nota de tráfico de Lugo y la estadística de 1918.' : 'No queda tiempo.', c: 'T2' }, { t: 'Pasar a T4', tag: '1 acción', bloq: !okT('T4') || !puede(), porque: !okT('T4') ? 'Ese titular pide la alegación del Sindicato Católico y el manifiesto de Tato.' : 'No queda tiempo.', c: 'T4' }, { t: 'Forzar T1', tag: 'la plana lo imprime' }];
        const k = await ctx.elegir('El titular', ops, { cab: 'Revisión del director' });
        if (ops[k].c) { Mesa.gastar(1, 'Rehacer el titular'); m.titular = ops[k].c; m.rehecho = true; m.cambios = 'aceptar'; } else { v.t1Forzado = true; m.rojas.push('T1 forzado'); }
      }
      if (m.entradilla === 'L4') {
        await ctx.decir('DON ELADIO', 'Esa entradilla llama traidores a unos obreros. Aquí no se insulta, Ruiz.');
        const k = await ctx.elegir('La entradilla', [{ t: 'Rehacer la entradilla', tag: puede() ? '1 acción' : '🔒', bloq: !puede(), porque: 'No queda tiempo para rehacer.' }, { t: 'Mantenerla' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Rehacer la entradilla'); m.rehizoEntradilla = true; m.entradilla = null; await mesaPaso(ctx, 'E2', 'La entradilla'); if (m.entradilla !== 'L4') m.rehizoEntradilla = true; else m.rehizoEntradilla = false; m.cambios = 'aceptar'; }
        else m.rojas.push('Gacetilla divisiva');
      }
      if (m.titular === 'T2') {
        await ctx.decir('DON ELADIO', 'Las dos cifras, ¿con su año cada una?');
        if (v.contraste) await ctx.narrar('1913: 4.976 vapores. 1918: 445. Cada cifra con su año. Pasa.'); else { await ctx.narrar('Las dos cifras están, pero no se han contrastado en el tablero.'); m.rojas.push('T2 sin contraste'); }
      }
      if (v.d3 === 'publicar') { await ctx.decir('DON ELADIO', 'Si Nerea firma el expediente del cajón, ¿lo sostiene su cargo?'); await ctx.narrar('No lo prohíbe.'); }
      if (m.fuentes && m.fuentes.rivero === 'nombre') {
        await ctx.decir('DOÑA ROSARIO', 'Si firma con su nombre, Ruiz, esto también lo lee quien denuncia. ¿Cuántas bocas dicen lo de don Agustín?');
        const k = await ctx.elegir('Don Agustín Rivero', [{ t: 'Quitar el nombre: «una fuente de la Junta»', tag: puede() ? '1 acción' : '🔒', bloq: !puede(), porque: 'No queda tiempo para rehacer.' }, { t: 'Dejarlo así' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Rehacer'); m.fuentes.rivero = 'desc'; m.cambios = 'aceptar'; } else m.rojas.push('Rivero con una sola fuente');
      }
      if (m.fuentes && m.fuentes.batista === 'nombre' && !v.permisoBatista) m.rojas.push('Batista sin permiso');
      if (!m.rojas.length && !m.cambios) m.cambios = 'limpia';
      L.rigor(ctx); save();
    },
    rigor(ctx) {
      const v = ctx.vars, m = ctx.C.mesa || {}; if (m.noEscribe) { v.rigor = null; return null; }
      let r = 0; const t = m.titular;
      if (t !== 'T1' && (v.contraste || t !== 'T2')) r++;                                                      // contraste o atribución
      if (!(m.rojas || []).some(x => /sin permiso|una sola fuente/.test(x))) r++;                              // consentimientos y fuentes
      if (m.cambios === 'aceptar' || !(m.rojas || []).length) r++;                                            // revisión aceptada o limpia
      if (t === 'T1' || divisiva(ctx)) r = Math.min(r, 1);
      v.rigor = r; return r;
    },
    antes: {
      25: async ctx => { // segunda vía de C4-P11 (nodo de Lugo, «▸ si hay C4-P11 o para la segunda vía»)
        const w = xs => (xs || []).forEach(x => { if (x.k === 'nodo') (x.ops || []).forEach(o => { if (/La pidió don Agustín/.test(o.dice || '') && !(o.items || []).some(y => y.k === 'pistaref')) o.items = (o.items || []).concat([{ k: 'pistaref', id: 'C4-P11' }]); }); w(x.items); });
        w(ctx.pag.items);
      },
      33: async ctx => { const m = Mesa.asegurar(ctx), v = ctx.vars;
        if (!m.deudaCobrada) { (v.deuda || []).forEach(d => Mesa.gastar(d.n, d.m)); if (v.d3 === 'ramon') Mesa.gastar(0.5, 'Consentimiento de Ramón'); if (v.d3 === 'publicar') Mesa.gastar(0.5, 'Sacar el expediente'); m.deudaCobrada = true; save(); } }
    },
    despues: {
      9: async ctx => { if (ctx.C.frases.R5) return; await ctx.decir('CLARA', 'Cuatrocientos cuarenta y cinco no son cuatro mil novecientos setenta y seis.', { pens: true }); await frase(ctx, 'R5', 'Cuatrocientos cuarenta y cinco no son cuatro mil novecientos setenta y seis.'); },
      10: async ctx => { const d = c1d4(); if (!d) return; await ficha(ctx, { id: P(7), nombre: 'Expediente del Meridian (1910)', meta: ['Documento', 'Inventado', d === 'publish' ? 'Público' : 'Reservado'], x: d === 'publish' ? 'Salió en *El Istmo* en 1910: ahora se puede citar.' : 'Guardado en el cajón de la Inspección en 1910.' }); },
      11: async ctx => { if (ctx.C.frases.R4) return; await frase(ctx, 'R4', 'De noche no se ve el agua.'); },
      12: async ctx => { if (ctx.C.frases.R6 || !ctx.tiene(P(10))) return; await ctx.decir('NEREA', 'Una Junta también elige qué año citar.', { pens: true }); await frase(ctx, 'R6', 'Una Junta también elige qué año citar.'); },
      27: async ctx => { ctx.vars.permisoBatista = true; },
      33: async ctx => {
        const v = ctx.vars;
        for (let i = 0; i < 3; i++) {
          const faltan = Object.keys(VIAS).filter(x => !v.vias[x]); if (!faltan.length) break;
          const ops = faltan.map(x => ({ t: 'Recuperar la vía de ' + VIAS[x].n + ': ' + VIAS[x].abre, tag: '0,5 acciones', via: x })).concat([{ t: 'No recuperar nada más' }]);
          const k = await ctx.elegir('Antes de la mesa', ops, { cab: 'Recuperar una vía' });
          if (!ops[k].via) break;
          const x = ops[k].via; v.vias[x] = true; v.recuperadas.push(x); Mesa.gastar(0.5, 'Recuperar la vía de ' + VIAS[x].n); save();
          for (const p of VIAS[x].pags) await jugarPagina(ctx, p);
        }
      },
      37: async ctx => { L.rigor(ctx); await Mesa.imprimir(ctx); }
    },
    duelos: {
      'Isidro Lugo · «Los números»': { clave: 'lugo', rival: 'LUGO', gana: 4, max: 6, aulaMax: 4, aulaGana: 3, debilita: true, neutra: 'Eso no está establecido.',
        rondas: (() => {
          const R = { R1: '«Los números no, pero los años sí.»', R2: '«La noche se paga más porque cuesta más.»', R3: '«Leímos el manifiesto entero, no solo la primera línea.»', R4: '«De noche no se ve el agua.»', R5: '«Cuatrocientos cuarenta y cinco no son cuatro mil novecientos setenta y seis.»', R6: '«Una Junta también elige qué año citar.»' };
          const pullas = [['Los números no tienen ideología.', ['R1', 'R5']], ['Usted confunde el corazón con la estadística.', ['R5']], ['Los puertos rivales no esperan a que acabemos de ser justos.', ['R4']], ['Yo no miento: cito.', ['R6']], ['El carboneo no es un despacho de ocho horas.', ['R2']], ['La Junta pide facilidades, no un sermón.', ['R3']]];
          return pullas.map(([x, bien], i) => ({ t: 'Asalto ' + (i + 1), rival: { q: 'LUGO', x: '«' + x + '»' },
            ops: Object.keys(R).map(r => ({ ok: bien.includes(r) ? 1 : 0, r, di: { q: 'CLARA', x: R[r] } }))
              .concat([{ ok: 0, insulto: 1, di: { q: 'CLARA', x: '«Usted es un mentiroso.»' }, replica: { q: 'DON ELADIO', x: 'Se responde. No se insulta.' } }]) }));
        })() }
    },
    mesa: {
      presupuesto: ctx => ctx.vars.borrador ? 3.5 : 2.5,
      titulares: [
        { c: 'T1', t: '«Los católicos traicionan las ocho horas»', nota: 'Falso y divisivo: el director lo rechaza.' },
        { c: 'T2', t: '«Una nota patronal usa las cifras de 1913 para pedir la excepción»', ok: c => has(c, P(5), P(6)), porque: 'Requiere la nota de tráfico de Lugo y la estadística de 1918.', nota: 'Sobrio. No afirma que la Junta exceptúe ni que supiera el año.' },
        { c: 'T3', t: '«Ocho horas para todos menos para los que cargan el carbón»', ok: c => (c.tiene(P(1)) || c.tiene(P(2))) && (c.tiene(P(8)) || c.tiene(P(3))), porque: 'Requiere el manifiesto de Tato o el Real Decreto de ocho horas, y un ángulo humano (el testimonio de Ramón o la alegación del Sindicato Católico).', nota: 'Centrado en las personas.' },
        { c: 'T4', t: '«Dos sindicatos, una misma noche»', ok: c => has(c, P(3), P(1)), porque: 'Requiere la alegación del Sindicato Católico y el testimonio de Tato (el manifiesto de Tato).', nota: 'Explicativo.' }
      ],
      soloDisponibles: false,
      noEscribir: () => true,
      notaNoEscribir: 'Sin plana de este tema: el cajón.',
      ayudaE2: 'Sin citar de más el manifiesto. Sin diálogo de personas reales. Sin la palabra «traición».',
      entradillas: ctx => [
        { c: 'L1', t: 'La nota: «Una nota de tráfico que consta en el expediente de la Junta Local de Reformas Sociales cita 4.976 vapores para pedir que el carboneo quede fuera de la jornada de ocho horas. La cifra es de 1913; en 1918 entraron 445.»', ok: c => has(c, P(5), P(6)), porque: 'Requiere la nota de tráfico de Lugo y la estadística de 1918.' },
        { c: 'L2', t: 'Las personas: «Desde el 1 de octubre la jornada máxima es de ocho horas; en el muelle de La Luz, los hombres que cargan carbón de noche todavía no saben si la ley va con ellos.»', ok: c => (c.tiene(P(1)) || c.tiene(P(2))) && (c.tiene(P(8)) || c.tiene(P(3))), porque: 'Requiere el manifiesto de Tato o el Real Decreto de ocho horas, y el testimonio de Ramón o la alegación del Sindicato Católico.' },
        { c: 'L3', t: 'Los dos sindicatos: «La Sociedad de Cargadores pide menos horas; el Sindicato Católico, que la noche se siga pagando más. Dos razones obreras ante la misma excepción.»', ok: c => c.tiene(P(3)), porque: 'Requiere la alegación del Sindicato Católico.' },
        { c: 'L4', t: 'La gacetilla: «Mientras los cargadores piden las ocho horas, el Sindicato Católico traiciona a sus compañeros pidiendo la excepción.»', nota: 'Usa la palabra «traición»: gacetilla divisiva.' }
      ],
      parrafos: [
        { c: 'C1', t: '«"Ciudadanos: La situación del Puerto de la Luz es insoportable." Así empieza el manifiesto *Al pueblo de Las Palmas*, fechado el 12 de marzo y publicado el 14 en *La Provincia*.»', ok: c => c.tiene(P(1)), porque: 'Requiere el manifiesto de Tato.', nota: 'El manifiesto: el arranque documentado, nada más.' },
        { c: 'C2', t: '«Un Real Decreto de 3 de abril fija la jornada máxima de ocho horas desde el 1 de octubre.»', ok: c => c.tiene(P(2)), porque: 'Requiere el Real Decreto de ocho horas.', nota: 'El decreto.' },
        { c: 'C3', t: '«El Sindicato Católico alega que la noche se paga más y que los turnos discriminarían a unos cargadores frente a otros.»', texto: ctx => ctx.vars.permisoBatista && ctx.C.mesa && ctx.C.mesa.fuentes && ctx.C.mesa.fuentes.batista === 'nombre' ? '«"La noche se paga más porque cuesta más", explica Nicolás Batista, cargador del Sindicato Católico, que pide el jornal de la noche entero.»' : '«El Sindicato Católico alega que la noche se paga más y que los turnos discriminarían a unos cargadores frente a otros.»', ok: c => c.tiene(P(3)), porque: 'Requiere la alegación del Sindicato Católico.', nota: 'La alegación católica, sin burla.' },
        { c: 'C4', t: '«Los propietarios de varaderos, talleres y depósitos de carbón del puerto escribieron que "a los buques hay que darles facilidades y no ponerle condiciones".»', ok: c => c.tiene(P(4)), porque: 'Requiere el escrito de la patronal.', nota: 'La patronal: la fórmula literal (Zurita, p. 254).' },
        { c: 'C5', t: '«La nota de tráfico que acompaña la petición cita 4.976 vapores. Esa cifra es de 1913. En 1918 entraron 445. Las dos son verdaderas; el año, en la nota, va en letra pequeña.»', ok: c => has(c, P(5), P(6)), porque: 'Requiere la nota de tráfico de Lugo y la estadística de 1918.', nota: 'La nota y el año.' },
        { c: 'C6', t: '«"De noche no se ve el agua", dice un capataz que carga en la bahía desde hace años.»', texto: ctx => ({ publicar: '«Un expediente de la Inspección de 1910, el del *Meridian*, que hoy firma Nerea Quintero, muestra que el carboneo de noche ya se sabía peligroso.»', ramon: '«"De noche no se ve el agua. Y en 1910 ya lo sabíamos", cuenta Ramón Cabrera, capataz del muelle.»' })[ctx.vars.d3] || '«"De noche no se ve el agua", dice un capataz que carga en la bahía desde hace años.»', ok: c => c.tiene(P(8)) || (c.vars.d3 === 'publicar' && c.tiene(P(7))), porque: 'Requiere el testimonio de Ramón (o el expediente, si se publica).', nota: 'El *Meridian* o Ramón.' },
        { c: 'C8', t: '«El 9 de septiembre, el Inspector Provincial escribió al alcalde para asesorar a la Junta Local.»', ok: c => c.tiene(P(9)), porque: 'Requiere la carta del Inspector.', nota: 'La carta-ficha.' },
        { c: 'C9', t: '«Cuando se crearon las Juntas Locales hubo quien temió que estuvieran "dominadas por la burguesía local y comerciante". Es contexto, no una sentencia sobre esta Junta.»', ok: c => c.tiene(P(10)), porque: 'Requiere el temor sobre las Juntas.', nota: 'El temor sobre las Juntas: contexto, no sentencia.' },
        { c: 'C10', t: '«Una fuente de la Junta asegura que la nota se pidió desde fuera de la Junta. No se ha podido confirmar con una segunda voz.»', texto: ctx => ctx.C.mesa && ctx.C.mesa.fuentes && ctx.C.mesa.fuentes.rivero === 'nombre' ? '«La nota la pidió don Agustín Rivero, según un vocal de la Junta.»' : '«Una fuente de la Junta asegura que la nota se pidió desde fuera de la Junta. No se ha podido confirmar con una segunda voz.»', ok: c => c.tiene('C4-P11'), porque: 'Requiere el testimonio de Rivero.', nota: 'Rivero, con prudencia.' },
        { c: 'C7', t: '«**Lo que no se ha establecido:** si la Junta sabía que las cifras eran de 1913, o solo las aceptó. Y qué decidirá el Gobierno sobre la excepción, que todavía no ha llegado.»', oblig: true, nota: 'Obligatorio' }
      ],
      min: 3, max: 6,
      quitarC7: 'Si lo quito, esto deja de ser un periódico y pasa a ser la columna de Falcón.',
      fuentes: ctx => [
        { id: 'tato', f: 'Tato Medina, Sociedad de Cargadores', defecto: 'nombre', aviso: '«A mí me pone, si quiere. Entero, como el manifiesto.»', desc: '«un cargador de la Sociedad»', req: P(1) },
        { id: 'batista', f: 'Nicolás Batista, Sindicato Católico', defecto: 'desc', aviso: ctx.vars.permisoBatista ? 'Con permiso: el jornal de la noche entero; «traición», ni en una nota.' : 'Sin permiso todavía: mejor con descripción.', desc: '«un cargador del Sindicato Católico»', warn: ctx.vars.permisoBatista ? 0 : 1, req: P(3) },
        { id: 'ramon', f: 'Ramón Cabrera, capataz', defecto: ctx.vars.d3 === 'ramon' ? 'nombre' : 'desc', aviso: ctx.vars.d3 === 'ramon' ? 'Habla con su nombre: así se decidió sobre el expediente.' : 'Sin su permiso para el nombre.', desc: '«un capataz del muelle»', no: ctx.vars.d3 === 'ramon' ? [] : ['nombre'], req: P(8) },
        { id: 'lugo', f: 'La nota de Lugo', defecto: 'desc', aviso: 'Reservado: se cita la nota y el año.', desc: '«una nota de tráfico del expediente»', req: P(5) },
        { id: 'estadistica', f: 'Estadística de 1918', defecto: 'nombre', aviso: 'Dato público.', desc: '«la estadística del puerto»', req: P(6) },
        { id: 'expediente', f: 'Expediente del *Meridian*', defecto: ctx.vars.d3 === 'publicar' ? 'nombre' : 'sin', aviso: ctx.vars.d3 === 'publicar' ? 'Lo firma Nerea: así se decidió sobre el expediente.' : 'No se usa.', desc: '«un expediente de 1910»', req: P(7) },
        { id: 'rivero', f: 'Don Agustín Rivero', defecto: 'sin', warn: 1, aviso: 'Una sola voz: con prudencia.', desc: '«una fuente de la Junta»', req: 'C4-P11' }
      ].filter(x => !x.req || ctx.tiene(x.req)),
      async e5(it, ctx, hoja) {
        const c7 = L.mesa.parrafos.find(p => p.c === 'C7');
        await hoja(it.t || 'C7, condición previa', 'Mesa de redacción · E5', '<p>' + md(c7.t) + '</p><p class="leyenda">Este párrafo no se puede quitar. La Real Orden de excepciones aún no existe: no se adelanta.</p><button class="btn" id="quitarC7" type="button">Intentar quitarlo</button>', [{ t: 'Dejarlo, y seguir', id: 'btnE5', fn: () => true }], c => c.querySelector('#quitarC7').addEventListener('click', () => toast('<i>Si lo quito, esto deja de ser un periódico y pasa a ser la columna de Falcón.</i>')));
      },
      plana(ctx) {
        const m = ctx.C.mesa || {}, v = ctx.vars;
        const base = { cabecera: 'EL ISTMO', subcabecera: 'Diario de la mañana · Las Palmas de Gran Canaria · octubre de 1919', pie: 'Plana de ficción: *El Istmo* es un diario inventado. Firma: ' + (v.claraFirmaConNombre ? 'Clara Ruiz' : 'Juan de La Luz') + '.' };
        if (m.noEscribe) return Object.assign(base, { titular: 'Sin plana de este tema', entradilla: '', parrafos: [{ t: 'Hoy no hay qué pregonar.' }] });
        const td = L.mesa.titulares.find(t => t.c === m.titular), ent = L.mesa.entradillas(ctx).find(e => e.c === m.entradilla);
        const pars = L.mesa.parrafos.filter(p => (m.parrafos || []).includes(p.c));
        const limpia = s => s.replace(/^«|»\.?$/g, '').replace(/\*\*/g, '');
        const cuerpo = pars.filter(p => p.c !== 'C7').map(p => ({ t: limpia(p.texto ? p.texto(ctx) : p.t), roja: (p.c === 'C10' && m.fuentes && m.fuentes.rivero === 'nombre') || (p.c === 'C3' && m.fuentes && m.fuentes.batista === 'nombre' && !v.permisoBatista) }));
        const c7 = pars.find(p => p.c === 'C7'); if (c7) cuerpo.push({ t: limpia(c7.t), c7: true });
        const pl = Object.assign(base, { titular: td ? td.t.replace(/[«»]/g, '') : '', entradilla: ent ? ent.t.replace(/^[^:]+:\s*/, '').replace(/^«|»$/g, '') : '', parrafos: cuerpo });
        pl.sello = v.rigor != null ? 'rigor ' + v.rigor + '/3' : '';
        if (m.tarde) pl.subcabecera += ' · un día tarde';
        return pl;
      }
    }
  };
  window.RI_LOGICA.c4 = L;
})();
