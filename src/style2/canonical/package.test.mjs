import test from 'node:test';
import assert from 'node:assert/strict';
import {layoutText,renderTypographySvg,typographyDataUri,normalizeText,SUPPORTED,TOKENS} from './typography.mjs';
import {GLYPHS} from './glyphs.mjs';
import {SPACING,pairAdvance,inkProfile} from './spacing.mjs';
test('canonical name is exact and deterministic',()=>{
 const t='LZX - QUICKFLOW';
 assert.equal(layoutText(t).lines[0].glyphs.map(g=>g.char).join(''),'LZX-QUICKFLOW');
 assert.equal(renderTypographySvg(t),renderTypographySvg(t));
 assert.ok(typographyDataUri(t).startsWith('data:image/svg+xml;charset=utf-8,'));
});
test('all 48 glyphs and three treatments',()=>{
 assert.equal(SUPPORTED.length,48);
 for(const c of SUPPORTED.filter(c=>c!==' ')) for(const treatment of ['metallic','flat','mono']) assert.match(renderTypographySvg(c,{treatment}),/<path/);
});
test('each line independently centered',()=>{
 const {lines,width}=layoutText('CONNECT CURSOR\nTO CLOUD MCP');
 for(const l of lines)assert.equal(l.x+l.width/2,width/2);
});
test('fixed brand colors and safe failures',()=>{
 const svg=renderTypographySvg('TEST');
 for(const color of TOKENS.gradient)assert.ok(svg.includes(color));
 assert.equal(normalizeText('Lzx – Quickflow'),'LZX - QUICKFLOW');
 assert.throws(()=>layoutText('ABC @'));
 assert.throws(()=>layoutText(''));
 assert.throws(()=>renderTypographySvg('TEST',{treatment:'other'}));
});

test('word boundaries remain clearly wider than the controlled letter gap',()=>{
 assert.ok(SPACING.wordSpace>=SPACING.tracking*8);
 const words='THE LIMITS OF TOOL RESULTS'.split(' ');
 const {glyphs}=layoutText(words.join(' ')).lines[0];
 let count=0;
 for(const word of words.slice(0,-1)){
  count+=word.length;
  const left=glyphs[count-1],right=glyphs[count];
  assert.ok(Math.abs(right.x-left.x-GLYPHS[left.char].width-SPACING.wordSpace)<.001);
 }
 assert.deepEqual(layoutText('THE   LIMITS'),layoutText('THE LIMITS'));
 const hyphen=layoutText('LZX - QUICKFLOW').lines[0].glyphs;
 const index=hyphen.findIndex(g=>g.char==='-');
 for(const i of [index,index+1])assert.ok(Math.abs(hyphen[i].x-hyphen[i-1].x-GLYPHS[hyphen[i-1].char].width-SPACING.hyphenSpace)<.001);
});

test('shape-aware word spacing tightens LTS without crossing the minimum ink clearance',()=>{
 const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
 assert.ok(pairAdvance('L','T')<GLYPHS.L.width+SPACING.tracking-20);
 const lts=layoutText('LTS').lines[0].glyphs;
 assert.equal(lts[1].x,pairAdvance('L','T'));
 assert.equal(lts[2].x,lts[1].x+pairAdvance('T','S'));
 for(const left of letters)for(const right of letters){
  const advance=pairAdvance(left,right),a=inkProfile(left),b=inkProfile(right);
  assert.ok(advance>=GLYPHS[left].width+SPACING.tracking-SPACING.maxTightening-.001);
  for(let y=0;y<a.length;y++)if(a[y]&&b[y])assert.ok(advance+b[y].left-a[y].right>=SPACING.tracking-.001,`${left}${right}`);
 }
 // Check triples too: tightening adjacent pairs must not collide with an earlier glyph.
 for(const first of letters)for(const middle of letters)for(const last of letters){
  const advance=pairAdvance(first,middle)+pairAdvance(middle,last),a=inkProfile(first),b=inkProfile(last);
  for(let y=0;y<a.length;y++)if(a[y]&&b[y])assert.ok(advance+b[y].left-a[y].right>=SPACING.tracking-.002,`${first}${middle}${last}`);
 }
 const paths=['metallic','flat','mono'].map(treatment=>renderTypographySvg('THE LIMITS OF TOOL RESULTS',{treatment}).match(/<path d="([^"]+)"/)[1]);
 assert.equal(new Set(paths).size,1,'All treatments must use exactly the same shaped word geometry');
});
