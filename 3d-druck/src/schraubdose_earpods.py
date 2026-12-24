"""Schraubdose Ø 80 x 40 mm mit Gravur im Deckel. Nur privat, nicht zum Verkauf.
Gravur 0,6 mm tief; die Datei _weiss füllt sie bei Bedarf bündig in einer zweiten Farbe."""
import json
from schraubdose import *
TIEFE=.6; BREITE=38.0; ABSTAND=4.5      # Gravurtiefe, Breite Schriftzug, Abstand Logo-Schrift
P=[np.array(q) for q in json.load(open(Path(__file__).with_name('schraubdose_earpods_motiv.json')))]
logo=[q for q in P if q[:,1].min()>-450]; text=[q for q in P if q[:,1].min()<=-450]
def box(L): a=np.vstack(L); return a.min(0),a.max(0)
(t0,t1),(l0,l1)=box(text),box(logo); f=BREITE/(t1-t0)[0]
ht,hl=(t1-t0)[1]*f,(l1-l0)[1]*f; ges=ht+ABSTAND+hl   # Logo + Schrift als Gruppe mittig
def put(L,lo,hi,y): return [(q-[(lo[0]+hi[0])/2,lo[1]])*f+[0,y] for q in L]
motiv=CrossSection()
for q in put(text,t0,t1,-ges/2)+put(logo,l0,l1,ges/2-hl):    # XOR, damit Buchstaben-Innenflaechen offen bleiben
    if np.sum(q[:,0]*np.roll(q[:,1],-1)-q[:,1]*np.roll(q[:,0],-1))<0: q=q[::-1]
    c=CrossSection([q]); motiv=(motiv-c)+(c-motiv)
motiv=motiv.offset(.08)      # Striche verstaerken, damit sie >= 1 mm bleiben
einlage=seat(motiv.extrude(TIEFE).translate((0,0,H-TIEFE)))   # -> Drucklage
lid_g=lid-einlage
if __name__=='__main__':
    a=np.vstack(motiv.to_polygons()); print('Motiv',a.min(0).round(1),a.max(0).round(1),'max. Radius',np.hypot(*a.T).max().round(1))
    print('duenne Stellen <1 mm: Flaechenverlust', round(1-motiv.offset(-.5).offset(.5).area()/motiv.area(),4))
    print('Restwand',TOP-TIEFE,'Deckel Teile',len(lid_g.decompose()),'Volumen',lid.volume()-lid_g.volume(),einlage.volume())
    print('Kollision zu',((foot+body)^seat(lid_g)).volume())
    O=OUT.replace('schraubdose_80','schraubdose-earpods_80'); dx=42.5
    Q={'gruen':tm(body.translate((-dx,0,0))),'schwarz':tm(foot.translate((-dx,0,0))+lid_g.translate((dx,0,0))),'weiss':tm(einlage.translate((dx,0,0)))}
    st.export_parts(Q,O,write_combined=False,write_preview=False)
    e=tm((foot+body).translate((-dx,0,0))+lid_g.translate((dx,0,0))); st.check(e,'einfarbig'); e.export(O+'_einfarbig.stl')
    st.preview({'gruen':tm(body),'schwarz':tm(foot+seat(lid_g)),'weiss':tm(seat(einlage))},O+'_vorschau.png')
    st.preview({'gruen':tm(foot+body+seat(lid_g))},O+'_gravur.png')
