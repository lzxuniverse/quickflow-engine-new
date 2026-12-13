// Live Studio DOM / audio-signal checks only. No screenshots or media exports.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
const timeline=JSON.parse(await readFile(new URL('../src/qf2/timeline.generated.json',import.meta.url),'utf8'));
const browser=await chromium.launch({executablePath:process.env.QUICKFLOW_CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required']});
const evidence={composition:'qf2',durationInFrames:timeline.durationInFrames,fps:30,frames:[],playback:[],errors:[],exports:false,directListening:'pending',ownerVisualReview:'pending'};
try {
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 page.on('pageerror',e=>evidence.errors.push(e.message));
 await page.goto('http://localhost:3000/qf2',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 await page.getByTestId('qf2-diagram').waitFor();
 const body=await page.locator('body').innerText();
 assert.ok(!body.includes('QuickFlowWorkflowPilot60')&&!body.includes('QuickFlowWebhookStyleTest'));
 await page.getByRole('button',{name:'Zoom',exact:true}).click();
 await page.getByText('25%',{exact:true}).last().click();
 assert.ok(Math.abs((await page.getByTestId('qf2-diagram').boundingBox()).width-480)<2);
 const seek=async frame=>{
   await page.evaluate(frame=>window.remotion_setFrame(frame,'qf2',0),frame);
   await page.waitForFunction(frame=>document.querySelector('[data-testid=qf2-diagram]')?.getAttribute('data-frame')===String(frame),frame);
   await page.waitForTimeout(60);
 };
 const at=(id,cue)=>{const s=timeline.segments.find(s=>s.id===id);return s.from+s.cues[cue];};
 const representative=process.argv.includes('--clean-captions')?[['Clean picture requested',1842],['Later narration beat',at('compare-a','match')]]:[
   ['Hook payoff',at('hook-payoff','move')+60],
   ['Incoming route',at('follow-a','send')+40],
   ['Sender signing',at('sender-signs','process')+50],
   ['Original bytes',at('original-bytes','process')+20],
   ['Signature A',at('compare-a','match')],
   ['Rejection B',at('compare-b','mismatch')],
   ['Replay',at('replay','match')],
   ['Freshness rejection',at('timestamp','mismatch')],
   ['Duplicate handling',at('duplicate','duplicate')],
   ['Final recap',at('recap','move')+90],
   ['Build It With AI',at('build-goal','process')+20],
   ['Final hold',timeline.durationInFrames-1]
 ];
 for(const [label,frame] of representative){
   await seek(frame);
   const data=await page.getByTestId('qf2-diagram').evaluate(svg=>{
     const texts=[...svg.querySelectorAll('text')].filter(e=>!e.closest('[data-testid$="-artwork"],[data-artwork-label],[data-testid^="packet-"]'));
     const canvas=svg.getBoundingClientRect(),scale=canvas.width/1920;
     const outside=texts.filter(e=>{const b=e.getBoundingClientRect();return b.left<canvas.left||b.top<canvas.top||b.right>canvas.right||b.bottom>canvas.top+914*scale;}).map(e=>e.textContent);
     const bad=[...svg.querySelectorAll('[data-x],[data-y]')].filter(e=>['data-x','data-y'].some(a=>e.hasAttribute(a)&&!Number.isFinite(Number(e.getAttribute(a))))).length;
     return {beat:svg.querySelector('[data-beat]')?.getAttribute('data-beat'),outside,bad,captionTop:document.querySelector('[data-testid=qf2-caption]')?.getBoundingClientRect().top};
   });
   assert.deepEqual(data.outside,[],label);assert.equal(data.bad,0,label);
   const expected=timeline.captions.find(c=>frame>=c.from&&frame<c.to);
   assert.equal(await page.getByTestId('qf2-caption').count(),0);
   assert.ok((await page.getByTestId('qf2-diagram').textContent()).includes('LZX — QUICKFLOW'));
   if(process.argv.includes('--clean-captions')){
     const graphic=await page.getByTestId('qf2-diagram').textContent();
     for(const labelText of frame===1842?['Start with a guest','Guest · Maya','Travel agency','Hotel PMS']:['Received','Expected','Signature verifier'])assert.ok(graphic.includes(labelText),labelText);
   }
   evidence.frames.push({label,frame,beat:data.beat,subtitleOverlay:false,sidecarText:expected?.text??null});
 }
 for(const [id,cueName,attr,outcome] of [['compare-a','match','data-a-outcome','verified'],['compare-b','mismatch','data-b-outcome','rejected']]){
   const frame=at(id,cueName);
   await seek(frame-1);assert.equal(await page.locator('[data-layout=comparison]').getAttribute(attr),'pending');
   await seek(frame);assert.equal(await page.locator('[data-layout=comparison]').getAttribute(attr),outcome);
   const stable=await page.getByTestId('qf2-diagram').textContent();
   await seek(timeline.durationInFrames-1);await seek(frame);assert.equal(await page.getByTestId('qf2-diagram').textContent(),stable);
 }
 const unmute=page.getByRole('button',{name:'Unmute video',exact:true});if(await unmute.count())await unmute.click();
 for(const [id,name] of (process.argv.includes('--clean-captions')?[['guest-books','send'],['compare-a','match']]:[['compare-a','match'],['verified-next','move']])){
   const segment=timeline.segments.find(s=>s.id===id);
   await seek(process.argv.includes('--clean-captions')&&id==='guest-books'?1842:at(id,name)-12);
   await page.getByRole('button',{name:'Play',exact:true}).click();await page.waitForTimeout(150);
   const result=await page.evaluate(async({asset,audioFrom})=>{
     const a=[...document.querySelectorAll('audio')].find(a=>a.currentSrc.endsWith(asset));if(!a)throw Error('Missing active narration');
     const ctx=new AudioContext();await ctx.resume();
     const source=ctx.createMediaStreamSource(a.captureStream()),analyser=ctx.createAnalyser(),gain=ctx.createGain();gain.gain.value=0;source.connect(analyser);analyser.connect(gain);gain.connect(ctx.destination);
     const data=new Float32Array(analyser.fftSize);let rms=0;
     for(let i=0;i<50;i++){await new Promise(r=>setTimeout(r,50));analyser.getFloatTimeDomainData(data);rms=Math.max(rms,Math.sqrt(data.reduce((s,v)=>s+v*v,0)/data.length));}
     const frame=Number(document.querySelector('[data-testid=qf2-diagram]').getAttribute('data-frame'));
     const result={asset,frame,rms,muted:a.muted,volume:a.volume,paused:a.paused,syncErrorSeconds:Math.abs(a.currentTime-(frame-audioFrom)/30),caption:document.querySelector('[data-testid=qf2-caption]')?.textContent};
     await ctx.close();return result;
   },{asset:segment.asset,audioFrom:segment.audioFrom});
   await page.getByRole('button',{name:'Pause',exact:true}).click();
   assert.ok(result.rms>0.001);assert.equal(result.muted,false);assert.equal(result.volume,1);assert.equal(result.paused,false);assert.ok(result.syncErrorSeconds<0.2);assert.ok(!result.caption);
   evidence.playback.push(result);
 }
 assert.deepEqual(evidence.errors,[]);
 evidence.status='passed';
 console.log(JSON.stringify(evidence,null,2));
} finally {
 await writeFile(new URL(process.argv.includes('--clean-captions')?'../docs/qf2/srt-preview-check.json':'../docs/qf2/studio-check.json',import.meta.url),JSON.stringify(evidence,null,2)+'\n');
 await browser.close();
}
