/* core.js · utilidades comunes del motor RI (adaptado de game.js de Vida Aborigen): $, go(), modales propios, avisos, guardado. */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* *cursiva* del guion → <i>; el resto, escapado */
const md = s => esc(String(s == null ? '' : s).replace(/\]\*\*\s*$/, ']')).replace(/⧗/g, '⌛').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '$1').replace(/\*([^*]+)\*/g, '<i>$1</i>').replace(/_([^_]+)_/g, '<i>$1</i>');
const clon = o => JSON.parse(JSON.stringify(o));
const RI = window.RI = { version: 'G1', pantalla: 'portada' };
function estadoNuevo(nombre) {
  return { v: 1, character: 'Nerea', nombre: nombre || 'Partida', creado: Date.now(), aula: false, notas: false, sonido: true,
    caso: null, casos: {}, fin: {}, journal: [], tiempo: 0 };
}
let state = estadoNuevo();
function save() { try { state.actualizado = Date.now(); Perfiles.guardar(state); } catch (e) { console.warn('No se pudo guardar', e); } }
function go(id) {
  $$('.scr').forEach(s => s.classList.toggle('activa', s.id === 'scr-' + id));
  RI.pantalla = id; document.body.dataset.pantalla = id;
  if (window.Anim) Anim.pantalla(id);
}
/* ---------- modales propios (sin alert/confirm del navegador) ---------- */
let modalCerrar = null, modalFoco = null;
function openModal({ titulo, html, nodo, botones = [], ancho, alCerrar, sinX }) {
  closeModal(true);
  modalFoco = document.activeElement;
  const m = $('#modal'); $('#modalTitulo').textContent = titulo || '';
  const cuerpo = $('#modalCuerpo'); cuerpo.innerHTML = html || ''; if (nodo) cuerpo.appendChild(nodo);
  const bb = $('#modalBotones'); bb.innerHTML = '';
  botones.forEach(b => { const x = document.createElement('button'); x.className = 'btn' + (b.sec ? ' btn-sec-claro' : ''); x.textContent = b.t; if (b.id) x.id = b.id;
    x.addEventListener('click', () => { const r = b.fn ? b.fn() : undefined; if (r !== false) closeModal(); }); bb.appendChild(x); });
  $('.modal-caja', m).style.maxWidth = ancho || '';
  $('#modalX').hidden = !!sinX;
  m.hidden = false; modalCerrar = alCerrar || null;
  setTimeout(() => { const f = $('#modalBotones button') || $('#modalX'); if (f) f.focus(); }, 30);
  return closeModal;
}
function closeModal(silencioso) {
  const m = $('#modal'); if (m.hidden) return;
  m.hidden = true; $('#modalCuerpo').innerHTML = '';
  const f = modalCerrar; modalCerrar = null;
  if (!silencioso && f) f();
  if (modalFoco && modalFoco.focus) try { modalFoco.focus(); } catch (e) {}
}
function confirmar(texto, si = 'Sí', no = 'No', titulo = 'Confirmar') {
  return new Promise(res => openModal({ titulo, html: '<p>' + md(texto) + '</p>', botones: [{ t: no, fn: () => res(false) }, { t: si, fn: () => res(true) }], alCerrar: () => res(false) }));
}
function toast(msg, tipo, ms = 2600) {
  const t = document.createElement('div'); t.className = 'toast' + (tipo ? ' ' + tipo : ''); t.innerHTML = msg;
  const c = $('#toasts'); c.appendChild(t); while (c.children.length > 2) c.firstChild.remove(); setTimeout(() => t.remove(), ms);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#modal').hidden) { e.preventDefault(); closeModal(); }
  if (e.key === 'Tab' && !$('#modal').hidden) { // trampa de foco en el modal
    const f = $$('#modal button, #modal input, #modal select, #modal textarea, #modal a[href]').filter(x => !x.disabled && x.offsetParent);
    if (!f.length) return; const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});
$('#modalX').addEventListener('click', () => closeModal());
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
/* reloj de juego (tiempo real jugado, para el resumen docente) */
setInterval(() => { if (document.hidden) return; if (RI.pantalla === 'escena' || RI.pantalla === 'mesa') { state.tiempo = (state.tiempo || 0) + 15; if (state.caso && state.casos[state.caso]) state.casos[state.caso].tiempo = (state.casos[state.caso].tiempo || 0) + 15; } }, 15000);
