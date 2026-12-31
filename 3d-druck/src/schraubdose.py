"""Schraubdose mit Rautengriff, Ø 80 x 40 mm. Nur privat, nicht zum Verkauf. Maße in mm."""
import os, sys, numpy as np, trimesh
from pathlib import Path
from manifold3d import Manifold, Mesh, CrossSection
REPO=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(REPO/'.claude/skills/stl-designer/scripts'))
OUT=str(REPO/'3d-druck/schraubdose-privat/schraubdose_80x40mm')
import stl_tools as st
R=40.0; H=float(os.environ.get('DOSE_H',40))   # Aussenradius, Hoehe geschlossen (40 + n*4: Deckel bleiben tauschbar)
LID=12.8; TOP=2.8         # Deckelhoehe, Deckelplatte
FOOT=3.0; FLOOR=float(os.environ.get('DOSE_BODEN',1.6))   # Fusshoehe (schwarz), Bodendicke gesamt
SH=H-LID; NECK=SH+9.4     # Schulter, Halsoberkante
R_IN=36.8; R_OPEN=32.4    # Innenraum, Oeffnung
ROOT=34.6; DEPTH=1.4; PITCH=4.0; CREST=.7; FLANK=1.3; C=.35  # Gewinde, C=Spiel
KN=.66; KP=3.8; NREC=8    # Raendel, Daumenmulden
SEG=264

def field(rf, z, n, alt=False):
    """Vollkoerper mit Mantel r=rf(theta,z)"""
    th=np.arange(n)*2*np.pi/n; T,Z=np.meshgrid(th,z); r=rf(T,Z); m=len(z)
    v=np.c_[(r*np.cos(T)).ravel(),(r*np.sin(T)).ravel(),Z.ravel()]
    v=np.r_[v,[[0,0,z[0]],[0,0,z[-1]]]]
    J,I=(x.ravel() for x in np.mgrid[:m-1,:n]); K=(I+1)%n
    a,b=J*n+I,J*n+K; c,d=b+n,a+n
    e=((I+J)%2==0)[:,None] if alt else True
    q=np.arange(n); k=(q+1)%n; o=np.ones(n,int)*n*m
    f=np.r_[np.where(e,np.c_[a,b,c],np.c_[a,b,d]),np.where(e,np.c_[a,c,d],np.c_[b,c,d]),
            np.c_[o,k,q],np.c_[o+1,(m-1)*n+q,(m-1)*n+k]]
    s=Manifold(Mesh(np.asarray(v,np.float32),np.asarray(f,np.uint32))); assert s.volume()>0,s.status(); return s
def rev(p): return CrossSection([p]).revolve(SEG)
def cyl(r,z0,z1,r2=None): return Manifold.cylinder(z1-z0,r,r if r2 is None else r2,SEG).translate((0,0,z0))

def thread(z0,z1,female):
    hw=CREST/2; L=np.hypot(DEPTH,FLANK)
    c=C if female else 0
    hw+=c*(L-FLANK)/DEPTH
    big=ROOT+DEPTH+c
    def rf(T,Z):
        d=np.abs((Z/PITCH-T/(2*np.pi)+.5)%1-.5)*PITCH
        r=ROOT+c+DEPTH*np.clip(1-(d-hw)/FLANK,0,1)
        fade=np.clip(np.minimum(Z-z0,z1-Z)/1.4,0,1)
        return big-(big-r)*fade if female else ROOT+(r-ROOT)*fade
    return field(rf,np.linspace(z0,z1,int((z1-z0)/.1)+1),SEG)

def knurl_cut(z0,rows):
    """Material, das fuer die Rauten entfernt wird"""
    n=round(2*np.pi*R/KP); k=12
    def rf(T,Z):
        a=T*n/(2*np.pi); b=(Z-z0)/KP
        t=lambda u: np.abs((u+.5)%1-.5)*2       # 0 = Rille
        return R-.18-KN*(1-np.minimum(1,2*np.minimum(t(a+b),t(a-b))))
    z=z0+np.arange(rows*k+1)*KP/k
    return cyl(R+1,z[0],z[-1])-field(rf,z,n*k,True)

foot=rev([(0,0),(R-1.9,0),(R-1.2,.4),(R-.35,FOOT-.2),(R-.5,FOOT),(0,FOOT)])
body=rev([(0,FOOT),(R-.5,FOOT),(R,FOOT+.5),(R,SH-.65),(R-.65,SH),(0,SH)])
body-=knurl_cut(6.5,int((SH-12)/KP+1e-6))
body+=cyl(ROOT,SH-.5,NECK-.6)+cyl(ROOT,NECK-.6,NECK,ROOT-.6)+thread(SH+.2,NECK-.6,False)
zf=FLOOR; ze=SH-1.8; zc=ze-(R_IN-R_OPEN)
arc=[(R_IN-3+3*np.sin(a),zf+3-3*np.cos(a)) for a in np.linspace(0,np.pi/2,12)]
cavity=rev([(0,zf)]+arc+[(R_IN,zc),(R_OPEN,ze),(R_OPEN,NECK+1),(0,NECK+1)])
body-=cavity; foot-=cavity

lid=rev([(0,0),(R-.5,0),(R,.5),(R,LID-.65),(R-.65,LID),(0,LID)])   # Druckl.: Oberseite unten
seat=lambda m: m.rotate((180,0,0)).translate((0,0,H))             # Druck- <-> Einbaulage
bore=seat(thread(SH+.8,H-TOP-.3,True))
big=ROOT+DEPTH+C
lid-=bore+cyl(big,TOP,TOP+.31)+cyl(big,LID-.81,LID+1)
rec=cyl(20,-1,7.2)+cyl(20,7.2,9.7,17.5)
kz=1.7; kn=knurl_cut(kz,2)
for i in range(NREC):
    a=360/NREC*i; lid-=rec.translate((R-1.6+20,0,0)).rotate((0,0,a))
    w=np.radians(10.2); wedge=CrossSection([[(0,0),(60*np.cos(w),-60*np.sin(w)),(60*np.cos(w),60*np.sin(w))]]).extrude(20)
    lid-=kn^wedge.rotate((0,0,a+180/NREC))

def tm(m):
    g=m.to_mesh(); return trimesh.Trimesh(g.vert_properties[:,:3],g.tri_verts,process=False)
def check():
    for n,m in dict(foot=foot,body=body,lid=lid).items(): print(n,len(m.decompose()),[round(x,2) for x in m.bounding_box()],round(m.volume()/1000,1),'cm3')
    base=foot+body; print('Dose Teile',len(base.decompose()))
    L=seat(lid); full=base+L; b=full.bounding_box(); print('geschlossen',np.round(b,2))
    print('Kollision zu',(base^L).volume())
    print('Kollision 0.05 hoeher/Spiel Gewinde',(base^L.translate((0,0,.05))).volume(), base.min_gap(L.translate((0,0,.2)),2))
    # Aufschrauben: Drehen + Heben gemaess Steigung (rechtsgaengig)
    for t in (45,90,180,270,360,540,720):
        for s in (1,-1): print(t,s,round((base^L.rotate((0,0,s*t)).translate((0,0,PITCH*t/360))).volume(),3),end=' | ')
    print()
    # Haelt der Deckel? axial ziehen
    for d in (.3,.5,.7,1): print('Zug',d,round((base^L.translate((0,0,d))).volume(),2))
    cav=cyl(R_IN,zf,NECK)-body-foot; print('Volumen ml ca.',round(max(cav.decompose(),key=lambda m:m.volume()).volume()/1000))
if __name__=='__main__':
    check()
    dx=42.5
    P={'gruen':tm(body.translate((-dx,0,0))),'schwarz':tm(foot.translate((-dx,0,0))+lid.translate((dx,0,0)))}
    st.export_parts(P,OUT)
    tm((foot+body).translate((-dx,0,0))+lid.translate((dx,0,0))).export(OUT+'_einfarbig.stl')
    st.check(trimesh.load(OUT+'_einfarbig.stl'),'einfarbig')
    # Ansichten
    st.preview({'gruen':tm(body),'schwarz':tm(foot+seat(lid))},OUT+'_geschlossen.png')
