#!/usr/bin/env python3
"""Procesa el arte fuente (art/ y art_g1/) a webp optimizado dentro del juego.
fondos -> img/fondos/*.webp 1280x720 · figuras con fondo transparente -> img/figuras/*.webp
retratos (busto) -> img/retratos/{id}_{gesto}.webp 256x256 (neutral del cuerpo entero; resto de las rejillas 2x2)."""
import os, sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
R='/workspace/rev_industrial'; J=R+'/juego/img'
for d in ('fondos','figuras','retratos'): os.makedirs(f'{J}/{d}',exist_ok=True)
FONDOS={
 'gabinete_terraza_noche':R+'/art/escenarios/gabinete_terraza_noche_v2.jpg',
 'muelle_carbonera_bruma':R+'/art/escenarios/muelle_carbonera_bruma.png',
 'oficina_consignataria':R+'/art/escenarios/oficina_consignataria.png',
 'archivo_lectura':R+'/art/escenarios/archivo_lectura.png',
 'guiniguada_ribera':R+'/art/escenarios/guiniguada_ribera.png',
 'san_telmo_desembocadura':R+'/art/escenarios/san_telmo_desembocadura.png',
 'isleta_confital_mirador':R+'/art/escenarios/isleta_confital_mirador.png',
 'inspeccion_portal':R+'/art/escenarios/inspeccion_portal.png',
 'plaza_triana':R+'/art/escenarios/plaza_triana.png',
 'hospital_san_martin_ext':R+'/art/escenarios/hospital_san_martin_ext.png',
}
for f in os.listdir(R+'/art_g1/escenarios'):
  if f.endswith('.jpg') and 'draft' not in f: FONDOS[f[:-4]]=R+'/art_g1/escenarios/'+f
FIG={'nerea':R+'/art/personajes/nerea_quintero.png','clara':R+'/art/personajes/clara_ruiz.png','tato':R+'/art/personajes/tato_medina.png',
 'evelyn':R+'/art/personajes/evelyn_shaw.png','ines':R+'/art/personajes/sor_ines.png','aleman':R+'/art/personajes/gregorio_aleman.png'}
REN={'candela_ojeda':'candela','juanillo_1910':'juanillo','sebastian_melian':'sebastian','ramon_cabrera':'ramon','agustin_rivero':'rivero',
 'andres_perera':'andres','arthur_hollis':'hollis','owen_pryce':'pryce','eladio_ventura':'eladio','rosario_ventura':'rosario','cirilo_monzon':'cirilo',
 'leandro_falcon':'leandro','no_bartolo':'bartolo','pepe_cargador':'pepe','amalia_cifuentes':'amalia','ezequiel_cifuentes':'cifuentes',
 'heinrich_albers':'albers','pancho_prendero':'pancho','elias_ward':'ward','konrad_ebeling':'ebeling','matias_rivero':'matias'}
for f in os.listdir(R+'/art_g1/personajes'):
  b=f[:-4]; FIG[REN.get(b,b)]=R+'/art_g1/personajes/'+f
# G2: fondos nuevos y figuras nuevas (de frente: solo para el retrato de la barra)
for f in os.listdir(R+'/art_g2/escenarios'):
  if f.endswith('.jpg'): FONDOS[f[:-4]]=R+'/art_g2/escenarios/'+f
for b,i in {'mercedes_afonso_frente':'mercedes','celestino_vega_frente':'vega','don_fermin_frente':'fermin','isidro_lugo_frente':'lugo','ramon_1919_frente':'ramon_1919'}.items():
  FIG[i]=R+'/art_g2/personajes/'+b+'.jpg'
# Poses (corrección t143u): la figura en escena sale de art_g2/poses (tres cuartos, mirando a la derecha); el retrato, del original.
POSE={f[:-4]:R+'/art_g2/poses/'+f for f in os.listdir(R+'/art_g2/poses') if f.endswith('.jpg')}
# G3: casos 5 y 6 (fondos y poses nuevas en art_g3)
for f in os.listdir(R+'/art_g3/escenarios'):
  if f.endswith('.jpg'): FONDOS[f[:-4]]=R+'/art_g3/escenarios/'+f
POSE.update({f[:-4]:R+'/art_g3/poses/'+f for f in os.listdir(R+'/art_g3/poses') if f.endswith('.jpg')})
for i in POSE:
  if i not in FIG: FIG[i]=POSE[i]
GRIDS={b[5:].replace('_1910',''):R+'/art_g1/expresiones/'+b+'.jpg' for b in [x[:-4] for x in os.listdir(R+'/art_g1/expresiones')]}
GORDER=['duda','sonrisa','tension','pensativa']
def fondo(name,src):
  out=f'{J}/fondos/{name}.webp'
  if os.path.exists(out) and os.path.getmtime(out)>os.path.getmtime(src): return
  im=Image.open(src).convert('RGB').resize((1280,720),Image.LANCZOS); im.save(out,'WEBP',quality=74,method=6)
SIN_DESHALO={'ines'}  # toca blanca almidonada: el deshalo la agujerea
def recorta(src):
  im=Image.open(src).convert('RGB'); a=np.asarray(im).astype(np.int16)
  bg=np.median(np.concatenate([a[:8].reshape(-1,3),a[-8:].reshape(-1,3),a[:,:8].reshape(-1,3),a[:,-8:].reshape(-1,3)]),axis=0)
  d=np.abs(a-bg).sum(2); cand=d<34
  lab,n=ndimage.label(cand); border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
  bgmask=np.isin(lab,list(border))
  # huecos interiores de fondo (entre las piernas, bajo el brazo): casi blancos, lisos y de cierto tamaño
  lab2,n2=ndimage.label(d<22)
  if n2 and os.path.basename(src)[:-4] not in SIN_DESHALO:
    area=ndimage.sum(np.ones_like(d),lab2,range(1,n2+1)); sd=ndimage.standard_deviation(d,lab2,range(1,n2+1))
    # revisión a ojo (9/12): huecos estrechos entre las piernas con borde suavizado (sd≈5,3) se quedaban opacos (fermin, aleman,
    # eladio, rivero, evelyn_1916). La desviación se mide en el núcleo erosionado, sin el borde; umbral de área 120.
    sdc=[]
    for k in range(1,n2+1):
      er=ndimage.binary_erosion(lab2==k,iterations=3)
      sdc.append(float(d[er].std()) if er.sum()>20 else 99.0)
    keep=[k+1 for k in range(n2) if area[k]>120 and sdc[k]<5]
    bgmask|=np.isin(lab2,keep)
  # sombra pintada bajo los pies (gris claro y sin color en la franja baja): fuera, la pone el motor
  ys0=np.where((~bgmask).any(1))[0]
  if len(ys0):
    y1=ys0.max(); y0=int(y1-(y1-ys0.min())*0.09)
    sat=a.max(2)-a.min(2); lum=a.mean(2)
    zona=np.zeros_like(bgmask); zona[y0:y1+1]=True
    bgmask|=zona&(sat<30)&(lum>168)
    # revisión a ojo (9/12): sombras grises pintadas más oscuras bajo los pies (amalia, inés, rosario, nerea, ramón…):
    # en el 6 % inferior, gris sin color (lum 105–215) y pegado al fondo exterior -> fuera
    y0b=int(y1-(y1-ys0.min())*0.06)
    zonab=np.zeros_like(bgmask); zonab[y0b:y1+1]=True
    cand=zonab&(sat<30)&(lum>105)&(lum<=215)
    lab3,n3=ndimage.label(cand|bgmask)
    ext=set(np.unique(np.concatenate([lab3[0],lab3[-1],lab3[:,0],lab3[:,-1]])))-{0}
    bgmask|=cand&np.isin(lab3,list(ext))
  # sombra suave en el suelo: tambien fondo si muy clara
  # bolsas claras pegadas al borde (entre rizos de pelo, dedos): fondo
  # solo donde lo que rodea es oscuro (pelo, chaqueta): en tocas, batas y delantales blancos no se toca
  lum=a.mean(2); fg0=(~bgmask).astype(np.float32); fgl=np.where(~bgmask&(d>=46),lum,0)
  osc=ndimage.uniform_filter(fgl,15)/np.maximum(ndimage.uniform_filter(np.where(~bgmask&(d>=46),1.0,0.0),15),1e-3)<125
  if os.path.basename(src)[:-4] in SIN_DESHALO: osc=np.zeros_like(osc)
  bgmask|=(d<46)&ndimage.binary_dilation(bgmask,iterations=7)&osc
  fg=~bgmask; fg=ndimage.binary_opening(fg,iterations=1); fg=ndimage.binary_erosion(fg,iterations=2)
  alpha=np.asarray(Image.fromarray((fg*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))).astype(np.float32)/255
  # revisión de Fernando (halo): en la franja del borde, la transparencia sigue a lo claro del píxel y el color se
  # descontamina del blanco del fondo (C = a*F + (1-a)*B  ->  F = (C-(1-a)*B)/a)
  edge=fg&~ndimage.binary_erosion(fg,iterations=5)&osc
  soft=np.clip((d-24)/110.0,0,1); alpha=np.where(edge,np.minimum(alpha,soft*1.0+0.0),alpha)
  af=np.clip(alpha,0.05,1)[...,None]; F=np.clip((a-(1-af)*bg)/af,0,255)
  rgbarr=np.where(edge[...,None],F,a).astype(np.uint8)
  rgba=Image.fromarray(rgbarr,'RGB'); rgba.putalpha(Image.fromarray((alpha*255).astype(np.uint8)))
  ys,xs=np.where(fg); box=(max(xs.min()-6,0),max(ys.min()-6,0),min(xs.max()+6,im.width),min(ys.max()+6,im.height))
  return rgba.crop(box),fg[box[1]:box[3],box[0]:box[2]]
FORZAR=set(sys.argv[sys.argv.index('--forzar')+1].split(',')) if '--forzar' in sys.argv else set()
def figura(i,src):
  out=f'{J}/figuras/{i}.webp'; pn=f'{J}/retratos/{i}_neutral.webp'; ps=POSE.get(i)
  newest=max(os.path.getmtime(src),os.path.getmtime(ps) if ps else 0)
  if i not in FORZAR and os.path.exists(out) and os.path.getmtime(out)>newest and os.path.exists(pn): return
  fim,_=recorta(ps or src); h=760; w=round(fim.width*h/fim.height); fim.resize((w,h),Image.LANCZOS).save(out,'WEBP',quality=80,method=6)
  im,fg=recorta(src)
  H=fg.shape[0]; band=fg[:int(H*0.16)]; ys,xs=np.where(band); cx=int(xs.mean()) if len(xs) else fg.shape[1]//2
  side=int(H*0.27); x0=max(0,min(cx-side//2,im.width-side)); bust=im.crop((x0,0,x0+side,side))
  bg=Image.new('RGBA',bust.size,(232,224,212,255)); bg.alpha_composite(bust); bg.convert('RGB').resize((256,256),Image.LANCZOS).save(pn,'WEBP',quality=82)
def grid(i,src):
  im=Image.open(src).convert('RGB'); W,H=im.size
  for k,g in enumerate(GORDER):
    x=(k%2)*W//2; y=(k//2)*H//2; c=im.crop((x+6,y+6,x+W//2-6,y+H//2-6))
    a=np.asarray(c).astype(np.int16); m=(np.abs(a-np.array([250,248,242])).sum(2)<30)
    # tinte de fondo Caliza para casar con el neutral
    arr=np.asarray(c).copy(); arr[m]=(232,224,212); Image.fromarray(arr).resize((256,256),Image.LANCZOS).save(f'{J}/retratos/{i}_{g}.webp','WEBP',quality=82)
for n,s in FONDOS.items(): fondo(n,s)
for i,s in FIG.items(): figura(i,s)
for i,s in GRIDS.items(): grid(i,s)
print(len(FONDOS),'fondos',len(FIG),'figuras',len(GRIDS),'rejillas')
# manifiesto para el motor (qué figuras, retratos y fondos existen)
# capas 'delante' (t143u): mostradores recortados del propio fondo, para que quien atiende quede detrás
from PIL import ImageDraw
DELANTE={'tienda_abastos':[(468,398),(1215,468),(1280,468),(1280,720),(378,720),(378,470),(468,470)]}
os.makedirs(f'{J}/fondos/delante',exist_ok=True)
for n,poly in DELANTE.items():
  bgim=Image.open(FONDOS[n]).convert('RGB').resize((1280,720),Image.LANCZOS)
  m=Image.new('L',(1280,720),0); ImageDraw.Draw(m).polygon(poly,fill=255); m=m.filter(ImageFilter.GaussianBlur(1.2))
  o=bgim.copy(); o.putalpha(m); o.save(f'{J}/fondos/delante/{n}.webp','WEBP',quality=78,method=6)
import json
man={k:sorted(f[:-5] for f in os.listdir(f'{J}/{k}') if f.endswith('.webp')) for k in ('fondos','figuras','retratos')}
open(R+'/juego/data/arte.js','w').write('/* generado por tools/procesar_arte.py */\nwindow.RI_ARTE='+json.dumps(man,ensure_ascii=False)+';\n')
