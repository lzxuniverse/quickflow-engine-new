import {sceneDesign} from '../tokens';
import React from 'react';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renderToStaticMarkup} from 'react-dom/server';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {CanonicalHeadline,CanonicalTypography,canonicalHeadlineStyle,canonicalGlyphCoverage,canonicalGlyphs,measureCanonicalLine,layoutCanonicalHeadline,canonicalDisplayFont} from './index';
import {GLYPHS} from './glyphs.mjs';
import {layoutText,renderTypographySvg,TOKENS,SUPPORTED} from './typography.mjs';
import {canonicalHeadlineExamples} from './CanonicalHeadlineLab';
import {QF3_SCENES} from '../../qf3/scenes.data';
import {script as qf2Script} from '../../qf2/model';
import {SceneCanvas} from '../scene';
import {OutroThanks} from '../SceneLayouts';

test('one v1 polygon master supplies compatibility glyphs, metrics and current scene headings',()=>{
 assert.equal(SUPPORTED.length,48);
 assert.deepEqual(canonicalGlyphCoverage('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 -:./+?!'),[]);
 for(const [char,glyph] of Object.entries(GLYPHS)){
  assert.equal(canonicalGlyphs[char].width,glyph.width*10);
  assert.equal(canonicalGlyphs[char].provenance,'package-reconstructed');
  for(const [x,y] of glyph.contours.flat())assert.ok(canonicalGlyphs[char].path.includes(`${x*10} ${y*10}`));
 }
 const line=measureCanonicalLine('LZX - QUICKFLOW');
 assert.equal(line.width,layoutText('LZX - QUICKFLOW').width*10);
 for(const heading of [...Object.values(QF3_SCENES).map(s=>s.heading),...qf2Script.segments.map(b=>b.heading)]){
  assert.deepEqual(canonicalGlyphCoverage(heading),[],heading);
  const fit=layoutCanonicalHeadline({text:heading,fontSize:sceneDesign.headlineSize,fit:'fixed',maxWidth:1760,maxHeight:140,align:'left'});
  assert.equal(fit.capHeight,sceneDesign.headlineSize);assert.ok(fit.width<=1760.000001&&fit.height<=140.000001);

 }
 assert.throws(()=>measureCanonicalLine('HELLO 🚀'),/Unsupported CanonicalHeadline character.*U\+1F680/);
});

test('legacy safe-zone fitting derives uniform dimensions and centering from package layout',()=>{
 for(const lines of canonicalHeadlineExamples){
  const a=layoutCanonicalHeadline({lines,maxWidth:1760,maxHeight:360,fontSize:120});
  assert.deepEqual(a,layoutCanonicalHeadline({lines,maxWidth:1760,maxHeight:360,fontSize:120}));
  assert.ok(a.width<=1760.000001&&a.height<=360.000001);
  assert.equal(a.lines.length,2);
  assert.equal(a.lines[1].y-a.lines[0].y,TOKENS.lineAdvance*10);
  for(const line of a.lines)assert.equal(line.x+line.width/2,a.unitWidth/2);
 }
 const small=layoutCanonicalHeadline({text:'HOW API GATEWAYS WORK',maxWidth:1700,maxHeight:350,fontSize:120});
 const large=layoutCanonicalHeadline({text:'HOW API GATEWAYS WORK',maxWidth:3400,maxHeight:700,fontSize:240});
 assert.equal(large.capHeight,small.capHeight*2);assert.equal(large.width,small.width*2);assert.equal(large.height,small.height*2);
 const wrap=layoutCanonicalHeadline({text:'HOW DOES AN AI APPLICATION USE TOOLS TO VERIFY REAL WORLD FACTS',fontSize:54,fit:'fixed',maxWidth:1760,maxHeight:140,align:'left'});
 assert.equal(wrap.capHeight,54);assert.equal(wrap.lines.length,2);
 assert.ok(wrap.lines.every(line=>line.text.split(' ').length>=2));
 assert.throws(()=>layoutCanonicalHeadline({text:'A',lines:['A']}),/text OR lines/);
 assert.throws(()=>layoutCanonicalHeadline({text:'A',maxWidth:0}),/positive finite/);
 assert.throws(()=>layoutCanonicalHeadline({lines:['A','B'],maxLines:1}),/line count/);
 assert.throws(()=>layoutCanonicalHeadline({text:'HOW API GATEWAYS WORK',fontSize:120,fit:'fixed',maxWidth:100,maxHeight:100}),/fixed size does not fit/);
});

test('inline metallic renderer isolates resources and keeps wrapper animation deterministic',()=>{
 const html=renderToStaticMarkup(<svg><CanonicalHeadline lines={['CONNECT CURSOR','TO CLOUD MCP']}/><CanonicalHeadline text="ZERO TRUST"/></svg>);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
 const references=[...html.matchAll(/url\(#([^\)]+)/g)].map(m=>m[1]);for(const ref of references)assert.ok(ids.includes(ref),ref);
 assert.equal((html.match(/data-canonical-typography="1.0.0"/g)??[]).length,2);
 assert.equal((html.match(/gradientUnits="userSpaceOnUse"/g)??[]).length,9);
 assert.match(html,/fill-rule="evenodd"/);
 for(const color of TOKENS.gradient)assert.ok(html.includes(color));
 assert.ok(!html.includes('<image')&&!html.includes('@font-face')&&!html.includes('feGaussianBlur'));
 const before=renderToStaticMarkup(<svg><CanonicalHeadline text="API GATEWAY" animation={{frame:0,from:10}}/></svg>);
 const after=renderToStaticMarkup(<svg><CanonicalHeadline text="API GATEWAY" animation={{frame:40,from:10}}/></svg>);
 assert.match(before,/opacity="0"/);assert.match(after,/opacity="1"/);
 const resting=renderToStaticMarkup(<svg><CanonicalHeadline text="API GATEWAY"/></svg>);
 assert.equal(after,resting);
 assert.equal(resting,renderToStaticMarkup(<svg><CanonicalHeadline text="API GATEWAY"/></svg>));
 assert.throws(()=>renderToStaticMarkup(<svg><CanonicalHeadline text="API" animation={{frame:0,from:0,duration:0}}/></svg>),/Invalid CanonicalHeadline animation/);
});

test('unsupported display labels fall back whole, while strict display use fails explicitly',()=>{
 for(const text of ['TOOLS & RESULTS','room_402=available','Xin chào','LIKE • SUBSCRIBE • SHARE']){
  const html=renderToStaticMarkup(<svg><CanonicalHeadline text={text} fontSize={32} maxWidth={1760} maxHeight={140}/></svg>);
  assert.match(html,/data-canonical-fallback="unsupported-glyph"/);
  assert.match(html,/data-readable-headline/);
  assert.ok(!html.includes('data-canonical-typography'));
  assert.throws(()=>renderToStaticMarkup(<svg><CanonicalHeadline text={text} fallback="error"/></svg>),/Unsupported canonical display glyphs/);
 }
 assert.throws(()=>renderToStaticMarkup(<svg><CanonicalTypography text="ABC @" width={900}/></svg>),/Unsupported QuickFlow Display character/);
 assert.throws(()=>renderToStaticMarkup(<svg><CanonicalTypography text="ABC" width={0}/></svg>),/dimensions/);
});

test('all treatments fit material bounds with source spacing and package geometry',()=>{
 assert.equal(canonicalHeadlineStyle.tracking,TOKENS.tracking*10);
 assert.equal(canonicalHeadlineStyle.depthX,TOKENS.depthX*10);
 for(const char of SUPPORTED.filter(c=>c!==' ')){
  const glyph=GLYPHS[char],ys=glyph.contours.flat().map(p=>p[1]),xs=glyph.contours.flat().map(p=>p[0]);
  assert.ok(Math.min(...xs)-TOKENS.bevelWidth/2>=-TOKENS.padding);
  assert.ok(Math.max(...xs)+TOKENS.depthX+TOKENS.bevelWidth/2<=glyph.width+TOKENS.padding);
  assert.ok(Math.min(...ys)-TOKENS.bevelWidth/2>=-TOKENS.padding);
  assert.ok(Math.max(...ys)+TOKENS.depthY+TOKENS.bevelWidth/2<=layoutText(char).height+TOKENS.padding);
 }
 for(const treatment of ['metallic','flat','mono'] as const){
  assert.equal(renderTypographySvg('TOOL RESULTS',{treatment}),renderTypographySvg('TOOL RESULTS',{treatment}));
  const html=renderToStaticMarkup(<svg><CanonicalTypography text="TOOL RESULTS" width={900} treatment={treatment}/></svg>);
  assert.ok(html.includes(`data-treatment="${treatment}"`));
 }
});

test('active shared scene and closing consumers use v1 while approved channel artwork stays intact',()=>{
 const html=renderToStaticMarkup(<SceneCanvas id="type-test" frame={300} scene="test" heading="TOOL RESULTS" soundEnabled={false}><OutroThanks/></SceneCanvas>);
 assert.match(html,/data-canonical-typography="1.0.0"/);
 assert.match(html,/data-treatment="flat"/);assert.match(html,/data-treatment="metallic"/);
 assert.match(html,/data-channel-name="owner-artwork"/);
 const bytes=readFileSync('public/images/LZX - Quickflow metallic techno lettering.png');
 assert.equal(createHash('sha256').update(bytes).digest('hex'),'162c95d566ef231f2c7cc8d5d0ef15102c39d1241239d47f5941b5346614e3b4');
 assert.ok(existsSync(`public/${canonicalDisplayFont.source}`));
 const font=readFileSync(`public/${canonicalDisplayFont.source}`);
 assert.equal(font.readUInt32BE(0),0x00010000);
 const tables=new Map<string,number>();
 for(let i=0;i<font.readUInt16BE(4);i++){const record=12+i*16;tables.set(font.toString('ascii',record,record+4),font.readUInt32BE(record+8));}
 for(const table of ['cmap','glyf','head','name','maxp','GPOS'])assert.ok(tables.has(table));
 const cmap=tables.get('cmap')!;let format4=0;
 for(let i=0;i<font.readUInt16BE(cmap+2);i++){
  const offset=cmap+font.readUInt32BE(cmap+4+i*8+4);
  if(font.readUInt16BE(offset)===4){format4=offset;break;}
 }
 assert.ok(format4);
 const count=font.readUInt16BE(format4+6)/2,end=format4+14,start=end+count*2+2,delta=start+count*2,range=delta+count*2;
 const glyphId=(char:string)=>{
  const code=char.codePointAt(0)!;
  for(let i=0;i<count;i++)if(code>=font.readUInt16BE(start+i*2)&&code<=font.readUInt16BE(end+i*2)){
   const d=font.readInt16BE(delta+i*2),r=font.readUInt16BE(range+i*2);
   const g=r?font.readUInt16BE(range+i*2+r+(code-font.readUInt16BE(start+i*2))*2):code;
   return g?(g+d)&0xffff:0;
  }
  return 0;
 };
 for(const char of SUPPORTED)assert.notEqual(glyphId(char),0,char);
 assert.equal(glyphId('@'),0);
});


test('scene titles with technical symbols keep the same canonical font, color treatment and size',()=>{
 for(const heading of ['DEFINITION ≠ RESULT','CHECK ≠ RESERVATION','TOOLS/LIST','AI APPLICATION / HOST','TOOL_NAME','DISCOVER → CALL, THEN RETURN']){
  const html=renderToStaticMarkup(<SceneCanvas id="uniform-heading" scene="test" heading={heading} frame={300} soundEnabled={false}>{null}</SceneCanvas>);
  assert.match(html,/data-canonical-cap-height="40"/);
  assert.match(html,/data-canonical-typography="1.0.0" data-treatment="flat"/);
  assert.ok(!html.includes('data-canonical-fallback'));
  assert.ok(!html.includes('data-readable-headline='));
  for(const color of TOKENS.gradient)assert.ok(html.includes(color));
 }
 assert.throws(()=>renderToStaticMarkup(<SceneCanvas id="missing-symbol" scene="test" heading="UNKNOWN @ SYMBOL" frame={300} soundEnabled={false}>{null}</SceneCanvas>),/Unsupported canonical display glyphs/);
});
