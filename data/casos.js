/* casos.js · catálogo de los seis casos. G1: casos 1 y 2 jugables; 3–6 con la estructura de datos lista (se rellenan en G2/G3 con
   tools/guion2data.py + data/cN_logica.js). Cada caso declara: año, guion, rutas de aula (sesiones con corte y recapitulación), protagonistas. */
window.RI_CASOS = [
  { id: 'c1', n: 1, anio: 1910, fecha: 'febrero de 1910', titulo: 'El vapor que no quería luz', sub: 'Carbón mojado y una queja que culpa a los de abajo', guion: 'GUION_NG_CASO_CARBON_v4.1.md', jugable: true, era: '1910',
    pregunta: '¿Quién mojó el carbón y por qué la queja culpa a los de abajo?',
    aula: { sesiones: [{ hasta: 15, titulo: 'El encargo', pregunta: '¿Qué has visto tú y qué te han contado?' }, { hasta: 26, titulo: 'Dos bocas', pregunta: '¿Qué te falta para contrastar?' }, { hasta: 48, titulo: 'Plomo', pregunta: 'Visto / Declarado / No establecido / A quién afecta' }] } },
  { id: 'c2', n: 2, anio: 1916, fecha: 'noviembre de 1916 – enero de 1917', titulo: 'Carbón a nombre del capitán', sub: 'Una cinta en la calle de Cano y un rumor de submarinos', guion: 'GUION_NG_CASO2_CARBON_CAPITAN_v5.md', jugable: true, era: '1916',
    pregunta: '¿Cómo llega a un escaparate una cinta de marinero de submarino, y adónde va el carbón «a nombre del capitán»?',
    aula: { sesiones: [{ hasta: 26, titulo: 'La cinta y el rumor', pregunta: '¿Qué está establecido y qué solo se repite?' }, { hasta: 46, titulo: 'La mesa', pregunta: 'Debate: cartela de cierre y ficha de internamiento (pág. 39)' }] } },
  { id: 'c3', n: 3, anio: 1918, fecha: '10 de octubre de 1918', titulo: 'El muelle vacío', sub: '¿Por qué pesa menos el pan cuando no llegan barcos?', guion: 'GUION_NG_CASO3_MUELLE_VACIO_v5.md', jugable: true, era: '1916',
    pregunta: '¿Por qué pesa menos el pan cuando no llegan barcos, y quién firma los aforos?',
    aula: { sesiones: [{ hasta: 24, titulo: 'El saco y los papeles', pregunta: '¿Qué está visto, qué está declarado y qué es de otra isla?' }, { hasta: 45, titulo: 'La mesa y el lápiz', pregunta: 'Visto / Declarado / No establecido / A quién afecta' }] } },
  { id: 'c4', n: 4, anio: 1919, fecha: 'marzo–octubre de 1919', titulo: 'Ocho horas', sub: '¿Quién decidió que el carboneo quedara fuera de las ocho horas?', guion: 'GUION_NG_CASO4_OCHO_HORAS_v5.md', jugable: true, era: '1919',
    pregunta: '¿Con qué datos se pidió que el carboneo quedara fuera de las ocho horas, y de qué año eran?',
    aula: { sesiones: [{ hasta: 45, titulo: 'Ocho horas (una sesión)', pregunta: 'Un dato de un año no sirve para razonar sobre otro. ¿Dónde lo has visto hoy?' }] } },
  { id: 'c5', n: 5, anio: 1919, fecha: 'septiembre–octubre de 1919', titulo: 'La luz que comía carbón', sub: '¿Por qué la ciudad solo tiene luz de noche?', guion: 'GUION_NG_CASO5_LUZ_CARBON_v5.md', jugable: true, era: '1919',
    pregunta: '¿Por qué la ciudad solo tiene luz de noche, y adónde va el carbón que falta?',
    aula: { sesiones: [{ hasta: 24, titulo: 'La escasez y el desvío', pregunta: '¿Qué parte de la oscuridad es escasez y qué parte, si se prueba, es desvío?' }, { hasta: 45, titulo: 'Qué se protege', recap: 25, pregunta: 'Visto / Declarado / No establecido / A quién afecta. ¿Por qué la Eléctrica no es el ladrón?' }] }, fx: { parpadeo: true } },
  { id: 'c6', n: 6, anio: 1918, fecha: 'junio de 1918 → diciembre de 1919', titulo: 'Socio de mérito', sub: '¿Para quién se ensancha el puerto?', guion: 'GUION_NG_CASO6_SOCIO_MERITO_v5.md', jugable: true, era: '1919',
    pregunta: '¿Para quién se ensancha el puerto, y qué se puede publicar de lo que se sabe en confianza?',
    aula: { sesiones: [{ hasta: 24, titulo: 'Dos fechas y una traza', pregunta: '¿Qué está documentado (y con qué etiqueta) y qué es ficción del caso?' }, { hasta: 45, titulo: 'La regla y la terraza', recap: 25, pregunta: 'Visto / Declarado / No establecido / A quién afecta. ¿Por qué T1 no sale nunca?',
      recapTexto: 'Lo ya visto (sesión 1, págs. 1–24): Cambó, socio de mérito del Gabinete en junio de 1918, con **dos fechas y dos etiquetas** (14/06, Junta General, por aclamación: Dato, prensa; 11/06, acta citada por Campos: pendiente de cotejo); el plano de 1916 (P03, por cotejar); las compras a nombre de Matías (P04, Inventado); lo que Nerea vio en la mesa de su padrino (P06, Reservado); el empleado de la Junta (P07, Protegido), si habló; el duelo con Rivero. **Lo que queda:** D3, la regla de Nerea; Navidad o esperar; la mesa; la terraza, siempre.' }] } }
];
