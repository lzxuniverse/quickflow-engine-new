import {chromium} from 'playwright-core';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const timeline=JSON.parse(await readFile(new URL('./timeline.generated.json',import.meta.url),'utf8'));
const comparison=timeline.segments.find(s=>s.id==='compare-b');
const decision=comparison.from+comparison.cues.mismatch;
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const evidence={composition:'qf2',method:'Scoped live Studio DOM checks for QF2-01/02, including reverse seek; no capture or media export',states:[]};
try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:3000/qf2',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 await page.getByLabel('Ngôn ngữ phụ đề xem trước').selectOption('en');
 for(const frame of [11074,11577,11910,decision-1,decision,12038,11577,11074,16618]){
  await page.evaluate(f=>window.remotion_setFrame(f,'qf2',0),frame);
  await page.waitForFunction(f=>document.querySelector('[data-testid=qf2-diagram]')?.getAttribute('data-frame')===String(f),frame);
  const state=await page.evaluate(()=>{
   const svg=document.querySelector('[data-testid=qf2-diagram]'),row=svg.querySelector('[data-testid=compare-B]');
   return {beat:svg.querySelector('[data-beat]')?.getAttribute('data-beat'),marks:row?.querySelectorAll('[data-difference-mark]').length,active:row?.getAttribute('data-active'),rejected:row?.textContent.includes('Reject'),caption:document.querySelector('[data-testid=studio-review-caption-text]')?.textContent};
  });
  if(frame===16618){assert.match(state.caption,/HMAC has no memory/);assert.ok(!state.caption.includes('H M A C'));}
  else if(state.beat==='compare-a'){assert.equal(state.marks,0);assert.equal(state.active,'false');assert.equal(state.rejected,false);}
  else{assert.equal(state.beat,'compare-b');assert.equal(state.marks,2);assert.equal(state.active,'true');assert.equal(state.rejected,frame>=decision);}
  evidence.states.push({frame,...state});
 }
 assert.deepEqual(errors,[]);evidence.status='passed';evidence.existingRejectFrame=decision;
 await writeFile(new URL('../../docs/qf2/qc-corrections-check.json',import.meta.url),JSON.stringify(evidence,null,2)+'\n');
 console.log(JSON.stringify(evidence,null,2));
}finally{await browser.close();}
