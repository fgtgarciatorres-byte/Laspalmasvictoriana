/* logica_comun.js · utilidades compartidas por la lógica de los casos (condiciones escritas en prosa en el guion). */
window.RI_LOGICA = window.RI_LOGICA || {};
window.RI_COMUN = {
  /* Evalúa prefijos condicionales del guion («Si D4 = silencio», «T1», «Con T1 o T2», «con Tato», «si se llega tarde»…).
     Devuelve true/false si reconoce alguna condición, undefined si no reconoce ninguna (entonces se muestra la etiqueta). */
  cond(texto, ctx, extra) {
    const t = ' ' + texto + ' ', v = ctx.vars, m = ctx.C.mesa || {}; let reconocida = false, ok = true;
    const tit = (m.titularFinal || m.titular || '');
    const exige = b => { reconocida = true; if (!b) ok = false; };
    let r;
    if ((r = /^\s*(T\d)\s*$/.exec(texto))) exige(tit === r[1]);
    if ((r = /\bCon ((?:T\d(?:,\s*|\s+o\s+|\s+y\s+)?)+)/i.exec(t))) exige(r[1].match(/T\d/g).includes(tit));
    if ((r = /D4\s*=\s*([a-záéíóúñ]+)/i.exec(t))) exige((v.d4 || '').indexOf(r[1].toLowerCase().slice(0, 5)) === 0 || (r[1].toLowerCase().startsWith('silen') && v.d4 === 'silencio') || (r[1].toLowerCase().startsWith('pub') && v.d4 === 'publish') || (r[1].toLowerCase().startsWith('cons') && v.d4 === 'consulado') || (r[1].toLowerCase().startsWith('coma') && v.d4 === 'comandancia') || (r[1].toLowerCase().startsWith('caj') && v.d4 === 'cajon'));
    if ((r = /D1\s*=\s*(Tato|Clara|Evelyn)/i.exec(t))) exige(v.agente === r[1].toLowerCase());
    if ((r = /\b(?:con|si va|si acompaña|acompañante)\s+(Tato|Evelyn|Clara)\b/i.exec(t)) && !/D1/.test(t)) exige(ctx.agentePresente(r[1].toLowerCase()));
    if ((r = /VARIANTE «(silencio|publicar|publica|nota)/i.exec(t))) exige(r[1].toLowerCase() === 'silencio' ? v.d4 === 'silencio' : v.d4 === 'publish');
    if (/sin contraste|no contrastad/i.test(t)) exige(!v.contraste);
    else if (/contrastad[oa]s?\b|con contraste/i.test(t)) exige(!!v.contraste);
    if (/llega tarde|se llega tarde/i.test(t)) exige(!!m.tarde);
    if (/llega a tiempo|antes de las siete/i.test(t)) exige(!m.tarde);
    if (/rigor\s*(?:es\s*)?(?:2 o 3|≥\s*2|alto)/i.test(t)) exige((v.rigor || 0) >= 2);
    if (/rigor\s*(?:es\s*)?(?:0 o 1|bajo)/i.test(t)) exige((v.rigor || 0) <= 1);
    return reconocida ? ok : undefined;
  },
  /* busca en una página un item por tipo y texto */
  buscar(pag, pred) { let res = null; const w = xs => { for (const x of xs || []) { if (res) return; if (pred(x)) { res = x; return; } w(x.items); w(x.sub); (x.ops || []).forEach(o => w(o.items)); (x.sec || []).forEach(s => (s.ops || []).forEach(o => w(o.items))); } }; w(pag && pag.items); return res; },
  limpiar: s => String(s || '').replace(/\*/g, '').trim()
};
