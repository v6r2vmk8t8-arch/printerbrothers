"""Schraubdose Ø 80 x 64 mm fuer 100 Kugeln bis 12,7 mm (Kugelbahn). Ohne Logo, nur privat.
Gleicher Deckel wie die 40-mm-Dose; Boden 2 mm, weil 100 Stahlkugeln bis ca. 840 g wiegen."""
import os
os.environ['DOSE_H']='64'; os.environ['DOSE_BODEN']='2.0'
from schraubdose import *
if __name__=='__main__':
    check()
    O=OUT.replace('schraubdose_80x40','schraubdose-kugeln_80x64'); dx=42.5
    Q={'gruen':tm(body.translate((-dx,0,0))),'schwarz':tm(foot.translate((-dx,0,0))+lid.translate((dx,0,0)))}
    st.export_parts(Q,O,write_combined=False)
    e=tm((foot+body).translate((-dx,0,0))+lid.translate((dx,0,0))); st.check(e,'einfarbig'); e.export(O+'_einfarbig.stl')
    st.preview({'gruen':tm(body),'schwarz':tm(foot+seat(lid))},O+'_geschlossen.png')
