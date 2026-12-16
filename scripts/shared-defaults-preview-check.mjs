import {chromium} from 'playwright-core';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.QUICKFLOW_CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const evidence={composition:'QuickFlowDefaults',entry:'src/index.tsx -> src/style2/DefaultsExample.tsx -> src/style2/index.ts',method:'Bounded live Studio DOM/geometry checks; no capture or media export; subjective visual quality not assessed',states:[]};
try {
 const page=await browser.newPage({viewport:{width:1280,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:3000/QuickFlowDefaults',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 for(const [label,frame] of [['Diagram and packet',60],['Continuous close-up',84],['Text-heavy evidence',120],['Takeaways',175]]){
  await page.evaluate(f=>window.remotion_setFrame(f,'QuickFlowDefaults',0),frame);
  await page.waitForFunction(f=>document.querySelector('[data-testid="quickflow-defaults"]')?.getAttribute('data-frame')===String(f),frame);
  const state=await page.locator('[data-testid="quickflow-defaults"]').evaluate(svg=>{
   const get=id=>svg.querySelector(`[data-testid="${id}"]`),canvas=svg.getBoundingClientRect();
   const outside=[...svg.querySelectorAll('text')].filter(e=>{if(!e.textContent.trim())return false;const b=e.getBoundingClientRect();return b.width&& (b.left<canvas.left-1||b.right>canvas.right+1||b.top<canvas.top-1||b.bottom>canvas.bottom+1);}).map(e=>e.textContent);
   const treatments=['example-source','example-gate','example-service'].filter(id=>get(id)).map(id=>({id,treatment:get(id).getAttribute('data-treatment')}));
   const path=get('example-incoming'),relative=(e,p)=>new DOMPoint(p.x,p.y).matrixTransform(e.getScreenCTM()).matrixTransform(svg.getScreenCTM().inverse());
   let routeGap=null;
   if(path){const a=relative(path,path.getPointAtLength(0)),b=relative(path,path.getPointAtLength(path.getTotalLength()));const port=(node,id)=>{const p=get(node).querySelector(`[data-port="${id}"]`);return relative(p,{x:Number(p.getAttribute('data-x')),y:Number(p.getAttribute('data-y'))});};const from=port('example-source','out'),to=port('example-gate','in');routeGap=Math.max(Math.hypot(a.x-from.x,a.y-from.y),Math.hypot(b.x-to.x,b.y-to.y));}
   const cardOverflow=[];
   for(const card of svg.querySelectorAll('[data-card-material]')){
    const face=card.querySelector('[data-card-face]')??card.querySelector('rect'),b=face.getBoundingClientRect();
    for(const text of card.querySelectorAll('text')){if(!text.textContent.trim())continue;const a=text.getBoundingClientRect();if(a.left<b.left-1||a.right>b.right+1||a.top<b.top-1||a.bottom>b.bottom+1)cardOverflow.push(text.textContent);}
   }
   return {dna:svg.getAttribute('data-dna'),kind:svg.getAttribute('data-scene-kind'),treatments,plainLabels:svg.querySelectorAll('[data-label-style="plain"]').length,labelPlates:svg.querySelectorAll('[data-label-plate]').length,leaders:svg.querySelectorAll('[data-owner-leader]').length,ambient:!!svg.querySelector('[data-scene-ambient]'),routeGap,routeWidth:path?getComputedStyle(path).strokeWidth:null,pulse:!!get('example-request-leading-pulse'),packetCount:svg.querySelectorAll('[data-testid="packet-R"]').length,cards:svg.querySelectorAll('[data-card-material="dark-glass"]').length,cardOverflow,outside,continuity:svg.querySelector('[data-view="continuous"]')?.getAttribute('transform')??null,iconPanels:svg.querySelectorAll('[data-object-kind]').length,episodeMarkup:svg.innerHTML.includes('qf2'),finite:!svg.innerHTML.includes('NaN')};
  });
  assert.equal(state.dna,'quickflow-product-flow-2026-12');assert.equal(state.ambient,true);assert.equal(state.finite,true);assert.deepEqual(state.outside,[]);assert.deepEqual(state.cardOverflow,[]);assert.equal(state.episodeMarkup,false);assert.equal(state.labelPlates,0);assert.equal(state.leaders,0);
  if(frame<90){assert.deepEqual(state.treatments.map(n=>n.treatment),['compact','hero','compact']);assert.ok(state.routeGap<.01);assert.equal(state.routeWidth,'3px');assert.equal(state.plainLabels,3);assert.equal(state.packetCount,1);assert.equal(state.iconPanels,3);assert.equal(state.pulse,frame===60);}else assert.equal(state.cards,3);
  evidence.states.push({label,frame,timecode:`00:${(frame/30).toFixed(3).padStart(6,'0')}`,...state});
 }
 assert.deepEqual(errors,[]);evidence.status='passed';console.log(JSON.stringify(evidence,null,2));
} finally {await writeFile(new URL('../docs/shared-defaults-check.json',import.meta.url),JSON.stringify(evidence,null,2)+'\n');await browser.close();}
