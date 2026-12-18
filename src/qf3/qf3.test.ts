import {templatesFor} from './template-plan';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MechanismPanel,MechanismStrip} from '../style2/MechanismPanel';
import {lessonAt,comparisonAt} from './teaching';
import {artworkAttachmentAt} from '../style2/attachments';
import {activationAmountAt} from '../style2/activity';
import {framingFor} from './framing';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {diagramForMoment,chapterPlaybackAt,replayPacketAt,diagramForScene,packetStateAt,QF3_SCENES, nodes, qf3Spec, routes, segmentAt, timeline} from './model';
import {qf3SoundCues} from './presentation';
import {CLOSING_CHAPTER_SEQUENCE,raisedCardMetrics} from '../style2';
import {routeLength} from '../style2/motion';
import {platformSideAnchor} from '../style2/IsoPlatform';
import {audioConfig} from '../audio/config';
import captionConfig from '../../config/captions.json';
import transitionConfig from '../../config/transitions.json';

test('qf3 has official ID, 10 chapters (with required closing sequence), 40 segments, >=600s timeline', () => {
  assert.match(qf3Spec.id, /^qf[1-9][0-9]*$/);
  assert.equal(qf3Spec.id, 'qf3');
  assert.equal(qf3Spec.width, 1920);
  assert.equal(qf3Spec.height, 1080);
  assert.equal(qf3Spec.fps, 30);
  assert.ok(qf3Spec.durationInFrames / qf3Spec.fps >= 600);
  assert.equal(timeline.chapters.length, 10);
  assert.equal(timeline.segments.length, 40);
  assert.deepEqual(
    timeline.chapters.slice(-2).map((c) => c.chapterId),
    [...CLOSING_CHAPTER_SEQUENCE],
  );

  let end = 0;
  for (const segment of timeline.segments) {
    assert.equal(segment.from, end);
    end += segment.durationInFrames;
    if (segment.kind === 'END_SCREEN') {
      assert.equal(segment.durationInFrames, 270);
      assert.equal(segment.audioFrom, null);
      assert.equal(segment.asset, null);
    } else if (segment.kind === 'OUTRO_THANKS') {
      assert.equal(segment.durationInFrames, 317);
      assert.equal(segment.audioFrom, segment.from);
      assert.equal(segment.asset, 'audio/engine/outro-thanks.mp3');
    } else if (segment.kind === 'QUICKFLOW_INTRO') {
      assert.equal(segment.durationInFrames, 300);
      assert.equal(segment.audioFrom, null);
      assert.equal(segment.asset, null);
    } else {
      assert.equal(segment.audioFrom, segment.from + 12);
      assert.ok(segment.audioFrom + Math.ceil(segment.audioDurationSeconds * 30) <= end);
      assert.ok(QF3_SCENES[segment.id], `Missing scene visual config for ${segment.id}`);
    }
  }
  assert.equal(end, qf3Spec.durationInFrames);
  assert.equal(segmentAt(end - 1).timing.id, 'quickflowintro');
});

test('all qf3 narration assets use fixed en-US-GuyNeural voice and match sha256', () => {
  assert.equal(timeline.voice, 'en-US-GuyNeural');
  assert.equal(timeline.voice, audioConfig.englishVoice);
  for (const segment of timeline.segments) {
    if (segment.kind === 'END_SCREEN' || segment.kind === 'QUICKFLOW_INTRO') continue;
    const bytes = readFileSync(new URL(`../../public/${segment.asset}`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), segment.sha256);
    for (const c of segment.cues) {
      assert.ok(c.startFrame >= 12 && c.startFrame < segment.durationInFrames);
      assert.ok(c.endFrame > c.startFrame && c.endFrame <= segment.durationInFrames);
    }
  }
});

test('mechanical transition SFX fits inside narration gaps and covers closing chapters', () => {
  for (let i = 1; i < timeline.segments.length; i++) {
    const prev = timeline.segments[i - 1];
    const next = timeline.segments[i];
    if (next.kind === 'OUTRO_THANKS' || next.kind === 'QUICKFLOW_INTRO') continue;
    const from = next.from - transitionConfig.leadFrames;
    if (prev.audioFrom !== null) {
      assert.ok(prev.audioFrom + Math.ceil(prev.audioDurationSeconds * 30) <= from);
    }
    if (next.audioFrom !== null) {
      assert.ok(from + transitionConfig.durationFrames <= next.audioFrom);
    }
  }
  const comp = readFileSync(new URL('./Qf3.tsx', import.meta.url), 'utf8');
  assert.ok(!comp.includes("b.kind !== 'OUTRO_THANKS'"), 'Closing chapters must also receive SceneTransition & TransitionSound');
  assert.ok(qf3SoundCues.length > 0);
  for (const c of qf3SoundCues) {
    assert.ok(Number.isFinite(c.frame) && (c.durationSeconds ?? 0) > 0);
  }
});

test('qf3 is registered once, uses fresh MCP-specific node artwork (not qf2 silhouettes), and mounts Vietnamese StudioReviewCaptions', () => {
  const registry = readFileSync(new URL('../index.tsx', import.meta.url), 'utf8');
  assert.equal((registry.match(/id="qf3"/g) ?? []).length, 1);
  const comp = readFileSync(new URL('./Qf3.tsx', import.meta.url), 'utf8');
  assert.ok(comp.includes('StudioReviewCaptions'));
  assert.ok(!comp.includes('timeline.captions'));
  assert.ok(!comp.includes('silhouette='), 'qf3 must use episode-specific artwork instead of qf2 silhouette presets');
  assert.ok(comp.includes('artwork={'));

  // Linear reading order and a single reversible conduit per adjacent pair.
  const actors=[nodes.user,nodes.model,nodes.client,nodes.server,nodes.booking];
  for(let i=1;i<actors.length;i++) assert.ok(actors[i].x>actors[i-1].x+actors[i-1].width);
  for(const [forward,back] of [[routes.userToHost,routes.hostToUser],[routes.modelToClient,routes.clientToModel],[routes.clientToServer,routes.serverToClient],[routes.serverToBooking,routes.bookingToServer]]){
    assert.ok(forward.length>=2);
    assert.deepEqual(forward,[...back].reverse());
  }
  assert.ok(nodes.server.height >= 200);
});

test('complete configured multilingual SRT package, review captions, and out/ publishing deliverables exist and validate', () => {
  const enSrtPath = new URL('../../docs/qf3/qf3.en.srt', import.meta.url);
  const enSrt = readFileSync(enSrtPath, 'utf8');
  assert.ok(!enSrt.includes('M C P'), 'TTS token M C P must not leak into captions');
  assert.ok(!enSrt.includes('A I '), 'TTS token A I must not leak into captions');
  const enBlocks = enSrt.trim().split(/\r?\n\r?\n/);
  assert.ok(enBlocks.length > 0);

  for (const lang of captionConfig.deliveryLanguages) {
    const p = new URL(`../../docs/qf3/qf3.${lang}.srt`, import.meta.url);
    assert.ok(existsSync(p), `Missing subtitle file for ${lang}`);
    const blocks = readFileSync(p, 'utf8').trim().split(/\r?\n\r?\n/);
    assert.equal(blocks.length, enBlocks.length);
    for (let i = 0; i < blocks.length; i++) {
      assert.deepEqual(blocks[i].split(/\r?\n/).slice(0, 2), enBlocks[i].split(/\r?\n/).slice(0, 2));
    }
  }

  const review = JSON.parse(readFileSync(new URL('./review-captions.generated.json', import.meta.url), 'utf8'));
  assert.equal(review.sourceEnglishSha256, createHash('sha256').update(readFileSync(enSrtPath)).digest('hex'));
  assert.equal(review.cues.length, enBlocks.length);

  for (const rel of ['out/qf3-Thumbnail-Prompt.md', 'out/qf3-Captions.en.srt', 'out/qf3-YouTube-Package.md']) {
    const p = new URL(`../../${rel}`, import.meta.url);
    assert.ok(existsSync(p), `Missing delivery file ${rel}`);
    assert.ok(readFileSync(p, 'utf8').trim().length > 100);
  }
});


test('scene-selected layouts keep actual port relationships and packet tracks coherent',()=>{
 const chain=diagramForScene('CH03.S04'),layers=diagramForScene('CH01.S03'),overview=diagramForScene('CH06.S03');
 assert.ok(chain.sequential);
 assert.ok(layers.nodes.model.x<layers.nodes.client.x);
 assert.equal(layers.nodes.model.y,layers.nodes.client.y);
 assert.ok(overview.nodes.booking.y>overview.nodes.server.y);

 for(const id of Object.keys(QF3_SCENES)){
  const d=diagramForScene(id);
  for(const [forward,back] of [[d.routes.userToHost,d.routes.hostToUser],[d.routes.modelToClient,d.routes.clientToModel],[d.routes.clientToServer,d.routes.serverToClient],[d.routes.serverToBooking,d.routes.bookingToServer]]){
   assert.deepEqual(forward,[...back].reverse(),id);
   assert.ok(forward.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)),id);
  }
  const s=QF3_SCENES[id];
  for(const p of [s.packet,s.secondaryPacket])if(p){
   const state=packetStateAt(p.route,24,12,48,d.routes);
   assert.deepEqual(state.track[0],d.routes[p.route][0],id);
   assert.deepEqual(state,packetStateAt(p.route,24,12,48,d.routes));
  }
 }
});


test('qf3 reserves packet travel space and keeps every evidence card above progress',()=>{
 for(const [id,spec] of Object.entries(QF3_SCENES)){
  const d=diagramForScene(id);
  for(const route of Object.values(d.routes))assert.ok(routeLength(route)>=180,id);
  for(const node of Object.values(d.nodes))for(const port of node.ports){
   assert.ok(['left','right','top','bottom'].some(side=>{
    const p=platformSideAnchor(node.width,node.height,side as 'left'|'right'|'top'|'bottom');
    return Math.abs(p.x-port.x)<.001&&Math.abs(p.y-port.y)<.001;
   }),id);
  }
  const w=Math.floor((1776-36*(spec.cards.length-1))/Math.max(1,spec.cards.length));
  assert.ok([26,24,22].some(size=>spec.cards.every(c=>810+raisedCardMetrics(c.title,c.lines,w,size,size+6,80,templatesFor(spec).card).height<=970)),id);
 }
});


test('hook is a paced story over 30s and chapter activation persists across scene cuts then resets',()=>{
 assert.ok(timeline.chapters[1].from>=30*30);
 assert.ok(timeline.segments.filter(s=>s.chapterId==='CH00').every(s=>s.audioDurationSeconds>=10));
 assert.match(QF3_SCENES['CH00.S03'].subtitle,/discovery, tool calls and returned results/);
 for(const chapter of timeline.chapters){
  const segments=timeline.segments.filter(s=>s.chapterId===chapter.chapterId&&QF3_SCENES[s.id]);
  if(!segments.length)continue;
  assert.equal(chapterPlaybackAt(chapter.from,segments[0]).active.size,0,chapter.chapterId);
  let before=new Set<string>();
  for(const segment of segments){
   const state=chapterPlaybackAt(segment.from+segment.durationInFrames-1,segment);
   for(const id of before)assert.ok(state.active.has(id),`${chapter.chapterId} forgot ${id}`);
   before=state.active;
   const d=diagramForScene(segment.id);
   for(const flow of state.flows){
    const a=replayPacketAt(flow.start+68,flow.start,flow.route,d.routes);
    const b=replayPacketAt(flow.start+206,flow.start,flow.route,d.routes);
    assert.deepEqual(a,b,'one cycle later preserves the same direction and geometry');
   }
  }
 }
});


test('related scene changes preserve actor poses and do not restart a same-direction flow',()=>{
 for(let i=1;i<timeline.segments.length;i++){
  const current=timeline.segments[i],old=timeline.segments[i-1];
  if(current.chapterId!==old.chapterId||!QF3_SCENES[current.id]||!QF3_SCENES[old.id])continue;
  const a=diagramForMoment(current,0),b=diagramForMoment(current,48),prior=diagramForScene(old.id),target=diagramForScene(current.id);
  for(const key of ['user','model','client','server','booking'] as const){
   assert.equal(a.diagram.nodes[key].x,prior.nodes[key].x);
   assert.equal(a.diagram.nodes[key].y,prior.nodes[key].y);
   assert.equal(b.diagram.nodes[key].x,target.nodes[key].x);
   assert.equal(b.diagram.nodes[key].y,target.nodes[key].y);
  }
 }
 const segment=timeline.segments.find(s=>s.id==='CH00.S01')!;
 const first=chapterPlaybackAt(230,segment).flows.find(f=>f.route==='hostToUser');
 const later=chapterPlaybackAt(440,segment).flows.find(f=>f.route==='hostToUser');
 assert.ok(first&&later);assert.equal(first.start,later.start);
});

test('all qf3 scene and cue poses keep names and artwork status attached during moves',()=>{
 for(const segment of timeline.segments){
  const spec=QF3_SCENES[segment.id];
  if(!spec)continue;
  const samples=new Set([0,1,24,47,48,segment.durationInFrames-1,...segment.cues.map(c=>c.startFrame)]);
  for(const local of samples){
   if(!Number.isFinite(local)||local<0||local>=segment.durationInFrames)continue;
   const frame=segment.from+local,moment=diagramForMoment(segment,local),framing=framingFor(spec,moment.diagram);
   for(const [id,node] of Object.entries(moment.diagram.nodes)){
    assert.equal(framing.labelPositions[id as keyof typeof framing.labelPositions].x,node.x+node.width/2,`${segment.id} ${id}`);
   }
   const playback=chapterPlaybackAt(frame,segment),node=moment.diagram.nodes.booking;
   const strength=activationAmountAt(frame,playback.began.get('booking'));
   const anchor=artworkAttachmentAt(node,frame,30,playback.began.get('booking'),strength,{x:node.width/2,y:-20});
   assert.ok(Number.isFinite(anchor.x)&&Number.isFinite(anchor.y));
   assert.ok(Math.abs(anchor.x-(node.x+node.width/2))<12);
  }
 }
});

test('semantic panels fit all scene/cue states and preserve the single transaction inputs',()=>{
 let count=0;
 for(const segment of timeline.segments){
  const spec=QF3_SCENES[segment.id];if(!spec)continue;
  for(const local of [0,...segment.cues.map(c=>c.startFrame),segment.durationInFrames-1]){
   const lesson=lessonAt(spec,segment,local);if(!lesson)continue;count++;
   const html=renderToStaticMarkup(React.createElement('svg',null,React.createElement(MechanismPanel,{x:1140,y:300,width:700,height:470,frame:local,template:templatesFor(spec).panel,icon:templatesFor(spec).icon,...lesson})));
   assert.ok(!html.includes('NaN'));assert.match(html,/data-mechanism-panel=/);
   renderToStaticMarkup(React.createElement('svg',null,React.createElement(MechanismStrip,{x:80,y:800,width:1760,height:170,frame:local,...lesson})));
  }
 }
 assert.ok(count>100);
 const compare=timeline.segments.find(s=>s.id==='CH05.S05')!;
 for(const lesson of comparisonAt(compare))renderToStaticMarkup(React.createElement('svg',null,React.createElement(MechanismPanel,{x:80,y:300,width:850,height:470,frame:compare.durationInFrames,...lesson})));

 const dates=timeline.segments.find(s=>s.id==='CH03.S02')!;
 const before=chapterPlaybackAt(dates.from+dates.cues[1].startFrame+1,dates).flows.find(f=>f.id==='DATES');
 const after=chapterPlaybackAt(dates.from+dates.cues[3].startFrame+1,dates).flows.find(f=>f.id==='DATES');
 assert.equal(before?.route,'hostToUser');assert.equal(after?.route,'userToHost');
 const query=timeline.segments.find(s=>s.id==='CH03.S07')!;
 const lesson=lessonAt(QF3_SCENES[query.id],query,0)!;
 for(const field of lesson.fields.filter(f=>f.value==='FREE'))assert.equal(field.at,query.cues[4].startFrame);
 const request=timeline.segments.find(s=>s.id==='CH02.S02')!;
 const flow=chapterPlaybackAt(request.from+request.durationInFrames-2,request).flows.find(f=>f.route==='serverToClient');
 assert.equal(flow?.id,'1');
});

test('qf3 authors multiple template families by teaching purpose, with no random selection',()=>{
 const plans=Object.values(QF3_SCENES).map(templatesFor);
 assert.equal(new Set(plans.map(p=>p.panel)).size,5);
 assert.equal(new Set(plans.map(p=>p.card)).size,4);
 assert.equal(templatesFor(QF3_SCENES['CH03.S04']).panel,'terminal');
 assert.equal(templatesFor(QF3_SCENES['CH06.S01']).card,'step');
 assert.equal(templatesFor(QF3_SCENES['CH05.S03']).panel,'status');
});
