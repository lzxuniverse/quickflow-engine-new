import {chromium} from 'playwright-core';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.QUICKFLOW_CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const evidence={composition:'QuickFlowDefaults',entry:'src/index.tsx -> src/style2/DefaultsExample.tsx -> src/style2/index.ts',method:'Live Studio DOM/geometry; no media export or subjective visual QA',states:[]};
try {
 const page=await browser.newPage({viewport:{width:1280,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:3000/QuickFlowDefaults',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 for(const frame of [60,120]){
  await page.evaluate(f=>window.remotion_setFrame(f,'QuickFlowDefaults',0),frame);
  await page.waitForFunction(f=>document.querySelector('[data-testid="quickflow-defaults"]')?.getAttribute('data-frame')===String(f),frame);
  const state=await page.locator('[data-testid="quickflow-defaults"]').evaluate(svg=>{
   const get=id=>svg.querySelector(`[data-testid="${id}"]`);
   const treatments=['example-source','example-gate','example-service'].map(id=>({id,treatment:get(id).getAttribute('data-treatment')}));
   const cards=[...svg.querySelectorAll('[data-card-material]')].map(e=>({material:e.getAttribute('data-card-material'),textFill:e.querySelector('text').getAttribute('fill')}));
   const path=get('example-incoming'),pointA=path.getPointAtLength(0),pointB=path.getPointAtLength(path.getTotalLength());
   const port=(node,id)=>{const p=get(node).querySelector(`[data-port="${id}"]`);return new DOMPoint(Number(p.getAttribute('data-x')),Number(p.getAttribute('data-y'))).matrixTransform(p.getScreenCTM()).matrixTransform(svg.getScreenCTM().inverse());};
   const from=port('example-source','out'),to=port('example-gate','in');
   return {treatments,cards,plainLabels:svg.querySelectorAll('[data-label-style="plain"]').length,pedestals:svg.querySelectorAll('[data-pedestal]').length,labelPlates:svg.querySelectorAll('[data-label-plate]').length,leaders:svg.querySelectorAll('[data-owner-leader]').length,routeWidth:getComputedStyle(path).strokeWidth,routeGap:Math.max(Math.hypot(pointA.x-from.x,pointA.y-from.y),Math.hypot(pointB.x-to.x,pointB.y-to.y)),pulse:!!svg.querySelector('[data-testid="example-request-leading-pulse"]'),packetCount:svg.querySelectorAll('[data-testid="packet-R"]').length,boundaryWidth:getComputedStyle(svg.querySelector('[data-boundary-body]')).strokeWidth,episodeMarkup:svg.innerHTML.includes('qf2'),overrideStyles:svg.querySelectorAll('style').length};
  });
  assert.deepEqual(state.treatments.map(n=>n.treatment),['compact','hero','compact']);assert.equal(state.plainLabels,3);assert.equal(state.labelPlates,0);assert.equal(state.leaders,0);assert.equal(state.overrideStyles,0);assert.equal(state.routeWidth,'2.5px');assert.equal(state.boundaryWidth,'1.25px');assert.ok(state.routeGap<.01);assert.ok(state.cards.every(c=>c.material==='dark-glass'&&c.textFill==='white'));assert.equal(state.packetCount,1);assert.equal(state.pulse,frame===60);assert.equal(state.episodeMarkup,false);
  evidence.states.push({frame,timecode:frame===60?'00:02.000':'00:04.000',...state});
 }
 assert.deepEqual(errors,[]);evidence.status='passed';console.log(JSON.stringify(evidence,null,2));
} finally {await writeFile(new URL('../docs/shared-defaults-check.json',import.meta.url),JSON.stringify(evidence,null,2)+'\n');await browser.close();}
