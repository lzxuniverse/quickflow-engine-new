import {chromium} from 'playwright-core';
import {mkdtemp,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const captures=await mkdtemp(join(tmpdir(),'qf2-hook-fit-'));
const evidence={composition:'qf2',method:'Two live Remotion Studio fit-size frames; no composition render/export',states:[]};
try {
 const page=await browser.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:1});
 await page.goto('http://localhost:3000/qf2',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 await page.getByRole('button',{name:'Zoom',exact:true}).click();
 const fit=page.getByText('Fit',{exact:true});
 if(!await fit.count())throw Error('Fit option unavailable: '+(await page.locator('body').innerText()).slice(-2500));
 await fit.last().click();
 for(const [label,frame] of [['Inbound',150],['Verification',843]]){
  await page.evaluate(f=>window.remotion_setFrame(f,'qf2',0),frame);
  await page.waitForFunction(f=>document.querySelector('[data-testid="qf2-diagram"]')?.getAttribute('data-frame')===String(f),frame);
  await page.waitForTimeout(100);
  const data=await page.locator('[data-testid="qf2-diagram"]').evaluate(svg=>{
   const heading=[...svg.querySelectorAll('[data-heading-line]')],canvas=svg.getBoundingClientRect();
   const marker=[...svg.querySelectorAll('[data-region="heading"] text')].find(e=>e.textContent.includes('/ 6'));
   const titles=heading.map(e=>{const b=e.getBoundingClientRect();return {text:e.textContent,left:b.left-canvas.left,top:b.top-canvas.top,width:b.width,height:b.height};});
   const packets=[...svg.querySelectorAll('[data-testid^="packet-"]')].map(e=>({id:e.getAttribute('data-testid'),x:Number(e.getAttribute('data-x')),y:Number(e.getAttribute('data-y'))}));
   const path=svg.querySelector('[data-testid="qf2-in-a"]');
   const outside=[...svg.querySelectorAll('text')].filter(e=>{if(!e.textContent.trim())return false;const b=e.getBoundingClientRect();return b.width&&(b.left<canvas.left-1||b.right>canvas.right+1||b.top<canvas.top-1||b.bottom>canvas.bottom+1);}).map(e=>e.textContent);
   return {fitWidth:canvas.width,fitHeight:canvas.height,titles,chapter:marker?.textContent,packets,objects:[...svg.querySelectorAll('[data-object-kind]')].map(e=>e.getAttribute('data-object-kind')),physicalInputs:svg.querySelectorAll('[data-testid="qf2-gate"] [data-port-housing]').length,glassLayers:svg.querySelectorAll('[data-testid="qf2-gate-artwork"] [data-object-layer]').length,routeWidth:getComputedStyle(path).strokeWidth,routeColor:getComputedStyle(path).stroke,routeOpacity:getComputedStyle(path).opacity,outside,verification:svg.querySelector('[data-layout="overview"]').getAttribute('data-a-outcome'),rejection:svg.querySelector('[data-layout="overview"]').getAttribute('data-b-outcome')};
  });
  assert.equal(data.titles.length,1);assert.deepEqual(data.outside,[]);assert.equal(data.physicalInputs,2);assert.ok(data.glassLayers>=3);assert.equal(data.packets.length,2);assert.equal(data.routeWidth,'3px');
  const path=join(captures,`${label.toLowerCase()}.png`);
  await page.locator('[data-testid="qf2-diagram"]').screenshot({path});
  evidence.states.push({label,frame,timecode:frame===150?'00:05.000':'00:28.100',...data});console.log(JSON.stringify({label,path,...data}));
 }
 await writeFile('docs/qf2/hook-correction-check.json',JSON.stringify(evidence,null,2));
}finally{await browser.close();}
