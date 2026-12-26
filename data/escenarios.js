/* escenarios.js · corrección t143u (Fernando): «En las conversaciones los seres humanos solemos hablar mirándonos a la cara…
   Los personajes deben tener contexto con la escena.»
   Por fondo: puntos de suelo para las dos figuras, en fracciones de la imagen 1280×720: [x, y del suelo (pies), altura de la figura].
   plano: 'americano' (revisión de Fernando, interiores de conversación): figuras más cerca de cámara, cortadas bajo la rodilla;
   en ese caso la altura es fracción del alto del escenario y la y no se usa.
   tono: luz que se aplica a las figuras (dia, interior, lampara, noche, bruma). prota: lado de la protagonista (por defecto 'izq').
   detras: la figura de ese lado queda detrás de la capa 'delante' (un mostrador recortado del propio fondo).
   Todas las figuras están dibujadas en tres cuartos mirando a la derecha (RI_FIG_MIRA); el motor refleja la del lado derecho
   para que las dos se miren. */
window.RI_FIG_MIRA = {}; /* id → 'der' | 'izq'. Por defecto, 'der' (todas las poses de art_g2/poses). */
window.RI_ESC = {
  /* G3 · casos 5 y 6 (1919) */
  central_electrica_sala: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  central_electrica_ext: { izq: [0.30, .98, 0.64], der: [0.64, .98, 0.64], tono: 'dia' },
  horno_nocturno: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'lampara' },
  taller_istmo_quinque: { plano: 'americano', izq: [0.34, 1, 1.06], der: [0.66, 1, 1.06], tono: 'lampara' },
  calle_tranvia_1919: { izq: [0.28, .98, 0.64], der: [0.70, .98, 0.64], tono: 'dia' },
  gabinete_salon_lectura: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  gabinete_fachada_1919: { izq: [0.36, .98, 0.64], der: [0.70, .98, 0.64], tono: 'dia' },
  gabinete_salon_exposicion_1919: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  despacho_rivero: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  istmo_solares: { izq: [0.32, .98, 0.64], der: [0.66, .98, 0.64], tono: 'dia' },
  registro_propiedad: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  junta_obras_despacho: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  almacen_harinas: { plano: 'americano', izq: [0.31, 1, 1.06], der: [0.65, 1, 1.06], tono: 'interior' },
  almacen_triana: { plano: 'americano', izq: [0.31, 1, 1.06], der: [0.65, 1, 1.06], tono: 'interior' },
  archivo_lectura: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  cala_muda_ficticia: { izq: [.46, .97, .55], der: [.80, .97, .55], tono: 'dia' },
  casa_candela_isleta: { plano: 'americano', izq: [0.4, 1, 1.06], der: [0.72, 1, 1.06], tono: 'interior' },
  casa_del_pueblo_1919: { plano: 'americano', izq: [0.33, 1, 1.06], der: [0.65, 1, 1.06], tono: 'interior' },
  cocina_economica: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  confiteria_triana: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  consulta_cifuentes: { plano: 'americano', izq: [0.32, 1, 1.06], der: [0.64, 1, 1.06], tono: 'interior' },
  cuarto_convaleciente: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  cubierta_vapor_refugiado: { izq: [0.36, .96, 0.66], der: [0.7, .96, 0.66], tono: 'bruma' },
  despacho_aleman: { plano: 'americano', izq: [0.26, 1, 1.06], der: [0.58, 1, 1.06], tono: 'interior' },
  gabinete_terraza_noche: { izq: [.44, .985, .60], der: [.80, .985, .60], tono: 'noche_calida' },
  guiniguada_ribera: { izq: [.30, .98, .55], der: [.66, .98, .55], tono: 'dia' },
  horno_pequeno: { plano: 'americano', izq: [0.36, 1, 1.06], der: [0.68, 1, 1.06], tono: 'interior' },
  horno_pequeno_noche: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'lampara' },
  hospital_sala: { plano: 'americano', izq: [0.32, 1, 1.06], der: [0.66, 1, 1.06], tono: 'dia' },
  hospital_san_martin_ext: { izq: [.32, .98, .55], der: [.68, .98, .55], tono: 'dia' },
  inspeccion_despacho: { plano: 'americano', izq: [0.27, 1, 1.06], der: [0.59, 1, 1.06], tono: 'interior' },
  inspeccion_portal: { plano: 'americano', izq: [0.33, 1, 1.06], der: [0.65, 1, 1.06], tono: 'dia' },
  isleta_confital_mirador: { izq: [0.34, .99, 0.64], der: [0.68, .99, 0.64], tono: 'dia' },
  isleta_esquina: { izq: [.42, .97, .62], der: [.78, .97, .62], tono: 'dia' },
  junta_despacho: { plano: 'americano', izq: [0.32, 1, 1.06], der: [0.64, 1, 1.06], tono: 'interior' },
  mercado_vegueta: { izq: [.20, .97, .64], der: [.50, .97, .64], tono: 'interior' },
  /* en el muelle, el capataz (o quien hable con Nerea) junto al carbón y la grúa; la protagonista, en el borde del muelle */
  muelle_carbonera_bruma: { izq: [0.32, .96, 0.66], der: [0.68, .99, 0.66], tono: 'bruma', prota: 'der' },
  muelle_carbonera_noche: { izq: [0.32, .96, 0.66], der: [0.68, .99, 0.66], tono: 'noche', prota: 'der' },
  muelle_vacio_dia: { izq: [0.32, .97, 0.64], der: [0.68, .99, 0.64], tono: 'bruma', prota: 'der' },
  obra_publica: { izq: [0.28, .97, 0.64], der: [0.62, .97, 0.64], tono: 'dia' },
  oficina_consignataria: { plano: 'americano', izq: [0.3, 1, 1.06], der: [0.62, 1, 1.06], tono: 'interior' },
  plancha_carboneo_dia: { izq: [0.32, .97, 0.64], der: [0.68, .97, 0.64], tono: 'dia', prota: 'der' },
  plaza_triana: { izq: [0.33, .98, 0.64], der: [0.67, .98, 0.64], tono: 'dia' },
  prenderia_cano: { izq: [0.32, .98, 0.66], der: [0.66, .98, 0.66], tono: 'dia' },
  redaccion_istmo: { plano: 'americano', izq: [0.36, 1, 1.06], der: [0.66, 1, 1.06], tono: 'interior' },
  san_telmo_desembocadura: { izq: [0.33, .99, 0.62], der: [0.67, .99, 0.62], tono: 'dia' },
  sindicato_catolico: { plano: 'americano', izq: [0.33, 1, 1.06], der: [0.65, 1, 1.06], tono: 'interior' },
  taller_istmo: { plano: 'americano', izq: [0.34, 1, 1.06], der: [0.66, 1, 1.06], tono: 'lampara' },
  /* quien atiende, detrás del mostrador */
  tienda_abastos: { izq: [.20, .97, .68], der: [.64, .76, .42], tono: 'interior', detras: 'der', detrasSolo: ['abastecedor'], fuera: [.62, .985, .66], delante: 'tienda_abastos' }
};
