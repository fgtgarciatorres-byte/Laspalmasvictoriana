#!/usr/bin/env node
/* tools/build_sw.js (adaptado de Vida Aborigen, fase 10): genera la VERSIÓN y la lista de precarga de sw.js.
   Uso (desde la carpeta del juego, antes de comprimir):   node tools/build_sw.js
                                                          node tools/build_sw.js --check   (no escribe; sale con 1 si sw.js está desactualizado)
   · Recorre los archivos que el juego necesita sin conexión (raíz: .html/.js/.css/.webmanifest; carpetas img, fonts, icons, css, js, data).
   · Calcula un hash SHA-256 de rutas + contenido; la versión de la caché es «ri-las-palmas-<12 primeros caracteres>». Si cambia UN byte de cualquier archivo, cambia la versión
     y el navegador detecta un sw.js nuevo (→ aviso «Hay una versión nueva»).
   · Reescribe solo lo que hay entre los marcadores BUILD:INICIO y BUILD:FIN de sw.js. No necesita dependencias (solo node). */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const RAIZ = path.resolve(__dirname, '..');
const CARPETAS = ['img', 'fonts', 'icons', 'css', 'js', 'data'];
const EXTRA = [];
const RAIZ_EXT = /\.(html|js|css|webmanifest)$/;
const IGNORAR = /(^|\/)(\.DS_Store|Thumbs\.db|desktop\.ini)$|\.(zip|bak|tmp|map|md)$|~$/; // los .md no hacen falta sin conexión (la guía docente va en EXTRA)

function recorrer(dir, salida) {
  for (const e of fs.readdirSync(path.join(RAIZ, dir), { withFileTypes: true })) {
    const rel = dir + '/' + e.name;
    if (e.isDirectory()) recorrer(rel, salida); else if (!IGNORAR.test(rel)) salida.push(rel);
  }
}
function listar() {
  const l = [];
  for (const e of fs.readdirSync(RAIZ, { withFileTypes: true })) if (e.isFile() && RAIZ_EXT.test(e.name) && e.name !== 'sw.js') l.push(e.name);
  for (const c of CARPETAS) if (fs.existsSync(path.join(RAIZ, c))) recorrer(c, l);
  for (const x of EXTRA) if (fs.existsSync(path.join(RAIZ, x))) l.push(x);
  return l.sort();
}
function construir() {
  const archivos = listar(), h = crypto.createHash('sha256');
  for (const a of archivos) { h.update(a + '\0'); h.update(fs.readFileSync(path.join(RAIZ, a))); h.update('\0'); }
  const version = 'ri-las-palmas-' + h.digest('hex').slice(0, 12);
  const bloque = '/* BUILD:INICIO (generado por tools/build_sw.js; no editar a mano) */\nconst CACHE = ' + JSON.stringify(version) + ';\nconst ASSETS = ' + JSON.stringify(['./', ...archivos]) + ';\n/* BUILD:FIN */';
  return { version, archivos, bloque };
}
const swRuta = path.join(RAIZ, 'sw.js'), sw = fs.readFileSync(swRuta, 'utf8');
const re = /\/\* BUILD:INICIO[\s\S]*?\/\* BUILD:FIN \*\//;
if (!re.test(sw)) { console.error('sw.js no tiene los marcadores BUILD:INICIO / BUILD:FIN'); process.exit(2); }
const { version, archivos, bloque } = construir();
const nuevo = sw.replace(re, () => bloque);
if (process.argv.includes('--check')) {
  if (nuevo !== sw) { console.error('sw.js está DESACTUALIZADO (versión esperada ' + version + '). Ejecuta: node tools/build_sw.js'); process.exit(1); }
  console.log('sw.js al día · ' + version + ' · ' + (archivos.length + 1) + ' entradas'); process.exit(0);
}
if (nuevo !== sw) fs.writeFileSync(swRuta, nuevo);
console.log((nuevo !== sw ? 'sw.js actualizado' : 'sw.js ya estaba al día') + ' · ' + version + ' · ' + (archivos.length + 1) + ' entradas de precarga');
