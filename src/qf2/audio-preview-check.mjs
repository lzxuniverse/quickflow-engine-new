import {chromium} from 'playwright-core';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required']});
try {
 const page=await browser.newPage();
 await page.goto('http://localhost:3000/qf2',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 await page.evaluate(()=>window.remotion_setFrame(120,'qf2',0));
 await page.waitForFunction(()=>document.querySelector('[data-testid="qf2-diagram"]')?.getAttribute('data-frame')==='120');
 const unmute=page.getByRole('button',{name:'Unmute video',exact:true});if(await unmute.count())await unmute.click();
 await page.getByRole('button',{name:'Play',exact:true}).click();
 const data=await page.evaluate(async()=>{
  const a=[...document.querySelectorAll('audio')].find(a=>a.currentSrc.includes('flow-travel.wav')&&!a.paused);if(!a)throw Error('Missing active qf2 travel audio');
  const ctx=new AudioContext();await ctx.resume();const analyser=ctx.createAnalyser();ctx.createMediaStreamSource(a.captureStream()).connect(analyser);const values=new Float32Array(analyser.fftSize);let rms=0;
  for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,30));analyser.getFloatTimeDomainData(values);rms=Math.max(rms,Math.sqrt(values.reduce((s,x)=>s+x*x,0)/values.length));}
  const voice=[...document.querySelectorAll('audio')].find(a=>a.currentSrc.includes('/audio/qf2/')&&!a.paused);
  const data={composition:'qf2',frame:Number(document.querySelector('[data-testid="qf2-diagram"]').getAttribute('data-frame')),travel:{asset:a.currentSrc.split('/').slice(-3).join('/'),volume:a.volume,loop:a.loop,muted:a.muted,playbackRate:a.playbackRate,rms},narration:voice?{asset:voice.currentSrc.split('/').slice(-3).join('/'),volume:voice.volume,muted:voice.muted}:null};await ctx.close();return data;
 });
 await page.getByRole('button',{name:'Pause',exact:true}).click();
 assert.ok(data.travel.rms>.0001);assert.equal(data.travel.loop,false);assert.equal(data.travel.muted,false);assert.ok(data.travel.volume<=.045);assert.ok(data.narration);assert.equal(data.narration.volume,1);assert.equal(data.narration.muted,false);
 console.log(JSON.stringify(data,null,2));await writeFile('docs/qf2/product-flow-audio-check.json',JSON.stringify({status:'passed',method:'Short live Studio source signal/volume check, not subjective listening',...data},null,2));
} finally {await browser.close();}
