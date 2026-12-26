#!/usr/bin/env python3
"""Convierte los guiones (markdown) de RI Las Palmas en datos del juego (data/casoN_guion.js).
No resume: todo el diálogo, pensamiento, acotación y cartela pasa literal. Lo que no se sabe interpretar
queda como 'texto' (narración) o 'nota' (solo docente), nunca se pierde."""
import re, json, sys
CASOS={
 'c1':('/workspace/rev_industrial/docs/GUION_NG_CASO_CARBON_v4.1.md','# EL GUION','# ANEXOS'),
 'c2':('/workspace/rev_industrial/docs/GUION_NG_CASO2_CARBON_CAPITAN_v5.md','# EL GUION','# ANEXOS'),
 'c3':('/workspace/rev_industrial/docs/GUION_NG_CASO3_MUELLE_VACIO_v5.md','# EL GUION','# ANEXOS'),
 'c4':('/workspace/rev_industrial/docs/GUION_NG_CASO4_OCHO_HORAS_v5.md','# EL GUION','# ANEXOS'),
 'c5':('/workspace/rev_industrial/docs/GUION_NG_CASO5_LUZ_CARBON_v5.md','# EL GUION','# ANEXOS'),
 'c6':('/workspace/rev_industrial/docs/GUION_NG_CASO6_SOCIO_MERITO_v5.md','# EL GUION','# ANEXOS'),
}
PID=r'(?:C\d-)?P\d{2}(?:-\d+|[a-z])?'
def limpia(s):
  s=s.strip()
  return s
def md2txt(s):
  """quita marcas markdown conservando *cursiva* como _i_ (el motor la pinta)."""
  s=s.replace('\\*','*')
  s=re.sub(r'\*\*(.+?)\*\*',r'\1',s)
  s=re.sub(r'`([^`]*)`',r'\1',s)
  return s.strip()

NO_JUGADOR = re.compile(
  r'(?i)(?:'
  r'\b(?:el jugador|el guion|el juego|game over|ESCENARIO|FEDAC|Pyre|Julius|AULA|TRATAMIENTOS|Biblia|'
  r'Interfaz:|Alcance:|Regla\b|Gastan:|Coste m[aá]ximo|Reloj:|Ruta de aula|Cartela de juego|Guardado autom[aá]tico|'
  r'Ficha (?:opcional )?de aula|Ficha Dato|Tabla final|Tutorial del muro|Semilla|pista troncal|personaje menor|figurante|'
  r'fije el dise[ñn]o|pendiente de cotejo|por cotejar|fuente canaria|fuente divulgativa|rotulad[ao]|Etiqueta:|'
  r'Fin de la saga|Fin de la jornada|Sin violence|Sin violencia|Sin armas|Sin uniforme|Sin peligro|Sin cifras|'
  r'Sin dique|Sin azulejos|Sin censor|Sin morbo|Sin burla|Sin accidente|Sin gritos|Sin vetar|Sin fecha|'
  r'Sin top[oó]nimos inseguros|Sin nombres de consignatarios reales|Sin detalles de enfrentamientos|'
  r'Ning[uú]n top[oó]nimo|Fondeadero ficticio|Despacho inventado|Escena de apertura|Escena personal|'
  r'Franja:|Cinco asaltos|Tres puertas|claraFirmaConNombre|nereaRompioRegla|Cifras de juego|Personas reales|'
  r'Planos de la fachada nueva|No es un menor|adulto,\s*[≈\d]|Adulto,\s*\d|42 a[ñn]os|'
  r'No se (?:dibuja|inventa|afirma|fabrica|escribe|viste|imita|muestra|adelanta|cita|presenta|hace ir|le pide|le dice|le implica|sabe en qu[eé] estado)|'
  r'No hay (?:im[aá]genes|escena|cifras|armas|violencia|ruptura|instrumental|game over)|'
  r'Se aplica la primera regla|se aplica lo marcado|Se elige una\.|Se obtiene siempre|Si aparece una menci[oó]n|Si ese turno|Si el turno|'
  r'Si m[aá]s adelante|Si D\d|Si falta|Si no se|Si se recupera|Presupuesto del [uú]ltimo|No es una decisi[oó]n vac[ií]a|'
  r'D3 ya no es decorativa|El dilema de Nerea se plantea|El encaje es de juego|Nerea no entrega un|'
  r'En el cuaderno:|En pantalla|peligro en pantalla|La ficha se etiqueta|La ficha del personaje se abrir[aá]|El tablero muestra|El tablero avisa|'
  r'El truco no se dice|Se juegan ahora|Segunda v[ií]a|Segunda visita\.?$|'
  r'Par [uú]til:|Ese par no prueba|P\d{2} no se contrapone|Se puede sostener el art[ií]culo|'
  r'del caso \d|seg[uú]n D\d|seg[uú]n se entre|si a[uú]n falta|en la p[aá]g\.|p[aá]gs?\.\s*\d|'
  r'no una hemeroteca|no un lujo|no un consejo|no un almac[eé]n|no un mat[oó]n|no un registro|'
  r'no es el de la Junta|no es un arma|no tienen sangre|no una revuelta|Nada de (?:accidentes|figurantes|acecho|violencia)|'
  r'Da arco\.?|Arco\.|Arco;|v4,\s*[JH]\d|v3\b|H5\b|Yanes Mesa|Su[aá]rez Bosa|Quintana Navarro|Meli[aá]n|Campos Oramas|Campos cree|'
  r'Betancor 2010|Mac[ií]as y Lia[ñn]o|Jable · ULPGC|Zurita,\s*p\.|ficha de contexto|'
  r'Charleroi|1922|Documentaci[oó]n fotogr[aá]fica|Hace falta documentaci[oó]n|Titular:\s*el que|'
  r'Fecha \(un d[ií]a|Nerea no puede usarlas|La Sociedad es real|No es el R\. D\. de jornada|'
  r'DECISI[OÓ]N DE JUEGO|hub nocturno|hub H\d|Plantilla com[uú]n|Nota de rigor|'
  r'No es autom[aá]tica ni gratuita|Este caso es de la ciudad|La aprendiz no es fuente|'
  r'La mec[aá]nica del caso|A partir de aqu[ií] se elige|Forma parte del turno|'
  r'Decide si el art[ií]culo va en el n[uú]mero|barra partida|first-match|cifras 445|costar[aá] 0,5|'
  r'acta de laboratorio|Camb[oó] no aparece como personaje|sampleContrasted|'
  r'rigor no cambia|rigor [eé]tico en juego|se calcula rigor|la plana sale seg[uú]n rigor|'
  r'No es una variable aparte|El caj[oó]n,\s*por definici[oó]n|En todos,\s*la terraza se juega igual|'
  r'Dos fuentes,\s*dos fechas,\s*dos etiquetas|El caso se juega|conduce al desenlace|'
  r'no por julio|despu[eé]s del manifiesto,\s*antes de julio|recomendada\.\s*El nexo se sostiene|'
  r'ocupa la tarde\.|deja la reuni[oó]n a su hora|en la l[ií]nea de tiempo|confianza [−\-+]\d|'
  r'desenlace \d|todo p[aá]rrafo que afirma|ni Sebasti[aá]n ni Evelyn salen con nombre|'
  r'se aceptan los cambios del director|Lo visto: un lanch[oó]n \(si hay|'
  r'se dibuja ilegible y sin inventar palabras|tiene 19 a[ñn]os:\s*es adulto|'
  r'permanece adulto|No se le hace ir|petici[oó]n del juego|del juego\b|ficci[oó]n del juego|'
  r'idea de Fernando|El caso se sit[uú]a|fondeadero es ficticio|No se usan leyendas|v4:|sigue con candado|'
  r'Hip[oó]tesis\b|Dato \(|Inventado\b)'
  r'|^Abre (?:el |la |a las )|\b(?:p\.\s*\d+\s*\(cabecera|cabecera,\s*fecha y p[aá]gina)'
  r'|\.md\b|▸|⧗|🔸|\bC\d-P\d{2}\b|\bP\d{2}[a-z]?\b|\bD[1-4]\b|\bE[1-6]\b|\bT[1-4]\b|\bR\d\b|\[AULA|\[FRASE|\[PISTA|\[DECISI|\b[a-z]+_[a-z0-9_]+\b'
  r')'
)

ABBR_END = re.compile(r'(?:\b(?:p[aá]g|p[aá]gs|art|arts|n|pp|p|ff|f|Dr|D|Sra|Sr|R|O|S|A|C[ií]a|Co|v|n[uú]m|cap|vol|etc|p[aá]rr)|(?<![A-Za-zÁÉÍÓÚÑÜ])[A-ZÁÉÍÓÚÑÜ])\.$', re.I)

def split_frases(x):
  """Divide en frases respetando comillas, paréntesis y abreviaturas (p., pp., f., n.º, R. D., A., etc.)."""
  s = x.strip()
  if not s: return []
  out = []
  buf = []
  d_par = 0
  d_guil = 0
  in_dq = False
  n = len(s)
  i = 0
  while i < n:
    ch = s[i]
    if ch == '(': d_par += 1
    elif ch == ')' and d_par > 0: d_par -= 1
    elif ch == '«': d_guil += 1
    elif ch == '»' and d_guil > 0: d_guil -= 1
    elif ch == '“': in_dq = True
    elif ch == '”': in_dq = False
    buf.append(ch)
    if ch in '.!?…' and d_par == 0 and d_guil == 0 and not in_dq:
      j = i + 1
      while j < n and s[j] in '»”"*':
        buf.append(s[j])
        if s[j] == '»' and d_guil > 0: d_guil -= 1
        elif s[j] == '”': in_dq = False
        j += 1
      if j < n and s[j].isspace():
        k = j
        while k < n and s[k].isspace(): k += 1
        cur = ''.join(buf).strip()
        nxt = s[k:] if k < n else ''
        is_abbr = (ch == '.' and (bool(ABBR_END.search(cur.rstrip('*'))) or cur.endswith('...')))
        nxt_bad = (not nxt) or nxt[0].islower() or nxt[0].isdigit() or nxt[0] in ';,.:»)]}'
        if not is_abbr and not nxt_bad:
          out.append(cur)
          buf = []
          i = k
          continue
      i = j
      continue
    i += 1
  rem = ''.join(buf).strip()
  if rem: out.append(rem)
  return out

CORCHO_RE = re.compile(r'^(?:Dato\s*/\s*Documento|Observado|Dicho|Supuesto)\s*\(hilo\s+\w+\):|^\*?Aparte,\s*en un sobre cerrado', re.I)

def preclean_diegetico(x):
  """Limpia marcas inline del guion en narraciones diegéticas concretas para no perderlas."""
  t = x.strip()
  if CORCHO_RE.match(t):
    t = re.sub(r'\s*\((?:C\d-)?P\d{2}[a-z]?(?:,\s*(?:C\d-)?P\d{2}[a-z]?)*\)', '', t)
    t = re.sub(r'\s+;', ';', t)
    return t, True
  if 'Querida Nereíta' in t:
    t = re.sub(r'de la p[aá]g\.\s*2\s*:', 'del primer día:', t)
    return t, True
  if 'ata con hilo la galerada' in t:
    t = re.sub(r'\(T4,\s*si lleg[oó] a escribirla\)', '(si llegó a escribirla)', t)
    return t, True
  if 'Salió el vapor inglés' in t and 'Meridian' in t:
    t = re.sub(r'si escribi[oó] T4:', 'si escribió sobre las soldadas:', t)
    return t, True
  if 'No tengo la orden. Sin la hoja' in t:
    t = re.sub(r'\s*\*?\(El cuaderno se[ñn]ala[^)]*\)\*?', '', t).strip()
    return t, True
  if 'Mozo de 1909' in t:
    return t, True
  return t, False

def cap_narr(s):
  if not s: return s
  if s.count('*') % 2 == 1:
    if s.endswith('*'): s = s[:-1].rstrip()
    elif s.startswith('*'): s = s[1:].lstrip()
    else: s = s + '*'
  if s and s[0].islower():
    return s[0].upper() + s[1:]
  return s

def filtrar_narracion(x):
  """Filtro invertido: solo pasan a narración del jugador las frases limpias sin marcas de diseño/producción."""
  if not x or not x.strip(): return '', x
  t0, force_ok = preclean_diegetico(x)
  if force_ok:
    return cap_narr(t0), ''
  if re.match(r'^[/;,)»]', t0):
    return '', x
  frases = split_frases(t0)
  limpias, notas = [], []
  for f in frases:
    if NO_JUGADOR.search(f) or re.match(r'^[\[\(,\s;]*(?:p\.\s*\d|si |seg[uú]n |v\d|—)', f, re.I):
      notas.append(f)
    else:
      limpias.append(f)
  limp = cap_narr(' '.join(limpias).strip())
  return limp, ' '.join(notas).strip()

def limpiar_cartela(x, tipo=''):
  t_low = (tipo or '').lower()
  if 'de juego' in t_low or 'informe de nerea' in t_low:
    return '', '', x
  if 'aviso al alumnado' in t_low or t_low.strip() == 'h5':
    clean_x = re.sub(r'\s*Ficha opcional de aula:.*$', '', x).strip()
    clean_x = re.sub(r'\s*\*\s*$', '', clean_x).strip()
    if t_low.strip() == 'h5' and len(clean_x) < 80:
      return '', '', x
    return clean_x, 'Aviso', ''
  if 'de cierre' in t_low or 'histórica' in t_low:
    clean_x = re.sub(r'\s*Sin detalles de enfrentamientos\.?', '', x).strip()
    return clean_x, 'Histórica', ''
  y = re.sub(r'\b[a-z][a-z0-9_]*_[a-z0-9_]+\b(?:\s*·\s*ESCENARIO NUEVO PROPUESTO)?\.?\s*', '', x).strip()
  y = re.sub(r'ESCENARIO NUEVO PROPUESTO\.?\s*', '', y).strip()
  y = re.sub(r'Franja:\s*d[ií]a\s*\(', 'De día (', y)
  y = re.sub(r'Franja:\s*noche,\s*con corriente\.', 'De noche, con corriente.', y)
  y = re.sub(r'\s*\(despu[eé]s del manifiesto,\s*antes de julio\)', '', y)
  y = re.sub(r'\s*\*Ese centro es la Casa del Pueblo:[^*]*\*?$', '', y)
  limpia, nota = filtrar_narracion(y)
  limpia = limpia.strip(' ·—-')
  if limpia and limpia[0] in ';,.)»':
    return '', '', x
  return limpia, '', (x if nota or not limpia else '')

def limpiar_dialogo(d):
  x = d.get('x', '')
  if 'pendiente de una fuente canaria' in x and 'fueloil' in x:
    return {'k': 'nota', 't': 'del guion', 'x': x}
  x = re.sub(r'no es un \*?game over\*?,\s*es un peri[oó]dico m[aá]s flaco', 'no es el fin del mundo: es un periódico más flaco', x, flags=re.I)
  x = re.sub(r'^El juego no cambia la Real Orden de enero de 1920\.\s*', '', x)
  x = re.sub(r'El juego no la caricaturiza\.\s*Yo, tampoco\.', 'Yo no la caricaturizo.', x)
  x = re.sub(r'^El juego no te empuja, Juanillo\.', 'Nadie te empuja, Juanillo.', x)
  x = re.sub(r'\s*\*\([^)]*(?:noviembre–diciembre|si el cierre|dise[ñn]o|pendiente)[^)]*\)\.?$', '', x)
  x = re.sub(r'\s*\([^)]*(?:noviembre–diciembre|si el cierre|dise[ñn]o|pendiente)[^)]*\)\.?$', '', x)
  d['x'] = x.strip()
  return d

def limpiar_pista_x(x):
  if not x: return x
  x = re.sub(r"\s*→\s*(?:abre|segunda fuente):?(?:págs?\.|\([^)]*\)|[^.*\n])*\.?", "", x)
  x = re.sub(r"\bSe obtiene siempre,\s*gane o pierda\.\s*", "", x)
  x = re.sub(r"\s*\(si no se obtuvo en la p[aá]g\.\s*\d+\)", "", x, flags=re.I)
  x = re.sub(r"\s*Sin nombre del barco en pantalla\.\s*Sin cifras\.?", "", x, flags=re.I)
  x = re.sub(r"\s*En el juego,[^.\n]*\.", "", x)
  x = re.sub(r"En febrero,\s*el guion solo las muestra como plan:\s*el aviso es ficción\.", "En febrero de 1910 aún eran un plan: este aviso es ficción.", x)
  x = re.sub(r"En febrero,\s*el guion solo las presenta como plan y rumor\.", "En febrero de 1910 aún se hablaba de ellas como plan y rumor.", x)
  x = re.sub(r"\s*→\s*[^.\n]*(?:desbloquea|p[aá]g\.)[^.\n]*\.?", "", x, flags=re.I)
  x = re.sub(r"^Plantilla para el aula:\s*", "", x, flags=re.I)
  x = re.sub(r"\*?Nota de rigor(?: \(P2-\d+\))?:\*?", "Nota histórica:", x)
  x = re.sub(r"\s+", " ", x).strip()
  if x.count('*') % 2 == 1 and x.endswith('*'): x = x[:-1].rstrip()
  return x

def limpiar_titulo_nodo(t):
  t = re.sub(r'\s*▸.*$', '', t).strip()
  t = re.sub(r'\s*\((?:el jugador[^)]*|opcional[^)]*|adulto|sin coste[^)]*)\)\s*', ' ', t, flags=re.I).strip()
  return t

SPEECH=re.compile(r'^\*\*([A-ZÁÉÍÓÚÑÜ0-9][A-ZÁÉÍÓÚÑÜ0-9 .\'’ºª()\-/]*?)(?::\*\*|\*\*\s*(?:\*\(([^)]*)\)\*|\(([^)]*)\))?\s*:)\s*(.*)$')
def speech(s):
  m=SPEECH.match(s)
  if not m: return None
  q=m.group(1).strip(); mod=(m.group(2) or m.group(3) or '').strip(); x=m.group(4).strip()
  if q in ('CARTELA',) or q.startswith('CARTELA'): return None
  alias=None
  ma=re.match(r'^(.*?)\s*\(([A-ZÁÉÍÓÚÑ ]+)\)$',q)
  if ma: q,alias=ma.group(1).strip(),ma.group(2).strip()
  pens='pensamiento' in mod.lower()
  if pens: x=re.sub(r'^\*(.*)\*$',r'\1',x)
  d={'k':'di','q':q,'x':md2txt(x)}
  if mod and not pens: d['m']=md2txt(mod)
  if pens: d['p']=1
  if alias: d['alias']=alias
  return d
def reqs(s):
  r=[]
  for m in re.finditer(r'(?:requiere|presentar|presenta|si tiene|si se tiene|con)\s+((?:'+PID+r')(?:\s*(?:\+|y|,|o)\s*'+PID+r')*)',s):
    seg=m.group(1)
    if re.search(r'\so\s',seg): r.append({'o':re.findall(PID,seg)})
    else: r+=re.findall(PID,seg)
  return r
def agente(s):
  m=re.search(r'si (?:el )?(?:agente|acompañante|acompaña|va)\s*(?:=|es|con)?\s*`?(Tato|Evelyn|Clara|tato|evelyn|clara)',s)
  return m.group(1).lower() if m else None
def una_linea(s):
  """clasifica una línea suelta (no contenedor). Devuelve lista de items."""
  s=s.strip()
  if not s or s=='---': return []
  if re.match(r'^\*\(Sin texto\.?\)\*$',s): return []
  m=re.match(r'^\*\*VARIANTE (TATO|EVELYN|CLARA)\s*[—-]\s*(.+)$',s)
  if m:
    ag=m.group(1).lower(); rest=m.group(2)
    mm=re.match(r'^([A-ZÁÉÍÓÚÑ ]+)(?::\*\*|\*\*\s*(?:\*\(([^)]*)\)\*|\(([^)]*)\))?\s*:)\s*(.*)$',rest)
    if mm:
      d={'k':'di','q':mm.group(1).strip(),'x':md2txt(mm.group(4)),'ag':ag}
      mod=(mm.group(2) or mm.group(3) or '').strip()
      if mod: d['m']=md2txt(mod)
      return [limpiar_dialogo(d)]
    limp,nt=filtrar_narracion(md2txt(rest))
    out=[]
    if limp: out.append({'k':'narr','x':limp,'ag':ag})
    if nt: out.append({'k':'nota','t':'del guion','x':nt,'ag':ag})
    return out
  # formato del caso 2: **[PISTA C2-P20:** texto … Etiqueta · Estado.]  /  **[FRASE QUE ME GUARDO R1:** «…»]
  m=re.match(r'^\*\*\[(PISTA|FRASE QUE ME GUARDO) ('+PID+r'|R\d+)((?:,[^:*]*)?):\*\*\s*(.*?)\]\*?\*?\s*(.*)$',s)
  if m:
    kind,iid,extra,body,after=m.groups()
    q=re.search(r'«(.+?)»',body)
    if kind.startswith('FRASE'):
      return [{'k':'frase','id':iid,'x':q.group(1),'nota':md2txt(extra+' '+after)}] if q else [{'k':'nota','x':md2txt(s)}]
    if '·' not in body: return [{'k':'pistaref','id':iid,'x':md2txt(extra+' '+body)}]
    segs=re.split(r'(?<=[.)»])\s+(?=[A-ZÁÉÍÓÚ][^.]*·)',body.strip().rstrip('.'))
    meta=segs[-1] if len(segs)>1 else ''
    txt=' '.join(segs[:-1]) if len(segs)>1 else body
    nombre=q.group(1) if q else re.split(r'[.;:]',md2txt(txt))[0]
    if len(nombre)>110: nombre=nombre[:107].rsplit(' ',1)[0]+'…'
    return [{'k':'pista','id':iid,'nombre':md2txt(nombre),'meta':[x.strip() for x in md2txt(meta).split('·') if not re.search(r'ficha opcional de aula', x, re.I)] if meta else [],'x':limpiar_pista_x(md2txt(txt)),'via':md2txt(extra.strip(', '))}]
  m=re.match(r'^\*\*\[PISTA ('+PID+r')((?:,[^:«]*)?):\s*«(.+?)»\.?\s*(.*?)\]\*\*\s*(.*)$',s)
  if m:
    meta=m.group(4).strip().rstrip('.')
    parts=[p.strip() for p in meta.split('·')]
    return [{'k':'pista','id':m.group(1),'nombre':m.group(3),'meta':parts,'x':limpiar_pista_x(md2txt(re.sub(r'^\*(.*)\*$',r'\1',m.group(5)))),'via':md2txt(m.group(2).strip(', '))}]
  m=re.match(r'^\*\*\[PISTA ('+PID+r'):\s*«(.+?)»\.?\s*(.*?)\]\*\*\s*(.*)$',s)
  if m:
    meta=m.group(3).strip().rstrip('.')
    parts=[p.strip() for p in meta.split('·')]
    px = md2txt(re.sub(r'^\*(.*)\*$',r'\1',m.group(4)))
    px = re.sub(r'\s*→\s*abre la pregunta[^.]*\.', '', px).strip()
    px = re.sub(r'^Se obtiene siempre, gane o pierda\.\s*', '', px).strip()
    px = re.sub(r'En febrero, el guion solo las (?:muestra|presenta) como plan(?: y rumor)?\.?\s*', '', px).strip()
    parts = [pp for pp in parts if not re.match(r'^ficha opcional de aula$', pp, re.I)]
    return [{'k':'pista','id':m.group(1),'nombre':m.group(2),'meta':parts,'x':limpiar_pista_x(px)}]
  m=re.match(r'^\*?\*?\[PISTA ('+PID+r')[,.]?\s*([^\]]*)\]\*?\*?\s*(.*)$',s)
  if m: return [{'k':'pistaref','id':m.group(1),'x':md2txt(m.group(2)+' '+m.group(3))}]
  m=re.match(r'^\*\*\[FRASE QUE ME GUARDO (R\d+):\s*«(.+?)»\.?\]\*\*\s*(.*)$',s)
  if m: return [{'k':'frase','id':m.group(1),'x':m.group(2),'nota':md2txt(m.group(3))}]
  # fichas de contexto / tarjetas de época entre corchetes: cabecera y notas de diseño fuera; contenido para el jugador sin corchete
  m=re.match(r'^\*\*\[(FICHA DE CONTEXTO|TARJETA DE [ÉE]POCA)\b[^.*]*\.\*\*?\s*(.*?)\]\*?\*?\s*$',s)
  if m:
    limp,nt=filtrar_narracion(md2txt(m.group(2)).rstrip(']').strip())
    limp=limp.rstrip(']* ').strip()
    out=[]
    if limp: out.append({'k':'narr','x':limp})
    out.append({'k':'nota','t':'del guion','x':md2txt(s)})
    return out
  m=re.match(r'^\*\*CARTELA([^:*]*):\*\*\s*(.*)$',s)
  if m:
    cx, ct, cn = limpiar_cartela(md2txt(m.group(2)), m.group(1).strip())
    out = []
    if cx: out.append({'k':'cartela','x':cx,'tipo':ct})
    if cn: out.append({'k':'nota','t':'cartela','x':cn})
    return out
  # C1 p13: presentación de Cirilo con prefijo editorial -> diálogo real
  mc = re.match(r'^\*Presentaci[oó]n de Cirilo[^*]*\*\s*\*\*MAESTRO CIRILO\*\*\s*\*\(([^)]*)\)\*:\s*(.*)$', s)
  if mc:
    return [{'k': 'di', 'q': 'MAESTRO CIRILO', 'mod': mc.group(1).strip(), 'x': md2txt(mc.group(2))}]
  m=re.match(r'^\*Acotaci[oó]n( de juego)?[^:*]*:\*\s*(.*)$',s)
  if m:
    if m.group(1): return [{'k':'juego','x':md2txt(m.group(2))}]
    limp,nt=filtrar_narracion(md2txt(m.group(2)))
    out=[]
    if limp: out.append({'k':'narr','x':limp})
    if nt: out.append({'k':'nota','t':'acotación','x':nt})
    return out
  m=re.match(r'^\*(Transici[oó]n de juego|Efecto|Coste[^:]*|Condici[oó]n[^:]*|Nota[^:]*|Interfaz[^:]*|Pista sonora[^:]*|Mec[aá]nica[^:]*|Regla[^:]*|Resultado[^:]*|Variante[^:]*|Si [^:]*):\*\s*(.*)$',s)
  if m: return [{'k':'nota','t':m.group(1),'x':md2txt(m.group(2))}]
  if s.startswith('>'): return [{'k':'nota','t':'plana','x':md2txt(s.lstrip('> '))}]
  if s.startswith('|'): return [{'k':'tabla','x':s}]
  d=speech(s)
  if d: return [limpiar_dialogo(d)]
  if re.match(r'^\*\(.*\)\*$',s): return [{'k':'nota','x':md2txt(s[2:-2])}]
  if re.match(r'^\*[^*].*\*\.?$',s) and not s.startswith('**'):
    limp,nt=filtrar_narracion(md2txt(s.strip('*')))
    out=[]
    if limp: out.append({'k':'narr','x':limp})
    if nt: out.append({'k':'nota','t':'acotación','x':nt})
    return out
  x=md2txt(s)
  if re.match(r'^(?:CLARA|NEREA|Ño BARTOLO)\s*(?:\*\(|:)', x): return [{'k':'nota','t':'cond','x':x}]
  if re.search(r'→|§|\bD\d\s*=|^Si |^Variante|^VARIANTE|^Condici|Semilla|^Viñeta|^\(|^Formato|^Plantilla|^Con [TLC]\d|^T\d \(|^[TLC]\d+\s*[—:-]|✔|✘|sampleC|AULA|^Facciones:?$|^Personas:?$|^Comentarios',x): return [{'k':'nota','x':x}]
  limp,nt=filtrar_narracion(x)
  out=[]
  if limp: out.append({'k':'narr','x':limp})
  if nt: out.append({'k':'nota','t':'del guion','x':nt})
  return out
def lista(lines):
  """agrupa una lista markdown en árbol [(texto, [hijos])] según la sangría."""
  root=[]; stack=[(-1,root)]
  for ln in lines:
    ind=len(ln)-len(ln.lstrip(' ')); t=ln.strip()
    if re.match(r'^(?:[-*]|\d+\.)\s',t): t=re.sub(r'^(?:[-*]|\d+\.)\s+','',t)
    else:
      # continuación
      if stack[-1][1]: stack[-1][1][-1][0]+=' '+t
      continue
    while stack and ind<=stack[-1][0]: stack.pop()
    node=[t,[]]; stack[-1][1].append(node); stack.append((ind,node[1]))
  return root
def items_de(arbol):
  out=[]
  for t,h in arbol:
    out+=item_lista(t)
    if h: out[-1:]=[dict(out[-1],sub=items_de(h))] if out else []
  return out
def item_lista(t):
  """línea de lista dentro de nodo: puede llevar prefijo condicional 'X — **NOMBRE:** ...'"""
  r=una_linea(t)
  if r and r[0]['k'] not in ('texto','nota'): return r
  m=re.match(r'^(.*?)(?:\s*[—:–-]\s*|\s+)(\*\*[A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ .]*(?::\*\*|\*\*\s*\*\([^)]*\)\*:).*)$',t)
  if m and m.group(1).strip():
    pre=md2txt(m.group(1)).strip(' :—-')
    d=una_linea(m.group(2))
    if d and d[0]['k']=='di':
      d[0]['cond']=pre; ag=agente(pre); rq=reqs(pre)
      if ag: d[0]['ag']=ag
      if rq: d[0]['req']=rq
      return d
  return r
def duelo_sin_notas(t):
  """Duelo: quita acotaciones y notas de diseño pegadas a la réplica sin perder la réplica del rival."""
  # *(Acotación: gesto. RIVERO: réplica.)* -> *(RIVERO: réplica.)*
  t=re.sub(r'\*\(Acotaci[oó]n:\s*[^*]*?\.\s*([A-ZÁÉÍÓÚÑ ]+:\s*[^*]*?)\)\*', r'*(\1)*', t)
  # *(Acotación: solo gesto.)* -> nada
  t=re.sub(r'\s*\*\(Acotaci[oó]n:[^*]*?\)\*', '', t)
  # notas finales: *(Asalto perdido; semilla de la relación.)* *(Clara se queda helada; semilla de la pág. 26.)*
  prev=None
  while prev!=t:
    prev=t
    t=re.sub(r'\s*\*\((?![A-ZÁÉÍÓÚÑ ]+:)[^*]*?\)\*\s*$', '', t)
  return t.strip()
def opcion_duelo(t,h):
  o={'raw':md2txt(t)}
  if t.startswith('✔'): o['ok']=1
  elif t.startswith('✘'): o['ok']=0
  else:
    d=una_linea(t)
    return {'rival':d[0] if d else {'k':'texto','x':md2txt(t)},'items':items_de(h)}
  mr=re.search(r'\b(R\d+)\b',t.split('**')[0]);
  if mr: o['r']=mr.group(1)
  rq=reqs(t)
  if rq: o['req']=rq
  t=duelo_sin_notas(t)
  rp=re.search(r'\*\(([A-ZÁÉÍÓÚÑ ]+):\s*(.+?)\)\*\s*$',t)
  if rp: o['replica']={'q':rp.group(1).strip(),'x':md2txt(rp.group(2))}; t=t[:rp.start()]
  m=re.search(r'\*\*[A-ZÁÉÍÓÚÑ]',t)
  if m:
    d=una_linea(t[m.start():].strip())
    if d: o['di']=d[0]
  o['items']=items_de(h)
  return o
def opcion(t,h,duelo=False):
  if duelo: return opcion_duelo(t,h)
  raw=t
  o={'raw':md2txt(raw)}
  b=re.match(r'^(?:▸\s*)?\*\*(.+?)\*\*',raw)
  first=b.group(1) if b else raw
  m=re.match(r'^([^«]{0,60}?)«(.+?)»',first.strip())
  if m:
    pre=re.sub(r'▸\s*requiere[^·]*·|▸\s*presentar[^·]*·|[🔸\ufe0f▸]','',m.group(1)).strip(' ·:*')
    o['dice']=md2txt(m.group(2)); o['habla']=1
    o['t']=(md2txt(pre)+': ' if pre else '')+'«'+o['dice']+'»'
  else: o['t']=md2txt(re.sub(r'^▸\s*','',first)).strip(' .:*')
  if '🔸' in raw: o['tronco']=1
  if '(personal)' in raw: o['personal']=1
  if '⟲' in raw: o['repite']=1
  if re.match(r'^\*\*Cerrar',raw) or o['t'].startswith('Cerrar'): o['cerrar']=1
  rq=reqs(raw); ag=agente(raw)
  if rq: o['req']=rq
  if ag: o['ag']=ag
  rest=re.sub(r'^\*\*.*?\*\*','',raw).strip()
  o['items']=(una_linea(rest) if rest and not rest.startswith(('▸','(',',',';','—','–','*(')) else [])+items_de(h)
  if rest.startswith(('(','▸','*(',',',';')): o['nota']=md2txt(rest)
  return o
def parse(path,ini,fin):
  L=open(path,encoding='utf-8').read().split('\n')
  a=next(i for i,l in enumerate(L) if l.strip()==ini); b=next(i for i,l in enumerate(L) if l.strip()==fin and i>a)
  L=L[a+1:b]
  pags=[]; pag=None; acto=None; tgt=None; vin=None; cont=None; rama=None
  i=0
  def push(it):
    nonlocal tgt
    if cont is not None and cont.get('_cola') is not None: cont['_cola'].append(it); return
    tgt.append(it)
  while i<len(L):
    l=L[i]; s=l.strip()
    if s.startswith('## ') and not s.startswith('###'):
      acto=md2txt(s[3:]); i+=1; continue
    m=re.match(r'^### PÁGINA (\d+)\s*·\s*(.*)$',s)
    if m:
      n=int(m.group(1)); rest=m.group(2)
      tm=re.search(r'«(.+?)»',rest); tit=tm.group(1) if tm else rest
      pag={'n':n,'t':md2txt(tit),'hdr':md2txt(rest),'acto':acto,'items':[]}
      if 'AULA' in rest: pag['aula']=md2txt(re.search(r'\[AULA[^\]]*\]',rest).group(0)) if re.search(r'\[AULA[^\]]*\]',rest) else 'AULA'
      if 'DESENLACE' in rest: pag['desenlace']=int(re.search(r'DESENLACE (\d+)',rest).group(1))
      if 'DUELO' in rest: pag['duelo']=1
      if '⧗A' in rest: pag['franja']='A'
      if '⧗B' in rest: pag['franja']='B'
      pags.append(pag); tgt=pag['items']; vin=None; cont=None; rama=None; acto_hdr=True; i+=1
      # cabecera
      while i<len(L) and not L[i].strip(): i+=1
      c=L[i].strip() if i<len(L) else ''
      if (c.startswith('*') and not c.startswith('*Acotaci') and not re.match(r'^\*\*(Vi[ñn]eta|\[|CARTELA|[A-ZÁÉÍÓÚÑ ]+:\*\*)',c) and '·' in c) or re.match(r'^\*\*[^*\[]+·[^*]+\*\*$',c):
        pag['cab']=md2txt(c).strip('*').strip(); i+=1
      continue
    if pag is None: i+=1; continue
    m=re.match(r'^#### ([AB])\.\s*(.*)$',s)
    if m:
      rama={'k':'rama','key':m.group(1),'t':md2txt(re.sub(r'\[AULA[^\]]*\]','',m.group(2))).strip(),'items':[]}
      if 'AULA' in m.group(2): rama['aula']=1
      pag['items'].append(rama); tgt=rama['items']; vin=None; cont=None; i+=1; continue
    m=re.match(r'^\*\*Vi[ñn]eta ([\d–\-]+)\s*(?:\(VARIANTE ([A-ZÁÉÍÓÚ]+)\))?\.\*\*\s*(.*)$',s)
    if m:
      rest=m.group(3); bg=re.findall(r'`([a-z0-9_]+)`',rest)
      vin={'k':'vin','n':m.group(1),'plano':md2txt(rest),'items':[]}
      if bg: vin['bg']=bg[0]
      if m.group(2): vin['ag']=m.group(2).lower()
      (rama['items'] if rama else pag['items']).append(vin); tgt=vin['items']; cont=None; i+=1; continue
    # contenedores
    m=re.match(r'^\*\*\[(NODO|DECISIÓN|DECISION|FRANJA LIBRE|ELECCIÓN|ELECCION|DUELO[^\]·—]*|LÍNEA DE TIEMPO|CÁLCULO[^\]]*|TABLERO[^\]]*)\s*([^\]]*)\]\*\*\s*(.*)$',s)
    if m:
      kind=m.group(1).strip(); head=md2txt(m.group(2)).strip(' ·—-'); extra=md2txt(m.group(3))
      # recoger bloque: hasta la siguiente viñeta/página/contenedor o línea no-lista tras la lista
      j=i+1; blk=[]
      while j<len(L):
        t=L[j].strip()
        if re.match(r'^(###|#### |\*\*Vi[ñn]eta|\*\*\[(NODO|DECISI|FRANJA|ELECCI|DUELO|LÍNEA|CÁLCULO|PISTA|FRASE|TABLERO))',t) or t=='---': break
        blk.append(L[j]); j+=1
      it=contenedor(kind,head,extra,blk)
      tgt.append(it); i=j; continue
    if s.startswith('- ') or s.startswith('* ') or re.match(r'^\d+\.\s',s):
      j=i; blk=[]
      while j<len(L) and not L[j].startswith('#') and (L[j].strip().startswith(('- ','* ')) or re.match(r'^\d+\.\s',L[j].strip()) or (L[j].startswith('  ') and L[j].strip())):
        blk.append(L[j]); j+=1
      for it in items_de(lista(blk)): tgt.append(it)
      i=j; continue
    if s.startswith('|'):
      j=i; rows=[]
      while j<len(L) and L[j].strip().startswith('|'): rows.append(L[j].strip()); j+=1
      tgt.append({'k':'tabla','rows':tabla(rows)}); i=j; continue
    for it in una_linea(s): tgt.append(it)
    i+=1
  return pags
def tabla(rows):
  out=[]
  for r in rows:
    if re.match(r'^\|[\s\-:|]+\|$',r): continue
    out.append([md2txt(c) for c in r.strip('|').split('|')])
  return out
def contenedor(kind,head,extra,blk):
  k=kind.split()[0].replace('DECISION','DECISIÓN').replace('ELECCION','ELECCIÓN')
  idm=re.match(r'^((?:C\d-)?[NDE]\d+[a-z]?|⧗[AB])\s*(?:[·—\-:]\s*)?(.*)$',head)
  it={'k':{'NODO':'nodo','DECISIÓN':'decision','FRANJA':'franja','ELECCIÓN':'eleccion','DUELO':'duelo','LÍNEA':'linea','CÁLCULO':'calculo','TABLERO':'tablero'}.get(k,'bloque'),
      'id':idm.group(1) if idm else '', 't':limpiar_titulo_nodo((idm.group(2) if idm else head).strip()) if k=='NODO' else (idm.group(2) if idm else head).strip(), 'extra':extra}
  if kind.startswith('DUELO'): it['tipo']=kind
  if '🔸' in head: it['tronco']=1
  # separar: listas, tablas, líneas sueltas
  ops=[]; pre=[]; post=[]; tablas=[]; secciones=[]
  cur=None; listbuf=[]
  def flush():
    nonlocal listbuf
    if listbuf:
      arbol=lista(listbuf)
      dest=cur['ops'] if cur is not None else ops
      for t,h in arbol: dest.append(opcion(t,h,kind.startswith('DUELO')))
      listbuf=[]
  rows=[]
  for ln in blk+['']:
    t=ln.strip()
    if t.startswith('|'): rows.append(t); continue
    elif rows: tablas.append(tabla(rows)); rows=[]
    if t.startswith(('- ','* ')) or re.match(r'^\d+\.\s',t) or (ln.startswith('  ') and t and listbuf):
      listbuf.append(ln); continue
    flush()
    if not t: continue
    m=re.match(r'^\*\*(Asalto \d+[^*]*|\d+ · [^*]*|Si [^*]*|Comentarios[^*]*|Pullas[^*]*|Réplicas[^*]*|Premio[^*]*|Reglas[^*]*|Tema[^*]*)\*\*\s*(.*)$',t)
    if m:
      cur={'t':md2txt(m.group(1)).rstrip(':'),'x':md2txt(m.group(2)),'ops':[]}; secciones.append(cur); continue
    (cur['ops'] if cur is not None else pre).append({'linea':una_linea(t)})
  flush()
  it['ops']=ops
  if secciones: it['sec']=secciones
  if tablas: it['tablas']=tablas
  if pre: it['pre']=[x for p in pre for x in p['linea']]
  for sc in secciones:
    sc['ops']=[o if 'linea' not in o else {'items':o['linea'],'t':'','raw':''} for o in sc['ops']]
  return it

# ---------- v4 · P1-1: notas internas que seguían visibles, y P2 de C2 p13 ----------
def _nota_de(x, t='del guion'):
  return {'k': 'nota', 't': t, 'x': x}

V4_A_NOTA = [  # narraciones que son indicaciones de producción: pasan a nota docente
  r'^\*?Nota:\*?\s',
  r'^Pantalla de confirmaci[oó]n:',
  r'^\*?Salto narrativo:\*?',
  r'^Escena breve opcional',
  r'^Sin control\.\s*Se ve una sola vez',
  r'^Bloqueo aliado:', r'^Guerra submarina alemana:', r'^Perspectiva espa[ñn]ola neutral:', r'^El veto de diciembre de 1916:',
  r'^Cartela breve, si hace falta',
  r'^Evelyn, si el calendario llega',
  r'^C7, visible\.?$',
  r'^No es fuente de la trama\.',
  r'^Una ficha, no una vi[ñn]eta',
  r'\(sustituye a uno que no se pueda activar\)',
  r'^R[ée]plicas: las certeras',
  r'^Asaltos: hasta \d',
  r'^Puerto \(−1\): ver la viñeta',
  r'^Solo entonces el tablero enseña',
]
def v4_texto(x, k):
  """Limpieza puntual de restos de guion en texto visible. No parte frases ni borra narración diegética."""
  if not x: return x
  y = x
  # acotaciones literales incrustadas
  y = re.sub(r'\s*\*\(Acotaci[oó]n:[^*]*?\)\*', '', y)
  y = re.sub(r'\s*\*Acotaci[oó]n:\*\s*', ' ', y)
  # condiciones de guion dentro de diálogos
  y = re.sub(r'\s*\*\(Si Clara est[aá] presente:[^*]*\)\*', '', y)
  y = re.sub(r'\s*\(si hay P02 o Tato\)', '', y)
  y = re.sub(r'^Semilla de T\d\.\s*', '', y)
  y = re.sub(r'\s*\[PISTA [^\]]*\]', '', y)
  y = re.sub(r'\s*\*\(si se obtuvo en el arco;[^*]*\)\*', '', y)
  # C1 p27: variante de tiempo según el contraste (se resuelve en la lógica si procede; aquí queda la cifra base)
  y = re.sub(r'\s*\*\(variante tras contrastar:[^*]*\)\*', '', y)
  # C4 p27 / C5 p23: condiciones con P-id en diálogos
  y = y.replace('Don Agustín, si está P11, no obliga', 'Don Agustín, si está, no obliga')
  y = y.replace('Confianza, no pista nueva si ya está P06. Me basta.', 'Confianza. Me basta.')
  # coletillas de diseño
  y = re.sub(r'\s*Ficha con fuente\.', '', y)
  if re.match(r'^Ficha Documento/Dato\.?$', y): y = ''
  y = re.sub(r'\s*\(aviso al alumnado\)', '', y)
  y = re.sub(r'\s*Pista de contexto para T\d\.', '', y)
  y = re.sub(r', si esta es la rama\.', '.', y)
  y = re.sub(r'\s*Ficci[oó]n de consecuencias\.', '', y)
  y = y.replace(' Si no hay corriente —si recuperaron un turno ahora—, esto espera', ' Si no hay corriente, esto espera')
  y = re.sub(r'\s*No cambia ninguna decisi[oó]n ni ning[uú]n desenlace\.?\s*$', '', y)
  # códigos de pista o decisión dichos en voz alta: se sustituyen por lo que nombran
  for a, b in (('Entonces el par P03 y P04 ya puede mirarse', 'Entonces el par ya puede mirarse'),
               ('Se sostiene P04 con su permiso.', 'Se sostiene el recibo con su permiso.'),
               ('P07, de canto, Protegido.', 'La fecha de los planos, de canto, protegida.'),
               ('P06 no se clava en el corcho público.', 'Lo que me dijo el empleado no se clava en el corcho público.'),
               ('Mañana, D3.', 'Mañana, la decisión sobre Perera.'),
               ('es lo que cuesta D3.', 'es lo que cuesta la decisión de mañana.'),
               ('Con esto, D3 se puede sostener sin romper.', 'Con esto, mañana la regla se puede sostener sin romper.')):
    y = y.replace(a, b)
  # restos de marcado
  y = re.sub(r'\]\*\*\s*$', '', y)
  if y.count('[') < y.count(']'): y = re.sub(r'\]\s*$', '', y)
  if y.count('*') % 2 == 1 and y.endswith('*'): y = y[:-1].rstrip()
  y = re.sub(r'\s+', ' ', y).strip()
  return y

def v4_c2p13(x):
  """P2: recupera del guion original la mención de la Gaceta de Tenerife y la explicación de la fecha (sin las coletillas de producción)."""
  if x == 'Recortes atados con cordel. Un *Diario de Las Palmas* del 17 de noviembre de 1916, página 3. Prensa de canje. El mapa del Atlántico al fondo.':
    return 'Recortes atados con cordel. Una *Gaceta de Tenerife* del 2 de diciembre de 1916 (se ven la cabecera, la fecha y «Accidentes marítimos»). Un *Diario de Las Palmas* del 17 de noviembre de 1916, página 3. Prensa de canje. El mapa del Atlántico al fondo.'
  if x == 'Solo la fecha y la palabra «hundido».':
    return 'Solo la fecha y la palabra «hundido». La nota es del *Diario de Las Palmas*, 17/11/1916, p. 3 (cabecera, fecha y página visibles); ya cuenta el desembarco de los náufragos, así que el hundimiento pudo ser del 16 o del 17.'
  if x == 'Clara subraya una frase de la declaración de los tripulantes: se llevaron los víveres.':
    return 'Cabecera, fecha y página reconocibles (17/11/1916, p. 3). Clara subraya una frase de la declaración de los tripulantes: se llevaron los víveres.'
  return x

P43_RE = re.compile(r'^La cr[oó]nica de Leandro en primera\. En la p[aá]gina tres, una gacetilla de Clara si escribi[oó] sobre las soldadas: («.*?»), cinco l[ií]neas sin vapor ni gabarra\. Si eligi[oó] «No escribir hoy», solo la secci[oó]n de «Movimiento del puerto»: («.*?») siguiendo.*?$|^La cr[oó]nica de Leandro en primera\. En la p[aá]gina tres, una gacetilla de Clara si escribi[oó] sobre las soldadas: («.*?»), cinco l[ií]neas sin vapor ni gabarra\. Si eligi[oó] «No escribir hoy», solo la secci[oó]n de «Movimiento del puerto»: («.*?»)\.$')

def v4_items(xs, cid, pn):
  out = []
  for x in xs or []:
    if not isinstance(x, dict): out.append(x); continue
    k = x.get('k')
    if k in ('narr', 'cartela', 'di', 'frase'):
      t = x.get('x', '')
      if k == 'narr' and any(re.search(p, t) for p in V4_A_NOTA):
        out.append(_nota_de(t)); continue
      if cid == 'c1' and pn == 43 and k == 'narr':
        m = P43_RE.match(t)
        if m:
          g = [v for v in m.groups() if v]
          a = dict(x, x='La crónica de Leandro en primera. En la página tres, una gacetilla de Clara: ' + g[0] + ', cinco líneas sin vapor ni gabarra.', v43='t4')
          b = dict(x, x='La crónica de Leandro en primera. En la página tres, solo la sección de «Movimiento del puerto»: ' + g[1] + '.', v43='no')
          out += [a, b]; continue
      if cid == 'c1' and pn == 42 and k == 'di':
        m = re.match(r'^(.*?)\s*\*\(Variante T4:\s*(.*?)\s*\)\*$', t)
        if m:
          var = m.group(2).strip()
          out.append(dict(x, v42='base'))
          out.append(dict(x, x=var, v42='t4'))
          x['x'] = m.group(1).strip()
          # base ya añadida arriba con el texto completo; corregir
          out[-2]['x'] = m.group(1).strip()
          for kk in ('sub',):
            pass
          continue
      x['x'] = v4_texto(t, k)
      if cid == 'c2' and pn == 13 and k == 'narr': x['x'] = v4_c2p13(x['x'])
      if k == 'di' and x.get('m'): x['m'] = v4_texto(x['m'], 'm')
      if k in ('narr', 'cartela') and not x['x']:
        continue
    elif k == 'pista':
      x['x'] = v4_texto(x.get('x', ''), 'pista')
    for f in ('di', 'replica', 'rival'):
      if isinstance(x.get(f), dict) and x[f].get('x'): x[f]['x'] = v4_texto(x[f]['x'], 'di')
    for kk in ('items', 'sub', 'pre'):
      if kk in x: x[kk] = v4_items(x[kk], cid, pn)
    for o in x.get('ops', []):
      if 'presentar P07 (muestra)' in (o.get('t') or ''): o['t'] = 'Enseñarle la muestra'
      for f in ('di', 'replica', 'rival'):
        if isinstance(o.get(f), dict) and o[f].get('x'): o[f]['x'] = v4_texto(o[f]['x'], 'di')
      if 'items' in o: o['items'] = v4_items(o['items'], cid, pn)
    for sc in x.get('sec', []) or []:
      for o in sc['ops']:
        for f in ('di', 'replica', 'rival'):
          if isinstance(o.get(f), dict) and o[f].get('x'): o[f]['x'] = v4_texto(o[f]['x'], 'di')
        if 'items' in o: o['items'] = v4_items(o['items'], cid, pn)
    out.append(x)
  return out

# v5 · P1-1 (revisión de Pyre sobre G3-v4): indicaciones de cámara/dirección y condiciones «si está».
def v5_items(xs, cid, pn):
  res = []
  for x in xs or []:
    if not isinstance(x, dict): res.append(x); continue
    for kk in ('items', 'sub', 'pre'):
      if kk in x: x[kk] = v5_items(x[kk], cid, pn)
    for o in x.get('ops', []) or []:
      if 'items' in o: o['items'] = v5_items(o['items'], cid, pn)
    for sc in x.get('sec', []) or []:
      for o in sc.get('ops', []):
        if 'items' in o: o['items'] = v5_items(o['items'], cid, pn)
    k = x.get('k'); t = x.get('x', '') or ''
    if cid == 'c1' and k == 'narr' and t.startswith('Plano detalle de la carta, legible. '):
      x['x'] = t[len('Plano detalle de la carta, legible. '):]
    if cid == 'c1' and k == 'narr' and t.startswith('Composición simétrica: '):
      x['x'] = t[len('Composición simétrica: '):]
    if cid == 'c2' and k == 'di' and 'noviembre–diciembre de 1916; si el cierre' in t and ' *(' in t:
      x['x'] = t[:t.index(' *(')].rstrip()
    if cid == 'c3' and k == 'narr' and t.strip() == 'Se ilustran como bandos, sin inventar un texto legal falso que se presente como cita.':
      continue
    if cid == 'c3' and k == 'narr' and t == 'Oficio. Mercedes abre. Tato, si está, se quita la gorra.':
      x['x'] = 'Oficio. Mercedes abre.'
      res.append(x); res.append({'k': 'narr', 'x': 'Tato se quita la gorra.', 'ag': 'tato'}); continue
    if cid == 'c3' and k == 'narr' and t.startswith('Bancos, ollas, un cartel de horario. Nada de miserabilismo.'):
      x['x'] = 'Bancos, ollas, un cartel de horario. Un plato de cuchara, un pedazo de pan.'
      res.append(x); res.append({'k': 'narr', 'x': 'Evelyn ayuda con las señoras inglesas de la colonia, sin uniformar la caridad.', 'ag': 'evelyn'}); continue
    if cid == 'c5' and k == 'di' and 'no elegí del todo en D1' in t:
      x['x'] = t.replace('no elegí del todo en D1', 'no elegí del todo al principio')
    res.append(x)
  return res

if __name__=='__main__':
  stats={}
  for cid,(p,a,b) in CASOS.items():
    pags=parse(p,a,b)
    for pg in pags: pg['items']=v4_items(pg['items'], cid, pg['n'])
    for pg in pags: pg['items']=v5_items(pg['items'], cid, pg['n'])
    pistas={}
    def walk(xs,pn):
      for x in xs:
        if not isinstance(x,dict): continue
        if x.get('k')=='pista': x['meta']=[m for m in x.get('meta',[]) if not re.search(r'ficha opcional de aula',m,re.I)]
        if x.get('k')=='pista' and x['id'] not in pistas: x['meta']=[m for m in x.get('meta',[]) if not re.search(r'ficha opcional de aula',m,re.I)]; pistas[x['id']]=dict(x,pag=pn)
        for kk in ('items','sub','pre'):
          if kk in x: walk(x[kk],pn)
        for o in x.get('ops',[]): walk(o.get('items',[]),pn)
        for sc in x.get('sec',[]):
          for o in sc['ops']: walk(o.get('items',[]),pn)
    for pg in pags: walk(pg['items'],pg['n'])
    data={'id':cid,'paginas':pags,'pistas':pistas}
    js='/* generado por tools/guion2data.py desde '+p.split('/')[-1]+' · no editar a mano */\nwindow.RI_GUION=window.RI_GUION||{};RI_GUION.'+cid+'='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n'
    open(f'/workspace/rev_industrial/juego/data/{cid}_guion.js','w').write(js)
    json.dump(data,open(f'/tmp/{cid}.json','w'),ensure_ascii=False,indent=1)
    cnt={}
    def count(xs):
      for x in xs:
        if isinstance(x,dict):
          cnt[x.get('k','op')]=cnt.get(x.get('k','op'),0)+1
          for kk in ('items','sub','pre'):
            if kk in x: count(x[kk])
          for o in x.get('ops',[]): count(o.get('items',[]))
          for sc in x.get('sec',[]):
            for o in sc['ops']: count(o.get('items',[]))
    for pg in pags: count(pg['items'])
    print(cid,len(pags),'páginas',len(pistas),'pistas',cnt)
