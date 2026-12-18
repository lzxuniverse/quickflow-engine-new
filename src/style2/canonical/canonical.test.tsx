import React from 'react';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync} from 'node:fs';
import {CanonicalHeadline,canonicalHeadlineStyle,canonicalGlyphCoverage,canonicalGlyphs,measureCanonicalLine,layoutCanonicalHeadline} from './index';
import {canonicalHeadlineExamples} from './CanonicalHeadlineLab';
import {QF3_SCENES} from '../../qf3/scenes.data';

test('canonical vector library covers English display glyphs and current production headings',()=>{
 const required='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 -:./+&?!()#';
 assert.deepEqual(canonicalGlyphCoverage(required),[]);
 for(const scene of Object.values(QF3_SCENES)){
  assert.deepEqual(canonicalGlyphCoverage(scene.heading),[],scene.heading);
  const fit=layoutCanonicalHeadline({text:scene.heading,fontSize:54,fit:'fixed',maxWidth:1760,maxHeight:140,align:'left'});
  assert.ok(fit.width<=1760.000001&&fit.height<=140.000001,scene.heading);
  assert.equal(fit.capHeight,54,`${scene.heading}: all scene headlines must have exactly one cap height`);
 }
 for(const char of 'CONNECTCURSORTOCLOUDMCP')assert.equal(canonicalGlyphs[char].provenance,'reference-reconstructed');
 assert.equal(canonicalGlyphs.A.provenance,'extrapolated');
 assert.throws(()=>measureCanonicalLine('HELLO 🚀'),/Unsupported CanonicalHeadline character.*U\+1F680/);
 assert.ok(existsSync('public/images/canonical-thumbnail.jpg'));
});
test('canonical line measurement, fit, kerning and two-line layout are deterministic and uniform',()=>{
 for(const lines of canonicalHeadlineExamples){
  const a=layoutCanonicalHeadline({lines,maxWidth:1760,maxHeight:360,fontSize:120});
  assert.deepEqual(a,layoutCanonicalHeadline({lines,maxWidth:1760,maxHeight:360,fontSize:120}));
  assert.ok(a.width<=1760.000001&&a.height<=360.000001);
  assert.equal(a.lines.length,2);assert.equal(a.lines[1].y-a.lines[0].y,1000+canonicalHeadlineStyle.lineGap);
  for(const line of a.lines){assert.ok(line.x>=canonicalHeadlineStyle.bounds.left);assert.ok(line.x+line.width<=a.unitWidth-canonicalHeadlineStyle.bounds.right+.00001);}
 }
 const small=layoutCanonicalHeadline({text:'HOW API GATEWAYS WORK',maxWidth:1700,maxHeight:350,fontSize:120});
 const large=layoutCanonicalHeadline({text:'HOW API GATEWAYS WORK',maxWidth:3400,maxHeight:700,fontSize:240});
 assert.equal(large.capHeight,small.capHeight*2);assert.equal(large.width,small.width*2);assert.equal(large.height,small.height*2);
 const wrap=layoutCanonicalHeadline({text:'HOW AI AGENTS REALLY WORK',maxWidth:900,maxHeight:500,fontSize:120});
 assert.equal(wrap.lines.length,2);
 assert.throws(()=>layoutCanonicalHeadline({text:'A',lines:['A']}),/text OR lines/);
 assert.throws(()=>layoutCanonicalHeadline({text:'A',maxWidth:0}),/positive finite/);
 assert.throws(()=>layoutCanonicalHeadline({lines:['A','B'],maxLines:1}),/line count/);
});
test('canonical vector rendering has unique resources, whole-line gradients and bounded material layers',()=>{
 const html=renderToStaticMarkup(<svg><CanonicalHeadline lines={['CONNECT CURSOR','TO CLOUD MCP']}/><CanonicalHeadline text="ZERO TRUST"/></svg>);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
 const references=[...html.matchAll(/(?:href="#|url\(#)([^"\)]+)/g)].map(m=>m[1]);for(const ref of references)assert.ok(ids.includes(ref),ref);
 assert.equal((html.match(/<rect data-canonical-layer="face"/g)??[]).length,3);
 assert.match(html,/clipPathUnits="userSpaceOnUse" clip-rule="evenodd"/);
 assert.ok(!/<clipPath[^>]+><use/.test(html),'Chromium clip paths must contain actual outline geometry, not a group reference');
 assert.equal((html.match(/gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="[0-9.]+" y2="0"/g)??[]).length,3);
 for(const color of ['#D946EF','#7563FF','#22D3EE'])assert.ok(html.includes(color));
 for(const layer of ['contact-shadow','extrusion','lower-surface','surface-lighting','lower-bevel','upper-bevel','specular'])assert.ok(html.includes(`data-canonical-layer="${layer}"`));
 assert.ok(!html.includes('<text')&&!html.includes('<image')&&!html.includes('@font-face')&&!html.includes('feSpecularLighting'));
 const before=renderToStaticMarkup(<svg><CanonicalHeadline text="API GATEWAY" animation={{frame:0,from:10}}/></svg>);
 const after=renderToStaticMarkup(<svg><CanonicalHeadline text="API GATEWAY" animation={{frame:40,from:10}}/></svg>);
 assert.match(before,/opacity="0"/);assert.match(after,/opacity="1"/);
 const staticHtml=renderToStaticMarkup(<svg><CanonicalHeadline text="API GATEWAY"/></svg>);
 assert.equal(after,staticHtml,'animation at rest must have exactly the canonical static appearance');
 assert.equal(staticHtml,renderToStaticMarkup(<svg><CanonicalHeadline text="API GATEWAY"/></svg>));
 assert.throws(()=>renderToStaticMarkup(<svg><CanonicalHeadline text="API" animation={{frame:0,from:0,duration:0}}/></svg>),/Invalid CanonicalHeadline animation/);

});

test('canonical spacing clears extrusion and contours keep consistent raster winding',()=>{
 const examples=['CONFIDENT ANSWER. NO LIVE CHECK.','AVAILABLE: FALSE','ANSWER WITH EVIDENCE','REQUEST ID: 2','CONFIRM THE DATES','INPUT SCHEMA','MODEL CONTEXT PROTOCOL'];
 for(const text of examples){
  const line=measureCanonicalLine(text);
  for(let i=1;i<line.glyphs.length;i++){
   const previous=line.glyphs[i-1],current=line.glyphs[i];
   const clearance=current.x-previous.x-canonicalGlyphs[previous.char].width-canonicalHeadlineStyle.depthX;
   assert.ok(clearance>=188,`${text}: glyphs must retain space after extrusion`);
  }
 }
 assert.ok(canonicalHeadlineStyle.wordSpace>=canonicalHeadlineStyle.tracking*3);
 for(const [char,glyph]of Object.entries(canonicalGlyphs))for(const contour of glyph.path.split('Z').filter(Boolean)){
  const numbers=contour.match(/-?\d+(?:\.\d+)?/g)!.map(Number),points=Array.from({length:numbers.length/2},(_,i)=>[numbers[i*2],numbers[i*2+1]]);
  const area=points.reduce((sum,[x,y],i)=>{const [nx,ny]=points[(i+1)%points.length];return sum+x*ny-nx*y;},0);
  assert.ok(area>0,`${char}: mixed winding can fill counters in Chromium's layered clip/mask composition`);
 }
});

test('fixed-size scene headlines wrap balanced phrases without shrinking or one-word orphans',()=>{
 const fit=layoutCanonicalHeadline({text:'HOW DOES A REAL RESULT REACH AI?',fontSize:54,fit:'fixed',maxWidth:1760,maxHeight:140,align:'left'});
 assert.equal(fit.capHeight,54);assert.equal(fit.lines.length,2);
 assert.ok(fit.lines.every(line=>line.text.split(' ').length>=2));
 assert.ok(Math.min(...fit.lines.map(l=>l.width))/Math.max(...fit.lines.map(l=>l.width))>.6);
 assert.throws(()=>layoutCanonicalHeadline({text:'HOW API GATEWAYS WORK',fontSize:120,fit:'fixed',maxWidth:100,maxHeight:100}),/fixed size does not fit/);
});
