GLYPH={'M':("M96 0H449V645C449 743 442 922 438 1093C487 919 537 741 568 645L786 0H1077L1291 645C1323 745 1374 932 1424 1113C1420 936 1412 747 1412 645V0H1765V1490H1232L1042 905C1014 810 969 646 932 505C895 646 849 810 820 905L628 1490H96Z",96,1765),
       'N':("M96 0H456V621C456 683 455 806 450 951C527 811 598 689 641 620L1029 0H1402V1490H1042V844C1042 777 1044 656 1047 538C989 645 926 757 891 813L468 1490H96Z",96,1402)}
KIDS={'marlon':('M','#15A07A','#085340','#0B7A5C'),'nathanael':('N','#1597AD','#08485A','#0B6E7F')}
def icon(kid):
    L,c1,c2,acc=KIDS[kid]
    d,x0,x1=GLYPH[L]; s=min(0.052,78/(x1-x0)); gw=(x1-x0)*s; gh=1490*s; bx,by,br=362,364,58
    letter=f'<path d="{d}" fill="{acc}" transform="translate({bx-gw/2-x0*s:.1f} {by+gh/2:.1f}) scale({s} -{s})"/>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs>
<rect width="512" height="512" fill="url(#bg)"/>
<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".22">
<path d="M66 118q16-12 32 0t32 0"/><path d="M380 92q16-12 32 0t32 0"/><path d="M60 420q16-12 32 0t32 0"/></g>
<ellipse cx="248" cy="352" rx="178" ry="34" fill="#000" opacity=".16"/>
<path d="M118 300C88 250 104 176 168 150C214 131 236 98 292 104C362 112 410 158 404 226C399 282 360 300 352 330C342 370 286 372 238 362C184 352 140 340 118 300Z" fill="#F7F1DE"/>
<path d="M118 300C88 250 104 176 168 150C214 131 236 98 292 104C362 112 410 158 404 226C399 282 360 300 352 330C342 370 286 372 238 362C184 352 140 340 118 300Z" fill="none" stroke="#E4D8B4" stroke-width="8"/>
<path d="M160 296C190 250 212 286 246 246S300 196 320 176" fill="none" stroke="#1C2F28" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 18" opacity=".7"/>
<circle cx="160" cy="296" r="25" fill="#3B5BDB" stroke="#fff" stroke-width="7"/>
<circle cx="246" cy="246" r="25" fill="#C2255C" stroke="#fff" stroke-width="7"/>
<line x1="322" y1="190" x2="322" y2="104" stroke="#1C2F28" stroke-width="9" stroke-linecap="round"/>
<path d="M326 106L378 122L326 142Z" fill="#FFC53D" stroke="#1C2F28" stroke-width="6" stroke-linejoin="round"/>
<circle cx="322" cy="192" r="13" fill="#1C2F28"/>
<circle cx="{bx}" cy="{by}" r="{br}" fill="#fff"/>
{letter}
</svg>'''
for k in KIDS: open(f'lk-{k}.svg','w').write(icon(k))
