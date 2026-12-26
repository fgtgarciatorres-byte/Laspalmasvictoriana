# ESTADO G3 · casos 5 y 6 (RI Las Palmas)

Fuentes: GUION_NG_CASO5_LUZ_CARBON_v5, GUION_NG_CASO6_SOCIO_MERITO_v5, BIBLIA_AVENTURA_RI_v1.8.1, TRATAMIENTOS_CASOS_RI_v1.7.1.
Reglas: no se envía nada a nadie; las personas reales no hablan; sin violencia ni gore; menores protegidos; etiquetas Dato / Documento / Hipótesis / Inventado.
Puesta en escena (t143u + hito 6 de G2): tres cuartos mirándose, pies en el suelo, plano medio o americano, distancia natural, un solo objeto coherente, revisión a ojo con Read.

## Hito 0 (9/12/2026, 08:24, hora de Canarias): copia de seguridad
- `backup_ri_g3/juego_g2` (juego tal como se entregó en G2), `backup_ri_g3/art_g2` (poses y fuentes de arte), `backup_ri_g3/pruebas_g1` (pruebas).

## Plan
0. Poses pendientes de G2: andres (un objeto), pancho (un objeto), ramon (solo la libreta), batista, vega y pancho con cara y mirada hacia el interlocutor. Rehacer las capturas c3_0* y c4_0*.
1. Casos 5 y 6: guion → datos, lógica, arte (fondos y poses), parpadeo de corriente (c5), recapitulación de la p. 25 en aula (c5).
2. Gabinete con los seis casos jugables; panel docente y créditos con todas las fuentes.
3. Suite c1–c6 con todos los desenlaces y aula, miradas, móvil, perfiles/SW y sw.js.
4. Zip `/workspace/ri-las-palmas-g3.zip` verificado; capturas en `capturas_g3/`.

## Hito 1 — Poses pendientes de G2 (09/12 08:29 hora de Canarias) ✅
- Nuevas poses: andres (solo rollo de cable), pancho (solo el álbum), ramon (solo la libreta), batista (gorra en manos; cara y mirada al interlocutor), vega (canotier en la mano; cara y mirada al interlocutor). Las anteriores están en art_g2/poses_v2/.
- procesar_arte.py --forzar andres,pancho,ramon,batista,vega: recortes revisados sobre fondo rojo (pies y objeto limpios).
- capturas_g2.js rehecho: c3_01..09 y c4_01..09 nuevas (consola 0). Las previas están en backup_ri_g3/capturas_g2_previas/.
- Conversaciones rehechas con las poses nuevas: c3_conversacion_almacen_vega, c4_conversacion_sindicato_batista, c4_conversacion_plancha_batista, g3_pose_c1_ramon, g3_pose_c1_andres, g3_pose_c2_pancho. Revisión a ojo OK.
- Barrido de miradas: c1 557, c2 168, c3 136, c4 94, 0 errores.

## Notas de diseño c5 (leído el guion v5 entero, 09/12)
- Turno de día (D1): págs. 7, 8, 9, 12, 15, 16 (central, consignataria, Ruano, Tato, Perera 2.ª). Turno de noche: pág. 13 (taller con corriente). Págs. 2–5 son apertura, no dependen de D1.
- El turno no elegido se recupera por 0,5 (un solo pago) en ⧗A (p11), ⧗B (p23) o en el acto V (p33). Si se recupera en el acto V, no hay corriente a la hora de cierre: la plana sale más tarde y pierde un párrafo (nunca C7).
- D3 (p25): no identificar (con Tato, o pagando 0,5 por Tato) / pedir permiso / publicar el detalle sin permiso. Desenlaces first-match: cajón→43; Perera sin permiso en texto que sale→41; T1 que sale→41; T2 con Perera protegido→40; T3/T4→42.
- Duelo Ruano: 5 asaltos, gana 3; aula 3 asaltos. Premio C5-P09.
- Aula: sesión 1 = págs. 1–24 (corte tras p24); sesión 2 empieza en p25 con recap (escena del motor). Recortes: 11, 14 (s1), 27 (s2). ⧗B en aula: borrador.

## Notas de diseño c6 (leído el guion v5 entero, 09/12)
- D1 (p6): el guion lista cuatro vías, pero las págs. 4 (Tato) y 5 (registro) van antes de la decisión, y P03+P04 hacen falta para D2 (p17). Decisión: p5 (registro, P04) y p7 (plano, P03) se juegan siempre. D1 elige entre Junta (p8, P07), Tato al istmo (p4, P05 y R2; se juega justo después de D1) y Juanillo a la fachada (p14, P08 pronto). Las no elegidas se recuperan en el acto V por 0,5 (p33). P07 también se puede obtener en p20 (segunda vía, 0,5). P08 llega igualmente en p21. → nota para Fernando.
- D3 (p25): no usar P06 / usar P06 (rompe la regla). Empleado: protegido / identificado (en E4).
- Duelo Rivero: 7 asaltos, gana 4; aula 4 asaltos. Premio C6-P10. R3 Evelyn tiene variante si no se obtuvo.
- Desenlaces first-match: cajón o recuadro→43; empleado identificado sin permiso→41; P06 usada→41; T2 + regla + (P07 o P10+P04; este con rigor ≤2)→40; T3/T4/otros→42. T1 no sale nunca (rechazo obligatorio).
- La terraza (noche) siempre. Cartela 1927–1935 sin imágenes del puerto nuevo. Personas reales (Cambó, Navarro, Masanet, Bello, Batllori, Ramonell) sin diálogo.

## Hito 2 — Arte nuevo c5/c6 (09/12 08:38 hora de Canarias) ✅
- Carpeta fuente nueva: art_g3/ (poses/ y escenarios/; art_g3/guardar.sh). procesar_arte.py lee también art_g3.
- Figuras nuevas (tres cuartos, a la derecha, un objeto, pies en el suelo; revisadas sobre rojo): ruano (contrato), andres_1919 (Perera, libro de turnos), juanillo_1919 (tablero con el dibujo), empleado_junta (plano enrollado; adulto ≈30), aprendiz (pliego; adulta ≈19), registrador (libro registro).
- Fondos nuevos: central_electrica_sala, central_electrica_ext, horno_nocturno (bombilla), taller_istmo_quinque (sin corriente), calle_tranvia_1919, gabinete_salon_lectura, gabinete_fachada_1919 (fachada ANTERIOR a la reforma: neoclásica, galería de hierro y cristal, sin azulejos ni cúpulas), gabinete_salon_exposicion_1919 (planos de la fachada nueva SOLO en papel), despacho_rivero, istmo_solares (sin dique exterior), registro_propiedad, junta_obras_despacho.
- Guiones c5/c6 convertidos con tools/guion2data.py (c1–c4 idénticos byte a byte).

## Hito 3 · motor y datos comunes para c5/c6 (9/12)
- motor.js: preguntas «(personal)» visibles (antes las filtraba el `^\(`: afectaba a c3–c4 también; corrección), alias por caso `L.quien`, `L.fx`/`L.luz` al poner fondo, escena de **recapitulación** de aula (`sesiones[].recap`).
- escena.js: mismo fondo con otro fx reinicia solo la animación. anim.js: `apagado` y `llega` (corriente que vuelve a tirones) + FX de los fondos nuevos.
- mesa.js: `plana.grabado` (dibujo en la plana, caso 6). ri.css: estilos de recap, grabado y HUD de la luz.
- personajes.js: PERERA→andres (andres_1919), RUANO→ruano, APRENDIZ→aprendiz, EMPLEADO DE LA JUNTA DE OBRAS→empleado_junta, FIGURANTE DEL REGISTRO→registrador.
- escenarios.js: 12 escenarios nuevos (4 exteriores tono día; interiores plano americano).

## Hito 4 · lógica de los casos 5 y 6 cableada (09/12/2026 08:53 hora de Canarias)
- c5_logica.js y c6_logica.js en index.html; c5 y c6 jugables, con aula de dos sesiones (corte en la 24, recapitulación en la 25; el c6 lleva recapTexto propio porque su pág. 25 no trae nota AULA).
- c6: la pág. 20 se salta si no se vuelve a buscar al empleado (intercept). Quitada la frase R6b (no estaba en el guion).
- Créditos reescritos con todas las fuentes de los seis casos (académicas, prensa de Jable, legales, pendientes). Panel docente: notas de c5 y c6.
- Humo c5: desenlace 40, consola 0, red 0. Humo c6: desenlace 40 (T2, Navidad, Junta, regla), consola 0, red 0.

## Hito 5 · revisión a ojo c5/c6, capturas y correcciones (09/12 09:14 hora de Canarias) ✅
- Punto 0 (poses de G2) comprobado: terminado en el hito 1 (capturas c3_0*/c4_0* de 08:26 y conversaciones de 08:29).
- Revisión a ojo con Read de c5 (33 escenas) y c6 (42 escenas) en revision_g3/: poses de tres cuartos, un objeto, pies en el suelo, fondos de época correctos (fachada del Gabinete sin azulejos ni cúpulas; sin dique moderno). Barrido de miradas: c5 132, c6 143, 0 errores.
- Correcciones salidas de la revisión: (1) los títulos de las decisiones mostraban `<b>`/`<br>` en crudo → escena.js los admite; (2) las fichas y md() no pintaban **negritas**; ]** suelto de una ficha de c6 → arreglado; (3) acotaciones de diseño («si hay una línea», «si está»…) salían como mod del hablante → ocultas salvo con Notas del docente; (4) recap de aula: «Lo que queda» y mayúsculas; (5) c6 aulaOmitir [1,2,6] para que el duelo de aula sea ganable.
- capturas_g3/: c5 y c6 (escena, conversaciones, decisión, ficha, duelo, tablero, mesa, plana impresa, fin, docente) y recap de aula de c5 y c6.
- suite.js: añadidas 7 entradas de c5 y 6 de c6 (todos los desenlaces 40–43, sin corriente, aula con recap).

## Hito 6 · pruebas, sw.js y zip (09/12 09:17 hora de Canarias) ✅
- Suite completa c1–c6: 38 recorridos OK (todos los desenlaces de c1–c6 + aula de c1–c6 con recap en c5/c6 + sin corriente de c5), consola 0, red externa 0, miradas 0 errores.
- movil.js c5/c6 (844×390 y 360×740): sin desbordes, sin botones pequeños, consola 0. perfiles_sw.js: OK (SW controla, arranca sin conexión, aviso de versión nueva).
- sw.js reconstruido: ri-las-palmas-a5332b148c55 · 210 entradas.
- Zip /workspace/ri-las-palmas-g3.zip (index.html en la raíz), descomprimido en /tmp y servido en otro puerto (8766): idéntico a juego/, sw.js al día, c5 y c6 jugables hasta el desenlace 40, 0 errores, 0 404.
- Pendiente: ver informe final.

## Hito 7 · corrección consolidada Pyre + Parresía (17/12/2026 21:35 CET / 20:35 Canarias) ✅
Corrección íntegra de los **4 P1 + 11 P2** del informe consolidado (`revision/informe_consolidado_juego_g3.md` y `revision/anexo_fugas_texto_juego_g3.txt`) más la nota menor de `perfiles_sw.js`:

### P1 (4/4)
- **P1-1 (133 fugas de texto de producción/guion):** Filtro invertido en `tools/guion2data.py` (solo emite `k:'narr'` para narración diegética limpia; el resto pasa a `k:'nota'`; sanea cartelas, títulos/extras de nodos, pistas y fugas de diálogo como «game over» de Cirilo o notas en boca de Clara/Nerea/Eladio) y `js/motor.js` (`case 'narr'` al jugador; `acot`/`texto` y `nodo.extra` solo con Notas del docente; `CARTELA` filtra notas de guion y «Ficha Dato de aula»). `docente.js` oculta la leyenda de decisiones de diseño en el cierre salvo con Notas del docente. `c1–c6_logica.js`: «Ruta de aula:» pasa a `ctx.nota`. Regenerados `c1_guion.js`..`c6_guion.js`. Comprobación automática de patrones prohibidos (`__fugas`) añadida a `auto_page.js` / `jugar.js` / `suite.js`: **0 fugas** en los 41 recorridos.
- **P1-2 (`<br>` crudo en c6 pág. 39):** `data/c6_logica.js` `terraza()` usa `{ html: l.map(md).join('<br>'), htmlTexto: l.join(' · ') }`. Verificado en `capturas_g3_v2/03_terraza_c6_p39.png`.
- **P1-3 (`<span class="marca-azul">` crudo en c1 E6):** `js/escena.js` admite `<span class="marca-(roja|azul)">` y `</span>` junto a `b|i|br|small`. Verificado en `capturas_g3_v2/04_revision_e6_c1.png`.
- **P1-4 (fondos desplazados/negros en móvil vertical 360×740):** `css/ri.css` añade `#escenario .fondo,#figuras .delante{max-width:none}` tras `img{max-width:100%}`. Verificado en `movil.js` (`fondo OK` en c1–c6, 844×390 y 360×740) y `capturas_g3_v2/01_movil_vertical_360x740_c6.png`.

### P2 de contenido y créditos — Parresía (3/3)
- **P2-C1:** `data/c6_logica.js` (plana dic. 1919, C1 y C3): retiradas las menciones anacrónicas a Campos Oramas (2000), «pendiente de cotejo» y «(fuente divulgativa, por cotejar)». Verificado en `capturas_g3_v2/02_plana_c6_dic1919.png`.
- **P2-C2:** `js/motor.js` `metaDe()` añade `Inventado` cuando la ficha mezcla `Dato` e `Inventado` (propaga a cuaderno y `docente.js`): exactamente **C2-P03, C2-P09, C3-P10 y C4-P03**, sin falsos positivos.
- **P2-C3:** `js/hub.js` `creditos()`: retirada «Referencia de época: FEDAC»; añadidos **AHPLP** y el **plano de Ramonell** en pendientes; añadidas las 3 *Gacetas* de 1918 del Caso 3 (n.º 190 del 9/07, n.º 244 del 1/09, n.º 290 del 17/10); completada la cita textual de **Campos Oramas, J.** («Exposición de artistas canarios 1919», *El Museo Canario* LV, 2000, pp. 195–237; pp. 210–211 y 224, n. 51–52). Verificado en `capturas_g3_v2/05_creditos.png` y `05b_creditos_pie.png`.

### P2 de narrativa y jugabilidad — Pyre (8/8)
- **P2-N1 (c5):** `v.pag12Jugada` evita repetir la pág. 12 al recuperar turno de día en el acto V; suprime el aviso extemporáneo del par P03+P04 si D2 ya cerró; D40 (`T2`) exige `rigor >= 2`.
- **P2-N2 (c5 pág. 37):** Las 3 líneas del Maestro Cirilo se adaptan a `sinCorriente(ctx)`.
- **P2-N3 (c5 págs. 41 y 42):** Desenlace 41 adapta a Doña Rosario, Don Eladio y Clara según la causa real (`esT1`, `esL4`, `esPer`); desenlace 42 adapta a Clara según si tiene P03+P04.
- **P2-N4 (c6 pág. 41):** Variante específica cuando `empleadoIdentificado(ctx) && !p06Publicada(ctx)` para que Rivero y Nerea hablen de la exposición del empleado y no de «copiado de mi mesa».
- **P2-N5 (c6):** En el acto V (`antes[33]`) no se ofrece `junta` si ya se tiene C6-P07 o se eligió no volver (`v.saltar20`); si se recupera `junta`, se juega una escena breve coherente del acto V sin re-ejecutar líneas pre-D3 de la pág. 8.
- **P2-N6 (c6):** En el acto V (`antes[33]`) no se ofrece recuperar `juanillo` por 0,5 acciones cuando C6-P08 ya llegó en la pág. 21.
- **P2-N7 (c6 pág. 25):** La mención de Nerea al empleado («El empleado me ha dado una fecha…») queda condicionada a `ctx.tiene(P(7))`.
- **P2-N8 (c2, c5 y c6):** En c2, `amaliaIdentificada` exige publicación real (`fuentes.amalia === 'nombre'` o `C6` incluido con `d3 === 'sinpermiso'`) y evita duplicar el aviso de R4; en c5 se resuelven las alternativas «si lo elegí / si lo eligió» en págs. 23, 24 y 28 usando `firmaC4()`; se elimina «No hay *game over*.» en D3 de c5 y c6.

### Nota menor, pruebas y paquete v2
- **perfiles_sw.js:** Opera sobre copia temporal (`/tmp/ri_sw_test`, puerto 8767) y limpia al terminar; `juego/sw.js` nunca se modifica in situ (`build_sw.js --check` OK tras la prueba).
- **Pruebas:** `suite.js` **41/41 OK** (38 rutas originales + 3 regresiones P2; 0 fugas, 0 consola, 0 red ext., 0 errores de mirada); `movil.js` c1–c6 (844×390 y 360×740) OK con `fondo OK`; `perfiles_sw.js` OK; `escenas_rev.js` OK.
- **Capturas revisadas con Read:** `/workspace/rev_industrial/capturas_g3_v2/` (6 capturas).
- **Paquete:** `/workspace/ri-las-palmas-g3-v2.zip` verificado descomprimiéndolo en `/tmp/zg3_v2` (idéntico a `juego/`).

## Hito 8 · cierre definitivo de P1-1 y P1-5 (17/12/2026 22:00 hora de Canarias) ✅
Cierre de los dos únicos P1 abiertos tras la recomprobación de Pyre y Parresía sobre G3-v2 (`informe_consolidado_juego_g3_v2.md`), sin tocar ninguno de los 14 puntos ya validados:

- **P1-1 (0 fugas residuales en cartelas, narraciones y fichas):**
  - `juego/tools/guion2data.py`: eliminado el `\b` final erróneo de `NO_JUGADOR` (que impedía casar patrones acabados en puntuación como `Interfaz:`, `Franja:` o `Arco.`); ampliado `NO_JUGADOR` con todos los restos detectados en v2 (`DECISIÓN DE JUEGO`, `Plantilla común`, `Nota de rigor`, `Da arco`, `barra partida`, `first-match`, `peligro en pantalla`, `cifras 445`, `acta de laboratorio`, `Cambó no aparece`, `Franja:`, `mecánica del caso`, `topónimos inseguros`, `consignatarios reales`, `automática ni gratuita`, `Adulto, 22 años`, `permanece adulto`, `No se le hace ir`, `aprendiz no es fuente`, `Este caso es de la ciudad`, `ficha de contexto`, `Jable · ULPGC`, `idea de Fernando`, etc.).
  - Cartelas saneadas en los 6 casos (95 cartelas limpias: solo lugar, fecha y ambiente diegético; las cartelas puramente técnicas de C5 p6/p7/p9/p12/p13/p16 y C6 p7/p26/p27/p29/p30 pasan a nota docente; sin `*` desparejados).
  - Fichas del cuaderno saneadas (`limpiar_pista_x`: C1 P20, P25, P29, P31 y C2 P13 sin notas internas).
  - `juego/data/c1_logica.js` (`D3`): filtrada la nota `sampleContrasted` al seleccionar la narración del acompañante. `c3_logica.js` l. 108 y `c4_logica.js` l. 116: retirados los dos avisos internos residuales (`costará 0,5 acciones` / `No se inventa el resto del texto`).
- **P1-5 (restauración de narración diegética + frases sin cortes):**
  - `juego/tools/guion2data.py` (`split_frases`) y `juego/js/escena.js` (`trocear`): reescritos respetando comillas (`«…»`, `“…”`), paréntesis y abreviaturas (`p.`, `pp.`, `pág.`, `f.`, `n.º`, `R. D.`, `A.`, etc.); nunca parten una cita ni dejan fragmentos empezando por `;`, `,`, `.`, `»`, `)` o minúscula anómala.
  - Restauradas íntegramente las **7 narraciones diegéticas del Caso 1** (11/11 fragmentos verificados): p13 (presentación de Cirilo como diálogo real), p25 (las 4 columnas del corcho + sobres), p26 («Mozo de 1909. No volver a hacerlo»), p28 (Evelyn saca la copia de carbón), p29 (carta «Querida Nereíta… Tu padrino, A.»), p41 (Cirilo ata la galerada) y p43 (gacetilla del *Meridian*).
- **Auditoría y pruebas:**
  - `pruebas_g1/auditar_texto.js`: **OK** (6 casos, 0 fugas, 0 truncados, 0 asteriscos impares, 11/11 narraciones de C1 restauradas).
  - `pruebas_g1/auto_page.js` + `suite.js`: **41/41 OK** (`TODO OK`, 0 fugas, 0 truncados, 0 consola, 0 red ext., 0 errores de mirada).
  - `movil.js` (c1–c6, 844×390 y 360×740): **OK** (`fondo OK`, 0 desbordes, 0 botones pequeños, consola 0).
  - `perfiles_sw.js`: **OK** (`juego/sw.js` intacto y al día: `ri-las-palmas-0b94e3ed05f2 · 210 entradas`). `escenas_rev.js`: **OK**.
- **Paquete:** `/workspace/ri-las-palmas-g3-v3.zip` verificado descomprimiéndolo en `/tmp/zg3_v3` (`diff -rq` = 0 contra `juego/`, `build_sw.js --check` OK).

## Hito 9 · notas internas residuales (P1-1) y C2 p13 (P2) (17/12/2026 23:05 hora de Canarias) ✅
Corrección de lo que seguía abierto tras la recomprobación de Pyre y Parresía sobre G3-v3 (`comprobacion_narrativa_juego_g3_v3.md`). Parresía validó el contenido histórico (0 P1, 0 P2) y P1-5 quedó cerrado: no se ha tocado ninguna corrección validada.

- **P1-1 · notas internas que seguían visibles (todas retiradas del texto que ve el jugador):**
  - C1 p13 «Nota: es la misma noticia…»; p22 duelo (acotaciones «(Acotación: …)», «semilla de la pág. 26», «Asalto perdido; semilla de la relación»; la réplica de Rivero se conserva); p25 «Añade el testimonio de Sebastián…» y «(El cuaderno señala dónde buscar…)»; p41 «(Acotación: nadie se para a comprarlo.)»; p48 «Perspectiva española neutral: se incluye siempre.» y «Sin control. Se ve una sola vez…»; p31 ficha «ficción.*».
  - C1 p43: la condición «Si eligió «No escribir hoy»…» ya no se escribe; la página tiene dos narraciones y la lógica muestra la de «Movimiento del puerto» solo si la mesa eligió «No escribir hoy», y la gacetilla de las soldadas en caso contrario. Igual con las variantes T4 de p42.
  - C2 p13 «…Las Palmas.]»; C3 p17 «…ningún desenlace.]»; C4 p40 «Cartela breve, si hace falta…»; C5 p19 «(si hay P02 o Tato)»; C5 p22 Clara «Semilla de T4…» (queda «Mañana, en la mesa, no lo doy por hecho.»).
  - `tools/guion2data.py`: limpieza de acotaciones en duelos antes de extraer la réplica, fichas y tarjetas entre corchetes sin el corchete de cierre, asterisco final suelto en fichas, y pase final que pasa a nota docente las narraciones de producción y quita restos dentro de la línea.
  - Repaso a mano de las narraciones restauradas de C1: siguen las 11/11 (p13, p25, p26, p28, p29, p41, p43), sin frases partidas.
- **Barrido general en los 6 casos (más allá de los ejemplos):** otras líneas de producción pasadas a nota o limpiadas (C1 p7, p8, p12, p20, p22, p27, p40, p42, p44, p48; C2 p18, p30, p34; C3 p17; C4 p2, p16, p27; C5 p23, p37; C6 p9, p12, p18, p20, p23, p44). Además, en la lógica y la interfaz:
  - Mesa: los avisos de opciones bloqueadas («Requiere P07 + P10.») nombran la pista («Requiere la muestra de carbón y el riego después de la pesada.»); etiquetas de protección sin «(P28)», «(C4-P08)»…; notas con `rigor` entre comillas invertidas, «del guion», «de juego», «(D3)», «P06: la regla rota», «P11b» reescritas sin códigos.
  - Narraciones de revisión con códigos: C2 «albarán (C2-P11)…», C3 «el aforo (C3-P06)…», C2 «Sin C2-P13…», «Sin C2-P17…», C3 «C3-P10 es…», C5 «sin ellas no hay C5-P03 ni C5-P04».
  - Encabezados «Decisión D2 · …», títulos «D2 · El tablero», «N21 · …», «N23», etiquetas de vía con códigos; resumen de decisiones del cuaderno sin «D1 ·» y sin «(claraFirmaConNombre = sí)»; C1 muestra el texto del titular y no «T3».
  - Preguntas bloqueadas de conversación: el aviso nombra la pista, no su código. Historial sin «Pista Pxx» ni «Frase R#». Cuaderno (frases y tablero) y recapitulación de aula (C5 y C6) sin códigos. Ficha de fin de caso: tabla de pistas sin código y frases como número.
  - Cartela de aviso: título «Aviso» en vez de «Cartela de aviso al alumnado».
  - Se mantienen como rótulos de interfaz los códigos de cabecera de las fichas del cuaderno («P07 · Muestra de carbón…») y la columna de códigos de la mesa (T1, L1, C1…), que acompañan siempre al texto.
- **P2 · C2 p13:** recuperadas del guion v5, sin las cláusulas de producción, las tres frases: «Una *Gaceta de Tenerife* del 2 de diciembre de 1916 (se ven la cabecera, la fecha y «Accidentes marítimos»)», «La nota es del *Diario de Las Palmas*, 17/11/1916, p. 3 … así que el hundimiento pudo ser del 16 o del 17.» y «Cabecera, fecha y página reconocibles (17/11/1916, p. 3). Clara subraya…».
- **Auditoría:** `auditar_texto.js` añade los patrones v4 (acotaciones, «Nota:», «semilla», «Si eligió», códigos, «Cartela breve», «Sin control», «se incluye siempre»…), signos sueltos (`*`, `[]`, `()`, `**`, comillas invertidas), diálogos, duelos, fichas y, ahora, los textos de la lógica de los 6 casos. `auto_page.js` revisa también la mesa, los modales (cuaderno, recapitulación, fin de caso) y los avisos.
- **Pruebas:** `suite.js` **41/41 OK** (fugas 0, consola 0); `auditar_texto.js` **OK**; `movil.js` (844×390 y 360×740) **OK** (110 comprobaciones de diseño, 0 desbordes, consola 0); `perfiles_sw.js` **OK** (SW `ri-las-palmas-d480f5019fea · 210 entradas`, sin conexión y aviso de versión nueva); `escenas_rev.js` c1–c6 **OK** (errores [], consola 0).
- **Paquete:** `/workspace/ri-las-palmas-g3-v4.zip`, `diff -rq` = 0 contra `juego/`.

## Hito 10 · las 12 fugas restantes de P1-1 (G3-v4 → G3-v5) (17/12/2026 23:25 hora de Canarias) ✅
Corrección de lo único que seguía abierto tras la recomprobación de Pyre sobre G3-v4 (`revision/comprobacion_narrativa_juego_g3_v4.md`): P1-1 con 12 fugas. Pyre dio por cerrados los 15 puntos de v3, P1-5, el P2 de C2 p13, el zip, sw.js, las 56 rutas y el móvil; no se ha reabierto ninguna de esas correcciones.

1. **C2 p36 (Don Eladio):** quitada la acotación «*(noviembre–diciembre de 1916; si el cierre es de finales de enero…)*». Queda la réplica: «Aquí todavía no hay censor, Ruiz. Por eso tenemos que ser nosotros.»
2. **C3 p4:** quitada la narración «Se ilustran como bandos, sin inventar un texto legal falso que se presente como cita.» La lista «Medidas de 1917–1918…» sigue siendo nota docente y no pasa al texto del jugador.
3. **C3 p17:** quitadas «Nada de miserabilismo. Nada de cuerpos esqueléticos.» Queda «Bancos, ollas, un cartel de horario. Un plato de cuchara, un pedazo de pan.» La frase de Evelyn pasa a una narración aparte, «Evelyn ayuda con las señoras inglesas de la colonia, sin uniformar la caridad.», con `ag: evelyn`, que solo se muestra si Evelyn acompaña (vía elegida o recuperada).
4. **C3 p10:** «Oficio. Mercedes abre.» y, aparte, «Tato se quita la gorra.» con `ag: tato`, solo si Tato acompaña. Ya no aparece «si está».
5. **C1 p4:** quitado «Plano detalle de la carta, legible.» Queda «Una línea va subrayada en la ficha del cuaderno: …».
6. **C1 p29:** quitada la etiqueta «Composición simétrica:». Queda la narración: «Evelyn con la carta a un lado, Tato al otro y Clara al fondo, junto a la puerta. Nerea, sola en el centro con la carpeta. …»
7. **C1 p4, p6, p33:** el encabezado genérico de decisión (`js/motor.js`) pasa de «Decisión D0/D1/D4 · …» a «Decisión · …» (si la decisión no tiene título, solo «Decisión»).
8. **C2 p6, p32:** «Decisión · Acompañante», «Decisión · Informe de Nerea».
9. **C3 p6:** «Decisión · primera vía».
10. **C1 p35 (mesa):** «El consentimiento de Evelyn · Clara cruza a la consignataria antes de las siete. Gasta media acción.» (sin «N26 · »).
11. **C5 p38:** «La corriente, que no elegí del todo al principio, me cobra ahora. …» (sin «en D1»; D1 es «día o noche primero», la decisión del principio del caso).
12. **C4, ficha de fin de caso:** `c4_logica.js` l. 63 vuelve a cerrar la negrita: «Firma: **Clara Ruiz**» / «Firma: **Juan de La Luz**», que en pantalla se ve «Firma: Clara Ruiz» / «Firma: Juan de La Luz». Comprobado jugando las dos firmas.

- `tools/guion2data.py` incluye un pase v5 con las mismas limpiezas de datos, para que una regeneración no las deshaga (comprobado regenerando en una copia: los 6 datos salen idénticos a los de v5).
- **Barrido de los 6 casos:** 0 «Decisión D#», 0 «N# · », 0 «en D#» y 0 `**` sin cerrar en el texto visible, la lógica y la interfaz. El `**` suelto de C5 p12 está en un `pistaref`, que el motor no muestra.
- **Auditoría:** `auditar_texto.js` añade esas comprobaciones (datos, títulos de decisión, opciones, duelos, lógica por líneas uniendo concatenaciones, `motor.js`, `cuaderno.js`, `mesa.js`) y las indicaciones de los puntos 1–6, más la comprobación de que las frases de Tato y Evelyn de C3 están condicionadas. Sobre la copia de v4 detecta 12 fallos; sobre v5, 0. `auto_page.js` aplica los mismos patrones en ejecución a la barra de texto, cartelas, opciones, mesa, modales y avisos.
- **Pruebas:** `suite.js` **41/41 OK** (`TODO OK`, fugas 0, consola 0); `auditar_texto.js` **OK**; `movil.js` (844×390 y 360×740) **OK** (110 comprobaciones, 0 desbordes, 0 botones pequeños, consola 0); `perfiles_sw.js` **OK** (SW `ri-las-palmas-1cacfb7c2c2e · 210 entradas`, sin conexión y aviso de versión nueva); `escenas_rev.js` c1–c6 **OK** (errores [], consola 0).
- **Comprobación en partida:** encabezados «Decisión · …» sin código en C1 p4/p6/p33, C2 p6/p32 y C3 p6; C3 p10 muestra «Tato se quita la gorra.» solo en las rutas con Tato, y C3 p17 «Evelyn ayuda…» solo en las rutas con Evelyn; en la ruta de Candela sola no sale ninguna de las dos.
- **Paquete:** `/workspace/ri-las-palmas-g3-v5.zip` (6 786 648 bytes, 216 archivos), `diff -rq` = 0 contra `juego/`, `build_sw.js --check` OK.
