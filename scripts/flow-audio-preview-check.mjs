import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required']});
try {
 const page=await browser.newPage();
 await page.goto('http://localhost:3000/QuickFlowDefaults',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 await page.evaluate(()=>window.remotion_setFrame(30,'QuickFlowDefaults',0));
 await page.waitForFunction(()=>document.querySelector('[data-testid="quickflow-defaults"]')?.getAttribute('data-frame')==='30');
 const unmute=page.getByRole('button',{name:'Unmute video',exact:true});if(await unmute.count())await unmute.click();
 await page.getByRole('button',{name:'Play',exact:true}).click();
 const data=await page.evaluate(async()=>{
  const a=[...document.querySelectorAll('audio')].find(a=>a.currentSrc.includes('flow-travel.wav'));
  if(!a)throw Error('Travel source missing');
  const context=new AudioContext();await context.resume();const analyser=context.createAnalyser();
  const source=context.createMediaStreamSource(a.captureStream());source.connect(analyser);
  const buffer=new Float32Array(analyser.fftSize);let rms=0;
  for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,30));analyser.getFloatTimeDomainData(buffer);rms=Math.max(rms,Math.sqrt(buffer.reduce((sum,x)=>sum+x*x,0)/buffer.length));}
  const data={asset:a.currentSrc.split('/').slice(-3).join('/'),rms,muted:a.muted,loop:a.loop,volume:a.volume,playbackRate:a.playbackRate,frame:Number(document.querySelector('[data-testid="quickflow-defaults"]').getAttribute('data-frame'))};await context.close();return data;
 });
 await page.getByRole('button',{name:'Pause',exact:true}).click();
 assert.ok(data.rms>.0001);assert.equal(data.muted,false);assert.equal(data.loop,false);assert.ok(data.volume<=.06);assert.ok(data.frame>30);
 console.log(JSON.stringify(data));await writeFile('docs/flow-audio-check.json',JSON.stringify({status:'passed',method:'Short live Studio audio signal check; no export or subjective listening claim',...data},null,2));
} finally {await browser.close();}
