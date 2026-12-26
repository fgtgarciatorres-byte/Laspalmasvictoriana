/* Perfiles de partida (heredado de Vida Aborigen, fase 10; adaptado a RI Las Palmas en G1)
   · Cada alumno/a juega con un APODO (sin datos personales). Cada perfil tiene su partida y su galería en localStorage.
   · Registro: 'ri-las-palmas-perfiles-v1' → { v:1, n:<contador>, activo:'p1', lista:[{id,alias,key,gal,creado}] }
   · Migración: si existe una partida anterior (clave 'ri-las-palmas-partida-v1') y aún no hay registro, pasa a ser el primer perfil
     SIN copiarla ni moverla (el perfil p1 usa esa misma clave, así no se pierde nada ni siquiera si algo falla a medias).
   · EXPORTAR / IMPORTAR el progreso como .json. El archivo se trata como DATO, nunca como código: JSON.parse, validación de forma,
     lista blanca de tipos, límites de tamaño y profundidad, se descartan claves peligrosas (__proto__, constructor, prototype) y se
     eliminan «<» y «>» de los textos. Un archivo dañado o de otra cosa se rechaza con un mensaje claro y no toca la partida actual.
   · Versión del formato: formato 'ri-las-palmas-progreso', formatoVersion 1 (si algún día cambia, se migra por formatoVersion). */
const Perfiles = (() => {
  const REG = 'ri-las-palmas-perfiles-v1', LEGACY = 'ri-las-palmas-partida-v1', LEGACY_GAL = 'ri-las-palmas-galeria-v1';
  const FORMATO = 'ri-las-palmas-progreso', FORMATO_V = 1, MAX_PERFILES = 8, MAX_ALIAS = 16, MAX_ARCHIVO = 1500000;
  const PERSONAJES = ['Nerea'], PROHIBIDAS = ['__proto__', 'constructor', 'prototype'];
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del: k => { try { localStorage.removeItem(k); } catch (e) { /* nada */ } } };
  const hoy = () => new Date().toISOString().slice(0, 10);

  function leerReg() {
    try {
      const r = JSON.parse(ls.get(REG));
      if (!r || r.v !== 1 || !Array.isArray(r.lista)) return null;
      const lista = r.lista.filter(p => p && /^p\d{1,4}$/.test(p.id) && typeof p.alias === 'string' && typeof p.key === 'string' && p.key.indexOf('ri-las-palmas-partida-v1') === 0 && typeof p.gal === 'string' && p.gal.indexOf('ri-las-palmas-galeria-v1') === 0);
      return { v: 1, n: Math.max(+r.n || 0, ...lista.map(p => +p.id.slice(1))), activo: lista.some(p => p.id === r.activo) ? r.activo : (lista[0] ? lista[0].id : null), lista };
    } catch (e) { return null; }
  }
  function guardarReg(r) { return ls.set(REG, JSON.stringify(r)); }
  function partidaDe(key) { try { const s = JSON.parse(ls.get(key)); return s && typeof s === 'object' && s.character ? s : null; } catch (e) { return null; } }

  /* Migración (se llama una vez al cargar la página). Devuelve el registro vigente. */
  function migrar() {
    let r = leerReg();
    if (r) return r;
    r = { v: 1, n: 0, activo: null, lista: [] };
    if (partidaDe(LEGACY)) { r.n = 1; r.lista.push({ id: 'p1', alias: 'Mi partida', key: LEGACY, gal: LEGACY_GAL, creado: hoy() }); r.activo = 'p1'; guardarReg(r); }
    return r;
  }
  const reg = () => leerReg() || migrar();
  const lista = () => reg().lista.map(p => Object.assign({}, p));
  const activo = () => { const r = reg(); return r.lista.find(p => p.id === r.activo) || null; };
  const claveActiva = () => { const p = activo(); return p ? p.key : null; };
  /* Clave donde guardar: si aún no hay perfil (alguien juega sin pasar por la portada) se crea uno por defecto. */
  function clave() { let p = activo(); if (!p) p = crear('Jugador 1').perfil; return p.key; }
  const claveGaleria = () => { const p = activo(); return p ? p.gal : LEGACY_GAL; };
  const claveGaleriaAsegurada = () => { let p = activo(); if (!p) p = crear('Jugador 1').perfil; return p.gal; };

  /* Alias: sin caracteres de control ni <>&"'\/ , espacios simples, máx. 16. Rechaza lo que parezca un dato personal. */
  function limpiarAlias(s) { return String(s == null ? '' : s).normalize('NFC').replace(/[\u0000-\u001f\u007f<>&"'`\\\/]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_ALIAS); }
  function revisarAlias(s) {
    const a = limpiarAlias(s);
    if (/@|https?:|www\./i.test(String(s))) return { ok: false, msg: 'Usa un apodo: sin correos ni direcciones web.' };
    if (/\d{5,}/.test(a)) return { ok: false, msg: 'Usa un apodo: sin teléfonos ni números largos.' };
    return { ok: true, alias: a };
  }
  function aliasLibre(r, base) { let a = base, i = 2; const usados = r.lista.map(p => p.alias.toLowerCase()); while (usados.includes(a.toLowerCase())) { const suf = ' ' + i++; a = base.slice(0, MAX_ALIAS - suf.length) + suf; } return a; }

  function crear(aliasCrudo) {
    const r = reg();
    if (r.lista.length >= MAX_PERFILES) return { ok: false, codigo: 'max', msg: `Ya hay ${MAX_PERFILES} perfiles en este navegador. Borra alguno para crear otro.` };
    const rev = revisarAlias(aliasCrudo); if (!rev.ok) return { ok: false, codigo: 'alias', msg: rev.msg };
    const alias = aliasLibre(r, rev.alias || ('Jugador ' + (r.lista.length + 1)));
    r.n += 1; const id = 'p' + r.n;
    const legadoLibre = !r.lista.some(p => p.key === LEGACY);
    const perfil = { id, alias, key: legadoLibre ? LEGACY : LEGACY + '-' + id, gal: legadoLibre ? LEGACY_GAL : LEGACY_GAL + '-' + id, creado: hoy() };
    if (legadoLibre) { ls.del(LEGACY); ls.del(LEGACY_GAL); } // el hueco heredado estaba vacío: nada que perder
    r.lista.push(perfil); r.activo = id;
    if (!guardarReg(r)) return { ok: false, codigo: 'almacen', msg: 'Este navegador no permite guardar datos: se puede jugar, pero la partida no se conservará.' };
    return { ok: true, perfil };
  }
  function activar(id) { const r = reg(); if (!r.lista.some(p => p.id === id)) return false; r.activo = id; return guardarReg(r); }
  function borrar(id) {
    const r = reg(), p = r.lista.find(x => x.id === id); if (!p) return false;
    ls.del(p.key); ls.del(p.gal); r.lista = r.lista.filter(x => x.id !== id);
    if (r.activo === id) r.activo = r.lista[0] ? r.lista[0].id : null;
    return guardarReg(r);
  }
  /* RI: resumen de un perfil para la portada (casos cerrados, caso en curso, pistas). */
  function resumenPerfil(p) { const s = partidaDe(p.key); if (!s) return null; const fin = s.fin || {}, casos = s.casos || {};
    const curso = s.caso && casos[s.caso] ? s.caso : null; let pistas = 0; Object.values(casos).forEach(c => { pistas += Object.keys((c && c.pistas) || {}).length; });
    return { personaje: s.character, cerrados: Object.keys(fin).length, curso, pagina: curso ? casos[curso].pag : null, pistas }; }
  /* RI: guardar / cargar la partida del perfil activo */
  function guardar(st) { return ls.set(clave(), JSON.stringify(st)); }
  function cargar() { const k = claveActiva(); return k ? partidaDe(k) : null; }

  /* ---------- Exportar / importar ---------- */
  function exportar(id) {
    const r = reg(), p = r.lista.find(x => x.id === (id || r.activo)); if (!p) return null;
    const partida = partidaDe(p.key); if (!partida) return null;
    return { nombre: 'ri-las-palmas-' + (limpiarAlias(p.alias).toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g, '-').replace(/^-|-$/g, '') || 'perfil') + '-' + hoy() + '.json',
      texto: JSON.stringify({ formato: FORMATO, formatoVersion: FORMATO_V, juego: 'Las Palmas victoriana (RI Las Palmas)', exportado: hoy(), alias: p.alias, partida }, null, 1) };
  }
  /* Copia profunda «segura»: solo tipos JSON, claves de forma conocida, límites; devuelve null si algo no cuadra. */
  function copiarSegura(v, prof, cuenta) {
    if (cuenta.n++ > 40000 || prof > 12) throw new Error('demasiado grande o profundo');
    if (v === null || typeof v === 'boolean') return v;
    if (typeof v === 'number') { if (!isFinite(v)) throw new Error('número no válido'); return v; }
    if (typeof v === 'string') return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f<>]/g, '').slice(0, 600);
    if (Array.isArray(v)) { if (v.length > 2000) throw new Error('lista demasiado larga'); return v.map(x => copiarSegura(x, prof + 1, cuenta)); }
    if (typeof v === 'object') {
      const o = {}; const claves = Object.keys(v); if (claves.length > 600) throw new Error('objeto demasiado grande');
      for (const k of claves) { if (PROHIBIDAS.includes(k) || !/^[^\u0000-\u001f\u007f<>]{1,80}$/.test(k)) continue; o[k] = copiarSegura(v[k], prof + 1, cuenta); }
      return o;
    }
    throw new Error('tipo no permitido');
  }
  function validarPartida(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, msg: 'El archivo no contiene una partida.' };
    let p; try { p = copiarSegura(raw, 0, { n: 0 }); } catch (e) { return { ok: false, msg: 'La partida del archivo no es válida (' + e.message + ').' }; }
    if (!PERSONAJES.includes(p.character)) return { ok: false, msg: 'La partida no tiene un personaje válido.' };
    const num = (k, min, max) => p[k] === undefined || (typeof p[k] === 'number' && p[k] >= min && p[k] <= max);
    if (!num('tiempo', 0, 1e9) || !num('v', 1, 9)) return { ok: false, msg: 'Hay valores fuera de rango en la partida.' };
    if (p.casos !== undefined && (typeof p.casos !== 'object' || Array.isArray(p.casos) || Object.keys(p.casos).some(k => !/^c[1-6]$/.test(k)))) return { ok: false, msg: 'Los casos del archivo no son válidos.' };
    if (p.caso != null && !/^c[1-6]$/.test(p.caso)) return { ok: false, msg: 'El caso en curso del archivo no es válido.' };
    if (p.journal !== undefined && !(Array.isArray(p.journal) && p.journal.every(x => typeof x === 'string' && /^[\w\-.:]{1,80}$/.test(x)))) return { ok: false, msg: 'El cuaderno del archivo no es válido.' };
    return { ok: true, partida: p };
  }
  function importar(texto) {
    if (typeof texto !== 'string' || !texto.trim()) return { ok: false, msg: 'El archivo está vacío.' };
    if (texto.length > MAX_ARCHIVO) return { ok: false, msg: 'El archivo es demasiado grande para ser un progreso de Las Palmas victoriana.' };
    let d; try { d = JSON.parse(texto.replace(/^\uFEFF/, '')); } catch (e) { return { ok: false, msg: 'El archivo está dañado o no es un .json válido.' }; }
    if (!d || typeof d !== 'object' || d.formato !== FORMATO) return { ok: false, msg: 'Este archivo no es un progreso de Las Palmas victoriana.' };
    if (typeof d.formatoVersion !== 'number' || d.formatoVersion < 1) return { ok: false, msg: 'El archivo no indica su versión.' };
    if (d.formatoVersion > FORMATO_V) return { ok: false, msg: 'El archivo viene de una versión más nueva del juego. Actualiza el juego e inténtalo de nuevo.' };
    const v = validarPartida(d.partida); if (!v.ok) return v;
    const c = crear(limpiarAlias(d.alias) || 'Importado'); if (!c.ok) return c;
    if (!ls.set(c.perfil.key, JSON.stringify(v.partida))) { borrar(c.perfil.id); return { ok: false, msg: 'No hay espacio para guardar el progreso importado.' }; }
    return { ok: true, perfil: c.perfil };
  }

  /* ---------- Descargas ---------- */
  function descargar(nombre, texto, mime) {
    try {
      const url = URL.createObjectURL(new Blob([texto], { type: mime || 'application/octet-stream' }));
      const a = document.createElement('a'); a.href = url; a.download = nombre; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000); return true;
    } catch (e) { return false; }
  }

  return { REG, FORMATO, FORMATO_V, MAX_PERFILES, MAX_ALIAS, migrar, guardar, cargar, lista, activo, activar, crear, borrar, clave, claveActiva, claveGaleria, claveGaleriaAsegurada, limpiarAlias, revisarAlias, resumenPerfil, partidaDe, exportar, importar, validarPartida, descargar };
})();
window.riDescargar = Perfiles.descargar;
