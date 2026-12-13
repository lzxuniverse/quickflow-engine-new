// Scoped source-state and live media-clock checks. No media export or screenshots.
import {chromium} from 'playwright-core';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const read=async p=>JSON.parse(await readFile(new URL(p,import.meta.url),'utf8'));
const timeline=await read('../src/qf2/timeline.generated.json');
const script=await read('../src/qf2/script.json');
const evidence={composition:'qf2',method:'live Studio DOM state and media-clock measurements; no direct listening',exports:false,
  sourceHashes:{},fps:timeline.fps,events:[],playback:[],joins:[],errors:[],failures:[]};
for(const file of ['src/qf2/Qf2.tsx','src/qf2/model.ts','src/qf2/script.json','src/qf2/timeline.generated.json'])
 evidence.sourceHashes[file]=createHash('sha256').update(await readFile(new URL('../'+file,import.meta.url))).digest('hex');
const browser=await chromium.launch({executablePath:process.env.QUICKFLOW_CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 page.on('pageerror',e=>evidence.errors.push(e.message));
 await page.goto('http://localhost:3000/qf2',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 const seek=async frame=>{
  await page.evaluate(f=>window.remotion_setFrame(f,'qf2',0),frame);
  await page.waitForFunction(f=>document.querySelector('[data-testid=qf2-diagram]')?.getAttribute('data-frame')===String(f),frame);
 };
 const snapshot=()=>page.getByTestId('qf2-diagram').evaluate(svg=>({
  beat:svg.querySelector('[data-beat]')?.getAttribute('data-beat'),
  a:svg.querySelector('[data-layout]')?.getAttribute('data-a-outcome'),b:svg.querySelector('[data-layout]')?.getAttribute('data-b-outcome'),
  packets:[...svg.querySelectorAll('[data-testid^="packet-"]')].map(e=>({id:e.getAttribute('data-testid'),x:+e.getAttribute('data-x'),y:+e.getAttribute('data-y')})),
  nodes:[...svg.querySelectorAll('[data-state]')].map(e=>({id:e.getAttribute('data-testid'),state:e.getAttribute('data-state')})),
  text:svg.textContent,nonFinite:[...svg.querySelectorAll('[data-x],[data-y]')].some(e=>['data-x','data-y'].some(k=>e.hasAttribute(k)&&!Number.isFinite(+e.getAttribute(k))))
 }));
 const unmute=page.getByRole('button',{name:'Unmute video',exact:true});if(await unmute.count())await unmute.click();
 for(let i=0;i<timeline.segments.length;i++){
  const s=timeline.segments[i],content=script.segments[i];
  for(const c of content.cues){
   const frame=s.from+s.cues[c.name];await seek(frame-1);const before=await snapshot();await seek(frame);const at=await snapshot();await seek(frame+1);const after=await snapshot();
   if(at.beat!==s.id||at.nonFinite)evidence.failures.push({id:s.id,cue:c.name,reason:'wrong beat or non-finite positions'});
   if(['compare-a','compare-b','failure-detail','missing-and-debug'].includes(s.id)&&['match','mismatch'].includes(c.name)){
    const key=c.name==='match'?'a':'b',expected=c.name==='match'?'verified':'rejected';
    if(before[key]!=='pending'||at[key]!==expected)evidence.failures.push({id:s.id,cue:c.name,reason:'decision state not switching on declared frame'});
   }
   await seek(timeline.durationInFrames-1);await seek(frame);const restored=await snapshot();
   if(JSON.stringify(at)!==JSON.stringify(restored))evidence.failures.push({id:s.id,cue:c.name,reason:'reverse seek state differs'});
   evidence.events.push({id:s.id,cue:c.name,phrase:c.phrase,frame,before,at,after,reverseSeekStable:JSON.stringify(at)===JSON.stringify(restored)});
  }
  for(const [position,seconds] of [['start',0.3],['middle',s.audioDurationSeconds/2],['end',s.audioDurationSeconds-0.9]]){
   await seek(s.audioFrom+Math.round(seconds*30));
   await page.getByRole('button',{name:'Play',exact:true}).click();await page.waitForTimeout(350);
   const samples=await page.evaluate(async({asset,audioFrom})=>{
    const result=[];
    for(let k=0;k<5;k++){
     const a=[...document.querySelectorAll('audio')].find(a=>a.currentSrc.endsWith(asset));
     const frame=+document.querySelector('[data-testid=qf2-diagram]').getAttribute('data-frame');
     result.push(a?{frame,time:a.currentTime,error:a.currentTime-(frame-audioFrom)/30,paused:a.paused,muted:a.muted,rate:a.playbackRate,volume:a.volume}:{frame,missing:true});
     await new Promise(r=>setTimeout(r,40));
    }return result;
   },s);
   await page.getByRole('button',{name:'Pause',exact:true}).click();
   const passed=samples.every(x=>!x.missing&&!x.paused&&!x.muted&&x.rate===1&&x.volume===1&&Math.abs(x.error)<=0.1);
   evidence.playback.push({id:s.id,position,samples,passed});
   if(!passed)evidence.failures.push({id:s.id,position,reason:'media-clock or playback failure'});
  }
  if(i+1<timeline.segments.length){
   const next=timeline.segments[i+1];await seek(s.from+s.durationInFrames-1);const before=await snapshot();await seek(next.from);const after=await snapshot();
   const audioEnd=s.audioFrom+Math.ceil(s.audioDurationSeconds*30),passed=audioEnd<=next.audioFrom&&before.beat===s.id&&after.beat===next.id;
   evidence.joins.push({from:s.id,to:next.id,audioEnd,nextAudioFrom:next.audioFrom,gapFrames:next.audioFrom-audioEnd,passed});
   if(!passed)evidence.failures.push({id:s.id,reason:'join failure'});
  }
  evidence.status=evidence.failures.length?'FAIL':'IN_PROGRESS';
  await writeFile(new URL('../docs/qf2/sync-studio-evidence.json',import.meta.url),JSON.stringify(evidence,null,2)+'\n');
  console.log(s.id,'events',content.cues.length,'playback',evidence.playback.slice(-3).every(x=>x.passed)?'PASS':'FAIL');
 }
 evidence.status=evidence.failures.length||evidence.errors.length?'FAIL':'PASS: declared cue states and sampled playback; combine with independent final-audio evidence';
}finally{
 await writeFile(new URL('../docs/qf2/sync-studio-evidence.json',import.meta.url),JSON.stringify(evidence,null,2)+'\n');await browser.close();
}
console.log(evidence.status,'failures',JSON.stringify(evidence.failures));
if(evidence.failures.length||evidence.errors.length)process.exitCode=1;
