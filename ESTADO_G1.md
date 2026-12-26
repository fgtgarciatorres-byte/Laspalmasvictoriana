# ESTADO G1 · RI Las Palmas («Las Palmas victoriana»)

Se actualiza en cada hito. Si hay una interrupción, retomar desde «Siguiente paso».
Última actualización: 6 dic 2026, 20:10 (hora de Canarias). **G1 TERMINADA: pendiente de la revisión de Fernando.**

## Reutilizado / revisado
- `/workspace/ri-las-palmas` y los zips `ri-las-palmas-proto*.zip` y `-art-only.zip`: son el prototipo v3 (de un solo archivo, con game.js y styles.css) y su arte. Ese arte ya está en `rev_industrial/art/` y se procesa con `tools/procesar_arte.py`. Del código no se reutiliza nada, porque el motor de G1 viene de Vida Aborigen (fase 16), como pide el encargo.
- La copia de seguridad está en `rev_industrial/backup_ri_g1/pre_g1_docs_art.tar.gz`.

## Terminado
- Arte procesado: 26 fondos (`img/fondos`), 33 figuras (`img/figuras`) y retratos con gestos (`img/retratos`). El manifiesto está en `data/arte.js`.
- Iconos 180/192/512 en `icons/` y `manifest.webmanifest`.
- Conversor de guiones a datos `tools/guion2data.py`, que genera `data/c1_guion.js` (48 páginas, 39 pistas) y `data/c2_guion.js` (46 páginas, 20 pistas). No resume nada.
- Motor:
  - core, perfiles (exportar e importar), sonido WebAudio, animaciones (bruma, humo, olas, farolas, parpadeo, imprenta);
  - escena, motor, cuaderno (muro, tablero, línea de tiempo), duelo, mesa (E1–E6, imprenta, plana);
  - docente (`js/docente.js`), hub y portada (`js/hub.js`);
  - service worker con aviso de actualización (`sw.js`, `tools/build_sw.js`).
- Datos y lógica:
  - `data/casos.js` con los 6 casos; el 3 y el 4 quedan para G2, el 5 y el 6 para G3. Las rutas de aula están incluidas, también las del caso 5 (corte en la p. 24 y recapitulación en la 25).
  - `data/c1_logica.js` y `data/c2_logica.js`: decisiones, desenlaces first-match, `rigor`, mesa y duelos.
- Pruebas: `rev_industrial/pruebas_g1/` (auto_page.js, jugar.js, humo.js). Partidas automáticas enteras:
  - c1 llega al FIN (desenlace 45), con 0 errores de consola y 0 peticiones de red externas;
  - c2 llega al FIN con los desenlaces 40, 41 y 42, sin errores.

## Corregido en esta fase
- Al caso 1 le faltaba el efecto de D4 (publicar o silencio). Ya está.
- En el caso 2, las frases R4 y R5 se conseguían después del duelo. Ahora R5 se obtiene en la p. 2 (pregunta opcional a don Eladio) y R4 en la p. 17 (es la frase de Nerea).
- Al duelo solo llegan las réplicas que se han guardado.

## Hito 2 (19:58): filtros de texto de diseño y batería de desenlaces
- Motor: `limpiarDiseno()` saca de la narración las indicaciones del guion para el equipo; con las notas docentes activadas se ven como nota. Las viñetas «CARTELA …» se muestran a todos.
- Mesa: si hay pocas pistas, el mínimo de párrafos baja a lo disponible (antes se atascaba en «sin muestra»).
- `pruebas_g1/suite.js` recorre c1 hasta 40–45 y c2 hasta 40–44, más el modo aula de los dos casos: todo OK (`resultado_suite.txt`).

## Hito 3 (20:10): móvil, perfiles, SW, capturas, zip: G1 cerrada
- Móvil (`pruebas_g1/movil.js` → `resultado_movil.txt`), a 844x390 y 360x740, en portada, apodo, hub, escena, nodo, cuaderno, duelo, mesa E1/E4, plana y docente: 0 desbordes, 0 botones de menos de 44 px, 0 errores.
  - Arreglado: `[hidden]` no ocultaba el panel del duelo; voz del Dr. Alemán en horizontal; como mucho 2 avisos a la vez; ⧗ → ⌛ (el glifo no estaba en las fuentes); pestañas del cuaderno e interruptores a 44 px.
- Perfiles y SW (`perfiles_sw.js` → `resultado_perfiles_sw.txt`): exportar e importar funcionan; los archivos dañados se rechazan; el SW controla la página con 151 entradas en caché; arranca sin conexión; el aviso «Hay una versión nueva» aparece.
- Capturas: 6 PNG en `rev_industrial/capturas_g1/`.
- Zip: `/workspace/ri-las-palmas-g1.zip` (155 archivos, 4,5 MB). Comprobado que arranca descomprimido desde file://.

## Lo que falta para G2/G3
- G2: casos 3 y 4. Se convierten con `tools/guion2data.py`, más `data/c3_logica.js` y `c4_logica.js`, el arte nuevo que pidan sus escenarios, y `jugable:true` en `data/casos.js`.
- G3: casos 5 y 6. Las sesiones del caso 5 ya están definidas, con corte en la 24 y recapitulación en la 25; falta la escena de recapitulación del motor (lee `recap` de la sesión) y el efecto `parpadeo` de la luz (ya está en anim.js, activable con `fx.parpadeo`).
- Para revisar con Fernando: los textos que la mesa del caso 2 redacta (L1–L4, C1–C6, C8), las frases R4 y R5 adelantadas, y que la p. 30 se juegue fuera del aula.

## Pendiente (antiguo; todo hecho; los puntos 1–3 ya están hechos)
1. Caso 2: ocultar el texto de diseño que se cuela en la narración («Segunda vía…», «Regla first-match», notas de arte, «Pasa al epílogo», «Columnas:…»). Mostrar a todos, no solo al docente, las CARTELAS DE CIERRE y de AVISO AL ALUMNADO de la p. 39, haciéndolo de forma genérica en el motor.
2. Revisar si el caso 1 tiene fugas parecidas, con el historial de una partida.
3. Más recorridos automáticos: c1 hasta 40, 41, 42, 43 y 44; c2 hasta 43 y 44; modo aula (cortes de sesión) en c1 y c2.
4. Pruebas de móvil a 844x390 y 360 px (AUDIT: desbordes, botones pequeños); de perfiles (exportar e importar); y del SW con aviso de actualización.
5. `node tools/build_sw.js` después de cada cambio.
6. Capturas: de 3 a 6 PNG en `rev_industrial/capturas_g1/`.
7. Zip `/workspace/ri-las-palmas-g1.zip`, solo con `juego/`, sin borradores ni capturas.
8. Informe final, sin envíos externos.

## Decisiones de diseño (para el informe)
- El caso 2 tiene entradillas L1–L4 y párrafos C1–C6 y C8 redactados para la mesa a partir de la descripción del guion. Solo C7 es literal. El resumen docente lo indica.
- La p. 30 del caso 2 se juega en partida completa (cierre en enero de 1917) y se omite en el aula.
- D3 «pedir permiso» sin C2-P17: Amalia no da permiso y se queda como «una fuente».
