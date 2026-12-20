"""Canonical original polygon outlines. Coordinates are x right / y down, 100-unit cap height."""
import json
import subprocess
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
ROOT=Path(__file__).resolve().parents[2]
glyphs={}
def g(c,w,outer,*holes):
    glyphs[c]={"width":w,"contours":[[list(map(float,p.split(','))) for p in s.split()] for s in (outer,*holes)]}
# The reference features straight strokes, broad squared counters and 45-degree outer cuts.
g('A',99,'0,100 0,23 23,0 76,0 99,23 99,100 69,100 69,71 30,71 30,100','30,29 69,29 69,46 30,46')
g('B',89,'0,0 72,0 89,17 89,42 78,51 89,62 89,84 73,100 0,100','29,23 60,23 60,40 29,40','29,60 60,60 60,77 29,77')
g('C',88,'18,0 88,0 88,29 31,29 31,71 88,71 88,100 18,100 0,82 0,18')
g('D',96,'0,0 77,0 96,19 96,81 77,100 0,100','30,29 65,29 65,71 30,71')
g('E',87,'0,0 87,0 87,27 30,27 30,39 76,39 76,62 30,62 30,73 87,73 87,100 0,100')
g('F',85,'0,0 85,0 85,29 30,29 30,44 76,44 76,71 30,71 30,100 0,100')
g('G',96,'18,0 96,0 96,29 31,29 31,71 66,71 66,61 49,61 49,39 96,39 96,82 78,100 18,100 0,82 0,18')
g('H',96,'0,0 30,0 30,36 66,36 66,0 96,0 96,100 66,100 66,65 30,65 30,100 0,100')
g('I',30,'0,0 30,0 30,100 0,100')
g('J',79,'50,0 79,0 79,82 61,100 18,100 0,82 0,57 29,57 29,71 50,71')
g('K',96,'0,0 30,0 30,36 63,0 96,0 54,49 96,100 59,100 30,64 30,100 0,100')
g('L',79,'0,0 30,0 30,72 79,72 79,100 0,100')
g('M',116,'0,0 30,0 58,33 86,0 116,0 116,100 86,100 86,44 58,76 30,44 30,100 0,100')
g('N',103,'0,0 30,0 73,53 73,0 103,0 103,100 73,100 30,47 30,100 0,100')
g('O',102,'18,0 84,0 102,18 102,82 84,100 18,100 0,82 0,18','31,29 71,29 71,71 31,71')
g('P',92,'0,0 75,0 92,17 92,52 75,70 30,70 30,100 0,100','30,27 62,27 62,43 30,43')
g('Q',107,'18,0 84,0 102,18 102,82 91,93 107,113 69,113 58,100 18,100 0,82 0,18','31,29 71,29 71,71 31,71')
g('R',99,'0,0 75,0 93,18 93,50 79,64 99,100 64,100 30,62 30,100 0,100','30,26 63,26 63,42 30,42')
g('S',96,'18,0 96,0 96,27 31,27 31,39 79,39 96,55 96,82 78,100 0,100 0,73 65,73 65,61 17,61 0,45 0,18')
g('T',96,'0,0 96,0 96,29 63,29 63,100 33,100 33,29 0,29')
g('U',96,'0,0 30,0 30,71 66,71 66,0 96,0 96,82 78,100 18,100 0,82')
g('V',103,'0,0 32,0 51,64 71,0 103,0 69,100 34,100')
g('W',140,'0,0 30,0 45,62 59,13 81,13 95,62 110,0 140,0 113,100 83,100 70,62 57,100 27,100')
g('X',108,'0,0 36,0 54,28 72,0 108,0 73,50 108,100 72,100 54,72 36,100 0,100 35,50')
g('Y',104,'0,0 35,0 52,35 69,0 104,0 67,61 67,100 37,100 37,61')
g('Z',91,'0,0 91,0 91,25 40,73 91,73 91,100 0,100 0,75 51,27 0,27')
g('0',92,'17,0 75,0 92,17 92,83 75,100 17,100 0,83 0,17','29,27 63,27 63,73 29,73')
g('1',61,'0,13 22,0 43,0 43,74 61,74 61,100 0,100 0,74 15,74 15,34 0,42')
g('2',90,'16,0 74,0 90,16 90,49 74,65 28,65 28,73 90,73 90,100 0,100 0,54 16,38 62,38 62,27 0,27 0,16')
g('3',88,'0,0 72,0 88,16 88,42 77,50 88,59 88,84 72,100 0,100 0,73 59,73 59,63 21,63 21,38 59,38 59,27 0,27')
g('4',94,'0,0 28,0 28,45 58,45 58,0 87,0 87,45 94,45 94,72 87,72 87,100 58,100 58,72 0,72')
g('5',89,'0,0 89,0 89,27 29,27 29,39 73,39 89,55 89,84 73,100 0,100 0,73 60,73 60,63 0,63')
g('6',91,'17,0 91,0 91,27 29,27 29,38 74,38 91,55 91,83 74,100 17,100 0,83 0,17','29,63 62,63 62,76 29,76')
g('7',87,'0,0 87,0 87,27 47,100 14,100 54,27 0,27')
g('8',92,'17,0 75,0 92,17 92,42 82,50 92,59 92,83 75,100 17,100 0,83 0,59 10,50 0,42 0,17','29,23 63,23 63,39 29,39','29,61 63,61 63,77 29,77')
g('9',91,'17,0 74,0 91,17 91,83 74,100 0,100 0,73 62,73 62,62 17,62 0,45 0,17','29,24 62,24 62,37 29,37')
g('-',57,'0,39 57,39 57,64 0,64')
g('.',25,'0,75 25,75 25,100 0,100')
g('?',78,'14,0 64,0 78,14 78,45 51,67 27,67 27,53 50,33 50,25 0,25 0,14')
glyphs['?']['contours'].append([[27,76],[51,76],[51,100],[27,100]])
g('!',28,'0,0 28,0 25,66 3,66')
glyphs['!']['contours'].append([[2,75],[26,75],[26,100],[2,100]])
g('/',65,'40,0 65,0 25,100 0,100')
g(':',25,'0,27 25,27 25,50 0,50')
glyphs[':']['contours'].append([[0,75],[25,75],[25,100],[0,100]])
g('+',75,'25,13 50,13 50,37 75,37 75,62 50,62 50,87 25,87 25,62 0,62 0,37 25,37')

# Technical headline symbols share the same master, material and font as the letters.
g('_',88,'0,89 88,89 88,100 0,100')
g(',',26,'0,76 26,76 26,99 12,113 0,113 10,100 0,100')
g('\u2192',112,'0,39 62,39 62,14 112,50 62,86 62,61 0,61')
# One merged contour: overlapping rectangles/slash with even-odd fill would punch holes.
g('\u2260',88,'65,0 81,0 70.2,27 88,27 88,43 63.8,43 57,60 88,60 88,76 50.6,76 41,100 25,100 34.6,76 0,76 0,60 41,60 47.8,43 0,43 0,27 54.2,27')
glyphs[' ']={'width':35,'contours':[]}
# Normalize winding: outer clockwise in image coordinates, interior counters opposite.
holes={'A':{1},'B':{1,2},'D':{1},'O':{1},'P':{1},'Q':{1},'R':{1},'0':{1},'6':{1},'8':{1,2},'9':{1}}
def signed(p):return sum(x*y2-x2*y for (x,y),(x2,y2) in zip(p,p[1:]+p[:1]))
for c,glyph in glyphs.items():
    for i,p in enumerate(glyph['contours']):
        if (signed(p)>0) == (i in holes.get(c,set())):p.reverse()
# One source for SVG renderer and font.
(ROOT/'src/style2/canonical/glyphs.mjs').write_text('export const GLYPHS = '+json.dumps(glyphs,separators=(',',':'))+';\n', encoding='utf-8', newline='\n')
# Query the shared shaper instead of maintaining a second kerning algorithm in Python.
shaping = json.loads(subprocess.check_output([
    'node', '--input-type=module', '-e',
    "import {GLYPHS} from './src/style2/canonical/glyphs.mjs';"
    "import {SPACING,pairAdvance} from './src/style2/canonical/spacing.mjs';"
    "const chars=Object.keys(GLYPHS).filter(c=>c!==' ');"
    "console.log(JSON.stringify({spacing:SPACING,pairs:chars.flatMap(a=>chars.map(b=>"
    "[a,b,pairAdvance(a,b)-GLYPHS[a].width-SPACING.tracking]))}));"
], cwd=ROOT, text=True, encoding='utf-8'))
spacing = shaping['spacing']
fb=FontBuilder(1000,isTTF=True)
names={c:('space' if c==' ' else 'uni%04X'%ord(c)) for c in glyphs}
order=['.notdef']+list(names.values());fb.setupGlyphOrder(order)
def ttf(glyph):
    pen=TTGlyphPen(None)
    for p in glyph['contours']:
        pts=[(round((x+3)*7),round((100-y)*7)) for x,y in p]
        pen.moveTo(pts[0])
        for pt in pts[1:]:pen.lineTo(pt)
        pen.closePath()
    return pen.glyph()
empty={'width':60,'contours':[]}
fb.setupGlyf({'.notdef':ttf(empty),**{names[c]:ttf(v) for c,v in glyphs.items()}})
fb.setupHorizontalMetrics({'.notdef':(420,0),**{names[c]:(round((spacing['wordSpace']-spacing['tracking'] if c==' ' else v['width']+spacing['tracking'])*7),21 if v['contours'] else 0) for c,v in glyphs.items()}})
fb.setupHorizontalHeader(ascent=850,descent=-150)
fb.setupCharacterMap({ord(c):name for c,name in names.items()})
fb.setupNameTable({'familyName':'QuickFlow Display','styleName':'Regular','uniqueFontIdentifier':'QuickFlowDisplay-v1.0-heading-symbols','fullName':'QuickFlow Display Regular','psName':'QuickFlowDisplay-Regular','version':'Version 1.002'})
fb.setupOS2(sTypoAscender=850,sTypoDescender=-150,usWinAscent=850,usWinDescent=150,sCapHeight=700,usWeightClass=900)
fb.setupPost()
adjustments = [f'pos {names[a]} {names[b]} {round(value*7)};' for a,b,value in shaping['pairs'] if round(value*7)]
hyphen_adjustment = round((spacing['hyphenSpace']-spacing['wordSpace'])*7)
adjustments.extend([f'pos {names["-"]} space {hyphen_adjustment};', f'pos space {names["-"]} {hyphen_adjustment};'])
addOpenTypeFeaturesFromString(fb.font, 'languagesystem DFLT dflt; languagesystem latn dflt; feature kern {\n'+'\n'.join(adjustments)+'\n} kern;')
fb.save(ROOT/'public/fonts/QuickFlowDisplay-Regular.ttf')
print('Built',len(glyphs),'glyphs with shared optical spacing and',len(adjustments),'kerning adjustments')
