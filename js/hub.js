/* hub.js · portada con perfiles (crear, elegir, exportar, importar, borrar), el Gabinete de noche como centro de la partida
   (fichas de los seis casos; 3–6 en preparación), la voz del Dr. Alemán, los botones del HUD y el registro del service worker. */
const Hub = (() => {
  const VOZ = [
    'Buenas noches, señorita Ruiz. En la terraza se habla mucho y se sabe poco. Por eso usted toma notas.',
    'Lo que no se puede sostener mañana, hoy no se escribe. Elija un caso.',
    'Dos fuentes que no se conocen entre sí valen más que diez que repiten lo mismo.',
    'Aquí se discute de todo. Lo que se imprime, en cambio, alguien lo tiene que firmar.'
  ];
  let vozI = 0;
  /* ---------- portada ---------- */
  function cargarPerfil() {
    const s = Perfiles.cargar();
    state = s ? Object.assign(estadoNuevo(), s) : estadoNuevo();
    if (Sonido.activo() !== (state.sonido !== false)) { /* el sonido se decide por aparato */ }
  }
  function pintarPortada() {
    const p = Perfiles.activo(), caja = $('#perfilesCaja');
    if (!p) { caja.innerHTML = 'Sin partida todavía: al entrar te pediremos un apodo.'; return; }
    const r = Perfiles.resumenPerfil(p);
    caja.innerHTML = 'Jugando como <b>' + esc(p.alias) + '</b>' + (r ? ' · ' + r.cerrados + ' caso' + (r.cerrados === 1 ? '' : 's') + ' cerrado' + (r.cerrados === 1 ? '' : 's') + ' · ' + r.pistas + ' pistas' + (r.curso ? ' · en curso: caso ' + r.curso.slice(1) + ', pág. ' + r.pagina : '') : '');
  }
  function pedirApodo(titulo) {
    return new Promise(res => {
      const nodo = document.createElement('div');
      nodo.innerHTML = '<p>Escribe un <b>apodo</b> (sin nombre y apellidos, sin correo). Sirve para guardar tu partida en este aparato.</p><input id="apodo" maxlength="16" autocomplete="off" style="width:100%;font-size:1.1em;padding:.5em" placeholder="Por ejemplo: Tinta 4B"><p id="apodoError" class="marca-roja" role="alert"></p>';
      openModal({ titulo: titulo || 'Nueva partida', nodo, botones: [{ t: 'Cancelar', sec: true, fn: () => res(null) }, { t: 'Crear', id: 'btnCrearPerfil', fn: () => { const r = Perfiles.crear($('#apodo').value || ''); if (!r.ok) { $('#apodoError').textContent = r.msg; return false; } res(r.perfil); } }], alCerrar: () => res(null) });
      setTimeout(() => { const i = $('#apodo'); if (i) { i.focus(); i.addEventListener('keydown', e => { if (e.key === 'Enter') $('#btnCrearPerfil').click(); }); } }, 40);
    });
  }
  async function entrar() {
    Sonido.init && Sonido.init();
    if (!Perfiles.activo()) { const p = await pedirApodo(); if (!p) return; state = estadoNuevo(p.alias); save(); }
    else cargarPerfil();
    abrir();
  }
  function perfiles() {
    const nodo = document.createElement('div');
    const pintar = () => {
      const act = Perfiles.activo();
      nodo.innerHTML = '<div class="lista-perfiles">' + Perfiles.lista().map(p => { const r = Perfiles.resumenPerfil(p);
        return '<div class="fila-perfil' + (act && act.id === p.id ? ' sel' : '') + '"><div><b>' + esc(p.alias) + '</b><small>' + (r ? r.cerrados + ' cerrados · ' + r.pistas + ' pistas' + (r.curso ? ' · caso ' + r.curso.slice(1) + ', pág. ' + r.pagina : '') : 'sin empezar') + ' · desde ' + esc(p.creado) + '</small></div>' +
          '<button class="btn btn-mini" data-p="usar" data-id="' + p.id + '">' + (act && act.id === p.id ? 'En uso' : 'Usar') + '</button><button class="btn btn-mini btn-claro" data-p="exp" data-id="' + p.id + '">Exportar</button><button class="btn btn-mini btn-claro" data-p="borrar" data-id="' + p.id + '" aria-label="Borrar ' + esc(p.alias) + '">Borrar</button></div>'; }).join('') + '</div>' +
        (Perfiles.lista().length ? '' : '<p>No hay partidas guardadas en este aparato.</p>') +
        '<p><button class="btn btn-mini" data-p="nuevo">Nueva partida</button> <label class="btn btn-mini btn-claro" style="display:inline-flex;align-items:center;cursor:pointer">Importar .json<input type="file" id="fImportar" accept=".json,application/json" hidden></label></p><p id="perfMsg" role="status"></p>' +
        '<p class="leyenda">El progreso se guarda solo en este navegador. Exportar crea un archivo .json para llevarlo a otro aparato.</p>';
      nodo.querySelector('#fImportar').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { const r = Perfiles.importar(String(rd.result)); nodo.querySelector('#perfMsg').textContent = r.ok ? 'Importado como «' + r.perfil.alias + '».' : r.msg; if (r.ok) { Perfiles.activar(r.perfil.id); cargarPerfil(); pintarPortada(); pintar(); nodo.querySelector('#perfMsg').textContent = 'Importado como «' + r.perfil.alias + '».'; } }; rd.readAsText(f); });
    };
    nodo.addEventListener('click', async e => {
      const b = e.target.closest('[data-p]'); if (!b) return; const id = b.dataset.id;
      if (b.dataset.p === 'usar') { Perfiles.activar(id); cargarPerfil(); pintarPortada(); pintar(); }
      if (b.dataset.p === 'exp') { const x = Perfiles.exportar(id); if (!x) { nodo.querySelector('#perfMsg').textContent = 'Ese perfil aún no tiene progreso que exportar.'; return; } Perfiles.descargar(x.nombre, x.texto, 'application/json'); nodo.querySelector('#perfMsg').textContent = 'Descargado: ' + x.nombre; }
      if (b.dataset.p === 'borrar') { const p = Perfiles.lista().find(x => x.id === id); closeModal(true); const ok = await confirmar('¿Borrar la partida de **' + (p ? p.alias : '') + '**? No se puede deshacer.', 'Borrar', 'Cancelar', 'Borrar partida'); if (ok) { Perfiles.borrar(id); cargarPerfil(); } pintarPortada(); perfiles(); }
      if (b.dataset.p === 'nuevo') { closeModal(true); const p = await pedirApodo(); if (p) { state = estadoNuevo(p.alias); save(); } pintarPortada(); perfiles(); }
    });
    pintar();
    openModal({ titulo: 'Partidas guardadas', nodo, ancho: '640px', botones: [{ t: 'Cerrar' }] });
  }
  function creditos() {
    const li = xs => '<ul>' + xs.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    openModal({ titulo: 'Créditos y fuentes', ancho: '760px', html: '<div class="creditos"><p><b>Las Palmas victoriana</b> (RI Las Palmas) · aventura gráfica de periodismo de investigación para 4.º de ESO. Seis casos, de 1910 a 1919 (fases G1, G2 y G3). Sin violencia; las personas menores de edad, protegidas.</p>' +
      '<p><b>Guiones:</b> ' + RI_CASOS.map(c => 'caso ' + c.n + ', «' + c.titulo + '» (' + (c.n === 1 ? 'v4.1' : 'v5') + ')').join('; ') + '. Biblia v1.8.1 y tratamientos v1.7.1. Todos los diálogos se reproducen del guion, sin resumir. Las entradillas y los párrafos de la mesa que el guion describe sin texto literal los redacta la mesa del juego (se indica en el panel docente).</p>' +
      '<p><b>Personajes:</b> Nerea, Clara, Tato, Evelyn, don Agustín Rivero, Ruano, Perera, el empleado de la Junta de Obras y el resto del elenco son de ficción. <i>El Istmo</i> es un diario inventado. Las personas históricas (Cambó, Eusebio Navarro, Masanet, Silvestre Bello, Batllori, Ramonell…) no hablan en el juego. En el caso 5, la plana no puede culpar a la compañía eléctrica sin pruebas (la mesa lo penaliza).</p>' +
      '<p><b>Cómo se marca lo inventado:</b> cada pista lleva su etiqueta (Dato, Documento, Hipótesis, Inventado, Testimonio, Observación, Licencia) y su estado (Público, Reservado, Protegido). Lo pendiente de cotejo se dice así.</p>' +
      '<h3>Fuentes académicas</h3>' + li([
        'Zurita Hinojal, S.: «1919: La implantación de la jornada laboral de 8 horas en Las Palmas de Gran Canaria», <i>Boletín Millares Carlo</i> 17 (1998), pp. 237–264 (ZH; casos 4 y 5: pp. 245–258, n. 46 y 55).',
        'Suárez Bosa, M.: «El tráfico de mercancías por el Puerto de La Luz y de Las Palmas», <i>Coloquios de Historia Canario-Americana</i>, pp. 2175–2191 (SB).',
        'Ponce Marrero, J.: «El bloqueo aliado y el control de la navegación en Canarias durante la Primera Guerra Mundial», <i>Vegueta</i> 0 (1992), pp. 137–148; y «Commerce Warfare in the East Central Atlantic…», <i>The Mariner’s Mirror</i> 100(3) (2014).',
        'Campos Oramas, J.: «Exposición de artistas canarios 1919», <i>El Museo Canario</i> LV (2000), pp. 195–237 (pp. 210–211 y 224, n. 51–52; CO; caso 6: el acta del 11/06/1918, citada; el libro de actas original no se ha visto). Yanes Mesa, J. A., ibíd., pp. 175–191 (el pan, caso 3). <i>Memoria</i> de El Museo Canario 1999, p. 493 (MC; no vista).',
        'Macías Fernández, D., y Liaño Cuquerella, J. M., <i>Vegueta</i> 25(1) (2025), pp. 425–449; García Cabrera, M., <i>Vegueta</i> 22(1) (2022); Ponce Marrero, F. J., <i>Anuario de Estudios Atlánticos</i> 38 (1992); Díaz Benítez, J. J., <i>AEA</i> 65 (2018).',
        'Del Valle, J. A.: «La censura gubernativa de prensa en España (1914–1931)», <i>Revista de Estudios Políticos</i> 21 (1981). Borrás Llop, J. M., <i>Cuadernos de Historia Contemporánea</i> 31 (2009). Millares Cantero, A., <i>BienMeSabe</i> 339 (2010).',
        'Melián Sánchez, I. E., TFM ULPGC (2019), y Quintana Navarro, F. (1985): el plano de Ramonell, <b>por cotejar</b>.']) +
      '<h3>Prensa primaria (Jable · ULPGC, leída en imagen)</h3>' + li([
        '<i>Diario de Las Palmas</i>: 17/11/1916, p. 3 (caso 2); 9/10/1918 y 11/10/1918, p. 2 (caso 3); 6/06, 11/06, 12/06, 14/06 y 15/06/1918 (caso 6); <b>19/09/1919, p. 2</b> (caso 5: de día, la luz llega «tarde»).',
        '<i>La Provincia</i>: 14/03/1919, p. 1 (manifiesto, caso 4); 10/10/1918 (caso 3); <b>7/06 y 8/06/1918, p. 1</b> (la Real orden del ensanche, firmada por Cambó), 15/06/1918, p. 1, y 17/06/1918, p. 1 (caso 6).',
        'Prensa de otra isla: <i>Gaceta de Tenerife</i>, 2/12/1916, p. 4 (caso 2); <i>El Progreso</i>, 10/06/1918, p. 2, y <i>El Imparcial</i>, 13/06/1918, p. 2 (caso 6).']) +
      '<h3>Fuentes legales</h3>' + li([
        'Ley de Policía de Imprenta de 26/07/1883 (<i>Gaceta de Madrid</i> n.º 211); Ley de Accidentes del Trabajo de 30/01/1900 (<i>Gaceta</i> n.º 31); Ley de Huelgas y Coligaciones de 27/04/1909; Ley de 11/07/1912 (trabajo nocturno de las mujeres); Ley de Cabildos de 11/07/1912.',
        'R. D. de 3/04/1919 de la jornada de ocho horas y R. D. de 3/04/1919 de <b>panaderías</b> (seis horas consecutivas entre las ocho de la noche y las cinco de la mañana), <i>Gaceta</i> n.º 94, 4/04/1919, pp. 42–43.',
        '<i>Gaceta de Madrid</i> n.º 181, 30/06/1917; n.º 189, 8/07/1918; R. O. de 8/07/1918 (<i>Gaceta</i> n.º 190, 9/07/1918); R. D. de 31/08/1918 (<i>Gaceta</i> n.º 244, 1/09/1918) y de restablecimiento (<i>Gaceta</i> n.º 290, 17/10/1918); n.º 182, 1/07/1919; R. D. de 21/09/1927 (división provincial).']) +
      '<h3>Pendiente de consulta (no se inventa)</h3>' + li(['Libro 11 del Archivo del Gabinete Literario (ff. 227 y 230).', 'Texto de la Real orden del ensanche de junio de 1918 en la <i>Gaceta</i>.', 'AHPLP: bando municipal del pan (1918); Reformas Sociales, leg. 2, exp. 13 (originales citados por Zurita).', 'Plano de Ramonell (Quintana Navarro 1985; Melián Sánchez 2019), por cotejar.', '<i>El Liberal</i> y <i>El Tribuno</i> para 1918–1919 (no están en Jable).']) +
      '<p><b>Arte:</b> fondos, personajes y retratos generados para el proyecto y revisados a ojo contra la época (sin fachada modernista ni azulejos antes de 1922, sin el dique moderno, sin el puerto de 1927–1935, Clara con cuaderno y lápiz, Nerea de paisano). <b>Sonido:</b> sintetizado en el navegador. <b>Tipografías:</b> incluidas (funciona sin conexión).</p>' +
      '<p><b>Motor:</b> adaptado del motor de <i>Vida aborigen</i> (fase 16), sin modificar aquel juego.</p></div>', botones: [{ t: 'Cerrar' }] });
  }
  /* ---------- el Gabinete (hub) ---------- */
  function estadoCaso(c) {
    if (!c.jugable) return 'En preparación · ' + (c.fase || 'G2');
    const f = (state.fin || {})[c.id], C = state.casos[c.id];
    if (C && !C.terminado && C.pag > 1) return 'En curso · pág. ' + C.pag;
    if (f) return 'Cerrado · desenlace pág. ' + f.d + (f.rigor != null ? ' · rigor ' + f.rigor : '');
    return 'Sin empezar';
  }
  function abrir() {
    if (window.Motor) Motor.salir();
    go('hub'); Sonido.ambiente && Sonido.ambiente('noche');
    const cont = $('#hubCasos');
    cont.innerHTML = RI_CASOS.map(c => '<button class="caso' + (c.jugable ? '' : ' cerrado') + '" role="listitem" data-caso="' + c.id + '"' + (c.jugable ? '' : ' aria-disabled="true"') + '><span class="anio">' + c.anio + ' · Caso ' + c.n + '</span><b>' + esc(c.titulo) + '</b><p>' + esc(c.sub) + '</p><span class="estado-caso">' + esc(estadoCaso(c)) + '</span></button>').join('');
    voz();
  }
  function voz(i) {
    const v = $('#hubVoz'); const src = Escena.retrato('DR. ALEMÁN', 'neutral');
    const sin = Object.keys(state.fin || {}).length;
    const t = i != null ? VOZ[i % VOZ.length] : (sin >= 2 ? 'Dos casos cerrados. Los demás esperan su año: el puerto cambia, y la ciudad con él.' : VOZ[vozI % VOZ.length]);
    v.innerHTML = (src ? '<img src="' + src + '" alt="Dr. Alemán">' : '') + '<div><b>Dr. Alemán</b><br>' + md(t) + '<br><button class="btn btn-mini btn-claro" id="btnVoz">Otra</button></div>';
    $('#btnVoz').addEventListener('click', () => { vozI++; voz(vozI); });
  }
  async function elegirCaso(cid) {
    const c = RI_CASOS.find(x => x.id === cid); if (!c) return;
    if (!c.jugable) { toast('El caso ' + c.n + ' llega en la fase ' + (c.fase || 'G2') + '. Su estructura de datos ya está preparada.'); return; }
    const C = state.casos[cid];
    if (C && !C.terminado && C.pag > 1) {
      const r = await new Promise(res => openModal({ titulo: 'Caso ' + c.n + ' · ' + c.titulo, html: '<p>Tienes este caso en curso (pág. ' + C.pag + ').</p>', botones: [{ t: 'Empezar de nuevo', sec: true, fn: () => res('nuevo') }, { t: 'Seguir', id: 'btnSeguirCaso', fn: () => res('seguir') }], alCerrar: () => res(null) }));
      if (!r) return; Motor.iniciar(cid, { nuevo: r === 'nuevo' }); return;
    }
    const r = await new Promise(res => openModal({ titulo: 'Caso ' + c.n + ' · ' + c.titulo, html: '<p><b>' + esc(c.fecha) + '</b></p><p>' + md(c.pregunta || c.sub) + '</p>' + (state.aula ? '<p class="leyenda">Modo aula: ' + (c.aula ? c.aula.sesiones.length + ' sesiones.' : 'una sesión.') + '</p>' : ''), botones: [{ t: 'Volver', sec: true, fn: () => res(false) }, { t: 'Abrir el caso', id: 'btnAbrirCaso', fn: () => res(true) }], alCerrar: () => res(false) }));
    if (r) Motor.iniciar(cid, { nuevo: !!(C && C.terminado) });
  }
  function planas() {
    const ps = state.planas || {}; const ks = Object.keys(ps);
    openModal({ titulo: 'Archivo de planas', ancho: '760px', html: ks.length ? ks.map(k => '<p><b>Caso ' + k.slice(1) + '</b></p>' + Mesa.planaHTML(ps[k])).join('') : '<p>Aún no has impreso ninguna plana. Las planas salen de la mesa de redacción, al final de cada caso.</p>', botones: [{ t: 'Cerrar' }] });
  }
  function menu() {
    const enEscena = RI.pantalla === 'escena' || RI.pantalla === 'mesa';
    const bs = [];
    if (enEscena) bs.push({ t: 'Guardar y volver al Gabinete', id: 'btnMenuHub', fn: () => { save(); abrir(); } });
    bs.push({ t: 'Panel docente', sec: true, fn: () => setTimeout(Docente.abrir, 0) });
    bs.push({ t: 'Partidas guardadas', sec: true, fn: () => setTimeout(perfiles, 0) });
    bs.push({ t: 'Ir a la portada', sec: true, fn: () => { save(); if (window.Motor) Motor.salir(); pintarPortada(); go('portada'); } });
    openModal({ titulo: 'Menú', html: '<p>La partida se guarda sola al pasar cada página. Al volver, la página en curso se repite desde el principio.</p><label class="interruptor"><input type="checkbox" id="mRapido"' + (state.rapido ? ' checked' : '') + '> <span>Imprenta y transiciones rápidas</span></label>', botones: bs });
    const r = $('#mRapido'); if (r) r.addEventListener('change', e => { state.rapido = e.target.checked; save(); });
  }
  /* ---------- botones del HUD ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-acc]'); if (b) {
      const a = b.dataset.acc;
      if (a === 'cuaderno') { const p = b.querySelector('.punto'); if (p) p.hidden = true; Cuaderno.abrir(state.caso); }
      else if (a === 'historial') Escena.verHistorial();
      else if (a === 'sonido') { Sonido.alternar(); state.sonido = Sonido.activo(); save(); }
      else if (a === 'docente') Docente.abrir();
      else if (a === 'planas') planas();
      else if (a === 'menu') menu();
      return;
    }
    const c = e.target.closest('.caso[data-caso]'); if (c) elegirCaso(c.dataset.caso);
  });
  /* ---------- arranque ---------- */
  function arrancar() {
    Perfiles.migrar(); cargarPerfil(); pintarPortada();
    $('#btnJugar').addEventListener('click', entrar);
    $('#btnPerfiles').addEventListener('click', perfiles);
    $('#btnCreditos').addEventListener('click', creditos);
    go('portada');
    if (location.protocol !== 'file:' && !/[?&]sinsw\b/.test(location.search)) RIActualizar.registrar();
  }
  arrancar();
  return { abrir, perfiles, creditos, menu, planas, elegirCaso, entrar, pintarPortada, cargarPerfil };
})();
window.Hub = Hub;
