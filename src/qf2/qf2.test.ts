import {qf2SoundCues,soundCuesForBeat} from './presentation';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {beatAt,bookingDock,comparisonState,cue,nodes,outgoing,overviewState,qf2Spec,script,timeline} from './model';
import {audioConfig} from '../audio/config';
import {portPoint} from '../style2/routing';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {CompletePrompt} from '../style2/presentation';
import implementationPrompt from './implementation-prompt.json';
import captionDisplay from './caption-display.json';
import transitionConfig from '../../config/transitions.json';

test('qf2 has one official ID, six ordered chapters and a substantive measured production timeline',()=>{
  assert.match(qf2Spec.id,/^qf[1-9][0-9]*$/);assert.equal(qf2Spec.id,'qf2');
  assert.equal(qf2Spec.width,1920);assert.equal(qf2Spec.height,1080);assert.equal(qf2Spec.fps,30);
  assert.ok(qf2Spec.durationInFrames/qf2Spec.fps>=600);
  assert.deepEqual(script.chapters.map(c=>c.role),['Hook','The Real-World Setup','Follow the Flow','Under the Hood','When Things Go Wrong','Takeaways']);
  assert.equal(timeline.segments.length,script.segments.length);
  let end=0;
  for(const segment of timeline.segments){assert.equal(segment.from,end);end+=segment.durationInFrames;
    assert.equal(segment.audioFrom,segment.from+12);
    assert.ok(segment.durationInFrames-segment.audioDurationSeconds*30<29);
    assert.ok(segment.audioFrom+Math.ceil(segment.audioDurationSeconds*30)<=end);
  }
  assert.equal(end,qf2Spec.durationInFrames);
  assert.equal(beatAt(end-1).beat.id,'closing');
});

test('all fixed-voice sources exist, match the manifest and supply bounded captions/cues',()=>{
  assert.equal(timeline.voice,'en-US-GuyNeural');assert.equal(timeline.voice,audioConfig.englishVoice);
  for(const segment of timeline.segments){
    const bytes=readFileSync(new URL(`../../public/${segment.asset}`,import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),segment.sha256);
    for(const at of Object.values(segment.cues)) if(at!==undefined)assert.ok(at>=12&&at<segment.durationInFrames);
    assert.ok(timeline.captions.some(c=>c.from>=segment.audioFrom&&c.to<=segment.from+segment.durationInFrames));
  }
  for(let i=0;i<timeline.captions.length;i++){
    const c=timeline.captions[i];assert.ok(c.from<c.to&&c.to<=qf2Spec.durationInFrames);assert.ok(c.text.length<=68);
    if(i)assert.ok(c.from>=timeline.captions[i-1].to);
  }
});

test('receiver decisions follow the spoken comparison and precede packet movement',()=>{
  for(const [id,name,key,result] of [['compare-a','match','a','verified'],['compare-b','mismatch','b','rejected']] as const){
    const timing=timeline.segments.find(s=>s.id===id)!,beat=script.segments.find(b=>b.id===id)!;
    assert.equal(comparisonState(beat,timing,cue(timing,name)-1)[key],'pending');
    assert.equal(comparisonState(beat,timing,cue(timing,name))[key],result);
  }
  const timing=timeline.segments.find(s=>s.id==='recap')!,beat=script.segments.find(b=>b.id==='recap')!;
  assert.ok(cue(timing,'match')<cue(timing,'move'));assert.ok(cue(timing,'mismatch')<cue(timing,'move'));
  const before=overviewState(beat,timing,cue(timing,'match')-1);assert.equal(before.aOutcome,'pending');
  assert.deepEqual(overviewState(beat,timing,timing.durationInFrames-1).a,bookingDock);
  const checksIndex=outgoing.findIndex(p=>p.x===portPoint(nodes.checks,'in').x&&p.y===portPoint(nodes.checks,'in').y);
  assert.ok(checksIndex>0&&checksIndex<outgoing.length-1,'A visits freshness/dedupe before booking validation');
  const complete=beatAt(12570);assert.equal(comparisonState(complete.beat,complete.timing,complete.local).decision,0);
  assert.deepEqual(before,overviewState(beat,timing,cue(timing,'match')-1));
});

test('only qf2 remains active for this webhook episode; prototypes stay on disk',()=>{
  const registry=readFileSync(new URL('../index.tsx',import.meta.url),'utf8');
  assert.equal((registry.match(/id="qf2"/g)??[]).length,1);
  assert.ok(!registry.includes('QuickFlowWorkflowPilot60'));assert.ok(!registry.includes('QuickFlowWebhookStyleTest'));
  assert.ok(readFileSync(new URL('../pilot/WorkflowPilot.tsx',import.meta.url),'utf8').length>0);
});

test('the complete on-screen prompt matches the description and fits the shared single card',()=>{
  const description=readFileSync(new URL('../../docs/qf2/YOUTUBE_DESCRIPTION.md',import.meta.url),'utf8').replace(/\r\n/g,'\n');
  const prompt=description.split('~~~text\n')[1].split('\n~~~')[0];
  assert.equal(implementationPrompt.prompt,prompt);
  const html=renderToStaticMarkup(React.createElement('svg',null,React.createElement(CompletePrompt,{prompt})));
  assert.equal((html.match(/data-card-material=/g)??[]).length,1);
  const lines=[...html.matchAll(/<text[^>]*>(.*?)<\/text>/g)].slice(1).map(m=>m[1].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#x27;/g,"'").replace(/&quot;/g,'"'));
  assert.equal(lines.filter(Boolean).join(' '),prompt.replace(/\s+/g,' ').trim());
});

test('mechanical source SFX stays in existing narration gaps without altering voice assets',()=>{
  const wav=readFileSync(new URL(`../../public/${transitionConfig.asset}`,import.meta.url));
  assert.equal(wav.toString('ascii',0,4),'RIFF');assert.equal(wav.readUInt32LE(24),48000);
  assert.equal(wav.readUInt32LE(40)/wav.readUInt32LE(28),0.8);
  for(let i=1;i<timeline.segments.length;i++){
    const next=timeline.segments[i],previous=timeline.segments[i-1];
    const from=next.from-transitionConfig.leadFrames;
    assert.ok(previous.audioFrom+Math.ceil(previous.audioDurationSeconds*30)<=from);
    assert.ok(from+transitionConfig.durationFrames<=next.audioFrom);
  }
  assert.ok(transitionConfig.volume<transitionConfig.chapterVolume&&transitionConfig.chapterVolume<=0.25);
});

test('standalone SRT covers the final script and timings; production picture has no narration overlay',()=>{
  const srt=readFileSync(new URL('../../docs/qf2/qf2.en.srt',import.meta.url),'utf8');
  const blocks=srt.trim().split(/\r?\n\r?\n/);
  assert.ok(blocks.length>0&&blocks.length<=timeline.captions.length);
  const ms=(stamp:string)=>{const [h,m,s,millis]=stamp.split(/[:,]/).map(Number);return ((h*60+m)*60+s)*1000+millis;};
  let lastEnd=0;const narration:string[]=[];
  blocks.forEach((block,i)=>{
    const [index,times,...lines]=block.split(/\r?\n/),[from,to]=times.split(' --> ').map(ms);
    assert.equal(Number(index),i+1);assert.ok(from>=lastEnd&&to>from&&to<=timeline.durationInFrames/30*1000);
    assert.ok(timeline.captions.some(c=>from===Math.round(c.from/30*1000)));
    assert.ok(timeline.captions.some(c=>to===Math.round(c.to/30*1000)));
    assert.ok(lines.length<=2&&lines.every(line=>line.length<=42));narration.push(lines.join(' '));lastEnd=to;
  });
  let displayedScript=script.segments.map(s=>s.narration).join(' ');
  for(const [spoken,written] of Object.entries(captionDisplay))displayedScript=displayedScript.replaceAll(spoken,written);
  assert.equal(narration.join(' '),displayedScript);
  assert.ok(!srt.includes('H M A C'),'display spelling must not leak TTS pronunciation tokens');
  const picture=readFileSync(new URL('./Qf2.tsx',import.meta.url),'utf8');
  assert.ok(!picture.includes('qf2-caption'));assert.ok(!picture.includes('timeline.captions'));
});


test('Product Flow audio follows existing qf2 movement cues without extending the timeline',()=>{
 const timing=timeline.segments.find(s=>s.id==='two-messages')!,beat=script.segments.find(s=>s.id===timing.id)!;
 const cues=soundCuesForBeat(beat,timing);assert.equal(cues.length,2);
 assert.equal(cues[0].frame,timing.from+cue(timing,'send'));
 assert.equal(cues[1].frame,timing.from+cue(timing,'send')+20);
 for(const c of cues)assert.equal(c.frame+Math.round(c.durationSeconds!*30),timing.from+cue(timing,'arrival'));
 const payoff=timeline.segments.find(s=>s.id==='hook-payoff')!;
 const forwarded=qf2SoundCues.find(c=>c.id==='hook-payoff-A-forward')!;
 assert.equal(forwarded.frame,payoff.from+cue(payoff,'move'));
 assert.ok(qf2SoundCues.every(c=>c.kind==='travel'&&Number.isFinite(c.frame)&&c.durationSeconds!>0));
 for(const timing of timeline.segments){const beat=script.segments.find(s=>s.id===timing.id)!;
  for(const c of soundCuesForBeat(beat,timing))assert.ok(c.frame+Math.round(c.durationSeconds!*30)<=timing.from+timing.durationInFrames-12);
 }
});
