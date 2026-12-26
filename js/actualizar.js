/* Actualizaciones (fase 10): registra el service worker y, si hay una versión nueva ESPERANDO, muestra un aviso propio y no bloqueante
   «Hay una versión nueva · Actualizar». Solo al pulsar «Actualizar» se activa la versión nueva (mensaje SKIP_WAITING) y se recarga la página:
   nunca se cambia el juego por debajo de quien está jugando ni en mitad de un ejercicio. El progreso ya está guardado en el aparato. */
const RIActualizar = (() => {
  let aviso = null, pedida = false, recargando = false;
  function quitar() { if (aviso) { aviso.remove(); aviso = null; } }
  function mostrar(espera) {
    if (aviso || !document.body) return;
    aviso = document.createElement('div'); aviso.id = 'riActualizar'; aviso.className = 'ri-actualizar'; aviso.setAttribute('role', 'status');
    aviso.innerHTML = '<span class="ri-act-texto">Hay una versión nueva</span><button type="button" class="ri-act-si">Actualizar</button><button type="button" class="ri-act-no" aria-label="Más tarde, cerrar el aviso">Más tarde</button>';
    aviso.querySelector('.ri-act-si').addEventListener('click', () => {
      pedida = true; aviso.querySelector('.ri-act-texto').textContent = 'Actualizando…';
      try { (espera || {}).postMessage({ type: 'SKIP_WAITING' }); } catch (e) { location.reload(); }
      setTimeout(() => { if (!recargando) location.reload(); }, 4000); // por si el aparato no avisa del cambio
    });
    aviso.querySelector('.ri-act-no').addEventListener('click', quitar);
    document.body.appendChild(aviso);
  }
  function registrar() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!pedida || recargando) return; recargando = true; location.reload(); });
    navigator.serviceWorker.register('sw.js').then(reg => {
      const vigilar = nuevo => { if (nuevo) nuevo.addEventListener('statechange', () => { if (nuevo.state === 'installed' && navigator.serviceWorker.controller) mostrar(reg.waiting || nuevo); }); };
      if (reg.waiting && navigator.serviceWorker.controller) mostrar(reg.waiting);
      vigilar(reg.installing);
      reg.addEventListener('updatefound', () => vigilar(reg.installing));
      const mirar = () => { try { reg.update().catch(() => {}); } catch (e) { /* nada */ } };
      document.addEventListener('visibilitychange', () => { if (!document.hidden) mirar(); });
      setInterval(mirar, 30 * 60 * 1000);
      window.RIActualizar.reg = reg;
    }).catch(() => { /* sin modo sin conexión */ });
  }
  return { registrar, mostrar, quitar };
})();
window.RIActualizar = RIActualizar;
