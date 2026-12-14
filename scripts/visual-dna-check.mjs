import {chromium} from 'playwright-core';
import {readFile,writeFile} from 'node:fs/promises';
const t=JSON.parse(await readFile('src/qf2/timeline.generated.json','utf8'));
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const results=[];
import assert from 'node:assert/strict';
try {
 const page=await browser.newPage();
 await page.goto('http://localhost:3000/qf2',{waitUntil:'networkidle',timeout:60000});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 const moments=[['two-messages','arrival',-1],['hook-payoff','mismatch',0],['hook-payoff','move',60],...t.chapters.slice(1).map(c=>[t.segments.find(s=>s.from>=c.from).id,null,100])];
 for(const [id,cue,offset] of moments){
  const s=t.segments.find(s=>s.id===id),frame=s.from+(cue?s.cues[cue]:0)+offset;
  await page.evaluate(f=>window.remotion_setFrame(f,'qf2',0),frame);
  await page.waitForFunction(f=>document.querySelector('[data-testid=qf2-diagram]')?.getAttribute('data-frame')===String(f),frame);
  const data=await page.locator('[data-testid=qf2-diagram]').evaluate(svg=>{
   const packets=[...svg.querySelectorAll('[data-testid^="packet-"]')].map(e=>e.getAttribute('data-testid'));
   const texts=[...svg.querySelectorAll('text')].filter(e=>!e.closest('[data-testid$="-artwork"]')).map(e=>({text:e.textContent,b:e.getBBox()}));
   const canvas=svg.getBoundingClientRect();
   const outside=[...svg.querySelectorAll('text')].filter(e=>{const b=e.getBoundingClientRect();return b.left<canvas.left-1||b.right>canvas.right+1||b.top<canvas.top-1||b.bottom>canvas.bottom+1;}).map(e=>e.textContent);
   return {packets,duplicates:packets.length!==new Set(packets).size,nonfinite:svg.innerHTML.includes('NaN'),textCount:texts.length,outside};
  });
  assert.equal(data.duplicates,false);assert.equal(data.nonfinite,false);assert.deepEqual(data.outside,[]);
  results.push({id,frame,timeSeconds:frame/30,...data});
 }
 console.log(JSON.stringify(results,null,2));
 await writeFile('docs/qf2/visual-dna-check.json',JSON.stringify({composition:'qf2',checks:results,visualReview:'Pending owner review; live DOM checks only, no capture or export.'},null,2));
} finally {await browser.close();}
