import random, math, re
random.seed(7)
logo = open('/home/user/printerbrothers/public/brand/pb-logo-stacked-dark-bg.svg').read()
logo_inner = re.sub(r'^<svg[^>]*>|</svg>\s*$', '', logo.strip())
W,H=1920,1080
o=[]
a=o.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">')
a('''<defs>
<radialGradient id="bg" cx="70%" cy="48%" r="85%">
 <stop offset="0" stop-color="#3a1a08"/><stop offset=".35" stop-color="#170a05"/><stop offset="1" stop-color="#050304"/></radialGradient>
<radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1300 520) scale(900 620)">
 <stop offset="0" stop-color="#ff9a2a" stop-opacity=".55"/><stop offset=".4" stop-color="#ff5a10" stop-opacity=".22"/><stop offset="1" stop-color="#ff3000" stop-opacity="0"/></radialGradient>
<linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
 <stop offset="0" stop-color="#1b2316"/><stop offset=".5" stop-color="#2a3320"/><stop offset="1" stop-color="#3b2a17"/></linearGradient>
<linearGradient id="horn" x1="1" y1="1" x2="0" y2="0">
 <stop offset="0" stop-color="#5a4a36"/><stop offset=".6" stop-color="#2b241c"/><stop offset="1" stop-color="#0d0b09"/></linearGradient>
<linearGradient id="belly" x1="0" y1="0" x2="1" y2="0">
 <stop offset="0" stop-color="#2a1d10"/><stop offset="1" stop-color="#6b4420"/></linearGradient>
<linearGradient id="mouth" x1="0" y1="0" x2="1" y2="0">
 <stop offset="0" stop-color="#2a0505"/><stop offset=".7" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ffe7a0"/></linearGradient>
<linearGradient id="tooth" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="#d9cdb0"/><stop offset="1" stop-color="#fff2c8"/></linearGradient>
<radialGradient id="eye" cx=".5" cy=".5" r=".5">
 <stop offset="0" stop-color="#fff6b0"/><stop offset=".45" stop-color="#ffb21c"/><stop offset="1" stop-color="#a83a00"/></radialGradient>
<linearGradient id="wing" x1="0" y1="0" x2="1" y2="1">
 <stop offset="0" stop-color="#0e0f0b"/><stop offset=".7" stop-color="#241a10"/><stop offset="1" stop-color="#5a2a0c"/></linearGradient>

<!-- scale pattern -->
<radialGradient id="sc" cx=".5" cy="0" r="1.05">
 <stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity=".15"/><stop offset=".9" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#d88a3a" stop-opacity=".35"/></radialGradient>
<pattern id="scales" width="26" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-24) ">
 <ellipse cx="13" cy="0" rx="14" ry="17" fill="url(#sc)"/>
 <ellipse cx="0" cy="9" rx="14" ry="17" fill="url(#sc)"/><ellipse cx="26" cy="9" rx="14" ry="17" fill="url(#sc)"/>
 <ellipse cx="13" cy="18" rx="14" ry="17" fill="url(#sc)"/>
</pattern>
<pattern id="scalesS" width="15" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
 <ellipse cx="7.5" cy="0" rx="8" ry="10" fill="url(#sc)"/>
 <ellipse cx="0" cy="5" rx="8" ry="10" fill="url(#sc)"/><ellipse cx="15" cy="5" rx="8" ry="10" fill="url(#sc)"/>
 <ellipse cx="7.5" cy="10" rx="8" ry="10" fill="url(#sc)"/>
</pattern>

<!-- scale heightmap -->
<radialGradient id="hm" cx=".5" cy=".25" r=".75"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".75" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<pattern id="hmL" width="30" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
 <ellipse cx="15" cy="0" rx="15.5" ry="19" fill="url(#hm)"/><ellipse cx="0" cy="10" rx="15.5" ry="19" fill="url(#hm)"/><ellipse cx="30" cy="10" rx="15.5" ry="19" fill="url(#hm)"/><ellipse cx="15" cy="20" rx="15.5" ry="19" fill="url(#hm)"/></pattern>
<pattern id="hmS" width="16" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
 <ellipse cx="8" cy="0" rx="8.3" ry="10.5" fill="url(#hm)"/><ellipse cx="0" cy="5.5" rx="8.3" ry="10.5" fill="url(#hm)"/><ellipse cx="16" cy="5.5" rx="8.3" ry="10.5" fill="url(#hm)"/><ellipse cx="8" cy="11" rx="8.3" ry="10.5" fill="url(#hm)"/></pattern>
<filter id="skinLight" x="0" y="0" width="1920" height="1080" filterUnits="userSpaceOnUse">
 <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="3" seed="3" result="n"/>
 <feComposite in="SourceAlpha" in2="n" operator="arithmetic" k2=".85" k3=".25" k4="-.05" result="bump0"/>
 <feColorMatrix in="bump0" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="bump"/>
 <feDiffuseLighting in="bump" surfaceScale="4" diffuseConstant="1.4" lighting-color="#ff8f3a" result="diff">
  <fePointLight x="1150" y="470" z="140"/></feDiffuseLighting>
 <feDiffuseLighting in="bump" surfaceScale="4" diffuseConstant=".35" lighting-color="#6a7a9a" result="amb">
  <feDistantLight azimuth="235" elevation="35"/></feDiffuseLighting>
 <feSpecularLighting in="bump" surfaceScale="4" specularConstant="1.1" specularExponent="28" lighting-color="#ffd59a" result="spec">
  <fePointLight x="1150" y="470" z="200"/></feSpecularLighting>
 <feFlood flood-color="#3c4a2c" result="base"/>
 <feComposite in="diff" in2="base" operator="arithmetic" k1="1.5" result="lit"/>
 <feComposite in="amb" in2="base" operator="arithmetic" k1=".9" result="lita"/>
 <feComposite in="lit" in2="lita" operator="arithmetic" k2="1" k3="1" result="l2"/>
 <feComposite in="l2" in2="spec" operator="arithmetic" k2="1" k3=".45" result="l3"/>
 <feColorMatrix in="l3" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0 1"/>
</filter>
<!-- fire -->
<filter id="flame" x="-20%" y="-40%" width="140%" height="180%">
 <feTurbulence type="fractalNoise" baseFrequency=".011 .028" numOctaves="4" seed="11" result="t"/>
 <feDisplacementMap in="SourceGraphic" in2="t" scale="150" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feGaussianBlur in="d" stdDeviation="3"/>
</filter>
<filter id="flame2" x="-20%" y="-40%" width="140%" height="180%">
 <feTurbulence type="fractalNoise" baseFrequency=".02 .045" numOctaves="4" seed="29" result="t"/>
 <feDisplacementMap in="SourceGraphic" in2="t" scale="95" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feGaussianBlur in="d" stdDeviation="1.6"/>
</filter>
<filter id="flame3" x="-20%" y="-40%" width="140%" height="180%">
 <feTurbulence type="fractalNoise" baseFrequency=".035 .07" numOctaves="3" seed="5" result="t"/>
 <feDisplacementMap in="SourceGraphic" in2="t" scale="60" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feGaussianBlur in="d" stdDeviation="1"/>
</filter>
<filter id="smoke" x="-30%" y="-50%" width="160%" height="200%">
 <feTurbulence type="fractalNoise" baseFrequency=".006 .012" numOctaves="5" seed="41" result="t"/>
 <feDisplacementMap in="SourceGraphic" in2="t" scale="260" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feGaussianBlur in="d" stdDeviation="14"/>
</filter>
<filter id="blurL" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
<filter id="blurM" x="-60%" y="-150%" width="220%" height="400%"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="blurS" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="logoHeat" x="-30%" y="-30%" width="160%" height="160%">
 <feMorphology in="SourceAlpha" operator="dilate" radius="6" result="dil"/>
 <feGaussianBlur in="dil" stdDeviation="22" result="g1"/>
 <feFlood flood-color="#ffd27a"/><feComposite in2="g1" operator="in" result="glowY"/>
 <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="g2"/>
 <feFlood flood-color="#fff3c4"/><feComposite in2="g2" operator="in" result="glowW"/>
 <feTurbulence type="fractalNoise" baseFrequency=".02 .05" numOctaves="2" seed="8" result="t"/>
 <feOffset in="SourceGraphic" result="wob"/>
 <feMerge><feMergeNode in="glowY"/><feMergeNode in="glowY"/><feMergeNode in="glowW"/><feMergeNode in="wob"/></feMerge>
</filter>
<filter id="greenGlow" x="-30%" y="-30%" width="160%" height="160%">
 <feGaussianBlur stdDeviation="6" result="b"/>
 <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
<filter id="grain">
 <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="2"/>
 <feColorMatrix type="saturate" values="0"/>
 <feComponentTransfer><feFuncA type="table" tableValues="0 .07"/></feComponentTransfer>
</filter>
<radialGradient id="fCore" cx="0" cy="0" r="1" gradientUnits="objectBoundingBox">
 <stop offset="0" stop-color="#fff"/></radialGradient>
<radialGradient id="vign" cx="55%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
''')

# Fire cone geometry: from mouth M to right
MX,MY=800,492
def cone(width_far, xfar=1980, spread_y=0, yc=520):
    # cone from mouth expanding to the right, bulging around logo
    return (f'M{MX-20},{MY-10} C{MX+180},{MY-60-width_far*0.15} {1050},{yc-width_far*0.85} {1300},{yc-width_far} '
            f'C{1600},{yc-width_far*1.05} {xfar-120},{yc-width_far*0.75} {xfar},{yc-width_far*0.55} '
            f'L{xfar},{yc+width_far*0.6} C{xfar-140},{yc+width_far*0.85} {1600},{yc+width_far*1.05} {1300},{yc+width_far} '
            f'C{1050},{yc+width_far*0.85} {MX+170},{MY+70+width_far*0.12} {MX-20},{MY+16} Z')
a('</defs>')

# background
a(f'<rect width="{W}" height="{H}" fill="url(#bg)"/>')
# distant smoke clouds
for i in range(16):
    x=random.uniform(200,1900); y=random.uniform(-50,1100); r=random.uniform(150,380)
    a(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{r*1.6:.0f}" ry="{r:.0f}" fill="#1c120c" opacity="{random.uniform(.25,.55):.2f}" filter="url(#smoke)"/>')
a(f'<rect width="{W}" height="{H}" fill="url(#glow)"/>')

# Wing behind (upper left)
a('''<g opacity=".95">
<path d="M330,520 C300,380 260,200 150,40 C120,0 90,-20 60,-40 L-40,-40 L-40,600 C40,560 120,520 180,560 C200,470 240,430 280,470 C290,420 310,420 330,520 Z" fill="url(#wing)"/>
<path d="M330,520 C300,380 260,200 150,40" stroke="#2b2116" stroke-width="16" fill="none" stroke-linecap="round"/>
<path d="M150,40 C110,200 60,380 -20,560" stroke="#1a140e" stroke-width="8" fill="none"/>
<path d="M150,40 C150,220 160,380 180,560" stroke="#1a140e" stroke-width="8" fill="none"/>
<path d="M150,40 C200,220 250,360 280,470" stroke="#1a140e" stroke-width="7" fill="none"/>
<path d="M150,40 C130,10 110,-10 95,-30" stroke="#2b2116" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M330,520 C300,380 260,200 150,40" stroke="#ff7a2a" stroke-opacity=".35" stroke-width="3" fill="none" transform="translate(5,0)"/>
</g>''')

# Smoke trailing from fire
a(f'<path d="{cone(260,1990,yc=480)}" fill="#2a1a12" opacity=".7" filter="url(#smoke)" transform="translate(0,-60)"/>')

# DRAGON
neck='M-60,640 C80,560 210,430 330,350 C380,318 420,300 460,292 L560,560 C470,600 400,650 330,720 C220,830 120,960 60,1120 L-60,1120 Z'
head=('M440,300 C470,268 520,258 560,262 C610,266 640,280 680,300 C730,325 780,355 815,385 '
      'C835,398 845,412 840,424 C834,436 818,440 800,442 C760,446 700,452 640,470 '
      'C700,486 760,508 795,530 C812,542 815,556 802,562 C770,574 700,590 640,600 '
      'C590,606 540,598 505,580 C470,560 445,520 432,470 C422,420 420,340 440,300 Z')
spines=''
# spikes along neck top
pts=[(-20,640),(60,590),(140,520),(220,455),(300,390),(370,330)]
for i,(x,y) in enumerate(pts):
    s=48-i*3
    ang=math.atan2(-(pts[min(i+1,len(pts)-1)][1]-y), (pts[min(i+1,len(pts)-1)][0]-x)+1e-6)
    spines+=f'<path d="M{x-s*0.5:.0f},{y+s*0.35:.0f} Q{x-s*0.3:.0f},{y-s*1.3:.0f} {x-s*1.1:.0f},{y-s*2.0:.0f} Q{x+s*0.2:.0f},{y-s*0.9:.0f} {x+s*0.6:.0f},{y+s*0.1:.0f} Z" fill="url(#horn)" stroke="#000" stroke-opacity=".5"/>'
a('<g id="dragon">')
a(spines)
# horns
a('<path d="M470,300 C430,240 360,190 250,170 C330,200 380,240 420,300 Z" fill="url(#horn)"/>')
a('<path d="M520,272 C500,200 450,130 330,95 C410,150 450,200 470,285 Z" fill="url(#horn)"/>')
a('<path d="M520,272 C500,200 450,130 330,95" stroke="#c97a3a" stroke-opacity=".35" stroke-width="3" fill="none"/>')
# horn ridges
for t in [0.25,0.45,0.65]:
    x=520-(190*t); y=272-(177*t)
    a(f'<path d="M{x-6:.0f},{y+14:.0f} q12,-6 22,-16" stroke="#0a0806" stroke-width="2.5" fill="none" opacity=".7"/>')
# neck + head base
a(f'<clipPath id="neckC"><path d="{neck}"/></clipPath><clipPath id="headC"><path d="{head}"/></clipPath>')
a(f'<g clip-path="url(#neckC)"><rect width="1920" height="1080" fill="url(#hmL)" filter="url(#skinLight)"/></g>')
a(f'<g clip-path="url(#headC)"><rect width="1920" height="1080" fill="url(#hmS)" filter="url(#skinLight)"/></g>')
a(f'<path d="{head}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="2"/>')
# belly plates on neck front
belly='M560,560 C470,600 400,650 330,720 C220,830 120,960 60,1120 L150,1120 C200,980 290,840 390,750 C450,700 510,660 590,600 Z'
a('<linearGradient id="belly2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0d0905"/><stop offset=".55" stop-color="#3a2412"/><stop offset="1" stop-color="#9a5a22"/></linearGradient>')
a(f'<path d="{belly}" fill="url(#belly2)"/>')
for i in range(12):
    t=i/11
    # lines across belly
    x1=560-t*(560-60); y1=560+t*(1120-560)
    a(f'<path d="M{x1-10+ t*20:.0f},{y1-10:.0f} q{50-t*10:.0f},{-5:.0f} {95-t*5:.0f},{-30+t*10:.0f}" stroke="#140c06" stroke-width="5" fill="none" opacity=".85"/>')
    a(f'<path d="M{x1-10+ t*20:.0f},{y1-16:.0f} q{50-t*10:.0f},{-5:.0f} {95-t*5:.0f},{-30+t*10:.0f}" stroke="#ffa24a" stroke-width="2" fill="none" opacity="{max(0,.55-t*.6):.2f}"/>')
# mouth interior
a('<path d="M640,470 C700,452 760,446 800,442 C810,460 808,500 795,530 C760,508 700,486 640,470 Z" fill="url(#mouth)"/>')
# teeth upper
for i,x in enumerate(range(660,800,20)):
    y=450-(x-660)*0.07 + (0 if x<790 else 0)
    L=16+ (8 if i in (1,5) else 0)
    a(f'<path d="M{x-6},{y:.0f} L{x+1},{y+L:.0f} L{x+7},{y-1:.0f} Z" fill="url(#tooth)"/>')
# teeth lower
for i,x in enumerate(range(665,800,19)):
    y=488+(x-665)*0.31
    L=15+(9 if i in (2,6) else 0)
    a(f'<path d="M{x-6},{y+2:.0f} L{x+2},{y-L:.0f} L{x+7},{y+4:.0f} Z" fill="url(#tooth)"/>')
# lip highlights (fire rim light)
a('<path d="M680,300 C730,325 780,355 815,385 C835,398 845,412 840,424" stroke="#ffb35a" stroke-width="4" fill="none" opacity=".75" filter="url(#blurS)"/>')
a('<path d="M795,530 C812,542 815,556 802,562 C770,574 700,590 640,600" stroke="#ff9a3a" stroke-width="4" fill="none" opacity=".6" filter="url(#blurS)"/>')
a('<path d="M560,262 C610,266 640,280 680,300" stroke="#ff9a3a" stroke-width="3" fill="none" opacity=".45" filter="url(#blurS)"/>')
# jaw line + cheek ridge
a('<path d="M640,470 C600,480 560,500 520,540" stroke="#0a0806" stroke-width="5" fill="none" opacity=".7"/>')
a('<path d="M470,400 C530,410 600,420 660,440" stroke="#0a0806" stroke-width="3" fill="none" opacity=".5"/>')
# brow ridge
a('<path d="M520,312 C560,300 610,305 650,322 C620,318 580,318 540,328 Z" fill="#11140d"/>')
a('<path d="M520,312 C560,300 610,305 650,322" stroke="#ff9a3a" stroke-width="2.5" fill="none" opacity=".6"/>')
# eye
a('<ellipse cx="590" cy="340" rx="24" ry="12" fill="#ffb21c" opacity=".55" filter="url(#blurM)"/>')
a('<path d="M566,342 C578,328 604,326 618,338 C606,350 580,352 566,342 Z" fill="url(#eye)"/>')
a('<ellipse cx="593" cy="339" rx="2.6" ry="10" fill="#120500"/>')
a('<circle cx="600" cy="335" r="2" fill="#fff" opacity=".9"/>')
# nostril
a('<path d="M800,398 c10,-4 20,-2 24,6 c-8,2 -16,2 -24,-6 z" fill="#0a0503"/>')
a('<ellipse cx="814" cy="398" rx="16" ry="7" fill="#7a7a7a" opacity=".25" filter="url(#blurM)"/>')
# chin spikes / frill
for (x,y,s) in [(560,598,26),(600,604,22),(520,585,30)]:
    a(f'<path d="M{x-10},{y-4} Q{x-8},{y+s} {x-24},{y+s*1.6} Q{x+4},{y+s*0.8} {x+10},{y-2} Z" fill="url(#horn)"/>')
# side head frills behind cheek
a('<path d="M455,430 C410,420 370,440 330,470 C380,465 410,470 440,490 C420,500 395,520 380,545 C420,530 450,520 470,525 Z" fill="url(#horn)" opacity=".95"/>')
# shading overlay: darker on far (left) side
a('''<linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".55" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>''')
a(f'<path d="{neck}" fill="url(#shade)"/>')
a(f'<path d="{head}" fill="url(#shade)" opacity=".45"/>')
a('<radialGradient id="hl" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(820 480) scale(420 300)"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>')
a(f'<path d="{head}" fill="url(#hl)" style="mix-blend-mode:screen"/>')
a('</g>')

# FIRE particles
a('<filter id="fdisp" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".008 .02" numOctaves="3" seed="17" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter>')
a('<filter id="fdisp2" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".016 .04" numOctaves="2" seed="23" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="40" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="2"/></filter>')
a('<filter id="fb8" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="8"/></filter><filter id="fb4" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>')
def width(t): return 22 + 300*(t**0.75) + 60*math.exp(-((t-0.48)/0.18)**2)
def axis_y(t): return MY + (520-MY)*min(1,t*2.2) - 25*math.sin(t*3.1)
layers={'outer':[], 'mid':[], 'core':[]}
for i in range(2600):
    t=random.random()**1.15
    x=MX+10+t*(1990-MX)
    w=width(t)
    off=random.gauss(0,0.42)
    r=abs(off)
    y=axis_y(t)+off*w
    rx=(18+130*t)*random.uniform(.6,1.4); ry=(5+30*t)*random.uniform(.6,1.3)
    ang=math.degrees(math.atan2(off*w*0.35, rx*4))+random.uniform(-8,8)
    if r<0.28 and random.random()<0.85:
        col=random.choice(['#fffbe6','#fff2b8','#ffe08a']) if t<0.75 else random.choice(['#ffe08a','#ffc24a'])
        op=random.uniform(.25,.6); L='core'
    elif r<0.65:
        col=random.choice(['#ffb02e','#ff9420','#ffc24a','#ff7a12']); op=random.uniform(.18,.45); L='mid'
    else:
        col=random.choice(['#ff5a0a','#e2400a','#b82a04','#7a1a02']); op=random.uniform(.12,.35)*(1.1-t*0.4); L='outer'
    layers[L].append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rx:.0f}" ry="{ry:.0f}" fill="{col}" opacity="{op:.2f}" transform="rotate({ang:.1f} {x:.0f} {y:.0f})"/>')
a('<g style="mix-blend-mode:screen">')
a('<g filter="url(#fdisp)"><g filter="url(#fb8)">'+''.join(layers['outer'])+'</g></g>')
a('<g filter="url(#fdisp)"><g filter="url(#fb4)">'+''.join(layers['mid'])+'</g></g>')
a('<g filter="url(#fdisp2)">'+''.join(layers['core'])+'</g>')
# flame tongues on edges
for i in range(70):
    t=random.uniform(.15,1); x=MX+t*(1990-MX); w=width(t); side=random.choice([-1,1])
    y0=axis_y(t)+side*w*random.uniform(.55,.95)
    L=random.uniform(40,140)*(0.5+t); dx=L*random.uniform(.6,1.3); dy=side*L*random.uniform(.15,.5)-L*0.25
    col=random.choice(['#ff7a12','#ff5a0a','#ffb02e'])
    a(f'<path d="M{x:.0f},{y0-8:.0f} Q{x+dx*0.5:.0f},{y0+dy*0.4-6:.0f} {x+dx:.0f},{y0+dy:.0f} Q{x+dx*0.45:.0f},{y0+dy*0.5+10:.0f} {x:.0f},{y0+8:.0f} Z" fill="{col}" opacity="{random.uniform(.25,.6):.2f}" filter="url(#fdisp2)"/>')
a(f'<ellipse cx="{MX+70}" cy="{MY+4}" rx="120" ry="26" fill="#fffbe8" filter="url(#blurM)"/>')
a('</g>')
a('<ellipse cx="1330" cy="520" rx="600" ry="320" fill="#ff8a20" opacity=".28" filter="url(#blurL)" style="mix-blend-mode:screen"/>')

# LOGO in fire
LS=0.95; LW,LH=527*LS,425*LS
LX,LY=1330-LW/2, 520-LH/2
a(f'<ellipse cx="1330" cy="520" rx="330" ry="270" fill="#fff0c0" opacity=".45" filter="url(#blurL)"/>')
a(f'<g filter="url(#logoHeat)"><svg x="{LX:.1f}" y="{LY:.1f}" width="{LW:.1f}" height="{LH:.1f}" viewBox="0 0 527 425">{logo_inner}</svg></g>')
# flame wisps licking over logo edges
a('<g style="mix-blend-mode:screen" opacity=".7">')
for i in range(26):
    x=random.uniform(1060,1620); y=random.uniform(280,780)
    if abs(x-1330)<290 and abs(y-520)<230: continue
    rx=random.uniform(40,120); ry=random.uniform(8,22)
    col=random.choice(['#ffb02e','#ff7a12','#ffd96a'])
    a(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rx:.0f}" ry="{ry:.0f}" fill="{col}" opacity="{random.uniform(.35,.8):.2f}" filter="url(#flame3)" transform="rotate({random.uniform(-25,15):.0f} {x:.0f} {y:.0f})"/>')
a('</g>')

# embers
a('<g style="mix-blend-mode:screen">')
for i in range(260):
    x=random.uniform(700,1920); y=random.gauss(480,240)
    r=random.choice([1,1,1.3,1.6,2,2.6,3.4])
    col=random.choice(['#ffd36a','#ff9a2a','#ffef b0'.replace(' ',''),'#ff6a10'])
    op=random.uniform(.4,1)
    if random.random()<.35:
        L=random.uniform(6,22); ang=random.uniform(-60,-10)
        dx=L*math.cos(math.radians(ang)); dy=L*math.sin(math.radians(ang))
        a(f'<line x1="{x:.0f}" y1="{y:.0f}" x2="{x+dx:.0f}" y2="{y+dy:.0f}" stroke="{col}" stroke-width="{r:.1f}" stroke-linecap="round" opacity="{op:.2f}"/>')
    else:
        a(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="{col}" opacity="{op:.2f}"/>')
    if r>2.5: a(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r*4}" fill="{col}" opacity=".25" filter="url(#blurS)"/>')
a('</g>')

a(f'<rect width="{W}" height="{H}" fill="url(#vign)"/>')
a(f'<rect width="{W}" height="{H}" filter="url(#grain)" style="mix-blend-mode:overlay"/>')
a('</svg>')
open('/tmp/claude-0/-home-user-printerbrothers/36fcfb6e-427b-5471-942a-8b45176ebac6/scratchpad/drache.svg','w').write('\n'.join(o))
