/* c3_logica.js · Caso 3 «El muelle vacío» (Las Palmas, 10 de octubre de 1918). Reglas del guion v5:
   D1 primera vía (Candela / Evelyn / Tato; las otras se recuperan por 0,5 en ⧗A o en la pág. 33), ⧗A (Leandro / cocina),
   duelo con Vega (5 asaltos, gana con 3; aula 3 y 2), D2 contraste en el tablero (par P06+P07; P02 es «de otra isla»),
   ⧗B (borrador / horno), D3 Mercedes, D4 el censor de octubre de 1918, entrega del repeso, mesa E1–E5, revisión, `rigor`,
   desenlaces first-match (págs. 40–43) en el orden estricto de la lista numerada del guion.
   La gripe de 1918 es solo fondo (tarjeta de época); el decomiso del pan se presenta con la prensa de Las Palmas.
   Las entradillas y los párrafos C1–C6, C8 y C9 los redacta la mesa del juego siguiendo la descripción del guion (que solo trae
   literal C7); se marcan en el resumen docente. */
(() => {
  const K = window.RI_COMUN;
  const P = n => 'C3-P' + String(n).padStart(2, '0');
  const has = (ctx, ...ids) => ids.every(i => ctx.tiene(i));
  async function frase(ctx, id, x) { ctx.C.frases[id] = x; Sonido.sfx('frase'); toast('✒ Frase que me guardo', 'pista'); await Escena.mostrar({ html: '<div class="frase">«' + md(x) + '»</div>', htmlTexto: 'Frase: ' + x, clase: 'narr', titulo: 'Frase que me guardo' }); }
  /* vías de D1: páginas que abre cada una */
  const VIAS = { candela: { pags: [7], n: 'Candela', abre: 'las vendedoras y el reparto' }, evelyn: { pags: [14], n: 'Evelyn', abre: 'el conocimiento de embarque' }, tato: { pags: [20], n: 'Tato', abre: 'la obra pública' } };
  const PAG_VIA = { 7: 'candela', 14: 'evelyn', 20: 'tato' };
  const mercedesId = ctx => { const v = ctx.vars, m = ctx.C.mesa || {}; return v.d3 === 'sinpermiso' || !!(m.fuentes && m.fuentes.mercedes === 'nombre'); };
  const otraIslaMal = ctx => { const m = ctx.C.mesa || {}; return (m.parrafos || []).includes('C8') && ctx.tiene(P(2)) && m.selloIsla === false; };
  const FONDOS = { 1: 'mercado_vegueta', 2: 'muelle_vacio_dia', 3: 'redaccion_istmo', 4: 'junta_despacho', 5: 'horno_pequeno', 6: 'mercado_vegueta', 7: 'isleta_esquina', 8: 'archivo_lectura', 9: 'horno_pequeno', 10: 'horno_pequeno_noche', 11: 'archivo_lectura', 12: 'despacho_aleman', 13: 'junta_despacho', 14: 'oficina_consignataria', 15: 'plaza_triana', 16: 'confiteria_triana', 17: 'cocina_economica', 18: 'taller_istmo', 19: 'almacen_harinas', 20: 'obra_publica', 21: 'redaccion_istmo', 22: 'redaccion_istmo', 23: 'almacen_harinas', 24: 'junta_despacho', 25: 'redaccion_istmo', 26: 'redaccion_istmo', 27: 'redaccion_istmo', 28: 'redaccion_istmo', 29: 'oficina_consignataria', 30: 'redaccion_istmo', 31: 'inspeccion_despacho', 32: 'redaccion_istmo', 33: 'redaccion_istmo', 34: 'redaccion_istmo', 35: 'redaccion_istmo', 36: 'redaccion_istmo', 37: 'taller_istmo', 38: 'redaccion_istmo', 39: 'plaza_triana', 40: 'junta_despacho', 41: 'horno_pequeno', 42: 'cocina_economica', 43: 'inspeccion_despacho', 44: 'inspeccion_despacho', 45: 'muelle_vacio_dia' };
  const RAMA_FONDO = { '15A': 'plaza_triana', '15B': 'cocina_economica', '26A': 'redaccion_istmo', '26B': 'horno_pequeno_noche' };
  async function jugarPagina(ctx, n, titulo) {
    const p = ctx.pagina(n); if (!p) return;
    Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[n]);
    await ctx.narrar('', { titulo: titulo || 'Vía recuperada', html: '<b>Pág. ' + n + ' · «' + md(p.t) + '»</b>' });
    await ctx.jugar(p.items);
    Escena.limpiarFiguras(); ctx.ponerFondo(FONDOS[ctx.pag.n]);
  }
  const L = {
    varsIni: { via: null, vias: {}, agente: null, deuda: [], recuperadas: [], contraste: null, pares: [], parValido: false, d3: null, d4: null, entrega: null, borrador: false, consentPend: false, firma: null },
    muelle1916: 'muelle_vacio_dia',
    fondoPorVin: false,
    fondos: FONDOS,
    fondosVin: {},
    pistasFix: {},
    reloj(ctx) { const m = ctx.C.mesa; if (m && ctx.pag.n >= 33 && ctx.pag.n <= 38) return '⧗ ' + String(m.acciones).replace('.', ',') + ' acciones · antes del cierre'; },
    condTexto: (c, ctx) => K.cond(c, ctx),
    agentePresente(ag, ctx) { if (ag === 'clara') return true; return !!ctx.vars.vias[ag]; },
    vale(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n, m = ctx.C.mesa || {};
      if (it.k === 'vin') {
        const pl = it.plano || '';
        if (/^Evelyn, si está/.test(pl)) return !!v.vias.evelyn;
        if (/^Plano medio · el cierre, si Clara gana/.test(pl)) return !!(v.duelos && v.duelos.vega && v.duelos.vega.gana);
        if (/^Si se presenta C3-P07/.test(pl)) return ctx.tiene(P(7));
        if (/^Si se pide permiso/.test(pl)) return false; // la respuesta de Mercedes se juega dentro de D3
        if (/^Don Eladio, si no se le ha oído/.test(pl)) return false; // ya se le oyó en la pág. 25
        if (/^Si se llega a tiempo/.test(pl)) return !m.tarde;
        if (/^Si se llega tarde/.test(pl)) return !!m.tarde;
        if (/^Pasa al desenlace/.test(pl)) return false;
      }
      if (it.k === 'di' && it.m) {
        if (/^si está/.test(it.m) && it.q === 'TATO') return !!v.vias.tato;
        if (/^si está/.test(it.m) && it.q === 'EVELYN') return !!v.vias.evelyn;
        if (/si el duelo es en la redacción/.test(it.m)) return false;
      }
      if ((it.k === 'texto' || it.k === 'acot') && /^Esta página no da pista troncal|^Al cerrar, rigor|^Ño Bartolo pregona según|^D4 \(hueco|^Pullas de Vega|^Reglas: cada réplica/.test(it.x || '')) return false;
    },
    textoDecisiones(C) { const v = C.vars, o = [];
      if (v.via) o.push('Primera vía: **' + VIAS[v.via].n + '**' + (v.recuperadas.length ? ' · recuperadas: ' + v.recuperadas.map(x => VIAS[x].n).join(', ') : ''));
      if (v.rama15) o.push('⧗A · **' + ({ A: 'Leandro, en el café', B: 'cocina económica', R: 'recuperar una vía' })[v.rama15] + '**');
      if (v.duelos && v.duelos.vega) o.push('Duelo con Vega: **' + (v.duelos.vega.gana ? 'ganado' : 'perdido') + '** (' + v.duelos.vega.aciertos + ' aciertos)');
      if (v.contraste !== null) o.push('Contraste: **' + (v.contraste ? 'contrastado (aforo + conocimiento)' : 'sin contrastar') + '**');
      if (v.rama26) o.push('⧗B · **' + (v.rama26 === 'A' ? 'adelantar el borrador (+1 acción)' : 'volver al horno') + '**');
      if (v.d3) o.push('Mercedes: **' + ({ consecuencia: 'el agua como consecuencia, sin nombrarla, con su permiso', sinpermiso: 'nombrarla sin permiso', sinagua: 'no contar el agua' })[v.d3] + '**');
      if (v.d4) o.push('Censor: **' + ({ hueco: 'dejar el hueco en blanco', reescribir: 'reescribir sin barcos', insistir: 'insistir en el recuento' })[v.d4] + '**');
      if (v.entrega) o.push('Repeso: **' + ({ aforo: 'escrito a la Junta para repetir el aforo con testigos', cajon: 'al cajón', articulo: 'solo el artículo' })[v.entrega] + '**');
      if (C.mesa && (C.mesa.titular || C.mesa.noEscribe)) o.push('Titular: **' + (C.mesa.noEscribe ? 'No escribir hoy' : C.mesa.titular + (C.mesa.t3Variante ? ' (variante sin barcos)' : '')) + '**' + (v.rigor != null ? ' · rigor ' + v.rigor : ''));
      return o; },
    saltar(n, ctx) {
      const v = ctx.vars;
      if (PAG_VIA[n] && v.via && !v.vias[PAG_VIA[n]]) return true;
      if (n >= 40 && n <= 43) return n !== v.desenlace;
    },
    siguiente(n, ctx) { if (n === 39) return L.desenlace(ctx); if (n >= 40 && n <= 43) return 44; },
    desenlace(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; const t = m.noEscribe ? null : m.titular; let d;
      if (!m.noEscribe && mercedesId(ctx)) d = 41;             // 1. Mercedes nombrada sin permiso
      else if (t === 'T1') d = 41;                              // 2. T1
      else if ((t === 'T2' || t === 'T4') && !mercedesId(ctx)) d = 40; // 3. T2 o T4, Mercedes protegida
      else if (t === 'T3' && !mercedesId(ctx)) d = 42;          // 4. T3, Mercedes protegida
      else if (v.entrega === 'cajon' || m.noEscribe) d = 43;    // 5. cajón / sin plana de este tema
      else d = 42;                                              // 6. cualquier otro caso publicable
      v.desenlace = d; return d; },
    resumenFin(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; return { d: v.desenlace, titulo: (ctx.pagina(v.desenlace) || {}).t, rigor: v.rigor, titular: m.noEscribe ? 'No escribir hoy' : m.titular, tarde: !!m.tarde, via: v.via, contraste: v.contraste, d3: v.d3, d4: v.d4, entrega: v.entrega }; },
    efecto: {
      D1(k, ctx) { const v = ctx.vars; v.via = ['candela', 'evelyn', 'tato'][k]; v.vias = { [v.via]: true }; v.agente = v.via; }
    },
    decision: {
      async D2(it, ctx) {
        const v = ctx.vars;
        for (let vuelta = 0; vuelta < 10; vuelta++) {
          const fichas = Object.values(ctx.C.pistas);
          const par = await Cuaderno.tablero({ titulo: 'El tablero', ayuda: 'Par válido: dos papeles independientes que no cuadran. La ficha con sello «otra isla» no prueba lo de aquí. ' + (v.parValido ? '✅ Ya hay un par válido.' : 'Aún no hay par válido.') + ' Deja el corcho cuando termines.', fichas });
          if (!par) break;
          const [a, b] = par, valido = [a, b].includes(P(6)) && [a, b].includes(P(7));
          if (!v.pares.some(p => (p.a === a && p.b === b) || (p.a === b && p.b === a))) v.pares.push({ a, b, tipo: valido ? 'valido' : 'flojo', texto: valido ? 'lo declarado frente a lo que entró' : 'el hilo queda flojo' });
          if (valido) { v.parValido = true; await ctx.decir('NEREA', 'Lo declarado y lo que entró. Dos papeles oficiales que no cuadran.'); }
          else if ([a, b].includes(P(2))) await ctx.narrar('«Dato de otra isla. No prueba lo de aquí.»', { titulo: 'El tablero' });
          else if ([a, b].includes(P(10))) await ctx.narrar('El pan decomisado es un hecho de Las Palmas, pero no forma par con el repeso: da verosimilitud, no contraste.', { titulo: 'El tablero' });
          else await ctx.narrar('El hilo queda flojo: una cosa no prueba la otra.', { titulo: 'El tablero' });
        }
        const k = await ctx.elegir('<b>Decisión · Contrastar</b>', [{ t: 'Contrastar', bloq: !v.parValido, porque: 'Hace falta el par válido: el aforo de la Junta y el conocimiento del trigo.', tag: v.parValido ? '' : '🔒' }, { t: 'No contrastar' }], { cab: 'Decisión' });
        v.contraste = k === 0; v.D2 = v.contraste ? 'contrastar' : 'no';
      },
      async D3(it, ctx) {
        const v = ctx.vars;
        const permiso = async () => ctx.decir('MERCEDES', 'Pueden decir que hay hornos atrapados entre la tasa y el saco corto. Mi apellido, no. Si lo ponen, que pongan también el saco.');
        const k = await ctx.elegir('<b>Decisión · Mercedes</b>', [{ t: 'Contar la trampa del agua como consecuencia, sin nombrarla, con su permiso', tag: 'recomendada' }, { t: 'Nombrarla, con permiso o sin él' }, { t: 'No contar el agua', tag: 'el artículo pierde una parte verdadera' }], { cab: 'Decisión' });
        if (k === 0) { await permiso(); v.d3 = 'consecuencia'; v.consentPend = v.rama26 !== 'B'; if (v.consentPend) await ctx.narrar('El permiso llega por una nota del horno; costará tiempo en el cierre.'); }
        else if (k === 1) {
          const j = await ctx.elegir('Nombrar a Mercedes Afonso', [{ t: 'Pedirle permiso antes' }, { t: 'Nombrarla sin pedírselo', tag: 'nada lo impide' }], { cab: 'Decisión · Mercedes' });
          if (j === 0) { await permiso(); const q = await ctx.elegir('Mercedes no da su apellido.', [{ t: 'Respetarlo: contar el agua como consecuencia, sin su nombre' }, { t: 'Nombrarla igualmente, sin permiso', tag: 'nada lo impide' }], { cab: 'Decisión · Mercedes' }); v.d3 = q === 0 ? 'consecuencia' : 'sinpermiso'; if (q === 0) v.consentPend = v.rama26 !== 'B'; }
          else v.d3 = 'sinpermiso';
          if (v.d3 === 'sinpermiso') await ctx.nota('Sin permiso conduce al desenlace en que Mercedes no vuelve a hablar con Clara hasta 1919.', 'del guion');
        } else { v.d3 = 'sinagua'; await ctx.narrar('El artículo pierde una parte verdadera.'); }
        v.D3 = v.d3;
      },
      async D4(it, ctx) {
        const v = ctx.vars;
        const k = await ctx.elegir('<b>Decisión · Censor</b> <small>(10 de octubre de 1918)</small>', [{ t: 'Dejar el hueco en blanco', tag: 'práctica real de la época' }, { t: 'Reescribir sin barcos: el pan, y «el muelle, casi vacío»' }, { t: 'Insistir en un recuento de movimientos de buques', tag: 'vuelve tachado' }], { cab: 'Decisión' });
        v.d4 = ['hueco', 'reescribir', 'insistir'][k]; v.D4 = v.d4;
      }
    },
    intercept(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n;
      if (it.k === 'eleccion' && !it.t) return () => Mesa.eleccion(Object.assign({}, it, { t: ({ E1: 'El titular', E2: 'La entradilla', E3: 'El cuerpo', E4: 'Las fuentes', E5: 'C7, condición previa' })[it.id] || it.id }), ctx);
      if (it.k === 'rama' && (n === 15 || n === 26) && !v['rama' + n]) return async () => {
        const ramas = ctx.pag.items.filter(x => x.k === 'rama');
        let key, via = null;
        if (state.aula) { key = n === 15 ? 'B' : 'A'; await ctx.nota('Ruta de aula: ' + (n === 15 ? 'la cocina económica.' : 'se adelanta el borrador.')); }
        else {
          const ops = ramas.map(r => ({ t: r.t, tag: n === 26 && r.key === 'A' ? '+1 acción' : '', key: r.key }));
          if (n === 15) Object.keys(VIAS).filter(x => !v.vias[x]).forEach(x => ops.push({ t: 'Recuperar la vía de ' + VIAS[x].n + ': ' + VIAS[x].abre, tag: '0,5 en el cierre', key: 'R', via: x }));
          const k = await ctx.elegir('<b>Franja libre ' + (n === 15 ? '⧗A' : '⧗B') + '</b> · Se elige una escena; la otra se pierde.', ops, { cab: 'Franja libre' });
          key = ops[k].key; via = ops[k].via;
        }
        v['rama' + n] = key; if (n === 26 && key === 'A') { v.borrador = true; toast('+1 acción en el presupuesto del cierre'); }
        save();
        if (key === 'R') { v.vias[via] = true; v.recuperadas.push(via); v.deuda.push({ n: 0.5, m: 'Recuperar la vía de ' + VIAS[via].n + ' (⧗A)' }); save();
          const pasadas = VIAS[via].pags.filter(p => p < n); for (const p of pasadas) await jugarPagina(ctx, p);
          if (!pasadas.length) await ctx.narrar('La vía de ' + VIAS[via].n + ' se jugará a su hora.');
        } else { if (RAMA_FONDO[n + key]) ctx.ponerFondo(RAMA_FONDO[n + key]); for (const r of ramas) if (r.key === key) await ctx.jugar(r.items); }
        v['rama' + n + 'Hecha'] = true;
      };
      if (it.k === 'rama' && (n === 15 || n === 26) && v['rama' + n]) return async () => {};
      if (it.k === 'vin' && /^AVISO DEL TABLERO/.test(it.plano || '')) return async () => {
        const q = (it.plano.match(/«([\s\S]*)»/) || [])[1]; if (q) await ctx.narrar('«' + q + '»', { titulo: 'Aviso del tablero' });
        await ctx.jugar(it.items);
      };
      if ((it.k === 'nota' || it.k === 'narr' || it.k === 'texto') && n === 17 && /^\[TARJETA DE ÉPOCA/.test(it.x || '')) return async () => {
        await ctx.narrar('«Los casos de grippe aumentan en la localidad, pero por fortuna es benigna» (*Diario de Las Palmas*, 9/10/1918, p. 2). «Los informes sanitarios acusan mayor propagación de la grippe» (*La Provincia*, 10/10/1918, p. 2).', { titulo: 'Tarjeta de época · fondo, no pista · Dato (prensa)' });
        await ctx.nota(it.x, 'del guion');
      };
      if (it.k === 'texto' && n === 30) return () => ctx.nota(it.x, 'ficha de aula');
      if (it.k === 'vin' && n === 19 && /^Primer asalto/.test(it.plano || '')) return () => Duelo.jugar({ t: 'Celestino Vega · «El mercado manda»', sec: [] }, ctx);
      if (it.k === 'vin' && n === 19 && /^Réplicas que Clara/.test(it.plano || '')) return async () => {};
      if (it.k === 'vin' && n === 31 && /^Opciones, en voz alta/.test(it.plano || '')) return () => L.entrega(ctx);
      if (it.k === 'vin' && n === 36 && /^Pruebas/.test(it.plano || '')) return () => L.revision(ctx);
      if (it.k === 'vin' && n === 37 && /^Clara firma, o firma/.test(it.plano || '')) return () => L.firma(ctx);
      return null;
    },
    async entrega(ctx) {
      const v = ctx.vars;
      const k = await ctx.elegir('A quién se entrega el repeso', [{ t: 'Repetir el aforo con testigos (escrito a la Junta)' }, { t: 'Guardar el repeso en el cajón', tag: 'vuelve en el caso 5' }, { t: 'Nada más que el artículo de Clara' }], { cab: 'Nerea elige', quien: 'NEREA' });
      v.entrega = ['aforo', 'cajon', 'articulo'][k];
      await ctx.nota('No hay entrega a un consulado extranjero en este caso.', 'del guion');
    },
    async firma(ctx) {
      const v = ctx.vars;
      const k = await ctx.elegir('Cirilo pide el original firmado (Ley de 1883, art. 17).', [{ t: '«Lo firmo.»' }, { t: '«Lo firma *Juan de La Luz*.»' }], { cab: 'Nodo breve' });
      if (k === 0) { await ctx.decir('CLARA', 'Lo firmo.'); v.firma = 'Clara Ruiz'; }
      else { await ctx.decir('CLARA', 'Lo firma *Juan de La Luz*.'); await ctx.decir('MAESTRO CIRILO', 'Un seudónimo no es un escondite, señorita. Es un estilo.', { mod: 'con una mueca' }); v.firma = 'Juan de La Luz'; }
    },
    async revision(ctx) {
      const v = ctx.vars, m = Mesa.asegurar(ctx); if (m.noEscribe) return;
      if (!m.revisado) Mesa.gastar(1, 'Revisión del director'); m.revisado = true; m.rojas = [];
      if (m.titular === 'T1' || m.entradilla === 'L4') {
        await ctx.decir('DON ELADIO', 'Esto culpa a los de abajo, Ruiz. Es el error de 1910, con harina. Baje el tono.');
        const k = await ctx.elegir(m.titular === 'T1' ? 'El titular' : 'La entradilla', [{ t: 'Bajar el tono', tag: 'volver a elegir' }, { t: 'Insistir', tag: 'rigor máximo 1' }], { cab: 'Revisión del director' });
        if (k === 0) { m.bajoTono = true; m.cambios = 'aceptar';
          if (m.titular === 'T1') { const e1 = K.buscar(ctx.pagina(34), x => x.k === 'eleccion' && x.id === 'E1'); if (e1) await Mesa.eleccion(e1, ctx); }
          if (m.entradilla === 'L4') { const e2 = K.buscar(ctx.pagina(34), x => x.k === 'eleccion' && x.id === 'E2'); if (e2) await Mesa.eleccion(e2, ctx); }
        } else { m.rojas.push('T1'); m.insisteT1 = true; }
      }
      if (mercedesId(ctx)) {
        await ctx.decir('DON ELADIO', 'Esto quema un horno. ¿Tiene permiso?');
        const puede = m.acciones >= 1 && !m.rehecho;
        const k = await ctx.elegir('Mercedes', [{ t: 'Rehacer sin su nombre', tag: puede ? '1 acción' : '🔒', bloq: !puede, porque: 'No queda tiempo para rehacer.' }, { t: 'Dejarlo así' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Rehacer'); m.rehecho = true; if (v.d3 === 'sinpermiso') v.d3 = 'consecuencia'; if (m.fuentes) m.fuentes.mercedes = 'desc'; m.cambios = 'aceptar'; }
        else m.rojas.push('Mercedes sin permiso');
      }
      if (otraIslaMal(ctx)) {
        await ctx.decir('DON ELADIO', 'Eso es de otra isla, Ruiz. Póngale el sello o quítelo.');
        const k = await ctx.elegir('El dato de Santa Cruz', [{ t: 'Ponerle el sello «otra isla»' }, { t: 'Quitarlo del cuerpo' }, { t: 'Dejarlo así' }], { cab: 'Revisión del director' });
        if (k === 0) { m.selloIsla = true; m.cambios = 'aceptar'; } else if (k === 1) { m.sinP02 = true; m.selloIsla = true; m.cambios = 'aceptar'; } else m.rojas.push('Otra isla sin sello');
      }
      if (m.fuentes && m.fuentes.vega === 'nombre') {
        await ctx.decir('DOÑA ROSARIO', '¿Quién lo paga? Vega anuncia. Si la verdad le quita el anuncio, que se lo quite. ¿Están los dos papeles?');
        if (has(ctx, P(6), P(7))) await ctx.narrar('Están: el aforo y el conocimiento. Pasa.'); else { await ctx.narrar('Falta uno de los dos papeles.'); m.rojas.push('Vega sin los dos papeles'); }
      }
      /* el censor (10/10/1918): el recuento de buques vuelve tachado; «sin barcos» en el titular también roza la R. O. */
      if (v.d4 === 'insistir') {
        await ctx.narrar('La galerada vuelve del censor con la frase del movimiento de buques tachada.', { titulo: 'El otro lápiz' });
        const puede = m.acciones >= 1;
        const k = await ctx.elegir('La galerada tachada', [{ t: 'Rehacer sin recuento', tag: puede ? '1 acción' : '🔒', bloq: !puede, porque: 'No queda tiempo para rehacer.' }, { t: 'Que salga el hueco' }], { cab: 'Censor' });
        if (k === 0) { Mesa.gastar(1, 'Rehacer la galerada del censor'); v.d4Final = 'reescribir'; } else v.d4Final = 'hueco';
      } else v.d4Final = v.d4;
      if (m.titular === 'T3' && !m.t3Variante) {
        await ctx.decir('DON ELADIO', '«Sin barcos», en octubre, el censor lo lee como un recuento. Hay variante: «sin peso, en un muelle parado».');
        const k = await ctx.elegir('El titular «Sin barcos y sin peso: el hambre que no sale en los telegramas»', [{ t: 'Usar la variante «Sin peso, en un muelle parado»' }, { t: 'Mantenerlo', tag: 'puede volver con hueco' }], { cab: 'Censor' });
        if (k === 0) m.t3Variante = true; else m.t3Hueco = true;
      }
      if (!m.rojas.length && !m.cambios) m.cambios = 'limpia';
      L.rigor(ctx); save();
    },
    rigor(ctx) {
      const v = ctx.vars, m = ctx.C.mesa || {}; if (m.noEscribe) { v.rigor = null; return null; }
      let r = 0; const t = m.titular;
      if (t !== 'T1' && m.entradilla !== 'L4' && (v.contraste || t !== 'T2')) r++; // dos fuentes o atribución
      if (!mercedesId(ctx)) r++;                                                 // consentimientos
      if (m.cambios === 'aceptar' || !(m.rojas || []).length) r++;              // revisión aceptada o limpia
      if (otraIslaMal(ctx)) r = Math.max(0, r - 1);                              // otra isla mal rotulada
      if (t === 'T1' || m.entradilla === 'L4') r = Math.min(r, 1);
      v.rigor = r; return r;
    },
    antes: {
      23: async ctx => L.parchearNodos(ctx), 24: async ctx => L.parchearNodos(ctx),
      33: async ctx => { const m = Mesa.asegurar(ctx), v = ctx.vars;
        if (!m.deudaCobrada) { (v.deuda || []).forEach(d => Mesa.gastar(d.n, d.m)); if (v.consentPend) Mesa.gastar(0.5, 'Consentimiento de Mercedes'); m.deudaCobrada = true; save(); } }
    },
    parchearNodos(ctx) { // condiciones de los nodos que el guion escribe en prosa («▸ si hay C3-P08»)
      const w = xs => (xs || []).forEach(x => { if (x.k === 'nodo') (x.ops || []).forEach(o => { if (/repostería, ¿sale/.test(o.dice || '')) o.req = P(8); if (/Vega dice que usted ya lo sabe/.test(o.dice || '')) o.req = P(12); }); w(x.items); });
      w(ctx.pag.items);
    },
    despues: {
      12: async ctx => { if (ctx.C.frases.R5) return; await ctx.decir('DR. ALEMÁN', 'El agua en la masa no es de este año. El saco corto, sí.'); await frase(ctx, 'R5', 'El agua en la masa no es de este año. El saco corto, sí.'); },
      13: async ctx => { if (ctx.C.frases.R4) return; await frase(ctx, 'R4', 'Un aforo sin visita es un papel. Un papel no pesa harina.'); },
      33: async ctx => { // recuperar en el acto V las vías de D1 que falten (0,5 cada una)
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
      'Celestino Vega · «El mercado manda»': { clave: 'vega', rival: 'VEGA', gana: 3, max: 5, aulaMax: 3, aulaGana: 2, debilita: true, neutra: 'Eso no está establecido.',
        rondas: (() => {
          const R = { R1: '«Previsor es el que guarda lo suyo, no lo de la tasa.»', R2: '«La caridad con la harina de otros sale barata.»', R3: '«Lo que entró está en el conocimiento de embarque.»', R4: '«Un aforo sin visita es un papel. Un papel no pesa harina.»', R5: '«El agua en la masa no es de este año. El saco corto, sí.»' };
          const pullas = [['En tiempos de escasez, el que guarda es previsor.', 'R1'], ['La caridad la hago yo; ustedes solo escriben.', 'R2'], ['La tasa, sin trigo, es papel. Yo traigo el trigo.', 'R3'], ['Si no lo vendo yo caro, lo vende otro.', 'R5'], ['El secretario firma lo que hay. ¿Va usted a firmar el hambre?', 'R4']];
          return pullas.map(([x, bien], i) => ({ t: 'Asalto ' + (i + 1), rival: { q: 'VEGA', x: '«' + x + '»' },
            ops: Object.keys(R).map(r => ({ ok: r === bien ? 1 : 0, r, di: { q: 'CLARA', x: R[r] } }))
              .concat([{ ok: 0, insulto: 1, di: { q: 'CLARA', x: '«Usted es un ladrón.»' } }]) }));
        })() }
    },
    mesa: {
      presupuesto: ctx => ctx.vars.borrador ? 3.5 : 2.5,
      titulares: [
        { c: 'T1', t: '«¡Pan con agua! Las panaderías roban a los pobres»', nota: 'Culpa a los de abajo; repite el error del caso 1.' },
        { c: 'T2', t: '«La harina que entra y la harina que se declara»', ok: c => has(c, P(4), P(6), P(7)), porque: 'Requiere el repeso de diez sacos, el aforo de la Junta y el conocimiento del trigo.', nota: 'Sobrio. El par oficial.' },
        { c: 'T3', t: '«Sin barcos y sin peso: el hambre que no sale en los telegramas»', ok: c => c.tiene(P(1)) && (c.tiene(P(9)) || c.tiene(P(11))), porque: 'Requiere el panecillo corto y las vendedoras (o la sequía y las tasas).', nota: 'De contexto, con las vendedoras. En octubre de 1918, «sin barcos» puede chocar con la R. O.: hay variante «sin peso, en un muelle parado».' },
        { c: 'T4', t: '«¿Quién firma los aforos?»', ok: c => has(c, P(6), P(12)), porque: 'Requiere el aforo de la Junta y el secretario de la Junta.', nota: 'Institucional. No afirma complicidad.' }
      ],
      soloDisponibles: false,
      noEscribir: () => true,
      notaNoEscribir: 'Sin plana de este tema. Ño Bartolo pregonará otra cosa.',
      ayudaE2: 'Qué, quién, dónde, cuándo. Sin kilogramos inventados. Sin el panecillo de 75 g de 1920. Sin nombrar a Mercedes si se decidió no nombrarla. Sin presentar el dato de Santa Cruz como dato de Las Palmas.',
      entradillas: ctx => [
        { c: 'L1', t: 'El repeso: «Diez sacos de harina pesados de noche en un horno de la ciudad, con la romana de la Junta Local de Subsistencias y con testigos, se quedaron entre dos y cinco kilos por debajo de los cien que declaran, según ha comprobado este diario.»', ok: c => c.tiene(P(4)), porque: 'Requiere el repeso de diez sacos.' },
        { c: 'L2', t: 'Los papeles: «Lo que un almacenista de harinas declaró a la Junta Local de Subsistencias no cuadra con el trigo que, según el conocimiento de embarque, entró por el puerto de La Luz.»', ok: c => has(c, P(6), P(7)), porque: 'Requiere el aforo de la Junta y el conocimiento del trigo.' },
        { c: 'L3', t: 'El mercado: «Con el muelle casi parado, el panecillo de diez céntimos no llega al peso en los mercados de la ciudad, y las mujeres que lo repartían de puerta en puerta se han quedado sin reparto.»', ok: c => has(c, P(1), P(9)), porque: 'Requiere el panecillo corto y las vendedoras.' },
        { c: 'L4', t: 'La que culpa: «Las panaderías de Las Palmas echan agua a la masa y roban en el peso a los más pobres.»', nota: 'Culpa a los de abajo: el director lo verá.' }
      ],
      parrafos: [
        { c: 'C1', t: '«En el mercado de Vegueta, una vecina pesó en su propia romana el panecillo de diez céntimos: no llegaba al peso.»', ok: c => c.tiene(P(1)), porque: 'Requiere el panecillo corto.', nota: 'El pan del mercado.' },
        { c: 'C2', t: '«En un horno de la ciudad, diez sacos de harina que declaran cien kilos se quedaron, pesados de noche con la romana de la Junta y con testigos, entre dos y cinco kilos por debajo. La panadera firmó como testigo de su propio saco.»', texto: ctx => mercedesId(ctx) ? '«En el horno de Mercedes Afonso, en la esquina de San José, diez sacos de harina que declaran cien kilos se quedaron entre dos y cinco kilos por debajo.»' : '«En un horno de la ciudad, diez sacos de harina que declaran cien kilos se quedaron, pesados de noche con la romana de la Junta y con testigos, entre dos y cinco kilos por debajo. La panadera firmó como testigo de su propio saco.»', ok: c => has(c, P(3), P(4)), porque: 'Requiere el saco de 100 kilos y el repeso de diez sacos.', nota: ctx => mercedesId(ctx) ? '⚠ Identifica a Mercedes: sin permiso.' : 'Los sacos cortos, sin apellido.' },
        { c: 'C3', t: '«Cuando el saco llega corto, algún horno echa agua a la masa para no cerrar. No es un truco nuevo: en Las Palmas ya se habló de ello en 1896. Es una consecuencia del saco corto, no su causa.»', ok: c => c.tiene(P(5)) && c.vars.d3 !== 'sinagua', porque: 'Requiere el agua en la masa, y que no se haya elegido «no contar el agua».', nota: 'El agua como consecuencia, con la fecha de 1896.' },
        { c: 'C4', t: '«El aforo que un almacenista presentó a la Junta Local de Subsistencias declara menos harina de la que, según el conocimiento de embarque, entró con el trigo de flete reducido.»', ok: c => has(c, P(6), P(7)), porque: 'Requiere el aforo de la Junta y el conocimiento del trigo.', nota: 'Aforo y conocimiento. El aforo, Reservado: se cita por la diferencia.' },
        { c: 'C5', t: '«Parte de esa harina se ha vendido como «harina de repostería», que no está tasada, a confiterías de Triana y a un barco neutral.»', ok: c => c.tiene(P(8)), porque: 'Requiere las facturas de harina.', nota: 'La harina de repostería.' },
        { c: 'C6', t: '«Las mujeres que repartían el pan de puerta en puerta dicen que se les ha quitado el reparto por higiene, y que el pan sigue igual de corto.»', ok: c => c.tiene(P(9)), porque: 'Requiere las vendedoras.', nota: 'Las vendedoras, sin nombres.' },
        { c: 'C8', t: '«El pan decomisado por falta de peso se reparte entre los necesitados, como publicó ayer el *Diario de Las Palmas*.»', texto: ctx => L.mesa.textoC8(ctx), ok: c => c.tiene(P(10)) || c.tiene(P(2)), porque: 'Requiere el pan decomisado o la prensa de Santa Cruz.', nota: 'El contexto: el decomiso de Las Palmas (9/10/1918) y, si se usa, el debate de Santa Cruz con su sello «otra isla».' },
        { c: 'C9', t: '«Desde 1917, las islas tasan precios, prohíben exportar subsistencias, hacen aforos, abren cocinas económicas y obras públicas, y reciben cereales con flete reducido. La sequía no da tregua.»', ok: c => c.tiene(P(11)), porque: 'Requiere la sequía y las tasas.', nota: 'El contexto; el recuento de vapores, según lo que se decidió con el censor.' },
        { c: 'C7', t: '«**Lo que no se ha establecido:** si el secretario de la Junta fue cómplice o solo negligente.»', oblig: true, nota: 'Obligatorio' }
      ],
      textoC8(ctx) {
        const m = ctx.C.mesa || {}, a = ctx.tiene(P(10)), b = ctx.tiene(P(2)) && !m.sinP02;
        let s = a ? 'El pan decomisado por falta de peso se reparte entre los necesitados, como publicó ayer el *Diario de Las Palmas*.' : '';
        if (b) s += (s ? ' ' : '') + (m.selloIsla === false ? 'La prensa debatió si el pan debía repesarse cada cinco piezas o cada treinta.' : 'En Santa Cruz de Tenerife —otra isla— la prensa debatió en 1916 si el pan debía repesarse cada cinco piezas o cada treinta.');
        return '«' + s + '»';
      },
      min: 3, max: 6,
      quitarC7: 'Si lo quito, esto deja de ser un periódico y pasa a ser la columna de Falcón.',
      extrasE3: ctx => ctx.tiene(P(2)) ? '<label style="display:flex;gap:8px;margin-top:10px;align-items:center"><input type="checkbox" id="selloIsla"' + (ctx.C.mesa.selloIsla === false ? '' : ' checked') + '> En C8, rotular el dato de Santa Cruz con el sello «otra isla»</label>' : '',
      leerExtrasE3: c => { const x = c.querySelector('#selloIsla'); return x ? !!x.checked : null; },
      aplicarExtrasE3(extra, ctx) { const m = ctx.C.mesa; if (extra !== null && extra !== undefined) m.selloIsla = !!extra; },
      fuentes: ctx => [
        { id: 'mercedes', f: 'Mercedes Afonso, la panadera', defecto: 'desc', warn: 1, aviso: 'Protegida. Se puede desmarcar con aviso y consecuencia.', desc: '«una panadera de la ciudad»', req: P(3) },
        { id: 'repeso', f: 'El repeso de diez sacos', defecto: 'desc', aviso: 'Reservado: se cita la diferencia, no el acta.', desc: '«un repeso con la romana de la Junta»', no: ['nombre'], req: P(4) },
        { id: 'aforo', f: 'El aforo de la Junta', defecto: 'desc', aviso: 'Reservado: se cita por la diferencia, no por un diagnóstico de personas.', desc: '«el aforo presentado a la Junta»', no: ['nombre'], req: P(6) },
        { id: 'conocimiento', f: 'El conocimiento de embarque', defecto: 'nombre', aviso: 'Público.', desc: '«los papeles del puerto»', req: P(7) },
        { id: 'vega', f: 'Celestino Vega, almacenista', defecto: 'desc', aviso: 'Anunciante: doña Rosario preguntará por los dos papeles.', desc: '«un almacenista de harinas»', req: { o: [P(6), P(8)] } },
        { id: 'vendedoras', f: 'Las vendedoras', defecto: 'desc', aviso: 'Público sin nombres.', desc: '«mujeres que repartían el pan»', no: ['nombre'], req: P(9) },
        { id: 'diario', f: '*Diario de Las Palmas*, 9/10/1918', defecto: 'nombre', aviso: 'Dato de Las Palmas.', desc: '«la prensa local»', req: P(10) },
        { id: 'santacruz', f: 'Prensa de Santa Cruz, 1916 · 🏝 otra isla', defecto: 'desc', aviso: 'Sello «otra isla» visible: contexto del método, no prueba de aquí.', desc: '«la prensa de otra isla»', req: P(2) },
        { id: 'fermin', f: 'Don Fermín, secretario de la Junta', defecto: 'sin', aviso: 'Reservado: va al párrafo de lo que no se ha establecido.', desc: '«la secretaría de la Junta»', no: ['nombre'], req: P(12) }
      ].filter(x => !x.req || ctx.tiene(x.req)),
      async trasE4(ctx) { const m = ctx.C.mesa; if (m.fuentes.mercedes === 'nombre') { await ctx.decir('CLARA', '«Una panadera de la ciudad». Cuatro palabras que pesan menos que un apellido.', { pens: true }); const k = await ctx.elegir('¿Desmarcar la protección de Mercedes? Su nombre saldría en la plana.', [{ t: 'Volver a «una panadera de la ciudad»' }, { t: 'Mantener el nombre' }], { cab: 'Fuentes' }); if (k === 0) m.fuentes.mercedes = 'desc'; } },
      async e5(it, ctx, hoja) {
        const c7 = L.mesa.parrafos.find(p => p.c === 'C7');
        await hoja(it.t || 'C7, condición previa', 'Mesa de redacción · E5', '<p>' + md(c7.t) + '</p><p class="leyenda">Este párrafo no se puede quitar.</p><button class="btn" id="quitarC7" type="button">Intentar quitarlo</button>', [{ t: 'Dejarlo, y seguir', id: 'btnE5', fn: () => true }], c => c.querySelector('#quitarC7').addEventListener('click', () => toast('<i>Si lo quito, esto deja de ser un periódico y pasa a ser la columna de Falcón.</i>')));
      },
      plana(ctx) {
        const m = ctx.C.mesa || {}, v = ctx.vars;
        const base = { cabecera: 'EL ISTMO', subcabecera: 'Diario de la mañana · Las Palmas de Gran Canaria · octubre de 1918', pie: 'Plana de ficción: *El Istmo* es un diario inventado. Papel más fino: falta papel. ' + (v.firma ? 'Firma: ' + v.firma + '.' : '') };
        if (m.noEscribe) return Object.assign(base, { titular: 'Sin plana de este tema', entradilla: '', parrafos: [{ t: 'Ño Bartolo pregona otra cosa.' }] });
        const td = L.mesa.titulares.find(t => t.c === m.titular), ent = L.mesa.entradillas(ctx).find(e => e.c === m.entradilla);
        let tit = td ? td.t.replace(/[«»]/g, '') : '';
        if (m.titular === 'T3' && m.t3Variante) tit = 'Sin peso, en un muelle parado: el hambre que no sale en los telegramas';
        if (m.titular === 'T3' && m.t3Hueco) tit = 'Sin ▇▇▇▇▇▇ y sin peso: el hambre que no sale en los telegramas';
        const pars = L.mesa.parrafos.filter(p => (m.parrafos || []).includes(p.c));
        const limpia = s => s.replace(/^«|»\.?$/g, '').replace(/\*\*/g, '');
        const cuerpo = pars.filter(p => p.c !== 'C7').map(p => {
          let t = limpia(p.texto ? p.texto(ctx) : p.t);
          if (p.c === 'C9' && (v.d4Final || v.d4) === 'reescribir') t += ' El muelle, casi vacío.';
          return { t, roja: (p.c === 'C2' && mercedesId(ctx)) || (p.c === 'C8' && otraIslaMal(ctx)) };
        }).filter(p => p.t);
        const d4 = v.d4Final || v.d4;
        if (d4 === 'hueco' || d4 === 'insistir') cuerpo.push({ t: '', hueco: true });
        if (d4 === 'reescribir' && !(m.parrafos || []).includes('C9')) cuerpo.push({ t: 'El muelle, casi vacío.' });
        const c7 = pars.find(p => p.c === 'C7'); if (c7) cuerpo.push({ t: limpia(c7.t), c7: true });
        const pl = Object.assign(base, { titular: tit, entradilla: ent ? ent.t.replace(/^[^:]+:\s*/, '').replace(/^«|»$/g, '') : '', parrafos: cuerpo });
        if (m.fuentes && m.fuentes.mercedes === 'nombre' && !(m.parrafos || []).includes('C2')) pl.parrafos.splice(Math.max(0, pl.parrafos.length - 1), 0, { t: 'Lo confirma Mercedes Afonso, panadera de la esquina de San José.', roja: true });
        pl.sello = v.rigor != null ? 'rigor ' + v.rigor + '/3' : '';
        if (m.tarde) pl.subcabecera += ' · un día tarde';
        return pl;
      }
    }
  };
  window.RI_LOGICA.c3 = L;
})();
