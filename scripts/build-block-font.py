"""Build the reference-directed QuickFlow Block face. Requires fonttools.

Original polygonal A-Z/0-9; OFL Orbitron supplies punctuation and extended
coverage. The derivative is renamed and retains the upstream license.
No composition or media export is performed.
"""
import json
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.ttGlyphPen import TTGlyphPen

ROOT = Path(__file__).resolve().parents[1]
font = instantiateVariableFont(TTFont(ROOT / 'public/fonts/orbitron-variable.ttf'), {'wght': 900}, inplace=False)

# Clockwise outside contours; counterclockwise counters, in a 700-unit cap.
def box(x, y, w, h, cut=0):
    return [(x+cut,y),(x+w-cut,y),(x+w,y+cut),(x+w,y+h-cut),
            (x+w-cut,y+h),(x+cut,y+h),(x,y+h-cut),(x,y+cut)]

outer = box(0,0,700,700,95)
hole = box(205,205,290,290)
shapes = {
 'A': [[(0,0),(0,605),(95,700),(605,700),(700,605),(700,0),(495,0),(495,235),(205,235),(205,0)], box(205,410,290,115)],
 'B': [[(0,0),(0,700),(605,700),(700,605),(700,420),(630,350),(700,280),(700,95),(605,0)],box(205,425,290,100),box(205,175,290,100)],
 'C': [[(95,0),(0,95),(0,605),(95,700),(700,700),(700,505),(205,505),(205,195),(700,195),(700,0)]],
 'D': [outer,box(205,195,290,310)],
 'E': [[(0,0),(0,700),(700,700),(700,510),(205,510),(205,445),(590,445),(590,255),(205,255),(205,190),(700,190),(700,0)]],
 'F': [[(0,0),(0,700),(700,700),(700,505),(205,505),(205,420),(590,420),(590,225),(205,225),(205,0)]],
 'G': [[(95,0),(0,95),(0,605),(95,700),(700,700),(700,505),(205,505),(205,195),(495,195),(495,270),(365,270),(365,430),(700,430),(700,95),(605,0)]],
 'H': [[(0,0),(0,700),(205,700),(205,445),(495,445),(495,700),(700,700),(700,0),(495,0),(495,255),(205,255),(205,0)]],
 'I': [box(0,0,240,700)],
 'J': [[(95,0),(0,95),(0,270),(205,270),(205,195),(495,195),(495,700),(700,700),(700,95),(605,0)]],
 'K': [[(0,0),(0,700),(205,700),(205,450),(450,700),(700,700),(370,350),(700,0),(445,0),(205,250),(205,0)]],
 'L': [[(0,0),(0,700),(205,700),(205,195),(700,195),(700,0)]],
 'M': [[(0,0),(0,700),(180,700),(350,480),(520,700),(700,700),(700,0),(495,0),(495,370),(350,185),(205,370),(205,0)]],
 'N': [[(0,0),(0,700),(190,700),(495,330),(495,700),(700,700),(700,0),(510,0),(205,370),(205,0)]],
 'O': [outer,hole],
 'P': [[(0,0),(0,700),(605,700),(700,605),(700,325),(605,230),(205,230),(205,0)],box(205,420,290,90)],
 'Q': [[(95,0),(0,95),(0,605),(95,700),(605,700),(700,605),(700,95),(650,45),(710,-60),(490,-60),(455,0)],hole],
 'R': [[(0,0),(0,700),(605,700),(700,605),(700,350),(585,235),(720,0),(475,0),(345,230),(205,230),(205,0)],box(205,420,290,90)],
 'S': [[(0,0),(0,195),(495,195),(495,255),(95,255),(0,350),(0,605),(95,700),(700,700),(700,505),(205,505),(205,445),(605,445),(700,350),(700,95),(605,0)]],
 'T': [[(245,0),(245,505),(0,505),(0,700),(700,700),(700,505),(455,505),(455,0)]],
 'U': [[(95,0),(0,95),(0,700),(205,700),(205,195),(495,195),(495,700),(700,700),(700,95),(605,0)]],
 'V': [[(250,0),(0,700),(220,700),(350,285),(480,700),(700,700),(450,0)]],
 'W': [[(0,700),(205,700),(205,310),(350,500),(495,310),(495,700),(700,700),(700,0),(520,0),(350,220),(180,0),(0,0)]],
 'X': [[(0,0),(230,350),(0,700),(245,700),(350,520),(455,700),(700,700),(470,350),(700,0),(455,0),(350,180),(245,0)]],
 'Y': [[(245,0),(245,280),(0,700),(240,700),(350,475),(460,700),(700,700),(455,280),(455,0)]],
 'Z': [[(0,0),(0,180),(400,505),(0,505),(0,700),(700,700),(700,520),(300,195),(700,195),(700,0)]],
 '0': [outer,hole],
 '1': [[(0,0),(0,190),(170,190),(170,470),(0,470),(0,610),(170,700),(375,700),(375,190),(540,190),(540,0)]],
 '2': [[(0,0),(0,350),(95,445),(495,445),(495,505),(0,505),(0,700),(605,700),(700,605),(700,350),(605,255),(205,255),(205,195),(700,195),(700,0)]],
 '3': [[(0,0),(0,190),(495,190),(495,255),(190,255),(190,445),(495,445),(495,510),(0,510),(0,700),(605,700),(700,605),(700,95),(605,0)]],
 '4': [[(495,0),(495,220),(0,220),(0,700),(205,700),(205,415),(495,415),(495,700),(700,700),(700,0)]],
 '5': [[(0,0),(0,195),(495,195),(495,255),(0,255),(0,700),(700,700),(700,505),(205,505),(205,445),(605,445),(700,350),(700,95),(605,0)]],
 '6': [[(95,0),(0,95),(0,605),(95,700),(700,700),(700,510),(205,510),(205,445),(605,445),(700,350),(700,95),(605,0)],box(205,185,290,115)],
 '7': [[(230,0),(480,505),(0,505),(0,700),(700,700),(700,520),(455,0)]],
 '8': [outer,box(205,175,290,100),box(205,425,290,100)],
 '9': [[(0,0),(0,190),(495,190),(495,255),(95,255),(0,350),(0,605),(95,700),(605,700),(700,605),(700,95),(605,0)],box(205,400,290,115)],
}
# Use a single winding convention independent of how the polygon was authored.
def contour(pen, points, counter=False):
    area=sum(x*y2-x2*y for (x,y),(x2,y2) in zip(points, points[1:]+points[:1]))
    if (area > 0) != counter:
        points=list(reversed(points))
    pen.moveTo(points[0])
    for p in points[1:]: pen.lineTo(p)
    pen.closePath()

cmap=font.getBestCmap()
for char, contours in shapes.items():
    pen=TTGlyphPen(None)
    for i, points in enumerate(contours):
        contour(pen,[(x+25,round(y*720/700)) for x,y in points],counter=i>0)
    glyph=pen.glyph()
    name=cmap[ord(char)]
    font['glyf'][name]=glyph
    glyph.recalcBounds(font['glyf'])
    font['hmtx'][name]=(max(x for points in contours for x,y in points)+75,25)
    # Lowercase source strings have matching block glyphs even without CSS.
    if char.isalpha():
        lower=cmap.get(ord(char.lower()))
        if lower:
            font['glyf'][lower]=glyph
            font['hmtx'][lower]=font['hmtx'][name]

for nid, value in {1:'QuickFlow Block',2:'Black',3:'QuickFlowBlock-Black-1.0',4:'QuickFlow Block Black',6:'QuickFlowBlock-Black',16:'QuickFlow Block',17:'Black'}.items():
    font['name'].removeNames(nameID=nid)
    font['name'].setName(value,nid,3,1,0x409)
font['OS/2'].usWeightClass=900
font.save(ROOT/'public/fonts/quickflow-block.ttf')
widths={chr(code):round(font['hmtx'][name][0]/1000,5) for code,name in cmap.items()}
(ROOT/'src/style2/block-widths.json').write_text(json.dumps(widths,ensure_ascii=False,sort_keys=True)+'\n',encoding='utf-8')
print('Built QuickFlow Block and matching advance widths.')
