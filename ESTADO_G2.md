# ESTADO G2 · casos 3 y 4 (RI Las Palmas)

Se actualiza en cada hito. Si hay una interrupción, retomar desde «Siguiente paso».

## Hito 0 (19:56, hora de Canarias)
- Copia de seguridad de G1 hecha: `rev_industrial/backup_ri_g2/juego_g1/`.
- Guiones: `docs/GUION_NG_CASO3_MUELLE_VACIO_v5.md` (85 KB) y `docs/GUION_NG_CASO4_OCHO_HORAS_v5.md` (64 KB).

## Siguiente paso
1. Leer los guiones y anotar las reglas de cada caso: decisiones, desenlaces, mesa, duelo, franjas y escenarios.
2. Convertirlos con guion2data.py, ajustando el conversor a su formato.
3. Lista de arte nuevo, generarlo, procesarlo con procesar_arte.py y actualizar personajes.js.
4. Escribir c3_logica.js y c4_logica.js.
5. Ampliar suite.js; repetir movil.js y perfiles_sw.js; capturas_g2; zip; informe.

## Hito 1 (20:05): guiones leídos. Reglas que se aplican
### Caso 3 «El muelle vacío» (10/10/1918, era 1916)
- **D1 (p6)**: Candela, Evelyn o Tato. Cada uno es una vía: Candela → p7 (P09); Evelyn → p14 (P07, R3); Tato → p20.
  - Las vías no elegidas se saltan y se recuperan por 0,5, que se descuenta del presupuesto final.
  - Se pueden recuperar en ⧗A (p15, como tercera opción) o en p33.
- **⧗A (p15)**: A Leandro (se omite en aula) o B cocina (en aula, siempre B).
- **Duelo con Vega (p19)**: 5 asaltos, se gana con 3 (aula: 3 asaltos, gana con 2). Premio: C3-P12.
- **D2 (p21)**: par válido P06+P07. C3-P02 es «de otra isla» y el tablero avisa.
- **⧗B (p26)**: A borrador +1 (en aula, siempre A) o B horno.
- **D3 (p27)**: agua sin nombrarla y con permiso (recomendada) / nombrarla (con o sin permiso) / no contar el agua.
- **D4 (p30)**: hueco en blanco / reescribir sin barcos / insistir en el recuento (vuelve tachado: rehacer cuesta 1, o sale el hueco igual).
- **p31**: repetir el aforo con testigos / cajón / solo el artículo.
- **Mesa**:
  - presupuesto 2,5 o 3,5;
  - titulares T1–T4: T2 pide P04+P06+P07; T3 pide P01+P09 (o P11); T4 pide P06+P12;
  - párrafos C1–C6, C8 y C9 (descritos en el guion, hay que redactarlos), con C7 literal: si el secretario fue cómplice o solo negligente;
  - revisión: T1 → bajar el tono (si se insiste, rigor máximo 1); Mercedes sin permiso → «Esto quema un horno…»; Santa Cruz sin sello → aviso.
- **First-match**:
  1. Mercedes nombrada sin permiso → 41;
  2. T1 → 41;
  3. T2/T4 con Mercedes protegida → 40;
  4. T3 con Mercedes protegida → 42;
  5. cajón (p31) o no escribir → 43;
  6. otro caso publicable → 42.
  - Después, p44 y p45.
  - La tabla del guion contradice la regla 5; se sigue la lista numerada, que el guion llama estricta. Fernando debe revisarlo.
- **Aula**: dos sesiones (1–24 y 25–45).

### Caso 4 «Ocho horas» (marzo–octubre de 1919, era 1919)
- **D1 (p6)**: Tato → p7 (P03, R2) y p11 (P08); Clara → p10 (P07); sola a la Junta → p8 (P05). Las vías no elegidas se recuperan por 0,5.
- **⧗A (p14)**: Leandro o Ramón (segunda vía de P08; en aula, Ramón si falta P08).
- **Duelo con Lugo (p18)**: 6 asaltos, se gana con 4 (aula: 4 asaltos, gana con 3). Premio: C4-P11.
- **D2 (p19)**: par válido P05+P06. Da la frase R1 («Los números no, pero los años sí»).
- **⧗B (p21)**: borrador o Sindicato.
- **Firma (p22)**: Clara Ruiz o Juan de La Luz (variable `claraFirmaConNombre`).
- **D3 (p26)**: publicar el expediente con la firma de Nerea (`nereaRompioRegla`) / que lo cuente Ramón / no usarlo.
- **Mesa**:
  - T1 «Los católicos traicionan las ocho horas»: se rechaza, y se puede forzar;
  - T2 pide P05+P06; T3 pide P01 o P02 más el ángulo humano; T4 pide P03 y el testimonio de Tato;
  - una entradilla con «traición» cuenta como gacetilla divisiva.
- **First-match**: T1 forzado o gacetilla divisiva → 41; T2 → 40; T3/T4 → 42; cajón o no escribir → 43. Después, p44 y p45.
- **Aula**: una sesión, sin corte. Recortes opcionales en las págs. 12 y 15.
- **Literales que deben estar**: el manifiesto (p1) y la frase de Zurita de la p. 254 (p5).

## Hito 2 (20:10): conversión hecha y lista de arte
- `tools/guion2data.py` ya incluye c3 y c4. Resultado: c3 con 45 páginas y 12 pistas; c4 con 45 páginas y 10 pistas (C4-P11 no tiene ficha propia y la da el duelo). Los archivos de c1 y c2 no cambian.
- Hay que compensar en la lógica:
  - c4 p6: D1 viene como texto y se intercepta;
  - los duelos de c3 p19 y c4 p18 vienen como texto y se interceptan como en el caso 2;
  - c4 E2–E5 vienen como texto y la mesa se lanza desde la lógica.
- **Arte nuevo** (originales en `rev_industrial/art_g2/`):
  - fondos: mercado_vegueta, horno_pequeno, horno_pequeno_noche, junta_despacho, cocina_economica, almacen_harinas, confiteria_triana, obra_publica, casa_del_pueblo_1919, plancha_carboneo_dia, sindicato_catolico;
  - figuras: mercedes, vega, fermin, lugo, batista, ramon_1919.

## Hito 3 (21:05): corrección de Fernando (t143u), prioritaria para todo el juego
«En las conversaciones los seres humanos solemos hablar mirándonos a la cara, no de espaldas. Los personajes deben tener contexto con la escena.»
- **Plan**
  - Todas las figuras se rehacen en tres cuartos, mirando a la derecha y con una acción propia del lugar; la cara y la ropa salen del original como referencia. Quedan en `art_g2/poses/`.
  - Los retratos de la barra se siguen sacando del original de frente.
  - El motor coloca a la izquierda la figura sin reflejar y a la derecha la refleja con scaleX(-1), así las dos miran al centro.
  - Cada fondo tiene en los datos (`data/escenarios.js`) sus puntos de suelo (x, y, escala), un tono de luz y una sombra. Las figuras van dentro del área del fondo, que ya no queda tapada por la barra.
  - Recorte sin halo: la máscara se erosiona.
  - Mostradores: una capa delantera recortada del propio fondo.
  - Prueba nueva: en cada escena con dos figuras, las dos miran al centro y tienen los pies dentro de la vista.
- **Capturas «antes»**, hechas: `capturas_g2/antes_c1_muelle.png`, `antes_c2_escena_a.png` y `antes_c2_escena_b.png`. Las genera `pruebas_g1/capturas_ad.js antes|despues`.
- Las figuras nuevas de G2 que salieron de frente (mercedes, vega, fermin, lugo, ramon_1919) se guardan como `*_frente.jpg` y se rehacen.

## Hito 4 · t143u aplicado a los casos 1 y 2 (6/12/2026)
- Motor: `data/escenarios.js` (RI_ESC con puntos de colocación por fondo, tono de luz, prota, detrás/delante), `escena.js` (layout con encuadre cover propio, pies en el suelo, escala por perspectiva, reflejo del lado derecho, `data-mira`), `ri.css` (sombra al suelo, filtros de tono, quien calla algo más apagado).
- 39 poses 3/4 nuevas mirando a la derecha + `abastecedor` (tras el mostrador de tienda_abastos; el sitio "detrás" es solo suyo: `detrasSolo`, los demás se quedan delante del mostrador).
- Recorte: erosión contra halo blanco, huecos interiores, banda de sombra pintada.
- Terraza del Gabinete: figuras desplazadas a la parte con suelo (antes Nerea "flotaba" sobre la balaustrada) y tono `noche_calida` (farolas).
- Prueba: `auto_page.js` comprueba en cada escena con dos figuras que izq mira 'der' y der mira 'izq', que no se cortan y que están en orden. Barrido `escenas_rev.js`: c1 48 escenas / 534 comprobaciones / 0 errores; c2 45–49 escenas / 149–157 comprobaciones / 0 errores.
- Capturas antes/después: `capturas_g2/{antes,despues}_c1_muelle.png`, `_c2_escena_a.png`, `_c2_escena_b.png`.

## Hito 5 · lógica de los casos 3 y 4 y pruebas (6/12/2026)
- `data/c3_logica.js` y `data/c4_logica.js` completos (nodos, pistas, D1–D4, franjas, duelos, tablero, mesa, plana, revisión, desenlaces first-match).
- `pruebas_g1/suite.js`: 25 recorridos (c1–c4), todos los desenlaces de c3 (40, 41×2, 42, 43, aula) y c4 (40, 41×2, 42, 43, aula de una sesión): TODO OK, 0 errores de mirada, consola 0, red externa 0.
- Variantes de c1 D4 en c4 (P07 Reservado / Público / sin pista) comprobadas con `uno.js`.
- `movil.js` ampliado a c2, c3 y c4 (844×390 y 360×740): 0 desbordes. `perfiles_sw.js`: OK (182 entradas).
- Capturas c3/c4 en `capturas_g2/` (`capturas_g2.js`).

## Hito 6 · revisión de Fernando sobre las capturas «después» (en curso)
1) Clara con papel + libro (objeto duplicado) → un solo cuaderno y lápiz; revisar todas las poses (objetos duplicados, manos, accesorios).
2) c2 escena A: figuras casi de frente → giro claro (~45°), cara y mirada hacia el interlocutor; regenerar poses frontales.
3) Redacción: figuras pequeñas y lejanas → distancia natural y escala de plano medio/americano coherente con el suelo.
- 6a · Poses revisadas a ojo (hoja de contactos de las 40). Regeneradas 25 en tres cuartos claros (~45°, cara y mirada a la derecha), con un único objeto coherente: clara (= clara_1916: cuaderno + lápiz, tomando notas), nerea (una carpeta), nerea_1916 (una hoja), evelyn (un libro de registro señalando), evelyn_1916 (un libro), amalia, cirilo (componedor), eladio (galerada + lápiz), hollis (reloj), ines (paño), juanillo (periódico), lugo (una hoja), matias (registro), rivero (bastón), rosario (libro de cuentas), pryce (paño), ward (carta enrollada), aleman_1916 (maletín), leandro (canotier), batista (gorra), candela (cesta), ebeling (un documento). Las anteriores quedan en `art_g2/poses_v1/`.
- 6b · Plano americano (`plano:'americano'` en RI_ESC) para 20 interiores de conversación: figuras más cerca de cámara, cortadas bajo la rodilla, a distancia natural (centros a ~0,32 del ancho). Exteriores: plano entero, más cerca y algo mayores. Margen lateral mínimo del 2,5 %.
- 6c · Prueba de miradas ampliada: distancia ≤ 50 % del ancho, sin pegarse, sin tocar bordes, corte de plano americano entre 10 y 36 %. Barrido c1–c4: 0 errores.
- 6d · Avisos (toasts) arriba en el centro, pequeños, máximo 2: ya no tapan caras. Tono «lámpara» algo más claro.
- **Retomado el 9/12/2026 (07:57, hora de Canarias)** tras la interrupción del 6/12 a las 21:17. `sw.js` reconstruido con el arte final (`ri-las-palmas-a155be49c5e5`, 182 entradas).

## Hito 7 · pruebas, capturas, revisión a ojo y zip (9/12/2026)
- **1) Pruebas sobre el estado actual** (antes de corregir nada, 07:58). Suite: 25/25 OK (c1–c4, con los modos aula), 0 errores de mirada, consola 0, red externa 0. Barrido de escenas `escenas_rev.js`: c1 559, c2 165, c3 151 y c4 112 comprobaciones de mirada, 0 errores. `movil.js` (c2, c3, c4; 844×390 y 360×740): 0 desbordes. `perfiles_sw.js`: OK (182 entradas). `sw.js` reconstruido con el arte final.
  - **Repetidas después de las correcciones de abajo** (08:20). Suite 25/25 OK. Miradas: c1 545, c2 139, c3 119, c4 95, 0 errores. Móvil: 0 desbordes. Perfiles/SW: OK (`ri-las-palmas-99fd7ec8eb49`).
- **2) Capturas «después» nuevas** (posteriores al hito 6), en `capturas_g2/`: `despues_c1_muelle.png`, `despues_c2_escena_a.png` (redacción, pág. 3, la misma escena que el «antes») y `despues_c2_escena_b.png`. Ojo: `capturas_ad.js despues` había sacado la escena A en la prendería (pág. 6). Se repitió con `pruebas_g1/cap_c2a.js` para que coincida con el «antes».
  - Casos 3 y 4: `c3_conversacion_horno.png`, `c3_conversacion_almacen_vega.png` (duelo), `c4_conversacion_casa_del_pueblo.png` y `c4_conversacion_sindicato_batista.png`. Las capturas `c3_0*` y `c4_0*` del 6/12 (mesa, cuaderno, plana…) son anteriores a las poses del hito 6.
- **3) Revisión a ojo.** Revisadas: las 40 poses (hojas de caras, torsos y cuerpo entero), los pies de las 40 figuras recortadas sobre fondo rojo y más de 15 escenas de c1–c4 de los barridos.
  - **Corregido en `tools/procesar_arte.py`:**
    - Huecos blancos opacos entre las piernas (fermin, rivero, evelyn_1916): la desviación se mide ahora en el núcleo erosionado y el área mínima baja a 120.
    - Sombras grises pintadas bajo los pies (amalia, inés, rosario, nerea, nerea_1916, ramón): en el 6 % inferior, el gris sin color pegado al fondo exterior se quita.
    - Opción `--forzar id,id`.
    - Al reprocesar, se reescribieron 21 retratos de la barra. Comparados a ojo con la copia de G1: sin cambios visibles.
  - **Corregido en `css/ri.css`:** el tono «noche» llevaba `hue-rotate(180deg)` y teñía de azul a Juanillo y a Nerea en el muelle de noche. Ahora: `brightness(.7) saturate(.72) sepia(.22)`.
  - **Pendiente para Fernando (no regenerado):**
    - Andrés lleva tres objetos (bolsa al hombro, rollo de cuerda y unos alicates que flotan junto a la mano abierta).
    - Pancho lleva prismáticos al cuello, un libro y la chaqueta al brazo; Ramón, la libreta y un bolso al cinto.
    - Batista, Vega y Pancho tienen la cara bastante de frente, aunque el cuerpo va en tres cuartos. En escena se nota poco, porque el cuerpo marca el giro.
- **4) Zip** `/workspace/ri-las-palmas-g2.zip`: el contenido de `juego/` con `index.html` en la raíz.
- **Zip verificado:** descomprimido en una carpeta aparte y servido en otro puerto; la suite da 25/25 OK. 187 archivos, 5.657.733 bytes (5,4 MB). No se ha enviado nada a nadie.
