/* c2_logica.js · Caso 2 «Carbón a nombre del capitán» (noviembre de 1916 – enero de 1917). Reglas del guion v5:
   D1 acompañante, ⧗A (Leandro / Ebeling), D2 contraste en el tablero, duelo con Leandro (5 asaltos, gana con 3; aula 3),
   línea de tiempo de Albers, ⧗B (borrador / terraza), D3 proteger a Amalia, D4 entrega del informe, mesa E1–E5, revisión,
   `rigor`, desenlaces first-match (págs. 40–44). Los párrafos y entradillas que el guion solo describe se redactan aquí siguiendo
   su indicación (marcados como «texto de la mesa» en el resumen docente). */
(() => {
  const K = window.RI_COMUN;
  const has = (ctx, ...ids) => ids.every(i => ctx.tiene(i));
  const P = n => 'C2-P' + String(n).padStart(2, '0');
  const amaliaIdentificada = ctx => { const v = ctx.vars, m = ctx.C.mesa || {}; return !m.noEscribe && ((m.fuentes && m.fuentes.amalia === 'nombre') || ((m.parrafos || []).includes('C6') && v.d3 === 'sinpermiso')); };
  async function frase(ctx, id, x) { if (ctx.C.frases[id]) return; ctx.C.frases[id] = x; Sonido.sfx('frase'); toast('✒ Frase que me guardo', 'pista'); await Escena.mostrar({ html: '<div class="frase">«' + md(x) + '»</div>', htmlTexto: 'Frase: ' + x, clase: 'narr', titulo: 'Frase que me guardo' }); }
  const VALIDOS = [[P(7), P(13)], [P(8), P(21)]];
  const esPar = (a, b, x, y) => (a === x && b === y) || (a === y && b === x);
  const L = {
    varsIni: { agente: null, contraste: null, d3: null, d4: null, borrador: false, pares: [], parValido: false, lineaOk: null, intentos: 2, calendario: 'enero' },
    muelle1916: 'muelle_vacio_dia',
    fondoMapa: { muelle_carbonera: 'muelle_vacio_dia', calle_cano: 'prenderia_cano' },
    fondos: { 1: 'prenderia_cano', 2: 'redaccion_istmo', 3: 'redaccion_istmo', 4: 'prenderia_cano', 5: 'despacho_aleman', 6: 'plaza_triana', 7: 'consulta_cifuentes', 8: 'consulta_cifuentes', 9: 'consulta_cifuentes', 10: 'isleta_esquina', 11: 'cubierta_vapor_refugiado', 12: 'muelle_vacio_dia', 13: 'archivo_lectura', 14: 'plaza_triana', 15: 'almacen_triana', 16: 'muelle_vacio_dia', 17: 'redaccion_istmo', 18: 'redaccion_istmo', 19: 'muelle_carbonera_noche', 20: 'cala_muda_ficticia', 21: 'tienda_abastos', 22: 'redaccion_istmo', 23: 'archivo_lectura', 24: 'cuarto_convaleciente', 25: 'cuarto_convaleciente', 26: 'almacen_triana', 27: 'redaccion_istmo', 28: 'redaccion_istmo', 29: 'cuarto_convaleciente', 30: 'plaza_triana', 31: 'redaccion_istmo', 32: 'inspeccion_despacho', 33: 'redaccion_istmo', 34: 'redaccion_istmo', 35: 'redaccion_istmo', 36: 'redaccion_istmo', 37: 'taller_istmo', 38: 'redaccion_istmo', 39: 'muelle_vacio_dia', 40: 'inspeccion_despacho', 41: 'plaza_triana', 42: 'oficina_consignataria', 43: 'consulta_cifuentes', 44: 'inspeccion_despacho', 45: 'inspeccion_despacho', 46: 'gabinete_terraza_noche' },
    fondosVin: { '26.2': 'oficina_consignataria', '26.3': 'consulta_cifuentes', '14.1': 'plaza_triana', '24.2': 'consulta_cifuentes', '24.3': 'muelle_carbonera_noche', '11.2': 'muelle_vacio_dia' },
    pistasFix: { 'C2-P20': { nombre: 'Gobernación ordena impedir los despachos cablegráficos (30/01/1917, según Del Valle)', meta: ['Dato secundario', 'Público'] } },
    reloj(ctx) { const m = ctx.C.mesa; if (m && ctx.pag.n >= 33 && ctx.pag.n <= 38) return '⧗ ' + String(m.acciones).replace('.', ',') + ' acciones · antes del cierre'; },
    condTexto: (c, ctx) => K.cond(c, ctx),
    vale(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n, m = ctx.C.mesa || {};
      if (it.k === 'vin') {
        const pl = it.plano || '';
        if (/Tato, si está|Tato, de lejos/.test(pl)) return v.agente === 'tato';
        if (/Evelyn, si está/.test(pl)) return v.agente === 'evelyn';
        if (/^Variante A/.test(pl)) return v.agente !== 'tato';
        if (/^Si el orden es bueno/.test(pl)) return v.lineaOk === true;
        if (/^Si no, se sigue igual/.test(pl)) return v.lineaOk !== true;
        if (/^Si se pide permiso/.test(pl)) return v.d3 === 'permiso';
        if (/si elige la opción recomendada/.test(pl)) return v.d3 === 'fuente';
        if (/^Si Comandancia/.test(pl)) return v.d4 === 'comandancia';
        if (/^Si se llega a tiempo/.test(pl)) return !m.tarde;
        if (/^Si se llega tarde/.test(pl)) return !!m.tarde;
      }
      if (it.k === 'di' && it.m) {
        if (/si va hacia Arenales/.test(it.m)) return v.agente === 'clara';
        if (/^si está/.test(it.m) && it.q === 'EVELYN') return v.agente === 'evelyn';
        if (/^si está/.test(it.m) && it.q === 'TATO') return v.agente === 'tato';
        if (/si hay C2-P06/.test(it.m)) return ctx.tiene(P(6));
        if (/si pierde/.test(it.m) && n === 18) return !!(v.duelos && v.duelos.leandro && v.duelos.leandro.gana);
      }
      if ((it.k === 'texto' || it.k === 'nota') && n === 18 && /^Premio si gana/.test(it.x || '')) return false;
      if ((it.k === 'nota' || it.k === 'texto') && n === 18 && /^Si pierde Clara/.test(it.x || '')) return !!(v.duelos && v.duelos.leandro && !v.duelos.leandro.gana);
      if (n === 36 && it.k === 'texto') return false;
      if ((it.k === 'texto' || it.k === 'acot') && /^Segunda vía|^Regla \*?first-match|^Pasa al (epílogo|desenlace)|^Columnas:|en pantalla|se cita solo en la ficha|la ficha sigue la fecha|La ficha del personaje se abrirá|pregona según el titular|^Premio del duelo/i.test(it.x || '')) return false;
      if (it.k === 'di' && /si esta es la vía/.test(it.m || '')) return !ctx.tiene(P(3));
      if (it.k === 'vin' && /^Pasa al desenlace/.test(it.plano || '')) return false;
      if (n === 14 && it.k === 'texto' && /Premio del duelo posterior/.test(it.x || '')) return false;
    },
    agentePresente(ag, ctx) { return ctx.vars.agente === ag; },
    textoDecisiones(C) { const v = C.vars, o = [];
      if (v.agente) o.push('Acompañante: **' + ({ tato: 'Tato', evelyn: 'Evelyn', clara: 'Clara sola, en parte del recorrido' })[v.agente] + '**');
      if (v.rama14) o.push('⧗A · **' + (v.rama14 === 'A' ? 'Leandro, en el café' : 'El hotel de Ebeling') + '**');
      if (v.contraste !== null) o.push('Contraste: **' + (v.contraste ? 'contrastado' : 'sin contrastar') + '**');
      if (v.duelos && v.duelos.leandro) o.push('Duelo con Leandro: **' + (v.duelos.leandro.gana ? 'ganado' : 'perdido') + '** (' + v.duelos.leandro.aciertos + ' aciertos)');
      if (v.rama28) o.push('⧗B · **' + (v.rama28 === 'A' ? 'adelantar el borrador (+1 acción)' : 'terraza del Gabinete') + '**');
      if (v.lineaOk !== null) o.push('Línea de tiempo de Albers: **' + (v.lineaOk ? 'ordenada' : 'no encajó') + '**');
      if (v.d3) o.push('Amalia: **' + ({ fuente: '«Una fuente que no podemos identificar»', permiso: 'pedir permiso para describirla', sinpermiso: 'publicar el detalle sin permiso' })[v.d3] + '**');
      if (v.d4) o.push('Informe: **' + ({ comandancia: 'a la Comandancia de Marina', consulado: 'a Evelyn y al consulado británico', cajon: 'a nadie (Cajón)' })[v.d4] + '**');
      if (C.mesa && (C.mesa.titular || C.mesa.noEscribe)) o.push('Titular: **' + (C.mesa.noEscribe ? 'No escribir hoy' : C.mesa.titular) + '**' + (v.rigor != null ? ' · rigor ' + v.rigor : ''));
      return o; },
    saltar(n, ctx) {
      const v = ctx.vars;
      if (n === 30) return state.aula || v.calendario !== 'enero';
      if (n >= 40 && n <= 44) return n !== v.desenlace;
    },
    siguiente(n, ctx) { if (n === 39) return L.desenlace(ctx); if (n >= 40 && n <= 44) return 45; },
    desenlace(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; const t = m.noEscribe ? null : m.titular; let d;
      if (!m.noEscribe && amaliaIdentificada(ctx)) d = 43;
      else if (t === 'T1' || t === 'T2') d = 41;
      else if (v.d4 === 'consulado') d = 42;
      else if (['T3', 'T4', 'T5'].includes(t) && !amaliaIdentificada(ctx) && v.d4 === 'comandancia') d = 40;
      else d = 44;
      v.desenlace = d; return d; },
    resumenFin(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; return { d: v.desenlace, titulo: (ctx.pagina(v.desenlace) || {}).t, rigor: v.rigor, titular: m.noEscribe ? 'No escribir hoy' : m.titular, tarde: !!m.tarde, agente: v.agente, contraste: v.contraste, d3: v.d3, d4: v.d4 }; },
    efecto: {
      D1(k, ctx) { ctx.vars.agente = ['tato', 'evelyn', 'clara'][k]; },
      D3(k, ctx) { ctx.vars.d3 = ['fuente', 'permiso', 'sinpermiso'][k]; },
      D4(k, ctx) { ctx.vars.d4 = ['comandancia', 'consulado', 'cajon'][k]; }
    },
    decision: {
      async D2(it, ctx) {
        const v = ctx.vars;
        for (let vuelta = 0; vuelta < 10; vuelta++) {
          const fichas = Object.values(ctx.C.pistas);
          const par = await Cuaderno.tablero({ titulo: 'El tablero', ayuda: 'Pares válidos: dos fuentes independientes que digan lo mismo. ' + (v.parValido ? '✅ Ya hay un par válido.' : 'Aún no hay par válido.') + ' Deja el corcho cuando termines.', fichas });
          if (!par) break;
          const [a, b] = par, valido = VALIDOS.some(([x, y]) => esPar(a, b, x, y));
          const flojo = !valido && [a, b].includes(P(8)) && ([a, b].includes(P(7)) || [a, b].includes(P(13)));
          if (!v.pares.some(p => esPar(a, b, p.a, p.b))) v.pares.push({ a, b, tipo: valido ? 'valido' : 'flojo', texto: valido ? (esPar(a, b, P(7), P(13)) ? 'sale de noche esas fechas' : 'el rumor y el contrapeso') : 'el hilo queda flojo' });
          if (valido) { v.parValido = true; await ctx.decir('CLARA', 'Afirmar es más lento. Inventar es instantáneo. Por eso Leandro cena antes.'); }
          else if (flojo) await ctx.decir(Math.random() < .5 ? 'NEREA' : 'CLARA', 'Dos fechas que coinciden no son una causa.');
          else await ctx.narrar('El hilo queda flojo: una cosa no prueba la otra.');
        }
        const k = await ctx.elegir('<b>Decisión · Contrastar</b><br><small>Contrastar retrasa el nudo: un solo intento para ordenar la línea de Albers. No contrastar deja dos.</small>', [{ t: 'Contrastar', bloq: !v.parValido, porque: 'Hace falta un par válido: el libro de consulta con el bote que falta, o la nota del hundimiento con la declaración de los tripulantes.', tag: v.parValido ? '' : '🔒' }, { t: 'No contrastar' }], { cab: 'Decisión' });
        v.contraste = k === 0; v.intentos = k === 0 ? 1 : 2; v.D2 = v.contraste ? 'contrastar' : 'no';
      },
      async D3(it, ctx) {
        const v = ctx.vars;
        const k = await ctx.elegir('<b>Decisión · Amalia</b>', [{ t: '«Una fuente que no podemos identificar»', tag: 'recomendada' }, { t: 'Pedir permiso para describirla', tag: 'Ebeling, inocente con la misma letra' }, { t: 'Publicar el detalle sin permiso', tag: 'nada lo impide' }], { cab: 'Decisión' });
        v.d3 = ['fuente', 'permiso', 'sinpermiso'][k];
        if (k === 0 && !ctx.tiene(P(13))) await ctx.narrar('Sin el bote que falta, las noches del bote saldrán «según una fuente» y el director lo pasará a «no establecido».');
        if (k === 1 && !ctx.tiene(P(17))) { await ctx.narrar('Sin el registro del hotel de Ebeling no se puede declarar inocente a Ebeling con la misma letra: Amalia no da permiso. Queda como «una fuente que no podemos identificar».'); v.d3 = 'fuente'; v.permisoNegado = true; }
      }
    },
    intercept(it, ctx) {
      const v = ctx.vars, n = ctx.pag.n;
      if (it.k === 'rama' && (n === 14 || n === 28) && !v['rama' + n]) return async () => {
        const ramas = ctx.pag.items.filter(x => x.k === 'rama');
        let key;
        if (state.aula) { key = n === 14 ? 'B' : 'A'; await ctx.nota('Ruta de aula: ' + (n === 14 ? 'se va a Ebeling.' : 'se adelanta siempre el borrador.')); }
        else { const k = await ctx.elegir('<b>Franja libre ' + (n === 14 ? '⧗A' : '⧗B') + '</b> · Se elige una escena; la otra se pierde.', ramas.map(r => ({ t: r.t, tag: n === 28 && r.key === 'A' ? '+1 acción' : '' })), { cab: 'Franja libre' }); key = ramas[k].key; }
        v['rama' + n] = key; if (n === 28 && key === 'A') { v.borrador = true; toast('+1 acción en el presupuesto del cierre'); }
        save();
        for (const r of ramas) if (r.key === key) await ctx.jugar(r.items.filter(x => !(x.k === 'vin' && /^Clara escribe la entradilla/.test(x.plano) && false)));
        v['rama' + n + 'Hecha'] = true;
      };
      if (it.k === 'rama' && (n === 14 || n === 28) && v['rama' + n]) return async () => {};
      if (it.k === 'vin' && n === 18 && /^Los asaltos/.test(it.plano)) return () => Duelo.jugar({ t: 'Leandro Falcón · «La fuente»', sec: [] }, ctx);
      if (it.k === 'vin' && n === 29 && /^Plano detalle · tres fichas/.test(it.plano)) return () => L.linea(ctx);
      if (it.k === 'vin' && n === 36 && /^Pruebas del director/.test(it.plano)) return () => L.revision(ctx);
      if (it.k === 'vin' && n === 37 && /^Nodo breve/.test(it.plano)) return () => L.firma(ctx);
      return null;
    },
    async linea(ctx) {
      const v = ctx.vars, C = ctx.C;
      await ctx.narrar('Mini-juego de ordenar. Tres fichas: desembarco, revisiones, noches del bote.');
      if (!(C.pistas[P(16)] && C.pistas[P(7)] && C.pistas[P(13)])) { await ctx.narrar('Faltan fichas para ordenar la línea: se sigue igual, sin bloqueo.'); v.lineaOk = false; return; }
      const f = id => ({ id, t: C.pistas[id].nombre });
      v.lineaOk = await Cuaderno.linea({ titulo: 'Línea de tiempo de Albers', ayuda: 'Ordena: ¿qué pasó primero? ' + (v.intentos === 1 ? '**Un solo intento** (se contrastó).' : 'Tienes **dos intentos**.'), fichas: [f(P(13)), f(P(7)), f(P(16))], orden: [P(16), P(7), P(13)], intentos: v.intentos || 2 });
    },
    async firma(ctx) {
      const v = ctx.vars;
      const ops = [{ t: '«Lo firmo.»' }, { t: '«Lo firma *Juan de La Luz*.»' }, { t: '«¿Qué guarda en esa estantería?»', tag: 'personal' }];
      for (let i = 0; i < 4; i++) {
        const k = await ctx.elegir('Cirilo pide el original firmado.', ops, { cab: 'Nodo breve' });
        if (k === 0) { await ctx.decir('CLARA', 'Lo firmo.'); await ctx.narrar('Clara firma. El plomo sigue.'); v.firma = 'Clara Ruiz'; break; }
        if (k === 1) { await ctx.decir('CLARA', 'Lo firma *Juan de La Luz*.'); await ctx.decir('MAESTRO CIRILO', 'Un seudónimo no es un escondite, señorita. Es un estilo.', { mod: 'con una mueca' }); v.firma = 'Juan de La Luz'; break; }
        await ctx.decir('CLARA', '¿Qué guarda en esa estantería?'); await ctx.decir('MAESTRO CIRILO', 'Las galeradas que no salieron. Hay una de su padre. Un día se la enseño.'); ops[2].vista = true;
      }
    },
    async revision(ctx) {
      const v = ctx.vars, m = Mesa.asegurar(ctx); if (m.noEscribe) return;
      if (!m.revisado) Mesa.gastar(1, 'Revisión del director'); m.revisado = true; m.rojas = [];
      const t = m.titular;
      if ((t === 'T1' || t === 'T2') && !v.contraste) {
        await ctx.decir('DON ELADIO', 'Esto no se sostiene. Baje el tono o páselo a C7.');
        const k = await ctx.elegir('El titular', [{ t: 'Bajar el tono', tag: 'volver a E1' }, { t: 'Mantenerlo' }], { cab: 'Revisión del director' });
        if (k === 0) { const e1 = K.buscar(ctx.pagina(34), x => x.k === 'eleccion' && x.id === 'E1'); m.bajoTono = true; if (e1) await Mesa.eleccion(e1, ctx); }
        else m.rojas.push('T1/T2 sin contraste');
      }
      if (amaliaIdentificada(ctx)) {
        await ctx.decir('DON ELADIO', 'Esto quema una casa. ¿Tiene permiso?');
        const puede = m.acciones >= 1 && !m.rehecho;
        const k = await ctx.elegir('Amalia', [{ t: 'Rehacer sin identificarla', tag: puede ? '1 acción' : '🔒', bloq: !puede, porque: 'No queda tiempo para rehacer.' }, { t: 'Dejarlo así' }], { cab: 'Revisión del director' });
        if (k === 0) { Mesa.gastar(1, 'Rehacer'); m.rehecho = true; v.d3 = v.d3 === 'sinpermiso' ? 'fuente' : v.d3; if (m.fuentes) m.fuentes.amalia = 'desc'; m.parrafos = (m.parrafos || []).filter(c => c !== 'C6'); m.cambios = 'aceptar'; }
        else m.rojas.push('Amalia identificada');
      }
      if (m.atlantica || (m.fuentes && m.fuentes.matias === 'nombre')) {
        await ctx.decir('DOÑA ROSARIO', '¿Hay albarán y testimonio?');
        if (has(ctx, P(11), P(12))) await ctx.narrar('Los hay: el albarán y el testimonio. Pasa.'); else { await ctx.narrar('Falta el albarán o el testimonio.'); m.rojas.push('Atlántica sin albarán y testimonio'); }
      }
      if (t === 'T5' && ctx.tiene(P(17))) await ctx.decir('DON ELADIO', 'Eso es un periódico.');
      if (!m.rojas.length && !m.cambios) m.cambios = 'limpia';
      L.rigor(ctx); save();
    },
    rigor(ctx) {
      const v = ctx.vars, m = ctx.C.mesa || {}; if (m.noEscribe) { v.rigor = null; return null; }
      let r = 0; const t = m.titular;
      if (!(m.rojas || []).includes('T1/T2 sin contraste') && !(['T1', 'T2'].includes(t) && !v.contraste)) r++;
      if (!amaliaIdentificada(ctx)) r++;
      if (m.cambios === 'aceptar' || !(m.rojas || []).length) r++;
      if (['T1', 'T2'].includes(t) && !v.contraste) r = Math.min(r, 1);
      v.rigor = r; return r;
    },
    antes: { 33: async ctx => { Mesa.asegurar(ctx); } },
    despues: {
      2: async ctx => { // R5 «don Eladio, si se le preguntó antes»: pregunta opcional antes de salir de la redacción
        if (ctx.C.frases.R5) return;
        const k = await ctx.elegir('Antes de salir', [{ t: '«¿Y si el nombre que da Falcón es falso, don Eladio?»', tag: 'opcional' }, { t: 'Salir ya' }], { cab: 'Preguntar' });
        if (k === 0) { await ctx.decir('CLARA', '¿Y si el nombre que da Falcón es falso, don Eladio?'); await ctx.decir('DON ELADIO', 'Un nombre que no se sostiene mañana no es un nombre: es una querella.'); await frase(ctx, 'R5', 'Un nombre que no se sostiene mañana no es un nombre: es una querella.'); }
      },
      17: async ctx => { // R4 es la frase de Nerea; el guion la anota en la pág. 23 pero el duelo (pág. 18) la ofrece: se adelanta aquí
        if (ctx.C.frases.R4) return;
        await ctx.decir('NEREA', 'Saber no es poder publicar.'); await frase(ctx, 'R4', 'Saber no es poder publicar.');
      },
      37: async ctx => { L.rigor(ctx); await Mesa.imprimir(ctx); }
    },
    duelos: {
      'Leandro Falcón · «La fuente»': { clave: 'leandro', rival: 'LEANDRO', gana: 3, max: 5, aulaMax: 3, aulaGana: 2, debilita: true, neutra: 'Eso no está establecido.',
        rondas: (() => {
          const R = { R1: '«La discreción no es una confesión.»', R2: '«Ese hombre estaba en Tenerife. Tengo sellos, no rumores.»', R3: '«Una cinta no dice quién. Dice de qué.»', R4: '«Saber no es poder publicar.»', R5: '«Un nombre que no se sostiene mañana no es un nombre: es una querella.»' };
          const pullas = [['La ciudad ya lo sabe: yo solo le pongo cena.', 'R4'], ['Usted protege alemanes porque le gusta la precisión.', 'R3'], ['Un empleado de lista negra no necesita más prueba que la lista.', 'R2'], ['Si no sale mi columna, saldrá la de Santa Cruz, peor.', 'R5'], ['Juan de La Luz no firma lo que no puede sostener: por eso no firma.', 'R1']];
          return pullas.map(([x, bien], i) => ({ t: 'Asalto ' + (i + 1), rival: { q: 'LEANDRO', x: '«' + x + '»' },
            ops: Object.keys(R).map(r => ({ ok: r === bien ? 1 : 0, r, di: { q: 'CLARA', x: R[r] }, replica: r === bien ? null : null }))
              .concat([{ ok: 0, insulto: 1, di: { q: 'CLARA', x: '«Usted es un mentiroso.»' }, replica: { q: 'DON ELADIO', x: 'Aquí no se grita. Se responde.' } }]) }));
        })() }
    },
    mesa: {
      presupuesto: ctx => ctx.vars.borrador ? 3.5 : 2.5,
      titulares: [
        { c: 'T1', t: '«LOS SUBMARINOS DEL KÁISER CENAN EN LAS PALMAS»', nota: 'Sensacionalista; repite a Leandro. `rigor` queda en 1 como máximo si no hay contraste.' },
        { c: 'T2', t: '«¿Hay una base de submarinos en Gran Canaria?»', nota: 'Interrogativo. Promete más de lo que se puede sostener sin contraste.' },
        { c: 'T3', t: '«Carbón neutral, bote de noche: una cadena sale de la bahía»', ok: c => has(c, P(10), P(12), P(13), P(15)), porque: 'Requiere la goleta sin destino declarado, el testimonio de Matías, el bote que falta y las huellas de la cala.', nota: 'Sobrio. Centrado en el hecho.' },
        { c: 'T4', t: '«Cargadores sin contrato llevan de noche carbón a una costa sin nombre»', ok: c => (has(c, P(13), P(15)) || has(c, P(13), P(10))), porque: 'Requiere el bote que falta y las huellas de la cala (o la goleta sin destino declarado).', nota: 'Centrado en las personas. En la plana: «la costa sur», nunca el nombre de la cala.' },
        { c: 'T5', t: '«El rumor señaló a un inocente mientras un almacén de Triana hacía negocio»', ok: c => has(c, P(2), P(12), P(17)), porque: 'Requiere la columna de Leandro, el testimonio de Matías y el registro del hotel de Ebeling.', nota: 'Centrado en el daño del rumor y en el almacén.' }
      ],
      soloDisponibles: false,
      noEscribir: () => true,
      notaNoEscribir: 'Sin plana de este tema. Ño Bartolo pregonará otra cosa.',
      ayudaE2: 'Debe responder, en el tono de hoy: qué, quién, dónde, cuándo. No incluye el nombre de Amalia ni el de la cala. No incluye un número de submarino.',
      entradillas: ctx => [
        { c: 'L1', t: 'El hecho: «Durante varias noches de noviembre, un bote ha llevado de la bahía a la costa sur de la isla carbón comprado de forma legal, según han comprobado los redactores de este diario.»', ok: c => has(c, P(13), P(15)), porque: 'Requiere el bote que falta y las huellas de la cala.' },
        { c: 'L2', t: 'El rumor: «La columna que la semana pasada señaló a un empleado de una casa alemana apuntó a un hombre que esas noches estaba en Tenerife, según los registros de su hotel.»', ok: c => has(c, P(2), P(17)), porque: 'Requiere la columna de Leandro y el registro del hotel de Ebeling.' },
        { c: 'L3', t: 'La cadena: «Carbón vendido "a nombre del capitán" por una goleta neutral pasó por un almacén de Triana sin destino declarado, en las semanas en que la ciudad repetía el rumor de una base.»', ok: c => has(c, P(9), P(11)), porque: 'Requiere el carbón a nombre del capitán y los albaranes de Atlántica.' },
        { c: 'L4', t: 'La que afirma: «Submarinos alemanes se abastecen en la costa de Gran Canaria con carbón que sale de la bahía de La Luz.»', nota: 'Afirma lo que C7 va a negar: el director lo verá.' }
      ],
      parrafos: [
        { c: 'C1', t: '«En un escaparate de la calle de Cano apareció una cinta de gorra de marinero con la inscripción *Unterseeboots-Flottille*, "flotilla de submarinos". La cinta dice de qué; no dice de quién.»', ok: c => has(c, P(1), P(3)), porque: 'Requiere la cinta del álbum y la traducción de la cinta.', nota: 'La cinta: se describe el tipo de cinta, no el álbum de Arenales.' },
        { c: 'C2', t: '«La columna que señaló a un empleado de una casa alemana se equivocó de hombre: esas noches estaba en Tenerife, como acreditan los sellos y las fechas de su hotel.»', ok: c => has(c, P(2), P(17)), porque: 'Requiere la columna de Leandro y el registro del hotel de Ebeling.', nota: ctx => ctx.vars.d3 === 'permiso' ? 'Obligatorio con el permiso de Amalia: Ebeling, inocente con la misma letra.' : 'El rumor y Ebeling.' },
        { c: 'C3', t: '«Una goleta de bandera neutral descargó carbón consignado "a nombre del capitán", que acabó en un almacén sin destino declarado.»', ok: c => has(c, P(9), P(10)), porque: 'Requiere el carbón a nombre del capitán y la goleta sin destino declarado.', nota: 'To the master.' },
        { c: 'C4', t: '«El almacén lo compró de forma legal a un neutral; el destino nocturno del carbón no figura en el albarán.»', ok: c => has(c, P(11), P(12)), porque: 'Requiere los albaranes de Atlántica y el testimonio de Matías.', nota: 'El almacén. No es obligatorio nombrar *Atlántica*.' },
        { c: 'C5', t: '«Un bote falta del varadero las mismas noches; en una costa al sur de la isla hay huellas de quilla y sacos vacíos.»', ok: c => has(c, P(13), P(15)) && (c.tiene(P(14)) || true), porque: 'Requiere el bote que falta y las huellas de la cala (y mejor, los encargos de víveres).', nota: 'Las noches del bote. Nunca el nombre del lugar: «la costa sur».' },
        { c: 'C6', t: '«Un enfermo desembarcado fue atendido en una casa de la ciudad.»', texto: ctx => ctx.vars.d3 === 'sinpermiso' ? '«Un oficial alemán enfermo fue atendido en una consulta de Arenales, donde ayuda la hija del médico, que guardaba la cinta entre sus partituras.»' : '«Un enfermo desembarcado fue atendido en una casa de la ciudad.»', ok: c => c.tiene(P(16)) && c.vars.d3 && c.vars.d3 !== 'fuente', porque: 'Requiere el testimonio del oficial y que no se haya elegido «Una fuente que no podemos identificar» (o que se pidiera permiso).', nota: ctx => ctx.vars.d3 === 'sinpermiso' ? '⚠ Identifica a Amalia: sin permiso.' : 'Descrito sin identificar, con permiso.' },
        { c: 'C8', t: '«Un submarino puede abastecerse en el mar. Según la prensa de la isla, el *Laya* salió a buscar una base y no se probó ninguna. Dos fechas que coinciden no son una causa.»', ok: c => c.tiene(P(8)) && (c.tiene(P(21)) || c.tiene(P(5))), porque: 'Requiere la nota del hundimiento y la declaración de los tripulantes o el rumor de la base.', nota: 'El contrapeso.' },
        { c: 'C7', t: '«**Lo que no se ha establecido:** si algún submarino recibió algo; el lugar exacto; si hubo relación con algún ataque; de dónde salió, en última instancia, la cinta.»', oblig: true, nota: 'Obligatorio' }
      ],
      min: 3, max: 6,
      quitarC7: 'Si lo quito, esto deja de ser un periódico y pasa a ser la columna de Falcón.',
      extrasE3: ctx => ctx.tiene(P(11)) ? '<label style="display:flex;gap:8px;margin-top:10px;align-items:center"><input type="checkbox" id="atlantica"' + (ctx.C.mesa.atlantica ? ' checked' : '') + '> Nombrar a <i>Atlántica de Combustibles</i> en C4 (doña Rosario preguntará)</label>' : '',
      leerExtrasE3: c => { const x = c.querySelector('#atlantica'); return !!(x && x.checked); },
      aplicarExtrasE3(extra, ctx) { const m = ctx.C.mesa; m.atlantica = !!extra && m.parrafos.includes('C4'); if (ctx.vars.d3 === 'permiso' && !m.parrafos.includes('C2') && ctx.tiene(P(17))) { m.parrafos.push('C2'); toast('C2 se añade: es la condición de Amalia.'); } },
      fuentes: ctx => [
        { id: 'amalia', f: 'Doña Amalia', defecto: 'desc', warn: 1, aviso: 'Protegida. Se puede desmarcar con aviso y consecuencia.', desc: '«una fuente que no podemos identificar»', req: P(6) },
        { id: 'libro', f: 'El libro de consulta', defecto: 'sin', aviso: 'No se cita.', no: ['nombre', 'desc'], req: P(7) },
        { id: 'ebeling', f: 'Registro del hotel de Ebeling', defecto: 'nombre', aviso: 'Público: repara a un inocente.', desc: '«los registros de su hotel»', req: P(17) },
        { id: 'matias', f: 'Matías Rivero, de Atlántica', defecto: 'desc', aviso: 'Si se nombra, doña Rosario pregunta por el albarán.', desc: '«el almacén»', req: P(12) },
        { id: 'ward', f: 'Capitán Ward y la goleta', defecto: 'desc', aviso: 'Neutral; Evelyn traduce.', desc: '«una goleta neutral»', req: P(10) },
        { id: 'albers', f: 'El oficial desembarcado', defecto: 'sin', aviso: 'Licencia. Reservado: nunca un número de barco.', desc: '«un enfermo desembarcado»', no: ['nombre'], req: P(16) },
        { id: 'juanillo', f: 'Juanillo', defecto: 'sin', aviso: 'No se usa como fuente de la cala.', no: ['nombre', 'desc'] }
      ].filter(x => !x.req || ctx.tiene(x.req)),
      async trasE4(ctx) { const m = ctx.C.mesa; if (m.fuentes.amalia === 'nombre') { await ctx.decir('CLARA', '«Una fuente». Dos palabras que pesan más que un apellido.', { pens: true }); const k = await ctx.elegir('¿Desmarcar la protección de Amalia? Su nombre saldría en la plana.', [{ t: 'Volver a «una fuente que no podemos identificar»' }, { t: 'Mantener el nombre' }], { cab: 'Fuentes' }); if (k === 0) m.fuentes.amalia = 'desc'; } },
      async e5(it, ctx, hoja) {
        const m = ctx.C.mesa; const c7 = L.mesa.parrafos.find(p => p.c === 'C7');
        await hoja(it.t, 'Mesa de redacción · E5', '<p>' + md(c7.t) + '</p><p class="leyenda">Este párrafo no se puede quitar.</p><button class="btn" id="quitarC7" type="button">Intentar quitarlo</button>', [{ t: 'Dejarlo, y seguir', id: 'btnE5', fn: () => true }], c => c.querySelector('#quitarC7').addEventListener('click', () => toast('<i>Si lo quito, esto deja de ser un periódico y pasa a ser la columna de Falcón.</i>')));
      },
      plana(ctx) {
        const m = ctx.C.mesa || {}, v = ctx.vars;
        const base = { cabecera: 'EL ISTMO', subcabecera: 'Diario de la mañana · Las Palmas de Gran Canaria · ' + (v.calendario === 'enero' ? 'enero de 1917' : 'noviembre de 1916'), pie: 'Plana de ficción: *El Istmo* es un diario inventado. ' + (v.firma ? 'Firma: ' + v.firma + '.' : '') };
        if (m.noEscribe) return Object.assign(base, { titular: 'Sin plana de este tema', entradilla: '', parrafos: [{ t: 'La columna de Falcón ocupa la primera.' }] });
        const td = L.mesa.titulares.find(t => t.c === m.titular), ent = L.mesa.entradillas(ctx).find(e => e.c === m.entradilla);
        const pars = L.mesa.parrafos.filter(p => (m.parrafos || []).includes(p.c));
        const orden = pars.filter(p => p.c !== 'C7').concat(pars.filter(p => p.c === 'C7'));
        const fix = s => s.replace(/^«|»\.?$/g, '').replace(/\*\*/g, '').replace('El almacén lo compró', m.atlantica ? '*Atlántica de Combustibles* lo compró' : 'El almacén lo compró');
        const pl = Object.assign(base, { titular: td ? td.t.replace(/[«»]/g, '') : '', entradilla: ent ? ent.t.replace(/^[^:]+:\s*/, '').replace(/^«|»$/g, '') : '', parrafos: orden.map(p => ({ t: fix(p.texto ? p.texto(ctx) : p.t), c7: p.c === 'C7', roja: v.rigor != null && v.rigor <= 1 && p.c === 'C6' })) });
        if (m.fuentes && m.fuentes.amalia === 'nombre') pl.parrafos.splice(pl.parrafos.length - 1, 0, { t: 'Lo confirma doña Amalia Cifuentes, que administra una consulta de Arenales.', roja: true });
        pl.sello = v.rigor != null ? 'rigor ' + v.rigor + '/3' : '';
        if (m.tarde) pl.subcabecera += ' · un día tarde';
        return pl;
      }
    }
  };
  window.RI_LOGICA.c2 = L;
})();
