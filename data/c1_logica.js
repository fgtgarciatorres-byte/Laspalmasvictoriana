/* c1_logica.js · Caso 1 «El vapor que no quería luz» (febrero de 1910). Reglas del guion v4.1 que no son texto:
   D0 facciones, D1 acompañante, D2 muestra (con rescate), ⧗A, tablero N21 y D3 contraste, línea de tiempo N23, ⧗B, D4,
   mesa de redacción E1–E6 con presupuesto 2,5/3,5, revisión del director (N27), `rigor` 0–3 con C7 previo, desenlaces first-match (págs. 40–45).
   Los textos que se dicen salen del guion (data/c1_guion.js) o se copian aquí literalmente del guion cuando la regla los necesita. */
(() => {
  const K = window.RI_COMUN;
  const has = (ctx, ...ids) => ids.every(i => ctx.tiene(i));
  const T6 = { c: 'T6', t: '«Luz en todo el muelle: una fiesta de la modernidad»' };
  const PREGUNTA = { T1: '«¿Carbón mojado en La Luz?»', T2: '«¿El vapor que no quería luz?»' };
  const BARTOLO = { T1: '«¡Carbón mojado en La Luz! ¡Ya sabe usted quién moja!»', T2: '«¡El vapor que no quería luz! ¡Misterio en el muelle!»', T3: '«¡Irregularidades en el carboneo! ¡Lo cuenta *El Istmo* con pelos y señales!»', T4: '«¡Los cargadores piden cuentas! ¡Las soldadas, otra vez!»', T5: '«¡Una queja escrita para culpar a los de abajo! ¡Y con copia!»', T6: '«¡Luz en todo el muelle! ¡Fiesta de la modernidad!»' };
  const REACCION = { 3: 'La calle repite el titular sin añadirle nada.', 2: 'La calle discute el titular.', 1: 'La calle rellena los huecos con lo que ya pensaba.', 0: 'La calle rellena los huecos con lo que ya pensaba.' };
  const PLANA_RIGOR = { 3: 'Tu artículo, entero, con su titular.', 2: 'Tu artículo, con una frase rehecha por el director (se ve la huella del lápiz en la galerada guardada por Cirilo).', 1: 'Tu artículo, con la marca roja que no se corrigió. Al día siguiente, una carta pide aclaración.', 0: 'Tu artículo, con la marca roja que no se corrigió. Al día siguiente, una carta pide aclaración.' };
  const VALIDOS = [['P07', 'P10'], ['P10', 'P20'], ['P20', 'P21']];
  const esPar = (a, b, x, y) => (a === x && b === y) || (a === y && b === x);
  const modo = ctx => ctx.vars.muestra === false ? 'sinMuestra' : ctx.vars.d4 === 'silencio' ? 'silencio' : 'publish';
  const textoTitular = m => { const tf = m.titularFinal; if (tf && tf.length > 2) return tf; const c = tf && tf.length === 2 ? tf : m.titular; const d = (c === 'T6' ? T6 : (L.mesa.titulares || []).find(t => t.c === c)); return d ? d.t.replace(/[«»]/g, '') : c; };
  const L = {
    varsIni: { agente: null, fac: { puerto: 0, gremios: 0, prensa: 0, elites: 0 }, muestra: null, contraste: null, d4: null, franjaA: null, franjaB: null, borrador: false, pares: [], parValido: false, consentEvelyn: false, lineaOk: null, intentos: 2 },
    fondos: { 1: 'muelle_carbonera_noche', 2: 'inspeccion_portal', 3: 'redaccion_istmo', 4: 'inspeccion_despacho', 5: 'plaza_triana', 6: 'muelle_carbonera_bruma', 7: 'muelle_carbonera_bruma', 8: 'muelle_carbonera_bruma', 9: 'muelle_carbonera_bruma', 10: 'muelle_carbonera_bruma', 11: 'isleta_esquina', 12: 'isleta_esquina', 13: 'archivo_lectura', 14: 'redaccion_istmo', 15: 'muelle_carbonera_bruma', 16: 'oficina_consignataria', 17: 'oficina_consignataria', 18: 'oficina_consignataria', 19: 'plaza_triana', 20: 'hospital_san_martin_ext', 21: 'muelle_carbonera_noche', 22: 'gabinete_terraza_noche', 23: 'muelle_carbonera_bruma', 24: 'oficina_consignataria', 25: 'redaccion_istmo', 26: 'archivo_lectura', 27: 'oficina_consignataria', 28: 'oficina_consignataria', 29: 'oficina_consignataria', 30: 'muelle_carbonera_bruma', 31: 'muelle_carbonera_noche', 32: 'gabinete_terraza_noche', 33: 'plaza_triana', 34: 'redaccion_istmo', 35: 'redaccion_istmo', 36: 'redaccion_istmo', 37: 'taller_istmo', 38: 'taller_istmo', 39: 'muelle_carbonera_bruma', 40: 'muelle_carbonera_bruma', 41: 'oficina_consignataria', 42: 'plaza_triana', 43: 'muelle_carbonera_noche', 44: 'plaza_triana', 45: 'inspeccion_portal', 46: 'inspeccion_portal', 47: 'gabinete_terraza_noche', 48: 'taller_istmo' },
    fondosVin: { '20.2': 'hospital_sala', '11.1': 'isleta_esquina', '2.2': 'inspeccion_despacho', '45.2': 'plaza_triana' },
    reloj(ctx) { const m = ctx.C.mesa; if (m && ctx.pag.n >= 34 && ctx.pag.n <= 38) return '⧗ ' + String(m.acciones).replace('.', ',') + ' acciones · cierre a las siete'; },
    agentePresente(ag, ctx) { if (ag === 'clara' && ctx.vars.franjaA === 'hospital' && ctx.pag && ctx.pag.n === 20) return true; return ctx.vars.agente === ag; },
    condTexto: (c, ctx) => K.cond(c, ctx),
    vale(it, ctx) {
      const m42 = ctx.C.mesa || {}, t42 = m42.titularFinal && m42.titularFinal.length === 2 ? m42.titularFinal : m42.titular;
      if (it.v42) return it.v42 === 't4' ? t42 === 'T4' : t42 !== 'T4'; // pág. 42: variante T4 del guion
      if (it.v43) return it.v43 === 'no' ? !!m42.noEscribe : !m42.noEscribe; // pág. 43: «No escribir hoy» → solo «Movimiento del puerto»
      if (ctx.vars.cortarPag && ctx.vars.cortarPag === ctx.pag.n) return false; if (ctx.pag.n === 38 && it.k === 'vin') return !!(ctx.C.mesa && ctx.C.mesa.tarde && !ctx.C.mesa.leandroCede); },
    textoDecisiones(C) { const v = C.vars, o = []; const f = v.fac || {};
      if (C.decisiones.D0 !== undefined) o.push('Primera petición: **' + C.decisiones.D0 + '** (Puerto ' + f.puerto + ', Gremios ' + f.gremios + ', Prensa ' + f.prensa + ')');
      if (v.agente) o.push('Acompañante: **' + v.agente.charAt(0).toUpperCase() + v.agente.slice(1) + '**');
      if (v.muestra !== null) o.push('Muestra: **' + (v.muestra ? 'se compararon los sacos' : 'se marchó sin muestra') + '**');
      if (v.franjaA) o.push('⧗A · Clara: **' + (v.franjaA === 'leandro' ? 'la mesa de Leandro' : 'el hospital con Nerea') + '**');
      if (v.contraste !== null) o.push('Contraste: **' + (v.contraste ? 'muestra contrastada' : 'se quedó en hipótesis') + '**');
      if (v.lineaOk !== null) o.push('Línea de tiempo: **' + (v.lineaOk ? 'ordenada' : 'no encajó') + '**');
      if (v.franjaB) o.push('⧗B · **' + (v.franjaB === 'terraza' ? 'terraza del Gabinete' : 'adelantar el borrador (+1 acción)') + '**');
      if (v.d4) o.push('**' + (v.d4 === 'publish' ? 'Publicar una nota pública limitada' : 'Silencio negociado (Cajón)') + '**');
      if (C.mesa && (C.mesa.titular || C.mesa.noEscribe)) o.push('Titular: **' + (C.mesa.noEscribe ? 'No escribir hoy' : textoTitular(C.mesa)) + '**' + (v.rigor != null ? ' · rigor ' + v.rigor : ''));
      return o; },
    /* páginas que no se juegan */
    saltar(n, ctx) {
      const v = ctx.vars;
      if (n === 14) return v.franjaA !== 'leandro';
      if (v.muestra === false && ((n >= 9 && n <= 12) || (n >= 15 && n <= 33))) return true;
      if (n === 32 && state.aula) { v.franjaB = 'borrador'; v.borrador = true; return true; }
      if (n >= 40 && n <= 45) return n !== v.desenlace;
    },
    siguiente(n, ctx) { if (n === 39) return L.desenlace(ctx); if (n >= 40 && n <= 45) return 46; },
    desenlace(ctx) { const v = ctx.vars, f = v.fac; let d;
      if (f.gremios >= 1 && v.agente === 'tato' && v.contraste) d = 40;
      else if (v.agente === 'evelyn' && f.puerto >= 1 && v.d4 === 'silencio') d = 41;
      else if (v.agente === 'clara' && v.d4 === 'publish' && !v.contraste) d = 42;
      else if (v.muestra === false) d = 43;
      else if (v.d4 === 'publish' && v.contraste) d = 44;
      else d = 45;
      v.desenlace = d; return d; },
    resumenFin(ctx) { const v = ctx.vars, m = ctx.C.mesa || {}; return { d: v.desenlace, titulo: (ctx.pagina(v.desenlace) || {}).t, rigor: v.rigor, titular: m.noEscribe ? 'No escribir hoy' : (m.titularFinal || m.titular), tarde: !!m.tarde, agente: v.agente, contraste: v.contraste, d4: v.d4 }; },
    efecto: {
      D0(k, ctx) { const f = ctx.vars.fac; ['puerto', 'gremios', 'prensa'].forEach((x, i) => { if (i === k) f[x] += 1; }); toast(['Puerto', 'Gremios', 'Prensa'][k] + ' +1'); },
      D1(k, ctx) { ctx.vars.agente = ['tato', 'clara', 'evelyn'][k]; },
      D4(k, ctx) { ctx.vars.d4 = ['publish', 'silencio'][k]; }
    },
    decision: {
      async D2(it, ctx) {
        const v = ctx.vars, [comp, irse] = it.ops;
        let k = await ctx.elegir('<b>Decisión</b> · ' + md(it.t), [{ t: comp.t }, { t: irse.t }], { cab: 'Decisión' });
        if (k === 1) {
          await ctx.jugar(irse.items.filter(x => x.k === 'narr' || x.k === 'acot' || x.k === 'di'));
          k = await ctx.elegir('«Si te vas ahora, Nerea no volverá a esta investigación. Ramón seguirá fiándose de ti, pero no tendrás muestra. ¿Seguro?».', [{ t: '«Volver a la báscula»' }, { t: '«Irse de todos modos»' }], { cab: 'Confirmación' }) === 0 ? 0 : 1;
        }
        if (k === 0) { v.muestra = true; v.D2 = 'comparar'; await ctx.jugar(comp.items); }
        else { v.muestra = false; v.D2 = 'marcharse'; v.d4 = 'silencio'; await ctx.narrar('Nerea sale del muelle con la confianza de Ramón intacta.'); v.cortarPag = 8; }
      },
      async D3(it, ctx) {
        const v = ctx.vars, ops = it.ops, op = p => ops.find(o => (o.raw || '').startsWith(p));
        const evelynSinP18 = v.agente === 'evelyn' && !ctx.tiene('P18');
        const puede = v.parValido && !evelynSinP18;
        const dicho = o => o.items.filter(x => x.k !== 'nota' && x.k !== 'texto' && x.k !== 'acot').map(x => Object.assign({}, x, { k: 'di', q: 'NEREA' })); // las notas del guion no se dicen
        if (!v.parValido) await ctx.jugar(dicho(op('Sin par válido')));
        else if (evelynSinP18) await ctx.jugar(dicho(op('Ruta Evelyn sin P18')));
        const k = await ctx.elegir('<b>Decisión</b> · ¿Contrastar la muestra?<br><small>Contrastar ocupa la tarde: en la línea de tiempo solo habrá un intento' + (v.agente === 'evelyn' ? ' y Evelyn queda expuesta delante de su casa' : '') + '. No contrastar deja dos intentos, pero T3 y T5 se cierran y C1 sale «según testimonios de la cuadrilla».</small>',
          [{ t: 'Contrastar', bloq: !puede, porque: 'Hace falta un par válido en el tablero (la muestra de carbón y el riego después de la pesada, el riego después de la pesada y la confesión de Sebastián o la confesión de Sebastián y la observación nocturna)' + (v.agente === 'evelyn' ? ' y, en la ruta Evelyn, la orden de carboneo nocturno' : '') + '.', tag: puede ? '' : '🔒' }, { t: 'Quedarse con la hipótesis' }], { cab: 'Decisión' });
        const cont = op('Contrastar →'), hip = op('Quedarse con la hipótesis');
        if (k === 0) {
          v.contraste = true; v.D3 = 'contrastar'; v.intentos = 1;
          /* la línea del acompañante elegido (D1); la de Evelyn venía como nota del guion por sus P-id */
          const nombreAg = { tato: /^Tato\b/, clara: /^Clara\b/, evelyn: /^Evelyn\b/ }[v.agente];
          const via = nombreAg && cont.items.find(x => (x.k === 'narr' || x.k === 'nota' || x.k === 'texto') && nombreAg.test((x.x || '').trim()));
          if (via) await ctx.narrar(via.x.replace(/\s*\((?:C\d-)?P\d{2}[a-z]?\)/g, ''));
          await ctx.jugar(cont.items.filter(x => x.k === 'pista'));
        } else { v.contraste = false; v.D3 = 'hipotesis'; v.intentos = 2; await ctx.jugar(hip.items.filter(x => x.k === 'pista')); }
        const pens = (it.pre || []).find(x => x.k === 'di'); if (pens) await ctx.decir(pens.q, pens.x, { pens: true });
      }
    },
    franja: {
      async '⧗A'(it, ctx) {
        const v = ctx.vars; let k;
        if (state.aula) { k = 1; await ctx.nota('Ruta de aula: Clara va al hospital con Nerea esa tarde (la pág. 14 se omite).'); }
        else k = await ctx.elegir('<b>Franja libre ⧗A</b> · ' + md(it.t) + '<br><small>Clara elige una de dos escenas.</small>', [{ t: 'Ir a la mesa de Leandro', tag: 'pág. 14' }, { t: 'Ir al hospital con Nerea esa tarde', tag: 'pág. 20' }], { cab: 'Franja libre' });
        v.franjaA = k === 0 ? 'leandro' : 'hospital';
      },
      async '⧗B'(it, ctx) {
        const v = ctx.vars;
        const k = await ctx.elegir('<b>Franja libre ⧗B</b> · ' + md(it.t) + '<br><small>Una de dos.</small>', [{ t: 'Subir a la terraza del Gabinete' }, { t: 'Quedarse con Clara a adelantar el borrador', tag: '+1 acción el jueves' }], { cab: 'Franja libre' });
        if (k === 0) { v.franjaB = 'terraza'; return; }
        v.franjaB = 'borrador'; v.borrador = true;
        ctx.ponerFondo('redaccion_istmo');
        await ctx.narrar('Clara y Nerea, en la redacción, con dos tazas y el corcho.');
        await ctx.decir('CLARA', 'Si mañana me dan las siete, que me encuentren con medio artículo hecho.');
        toast('+1 acción en el presupuesto del jueves');
        v.cortarPag = 32;
      }
    },
    intercept(it, ctx) {
      const v = ctx.vars;
      if (it.k === 'nodo' && it.id === 'N21') return () => L.tablero(it, ctx);
      if (it.k === 'nodo' && it.id === 'N26') return () => L.consentimiento(it, ctx);
      if (it.k === 'nodo' && it.id === 'N27') return () => L.revision(ctx);
      if (it.k === 'calculo') return async () => { L.rigor(ctx); };
      if (it.k === 'linea') return () => L.linea(it, ctx);
      if (it.k === 'eleccion' && it.id === 'E3' && ctx.tiene('P26') && !v.n26) return async () => { const n26 = K.buscar(ctx.pag, x => x.k === 'nodo' && x.id === 'N26'); if (n26) await L.consentimiento(n26, ctx); await Mesa.eleccion(it, ctx); };
      return null;
    },
    /* N21 · el tablero: el jugador clava pares; las reacciones son las del guion */
    async tablero(it, ctx) {
      const v = ctx.vars;
      if (it.extra && !/el jugador/.test(it.extra)) await ctx.narrar(it.extra.replace(/[()*]/g, ''));
      for (let vuelta = 0; vuelta < 12; vuelta++) {
        const fichas = Object.values(ctx.C.pistas).filter(p => p.estado !== 'Reservado' || p.id === 'P18');
        const par = await Cuaderno.tablero({ titulo: 'Conexiones del tablero', ayuda: 'Une dos fichas con un hilo. Un par vale para contrastar si son **dos fuentes independientes** que dicen lo mismo. ' + (v.parValido ? '✅ Ya tienes un par válido clavado.' : 'Aún no hay ningún par válido.') + ' Cuando termines, deja el corcho.', fichas });
        if (!par) { if (!v.parValido && vuelta === 0 && fichas.length > 1) { if (!(await confirmar('Aún no has clavado ningún par válido. Sin él no podrás contrastar la muestra. ¿Dejar el corcho igualmente?', 'Dejar el corcho', 'Seguir en el tablero'))) continue; } break; }
        const [a, b] = par; Sonido.sfx('clic');
        const guion = it.ops.find(o => { const ids = (o.raw.match(/P\d{2}/g) || []).slice(0, 2); return ids.length === 2 && esPar(a, b, ids[0], ids[1]); });
        const valido = VALIDOS.some(([x, y]) => esPar(a, b, x, y));
        const tipo = valido ? 'valido' : guion && /rojo/.test(guion.raw) ? 'rojo' : guion && /gris/.test(guion.raw) ? 'gris' : 'flojo';
        if (!v.pares.some(p => esPar(a, b, p.a, p.b))) v.pares.push({ a, b, tipo, texto: guion ? guion.t.replace(/^P\d+ \+ P\d+ /, '') : (valido ? 'dos fuentes independientes' : 'el hilo queda flojo') });
        if (valido) v.parValido = true;
        if (guion) await ctx.jugar(guion.items.map(x => (x.k === 'narr' || x.k === 'texto') ? Object.assign({}, x, { k: 'narr', x: 'El hilo: ' + x.x }) : x));
        else if (valido) await ctx.decir('NEREA', 'Dos fuentes que no se han puesto de acuerdo y dicen lo mismo. Ese hilo aguanta.');
        else await ctx.narrar('El hilo queda flojo: una cosa no prueba la otra. Es contexto, no contraste.');
        save();
      }
    },
    /* N23 · línea de tiempo (pág. 27) */
    async linea(it, ctx) {
      const v = ctx.vars, P = id => ctx.C.pistas[id];
      const mid = P('P22') ? 'P22' : P('P24') ? 'P24' : null;
      const ok = mid && P('P23') && P('P01');
      const [bien, mal] = it.ops;
      let res = false;
      if (ok) {
        const ficha = id => ({ id, t: P(id).nombre });
        res = await Cuaderno.linea({ titulo: 'Línea de tiempo', ayuda: 'Ordena las tres fichas sobre la mesa: qué pasó primero, qué después y qué al final. ' + (v.intentos === 1 ? 'Hollis tiene prisa: **un solo intento**.' : 'Tienes **dos intentos**.'), fichas: [ficha('P01'), ficha(mid), ficha('P23')], orden: ['P23', mid, 'P01'], intentos: v.intentos || 2 });
      } else await ctx.narrar('Faltan fichas para ordenar la línea de tiempo.');
      v.lineaOk = res;
      if (res) { await ctx.jugar(bien.items); toast('Confianza +1 con Evelyn'); } else await ctx.jugar(mal.items);
    },
    /* N26 · consentimiento de Evelyn (½ acción) */
    async consentimiento(it, ctx) {
      const v = ctx.vars; if (v.n26) return; v.n26 = true;
      if (!ctx.tiene('P26')) return;
      Mesa.asegurar(ctx);
      const k = await ctx.elegir('<b>El consentimiento de Evelyn</b><br><small>Clara cruza a la consignataria antes de las siete. Gasta media acción.</small>', [{ t: 'Cruzar a la consignataria', tag: '½ acción' }, { t: 'No preguntar' }], { cab: 'Mesa de redacción' });
      if (k === 1) { const np = it.ops.find(o => /^No preguntar/.test(o.raw)); await ctx.narrar('C6 sigue con candado.'); v.consentEvelyn = false; return; }
      Mesa.gastar(0.5, 'Consentimiento de Evelyn');
      ctx.ponerFondo('oficina_consignataria');
      const ops = it.ops.filter(o => !/^No preguntar/.test(o.raw));
      const vistos = [];
      for (;;) {
        const l = ops.map((o, i) => ({ t: o.t, vista: vistos.includes(i), tag: o.personal ? 'personal' : '' })).concat([{ t: 'Volver a la mesa' }]);
        const j = await ctx.elegir('<b>Evelyn</b>, en la consignataria, antes de abrir.', l, { cab: 'Preguntar' });
        if (j === ops.length) break;
        if (!vistos.includes(j)) vistos.push(j);
        await ctx.decir('CLARA', ops[j].dice || ops[j].t); await ctx.jugar(ops[j].items);
        if (j === 0) { v.consentEvelyn = true; toast('C6 se desbloquea sin nombre'); }
      }
      ctx.ponerFondo('redaccion_istmo');
    },
    /* N27 · revisión del director (pág. 36) */
    async revision(ctx) {
      const v = ctx.vars, m = Mesa.asegurar(ctx);
      if (m.noEscribe) { await ctx.decir('DON ELADIO', 'Tres preguntas, Ruiz. Ya se las sabe.'); return; }
      if (!m.revisado) Mesa.gastar(1, 'Revisión del director');
      m.revisado = true; m.rojas = []; m.azules = []; m.q1Roja = false;
      const tit = () => m.titularFinal || m.titular, fu = m.fuentes || {}, pr = m.proteccion || {};
      await ctx.narrar('', { titulo: 'Revisión', html: '<b>1 · «¿Quién lo dice?»</b>' });
      if (v.contraste) { await ctx.decir('DON ELADIO', 'Lo dice una cuadrilla, una muestra y una noticia de enero. Bien. *(Lápiz azul: ✓.)*'); m.azules.push('¿Quién lo dice?'); }
      else {
        await ctx.decir('DON ELADIO', 'Lo dice un rumor muy bien vestido. *(Lápiz rojo.)* ¿Quiere que lo pasemos a interrogación?');
        const k = await ctx.elegir('¿Pasar el titular a interrogación?', [{ t: '«Sí»' }, { t: '«No»' }], { cab: 'Revisión del director' });
        if (k === 0 && PREGUNTA[m.titular]) { m.titularFinal = PREGUNTA[m.titular].replace(/[«»]/g, ''); m.azules.push('Titular en interrogación'); toast('El titular pasa a pregunta: ' + PREGUNTA[m.titular]); }
        else if (k === 0) { m.azules.push('Interrogación'); }
        else { m.rojas.push('¿Quién lo dice?'); m.q1Roja = true; }
      }
      if ((m.parrafos || []).includes('C4b')) {
        if (!m.c4bDoble) { await ctx.decir('DON ELADIO', '«Según la familia». Bien dicho: así sabe el lector de dónde viene. *(Lápiz azul.)*'); m.azules.push('C4b'); }
      }
      await ctx.narrar('', { titulo: 'Revisión', html: '<b>2 · «¿Lo podemos sostener mañana?»</b>' });
      if (tit() === 'T5' && (m.parrafos || []).includes('C6') && v.consentEvelyn) {
        await ctx.decir('DON ELADIO', 'Si mañana viene el abogado de alguien, ¿qué le enseño?');
        await ctx.decir('CLARA', 'Que hay una copia del dictado, que la cuadrilla lo ha firmado y que la Inspección tiene la nota del sello.');
        await ctx.decir('DON ELADIO', 'Sale. Pero sin el nombre del accionista. El nombre lo pondrá el juez, si quiere.');
      }
      if (fu.rivero === 'nombre') {
        await ctx.decir('DON ELADIO', '¿Le oyeron decirlo en una terraza? Eso es una conversación, no una declaración. *(Lápiz rojo sobre el nombre.)*');
        const k = await ctx.elegir('El nombre de Rivero', [{ t: '«Aceptar el cambio»', tag: '«un accionista local»' }, { t: '«Mantener el nombre»' }], { cab: 'Revisión del director' });
        if (k === 0) fu.rivero = 'desc'; else { m.rojas.push('Rivero con nombre'); m.riveroNombre = true; }
      }
      await ctx.decir('DON ELADIO', 'Lo que no sabemos también es noticia. Y es la que nos salva.', { mod: 'ante C7' });
      await ctx.narrar('', { titulo: 'Revisión', html: '<b>3 · «¿A quién le cae encima?»</b>' });
      if (m.titular === 'T1' && !v.contraste) await ctx.decir('DON ELADIO', 'A los que mojaron. No a los que lo mandaron. ¿Es eso lo que quiere?');
      if (['T3', 'T4'].includes(tit())) await ctx.decir('DON ELADIO', 'A la casa, que puede pagarlo. Y no a la cuadrilla, que no puede. Eso me gusta.');
      for (const [id, nom] of [['sebastian', 'Sebastián'], ['evelyn', 'Evelyn']]) if (fu[id] === 'nombre' && pr[id] === false) {
        await ctx.decir('DON ELADIO', '¿Le dio permiso? … Entonces no. A un hombre que se juega el jornal no se le imprime con nombre y apellido porque a nosotros nos quede más bonito. *(Lápiz rojo sobre el nombre.)*');
        m.rojas.push(nom + ' con nombre'); m.nombreRojo = m.nombreRojo || []; m.nombreRojo.push(id);
      }
      await ctx.decir('DON ELADIO', 'Aquí no se imprimen niños, Ruiz.', { mod: 'Juanillo, bloqueado' });
      await ctx.narrar('', { titulo: 'Revisión', html: '<b>4 · La cuarta pregunta, de doña Rosario: «¿Quién lo paga?»</b>' });
      await ctx.decir('DOÑA ROSARIO', '*Hale, Morrow & Co.* retira la media página si sale esto. Eso es el papel de un mes.');
      const ops = [{ t: '«Que la retiren.»' }, { t: '«Bajar el tono para conservarla.»' }, { t: '«La crónica de Leandro también la paga alguien.»', bloq: !ctx.tiene('P15'), porque: 'Requiere la gacetilla pagada (pág. 14).', tag: ctx.tiene('P15') ? '' : '🔒' }];
      const k = await ctx.elegir('¿Quién lo paga?', ops, { cab: 'Revisión del director' });
      if (k === 0) { await ctx.decir('DON ELADIO', 'Saldrá con media página en blanco. Y que la ciudad se pregunte por qué.'); v.fac.puerto -= 1; v.fac.prensa += 1; m.anuncio = 'retirado'; toast('Puerto −1 · Prensa +1'); }
      else if (k === 1) { const baja = { T5: 'T3', T3: 'T4' }; if (baja[tit()]) { m.titularFinal = baja[tit()]; toast('El titular baja un grado: ' + textoTitular(m)); } m.parrafos = (m.parrafos || []).filter(c => c !== 'C6'); await ctx.decir('DOÑA ROSARIO', 'Gracias, Ruiz. No se lo diré a nadie. Ni a usted.'); m.anuncio = 'conservado'; }
      else { await ctx.narrar('Don Eladio deja el lápiz.'); await ctx.decir('DON ELADIO', 'Lo sé. *(Pausa.)* La fiesta va en la página dos. Y sin adjetivos.'); m.leandroCede = true; await ctx.decir('LEANDRO', 'Bien jugado, Ruiz. Me debes un vermut.', { mod: 'desde su mesa, sin levantar la vista' }); }
      save();
    },
    rigor(ctx) {
      const v = ctx.vars, m = ctx.C.mesa || {}; if (m.noEscribe) { v.rigor = null; return null; }
      const fu = m.fuentes || {}, pr = m.proteccion || {};
      let r = 0;
      if (!m.q1Roja) r++;
      const nombreSinPermiso = ['sebastian', 'evelyn'].some(id => fu[id] === 'nombre' && pr[id] === false && !(m.cambios === 'aceptar' && (m.nombreRojo || []).includes(id)));
      if (!nombreSinPermiso) r++;
      if (m.cambios === 'aceptar' || !(m.rojas || []).length) r++;
      if (['T1', 'T2'].includes(m.titular) && !v.contraste) r = Math.min(r, 1);
      v.rigor = r; m.nombreSinPermiso = nombreSinPermiso; return r;
    },
    antes: {
      38: async ctx => { const m = ctx.C.mesa || {}; if (!m.tarde || m.leandroCede) await ctx.narrar('Si el original llega antes de las siete: la plana sale con la edición del jueves, a la vez que zarpa el *Meridian*.'); },
      34: async ctx => { Mesa.asegurar(ctx); }
    },
    despues: {
      37: async ctx => { L.rigor(ctx); await Mesa.imprimir(ctx); },
      39: async ctx => {
        const m = ctx.C.mesa || {}, v = ctx.vars; const pub = m && !m.noEscribe && (m.titular || m.tarde);
        const tit = m.tarde && !m.leandroCede ? 'T6' : (m.noEscribe ? 'T6' : (m.titularFinal && m.titularFinal.length === 2 ? m.titularFinal : m.titular));
        if (tit) await ctx.decir('ÑO BARTOLO', (BARTOLO[tit] || BARTOLO[m.titular] || '').replace(/[«»]/g, ''));
        if (v.rigor != null && !m.noEscribe) { await ctx.narrar('', { titulo: 'La plana y la ciudad · rigor ' + v.rigor, html: '<b>Plana:</b> ' + md(PLANA_RIGOR[v.rigor]) + '<br><b>Reacción:</b> ' + md(REACCION[v.rigor]) }); }
      },
      40: async ctx => L.consecuencias(ctx), 41: async ctx => L.consecuencias(ctx), 42: async ctx => L.consecuencias(ctx), 43: async ctx => L.consecuencias(ctx), 44: async ctx => L.consecuencias(ctx), 45: async ctx => L.consecuencias(ctx)
    },
    async consecuencias(ctx) {
      const m = ctx.C.mesa || {}, fu = m.fuentes || {}, pr = m.proteccion || {};
      if (m.nombreSinPermiso) {
        if (fu.sebastian === 'nombre' && pr.sebastian === false) await ctx.narrar('**Sebastián** no vuelve a ser llamado a la faena esa semana.');
        if (fu.evelyn === 'nombre' && pr.evelyn === false) await ctx.narrar('**Evelyn** deja de hablar a Nerea: su mesa está vacía cuando Nerea pasa.');
      }
      if (m.riveroNombre) await ctx.narrar('Llega un pasante con una carta de rectificación.');
    },
    duelos: {
      16: { clave: 'pryce', gana: 2, max: 3 },
      22: { clave: 'rivero', gana: 3, max: 7, aleatorio: true, aulaMax: 5, aulaOmitir: [1, 6] }
    },
    mesa: {
      presupuesto: ctx => ctx.vars.borrador ? 3.5 : 2.5,
      titulares: [
        { c: 'T1', t: '«CARBÓN MOJADO EN LA LUZ»', ok: ctx => modo(ctx) === 'publish', porque: 'Solo con «publicar».', nota: 'Sensacionalista. La calle leerá «los peones».' },
        { c: 'T2', t: '«El vapor que no quería luz»', ok: ctx => modo(ctx) === 'publish', porque: 'Solo con «publicar».', nota: 'Literario. Es el rumor convertido en título; promete más de lo que el texto sostiene sin contraste.' },
        { c: 'T3', t: '«Irregularidades en el carboneo nocturno de un vapor en La Luz»', ok: ctx => modo(ctx) === 'publish' && !!ctx.vars.contraste, porque: 'Requiere la muestra contrastada.', nota: 'Sobrio. Centrado en el hecho.' },
        { c: 'T4', t: '«Cargadores de La Luz piden revisar las soldadas tras un accidente nocturno»', ok: ctx => modo(ctx) === 'sinMuestra' ? ctx.tiene('P14') : (has(ctx, 'P14', 'P11') || ctx.tiene('P28')), porque: 'Requiere la noticia de las soldadas y las soldadas que no cubren la noche, o la declaración colectiva.', nota: 'Centrado en las personas. Disponible también en modo silencio, porque no depende del expediente.' },
        { c: 'T5', t: '«Una queja escrita para culpar a los de abajo»', ok: ctx => modo(ctx) === 'publish' && has(ctx, 'P26', 'P23') && !!ctx.vars.contraste, porque: 'Requiere la copia de la queja dictada y el recado con el sello y la muestra contrastada.', nota: 'Centrado en las instituciones. Es el más fuerte. El director lo pondrá a prueba.' }
      ],
      noEscribir: ctx => modo(ctx) !== 'publish',
      notaNoEscribir: 'La primera plana la ocupará la crónica de Leandro (T6, «Luz en todo el muelle: una fiesta de la modernidad»).',
      entradillas: ctx => {
        const e = ctx.pagina(34) && K.buscar(ctx.pagina(34), x => x.k === 'eleccion' && x.id === 'E2'); const txt = i => e ? K.limpiar(e.ops[i].items[0].x).replace(/\s*\*?\(Requiere [^)]*\)\*?\s*$/, '') : ''; // la condición del guion no se imprime en la plana
        return [{ c: 'L1', t: 'El hecho: ' + txt(0), ok: c => has(c, 'P07', 'P10'), porque: 'Requiere la muestra de carbón y el riego después de la pesada.' }, { c: 'L2', t: 'Las personas: ' + txt(1), ok: c => c.tiene('P20') || c.tiene('P28'), porque: 'Requiere la confesión de Sebastián o la declaración colectiva.' }, { c: 'L3', t: 'Las instituciones: ' + txt(2), ok: c => c.tiene('P26') || has(c, 'P01', 'P10', 'P20'), porque: 'Requiere la copia de la queja dictada, o la queja del capitán y el riego después de la pesada y la confesión de Sebastián.' }];
      },
      parrafos: [
        { c: 'C1', t: '«Se comprobaron sacos de distinta humedad y peso, regados tras la pesada por orden de un mando de la carbonera.»', texto: ctx => ctx.vars.contraste ? '«Se comprobaron sacos de distinta humedad y peso, regados tras la pesada por orden de un mando de la carbonera.»' : '«Según testimonios de la cuadrilla, se comprobaron sacos de distinta humedad y peso, regados tras la pesada por orden de un mando de la carbonera.»', ok: ctx => modo(ctx) === 'publish' && has(ctx, 'P07', 'P10'), porque: 'Requiere la muestra de carbón y el riego después de la pesada (y la nota de Nerea).', nota: ctx => ctx.vars.contraste ? 'Público · contrastado' : 'Sin contraste: «según testimonios de la cuadrilla».' },
        { c: 'C2', t: '«Varios trabajadores declaran el desvío de sacos secos a una gabarra sin luz por la banda de mar.»', ok: ctx => modo(ctx) === 'publish' && has(ctx, 'P20', 'P21'), porque: 'Requiere la confesión de Sebastián y la observación nocturna.', nota: ctx => ctx.vars.agente === 'clara' ? 'Clara también lo vio: la observación es suya.' : 'Público' },
        { c: 'C3', t: '«La orden de carbonear en el tramo sin luz no la dio el capitán, sino un oficial del vapor.»', ok: ctx => modo(ctx) === 'publish' && ctx.tiene('P18') && ctx.vars.contraste && ctx.vars.agente === 'evelyn', porque: 'Requiere la orden de carboneo nocturno y el contraste por la vía Evelyn (Hollis como testigo).', nota: 'Reservado → Público solo por esa vía' },
        { c: 'C4a', t: '«En enero, obreros de varias carboneras ya habían reclamado que se suprimieran las cuatro soldadas que se les retienen para médico y botica (*El Progreso*, 7/01/1910).»', ok: ctx => ctx.tiene('P14'), porque: 'Requiere la noticia de las soldadas.', nota: 'Público · Dato' },
        { c: 'C4b', t: '«Según la familia del herido, el accidente de esta semana no quedó cubierto por ese descuento.»', texto: ctx => ctx.C.mesa && ctx.C.mesa.c4bDoble ? '«Según la familia del herido y el hospital, el volante del accidente sigue sin firmar».' : '«Según la familia del herido, el accidente de esta semana no quedó cubierto por ese descuento.»', ok: ctx => ctx.tiene('P11'), porque: 'Requiere las soldadas que no cubren la noche.', nota: ctx => ctx.tiene('P11b') ? 'Con segunda fuente (el volante sin firmar): «según la familia del herido y el hospital».' : 'Público · Testimonio. La segunda fuente pide el volante sin firmar o cruzar al hospital ahora (½ acción).' },
        { c: 'C9', t: '«La ley de accidentes del trabajo de 1900 obliga al patrono a pagar la asistencia médica y la mitad del jornal mientras el obrero no pueda trabajar, e incluye expresamente a quienes cargan y descargan.»', ok: ctx => ctx.tiene('P31'), porque: 'Requiere la ley de accidentes de 1900.', nota: 'Público · Dato' },
        { c: 'C5', t: '«La Sociedad de Obreros Cargadores de Carbón ha presentado una declaración colectiva firmada por la cuadrilla nocturna.»', ok: ctx => ctx.tiene('P28'), porque: 'Requiere la declaración colectiva.', nota: 'Público' },
        { c: 'C6', t: '«La frase que culpa a los peones se añadió al dictado de la queja en presencia de un accionista local, según una copia del dictado.»', ok: ctx => modo(ctx) === 'publish' && ctx.tiene('P26') && ctx.vars.consentEvelyn, porque: 'Requiere la copia de la queja dictada y el consentimiento de Evelyn. *No. Ya lo hice una vez sin preguntar.*', nota: 'Reservado → Público con consentimiento' },
        { c: 'C7', t: '«**Lo que no se ha establecido:** el destino final del carbón desviado, si ha ocurrido con otros vapores y qué responsabilidad tiene cada persona. La Inspección de Trabajo ha recibido la declaración y no ha concluido.»', oblig: true, nota: 'Obligatorio' },
        { c: 'C8', t: '«Las carboneras del puerto venden a un precio acordado entre ellas, lo que deja poco margen salvo en los costes de la faena.»', ok: ctx => ctx.tiene('P19'), porque: 'Requiere el precio único entre carboneras.', nota: 'Público · Dato (sin fecha en la fuente)' }
      ],
      quitarC7: 'C7 es obligatorio: lo que no sabemos también es noticia.',
      extrasE3: ctx => (ctx.tiene('P11') && !ctx.tiene('P11b')) ? '<label style="display:flex;gap:8px;margin-top:10px;align-items:center"><input type="checkbox" id="c4bHospital"' + (ctx.C.mesa.c4bDoble ? ' checked disabled' : '') + '> Cruzar al hospital a por la segunda fuente de C4b (½ acción)</label>' : '',
      leerExtrasE3: c => { const x = c.querySelector('#c4bHospital'); return x && x.checked && !x.disabled; },
      aplicarExtrasE3(extra, ctx) { const m = ctx.C.mesa; if (ctx.tiene('P11b')) m.c4bDoble = true; else if (extra) { Mesa.gastar(0.5, 'Segunda fuente del hospital'); m.c4bDoble = true; } },
      fuentes: ctx => {
        const f = [{ id: 'progreso', f: '*El Progreso*, 7/01/1910', defecto: 'nombre', aviso: 'Recomendado con nombre.', desc: 'un diario de Tenerife', req: 'P14' },
          { id: 'sociedad', f: 'La Sociedad de Obreros Cargadores de Carbón', defecto: 'nombre', aviso: 'Con su permiso.', desc: 'una sociedad obrera', req: 'P28' },
          { id: 'sebastian', f: 'Sebastián', defecto: 'desc', warn: 1, aviso: '⚠ Pidió que no.', desc: '«un trabajador herido»', req: 'P20' },
          { id: 'evelyn', f: 'Evelyn', defecto: 'desc', warn: 1, aviso: '⚠ Pidió que no.', desc: '«una copia del dictado»', req: 'P26' },
          { id: 'perera', f: 'Andrés Perera', defecto: 'desc', aviso: 'Desaconsejado con nombre: Nerea avisa.', desc: '«un operario»', req: 'P23' },
          { id: 'inspeccion', f: 'La Inspección', defecto: 'desc', aviso: 'Con nombre solo con «publicar».', desc: '«fuentes de la Inspección»', no: modo(ctx) === 'publish' ? [] : ['nombre'] },
          { id: 'rivero', f: 'Don Agustín Rivero', defecto: 'desc', aviso: 'Riesgo: no hay documento; el director lo pregunta.', desc: '«un accionista local»', req: 'P22' }];
        return f.filter(x => !x.req || ctx.tiene(x.req));
      },
      async trasE4(ctx) {
        const m = ctx.C.mesa;
        for (const id of ['sebastian', 'evelyn']) if (m.fuentes[id] === 'nombre') {
          await ctx.decir('CLARA', 'Me pidió que no. Lo dijo sin nombre, y yo le dije que sí.', { pens: true });
          const k = await ctx.elegir('¿Mantener el nombre de ' + (id === 'sebastian' ? 'Sebastián' : 'Evelyn') + '?', [{ t: 'Mantener el nombre' }, { t: 'Volver a la descripción' }], { cab: 'Fuentes' });
          if (k === 1) m.fuentes[id] = 'desc'; else { m.proteccion = m.proteccion || {}; m.proteccion[id] = false; }
        }
        if (m.fuentes.perera === 'nombre') await ctx.decir('NEREA', 'A Perera, con nombre, le puede costar el puesto por una nota.', { mod: 'aviso' });
      },
      proteccion: ctx => {
        const m = ctx.C.mesa || {}, fu = m.fuentes || {};
        return [{ id: 'juanillo', q: 'Juanillo y su dibujo', estado: '🔒 Protegido, no se puede desmarcar (única línea roja)', porque: '«Es un niño. No es fuente y este periódico no lo publica nunca.»', fijo: true, bloqueo: 'Aquí no se imprimen niños.' },
          { id: 'sebastian', q: 'Nombre de Sebastián', estado: 'Protegido (lo pidió él; se puede desmarcar con aviso)', porque: '«Lo dijo sin nombre. Cambiarlo es traicionar la fuente.»', marcado: fu.sebastian !== 'nombre' },
          { id: 'evelyn', q: 'Nombre de Evelyn', estado: 'Protegido (se puede desmarcar con aviso)', porque: '«Lo enseñó en confianza.»', marcado: fu.evelyn !== 'nombre' },
          { id: 'perera', q: 'Nombre de Perera', estado: 'Recomendado', porque: '«Puede perder el trabajo por una nota.»', marcado: fu.perera !== 'nombre' },
          { id: 'ramon', q: 'Nombre de Ramón', estado: 'Decisión libre', porque: '«Mandó regar, pero también obedecía. ¿Lo nombra el artículo o el expediente?»', marcado: false }];
      },
      async trasE5(ctx) { const m = ctx.C.mesa, fu = m.fuentes || {}, pr = m.proteccion || {};
        ['sebastian', 'evelyn'].forEach(id => { if (pr[id] === false && fu[id] !== 'nombre') { /* desprotegido pero citado sin nombre: no sale */ } if (pr[id] === true && fu[id] === 'nombre') fu[id] = 'desc'; });
        if (pr.sebastian === false || pr.evelyn === false) toast('Aviso: has desmarcado la protección de una fuente que pidió no salir.');
        const pens = K.buscar(ctx.pagina(35), x => x.k === 'di' && x.p && /me ha costado/.test(x.x)); if (pens) await ctx.decir(pens.q, pens.x, { pens: true });
      },
      async e6(it, ctx) {
        const m = ctx.C.mesa, v = ctx.vars;
        if (m.noEscribe) return;
        const puedeRehacer = !m.rehecho && m.acciones >= 1;
        const ops = [{ t: 'Aceptar', tag: 'se aplica lo marcado' }, { t: 'Rehacer', tag: puedeRehacer ? '1 acción' : '🔒', bloq: !puedeRehacer, porque: m.rehecho ? 'Solo se puede rehacer una vez.' : 'No queda tiempo en el reloj.' }, { t: 'Defender el original' }];
        const k = await ctx.elegir('<b>E6 · ¿Acepta los cambios?</b>' + (m.rojas.length ? '<br><span class="marca-roja">Marcas rojas: ' + esc(m.rojas.join(', ')) + '</span>' : '<br><span class="marca-azul">Sin marcas rojas.</span>'), ops, { cab: 'Mesa de redacción' });
        if (k === 0) { m.cambios = 'aceptar'; (m.nombreRojo || []).forEach(id => { m.fuentes[id] = 'desc'; m.proteccion[id] = true; }); if (m.riveroNombre) { m.fuentes.rivero = 'desc'; m.riveroNombre = false; } if (m.q1Roja && PREGUNTA[m.titular]) m.titularFinal = PREGUNTA[m.titular].replace(/[«»]/g, ''); }
        else if (k === 1) {
          m.rehecho = true; Mesa.gastar(1, 'Rehacer'); m.cambios = 'rehacer';
          for (const n of [34, 35]) { const pg = ctx.pagina(n); for (const id of (n === 34 ? ['E1', 'E2'] : ['E3', 'E4', 'E5'])) { const e = K.buscar(pg, x => x.k === 'eleccion' && x.id === id); if (e) await Mesa.eleccion(e, ctx); } }
          m.titularFinal = null; await L.revision(ctx); return L.mesa.e6(it, ctx);
        } else {
          if (m.q1Roja) { await ctx.decir('DON ELADIO', 'No. Aquí mando yo hasta las siete. Después manda el plomo.'); m.cambios = 'aceptar'; (m.nombreRojo || []).forEach(id => { m.fuentes[id] = 'desc'; m.proteccion[id] = true; }); if (m.riveroNombre) { m.fuentes.rivero = 'desc'; m.riveroNombre = false; } if (PREGUNTA[m.titular]) m.titularFinal = PREGUNTA[m.titular].replace(/[«»]/g, ''); }
          else m.cambios = 'defender';
        }
        save();
      },
      plana(ctx) {
        const m = ctx.C.mesa || {}, v = ctx.vars;
        const base = { cabecera: 'EL ISTMO', subcabecera: 'Diario de la mañana · Las Palmas de Gran Canaria · jueves, febrero de 1910', pie: 'Plana de ficción: *El Istmo* es un diario inventado (Biblia §3.2).' };
        if (m.noEscribe || (m.tarde && !m.leandroCede)) {
          const pl = Object.assign(base, { titular: T6.t.replace(/[«»]/g, ''), entradilla: 'Crónica de Leandro Falcón.', parrafos: [] });
          if (m.tarde && !m.noEscribe) { pl.parrafos.push({ t: 'La nota de Clara sale el viernes, más pequeña y en la página dos.' }); }
          return pl;
        }
        const tcode = m.titularFinal && m.titularFinal.length === 2 ? m.titularFinal : m.titular;
        const tdef = L.mesa.titulares.find(t => t.c === tcode);
        const titular = m.titularFinal && m.titularFinal.length > 2 ? m.titularFinal : (tdef ? tdef.t.replace(/[«»]/g, '') : '');
        const ent = m.entradilla ? L.mesa.entradillas(ctx).find(e => e.c === m.entradilla) : null;
        const pars = L.mesa.parrafos.filter(p => (m.parrafos || []).includes(p.c));
        const orden = pars.filter(p => p.c !== 'C7').concat(pars.filter(p => p.c === 'C7'));
        const roja = v.rigor != null && v.rigor <= 1;
        const pl = Object.assign(base, { titular, entradilla: ent ? ent.t.replace(/^[^:]+:\s*/, '').replace(/[«»]/g, '') : '', parrafos: orden.map(p => ({ t: (p.texto ? p.texto(ctx) : p.t).replace(/^«|»\.?$/g, '').replace(/\*\*/g, ''), c7: p.c === 'C7', roja: roja && p.c === 'C1' && !v.contraste })) });
        if (m.anuncio === 'retirado') pl.parrafos.push({ t: '[Media página en blanco: el anuncio de *Hale, Morrow & Co.* no aparece.]' });
        if (m.riveroNombre) pl.parrafos.splice(pl.parrafos.length - 1, 0, { t: 'Entre los presentes en el dictado de la queja figuraba don Agustín Rivero.', roja: true });
        pl.sello = v.rigor != null ? 'rigor ' + v.rigor + '/3' : '';
        if (m.tarde) pl.subcabecera = 'Diario de la mañana · Las Palmas de Gran Canaria · viernes, febrero de 1910 · página dos';
        return pl;
      }
    }
  };
  window.RI_LOGICA.c1 = L;
})();
