import {assignActorColors} from '../style2/actor-colors';
import {fitDiagramView,containsBounds,nodeArtworkBounds,overlaps} from '../style2/layout';
import {thumbnailDesign,thumbnailSpec} from '../style2';
import {templatesFor,implementationPromptViews} from './template-plan';
import {actorReferenceContext,visualAnchorPlacementFor,visualAnchorRowLayout,resolveVisualAnchors} from '../style2/visualAnchors';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {mechanismStripMetrics,statusPanelMetrics,MechanismPanel,MechanismStrip} from '../style2/MechanismPanel';
import {lessonAt,comparisonAt} from './teaching';
import {artworkAttachmentAt,packetCaptionAt,routeCrossesBounds} from '../style2/attachments';
import {activationAmountAt} from '../style2/activity';
import {framingFor} from './framing';
import {ArchitectureStage} from './Qf3';
import {Qf3Thumbnail,qf3ThumbnailDefaults,thumbnailCards} from './Thumbnail';
import {StageTimingProvider} from '../style2/staging';
import {cardLineWidth,promptComposerLayout} from '../style2/presentation';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {diagramForMoment,chapterPlaybackAt,chapterFlowPlan,sceneActivityFor,recapReceiptsAt,diagramProjectionAt,visibleActorsForScene,diagramForScene,packetStateAt,QF3_SCENES, qf3Actors, nodes, qf3Spec, routes, segmentAt, timeline} from './model';
import {recapActivityFor} from './recap-timing';
import {routeActors,routeEndpoints,workflowActors,workflowPlans,sceneMotionContracts} from './recap-plan';
import {assertWorkflowCoverage} from '../style2/participation';
import {timelineOwnsNarration} from '../audio/config';
import {bookingExample} from '../examples';
import examples from '../../config/examples.json';
import implementationPrompts from './implementation-prompts.json';
import {ImplementationChapter,implementationPolicy,assertImplementationPrompts,roadmapLayout} from '../style2';

test('qf3 thumbnail is a separate editable Still using shared DNA without video/audio changes',()=>{
 const registry=readFileSync('src/index.tsx','utf8');
 assert.equal((registry.match(/<Still id="qf3-thumbnail"/g)??[]).length,1);
 assert.equal((registry.match(/id="qf3"/g)??[]).length,1);
 assert.equal(thumbnailSpec.width/thumbnailSpec.height,16/9);
 const html=renderToStaticMarkup(React.createElement(Qf3Thumbnail,qf3ThumbnailDefaults));
 assert.match(html,/data-thumbnail="quickflow"/);
 assert.match(html,/data-treatment="metallic"/);
 assert.match(html,/aria-label="HOW MCP ACTUALLY WORKS"/);
 assert.equal((html.match(/data-thumbnail-arrow=/g)??[]).length,3);
 assert.match(html,/data-thumbnail-concept="ai-tool-access"/);
 assert.equal((html.match(/data-thumbnail-plinth="isometric"/g)??[]).length,4);
 for(const kind of ['ai','browser','document','data'])assert.match(html,new RegExp(`data-thumbnail-symbol="${kind}"`));
 assert.doesNotMatch(html,/<audio|data-channel-decoration|<g[^>]*data-video-roadmap|NaN|Infinity|thumbnail-hotel/);
 assert.equal((html.match(/data-thumbnail-material="solid-2.5d"/g)??[]).length,4);
 for(const card of thumbnailCards){
  const bounds={x:card.x-3,y:card.y-3,width:card.width+15,height:card.height+18};
  assert.ok(containsBounds(thumbnailDesign.content,bounds));
  assert.ok(!overlaps(bounds,thumbnailDesign.durationSafeArea));
 }
 const revised=renderToStaticMarkup(React.createElement(Qf3Thumbnail,{headline:'AI CALLS REAL TOOLS'}));
 assert.match(revised,/aria-label="AI CALLS REAL TOOLS"/,'headline is editable through Still props');
});

test('qf3 has one complete measured implementation chapter with exactly three identical copy-ready variants',()=>{
 const chapter=timeline.chapters.find(c=>c.chapterId===implementationPolicy.chapterId)!;
 assert.ok(chapter);
 assert.equal(timeline.chapters.at(-4)!.chapterId,chapter.chapterId,'application chapter follows the full recap and precedes channel closing');
 const pages=timeline.segments.filter(s=>s.chapterId===chapter.chapterId);
 assert.equal(pages.length,3);
 assert.deepEqual(pages.map(s=>s.id),implementationPrompts.variants.map(v=>v.sceneId));
 const markdown=readFileSync('out/qf3-Implementation-Prompt.md','utf8');
 const description=readFileSync('out/qf3-YouTube-Package.md','utf8').replace(/\r\n/g,'\n');
 assert.ok(description.split('## Description\n')[1].split('\n## Keywords')[0].length<=5000);
 for(const [index,page] of pages.entries()){
  const variant=implementationPrompts.variants[index];
  assert.ok(markdown.includes(variant.prompt)&&description.includes(variant.prompt),'on-screen prompt is identical to copyable text');
  assert.ok(page.durationInFrames>=implementationPolicy.minimumVariantSeconds*timeline.fps);
  assert.equal(page.durationInFrames-(page.audioFrom!-page.from)-Math.ceil(page.audioDurationSeconds*timeline.fps),3*timeline.fps);
  const html=renderToStaticMarkup(React.createElement(ImplementationChapter,{id:'qf3-prompt-check',frame:page.from+60,fps:timeline.fps,from:chapter.from,variants:implementationPromptViews,activeIndex:index,navigation:{chapters:timeline.navigation}}));
  assert.equal((html.match(/data-full-prompt="true"/g)??[]).length,1);
  assert.equal((html.match(/data-card-face="true"/g)??[]).length,1,'whole prompt stays on one full-width card');
  assert.match(html,/data-prompt-composer="agent-input"/);
  assert.match(html,/data-composer-input="true"/);
  assert.match(html,/data-composer-toolbar="true"/);
  assert.ok(html.includes(`data-prompt-language="${variant.language}"`));
  assert.match(html,/CHAPTER 7 OF 7/);
  assert.equal((html.match(/data-prompt-tab="/g)??[]).length,3);
  const body=[...html.matchAll(/<text data-card-body="true"[^>]*y="([^"]+)"[^>]*font-size="([^"]+)"[^>]*>(.*?)<\/text>/g)];
  const layout=promptComposerLayout(implementationPromptViews[index],3);
  const decode=(s:string)=>s.replace(/<[^>]*>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
  assert.equal(body.map(m=>decode(m[3])).join(' '),variant.prompt.replace(/\s+/g,' ').trim(),'larger typography retains every word and identifier');
  assert.ok(body.length>7,'wrap into shorter lines instead of leaving most of the card empty');
  for(const [i,line] of body.entries()){
   assert.equal(Number(line[2]),32);
   assert.ok(cardLineWidth(decode(line[3]),32)<=layout.textWidth);
   if(i)assert.ok([44,56].includes(Math.round(Number(line[1])-Number(body[i-1][1]))));
  }
  assert.equal(new Set(layout.rows.map(row=>row.paragraph)).size,3);
  assert.ok(layout.y<264,'long paragraphs gain room above, never shrink text');
  assert.ok(Number(body.at(-1)![1])+32*.28+32<=layout.input.y+layout.input.height+.001,'full copy clears input bottom and toolbar');
  assert.ok(!html.includes('data-layout="qf3-architecture"'));
 }
 assertImplementationPrompts(implementationPrompts.variants);
 assert.throws(()=>assertImplementationPrompts(implementationPrompts.variants.slice(0,2)),/exactly three/);
 assert.throws(()=>assertImplementationPrompts([...implementationPrompts.variants,implementationPrompts.variants[0]]),/exactly three/);
 const end=pages.at(-1)!;
 assert.equal(end.from+end.durationInFrames,timeline.chapters.find(c=>c.kind==='QUICKFLOW_INTRO')!.from);
});

test('qf3 Host contains current artwork, labels and references throughout the reported transition and reverse seeks',()=>{
 const samples=[3135,3150,3165,3150,3135];
 const rendered=new Map<number,string>();
 for(const frame of samples){
  const {timing,local,spec}=segmentAt(frame);
  assert.ok(spec);
  const current=framingFor(spec!,diagramForMoment(timing,local).diagram);
  const html=renderToStaticMarkup(React.createElement(StageTimingProvider,{value:{frame,fps:30,origin:timing.from}},React.createElement('svg',null,React.createElement(ArchitectureStage,{spec:spec!,timing,local}))));
  const rect=html.match(/data-boundary-body="true" x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/)!;
  assert.ok(rect,'actual episode boundary is rendered');
  const bounds={x:Number(rect[1]),y:Number(rect[2]),width:Number(rect[3]),height:Number(rect[4])};
  for(const owner of current.hostContents)assert.ok(containsBounds(bounds,owner,39.99),`f${frame}: border cuts a current owner`);
  const geometry=rect[0];
  if(rendered.has(frame))assert.equal(geometry,rendered.get(frame),'reverse seeks reproduce geometry');
  rendered.set(frame,geometry);
 }
});

test('qf3 consumes the shared Room 101 example in display, payloads and measured narration',()=>{
 assert.equal(bookingExample.roomNumber,'101');
 assert.equal(typeof bookingExample.roomNumber,'string');
 assert.equal(bookingExample.roomNumber,examples.hotelRoom.number);
 assert.equal(bookingExample.displayLabel,`Room ${examples.hotelRoom.number}`);
 assert.equal(bookingExample.spokenLabel,`Room ${examples.hotelRoom.spokenNumber}`);
 assert.ok(Object.isFrozen(bookingExample));
 assert.ok(!/\b402A?\b/.test(JSON.stringify(QF3_SCENES)));
 const sources=JSON.parse(readFileSync('src/qf3/narration.sources.json','utf8')).segments as {id:string;text:string}[];
 const revised=sources.filter(source=>source.text.includes(examples.hotelRoom.spokenNumber));
 assert.deepEqual(revised.map(source=>source.id),['CH00.S01','CH01.S02','CH02.S04','CH03.S07','CH04.S01','CH04.S04','CH05.S06','CH06.S01']);
 for(const source of sources){
  assert.ok(!/four oh two|\b402A?\b/i.test(source.text));
  const chapter=JSON.parse(readFileSync(`docs/qf3/input/qf3-input/chapters/${source.id.split('.')[0]}.json`,'utf8'));
  assert.equal(chapter.scenes.find((scene:{sceneId:string})=>scene.sceneId===source.id).ttsText,source.text);
 }
 assert.ok(revised.find(source=>source.id==='CH02.S04')!.text.includes(`${examples.hotelRoom.spokenNumber} A`));
 const clarify=timeline.segments.find(segment=>segment.id==='CH03.S02')!;
 assert.equal(lessonAt(QF3_SCENES[clarify.id],clarify,clarify.durationInFrames-1)?.fields.find(field=>field.name==='room_number')?.value,bookingExample.roomNumber);
 for(const language of ['en','vi','es','fr','de','pt-BR']){
  const srt=readFileSync(`docs/qf3/qf3.${language}.srt`,'utf8');
  assert.ok(!/four oh two|\b402A?\b/i.test(srt));
  assert.ok(/\b101\b/.test(srt));
 }
});
import {receiveForPort,portPoint} from '../style2/routing';

test('all qf3 packet arrivals target one physical input, including full recap and reverse backend results',()=>{
 const chapters=timeline.segments.filter((s,i,a)=>QF3_SCENES[s.id]&&a.findIndex(x=>x.chapterId===s.chapterId)===i);
 const receipts=chapters.flatMap(timing=>chapterFlowPlan(timing).receipts??[]);
 assert.equal(receipts.length,61);
 assert.deepEqual(new Set(receipts.map(receipt=>receipt.route)),new Set(Object.keys(routeEndpoints)),'all request and return legs covered');
 for(const receipt of receipts){
  const {from,to}=routeEndpoints[receipt.route];
  assert.equal(receipt.actor,to.actor);
  for(const frame of [receipt.frame,receipt.frame+7,receipt.frame+16,receipt.frame-1,receipt.frame+7]){
   const {timing,local}=segmentAt(frame),diagram=diagramForMoment(timing,local).diagram;
   const active=Object.entries(diagram.nodes).flatMap(([actor,node])=>node.ports.flatMap(port=>{
    const cue=receiveForPort(frame,actor,port,[receipt],routeEndpoints);
    return cue?[{actor,port:port.id,direction:port.direction}]:[];
   }));
   assert.deepEqual(active,frame>=receipt.frame&&frame<receipt.frame+16?[{actor:to.actor,port:to.port,direction:'in'}]:[],`${receipt.route}@${frame} must not illuminate sender or unrelated ports`);
   const route=diagram.routes[receipt.route],expected=portPoint(diagram.nodes[to.actor],to.port);
   assert.deepEqual(route.at(-1),expected,'receive cue and visible conduit share the actual port');
   assert.equal(diagram.nodes[from.actor].ports.find(port=>port.id===from.port)?.direction,'out');
  }
 }
});

test('every qf3 scene declares real workflow coverage and tool examples close their actual exchange',()=>{
 assert.deepEqual(Object.keys(sceneMotionContracts).sort(),Object.keys(QF3_SCENES).sort(),'no scene can silently omit its motion contract');
 const all=timeline.segments.filter((s,i,a)=>QF3_SCENES[s.id]&&a.findIndex(x=>x.chapterId===s.chapterId)===i).flatMap(s=>chapterFlowPlan(s).flows);
 for(const spec of Object.values(QF3_SCENES)){
  const contract=sceneMotionContracts[spec.sceneId];
  const teaching=(contract.scenes??[spec.sceneId]).map(id=>timeline.segments.find(s=>s.id===id)!);
  assertWorkflowCoverage({contract,flows:all,routes:routeActors,from:teaching[0].from,to:teaching.at(-1)!.from+teaching.at(-1)!.durationInFrames,
   participants:new Set(teaching.flatMap(s=>[...visibleActorsForScene(QF3_SCENES[s.id])]))});
  const timing=timeline.segments.find(s=>s.id===spec.sceneId)!;
  if(contract.kind==='static')assert.equal(sceneActivityFor(timing).flows.length,0,'emphasis cues cannot masquerade as tool calls');
 }
 const timing=timeline.segments.find(s=>s.id==='CH06.S02')!;
 const plan=sceneActivityFor(timing).flows;
 assert.deepEqual(plan.map(flow=>flow.route),['clientToServer','serverToBooking','bookingToServer','serverToClient']);
 assert.ok(plan.every(flow=>flow.id!=='FLOW'&&flow.outcome==='pending'),'generic pattern makes no invented successful domain-value claim');
 assert.deepEqual(plan.map(flow=>flow.caption),['CALL','TOOL REQUEST','TOOL DATA','RESULT']);
 assert.ok(plan[1].start>=timing.from+timing.cues[3].startFrame,'backend identity settles before integration motion begins');
 assert.ok(timing.from+timing.durationInFrames-plan.at(-1)!.end!>=60,'the complete result has at least two seconds of hold');
 const input={contract:sceneMotionContracts[timing.id],flows:plan.slice(0,2),routes:routeActors,from:timing.from,to:timing.from+timing.durationInFrames,participants:visibleActorsForScene(QF3_SCENES[timing.id])};
 assert.throws(()=>assertWorkflowCoverage(input),/Incomplete workflow/,'reintroducing the reported missing return is a deterministic failure');
 for(const id of ['CH00.S02','CH00.S03','CH01.S01','CH01.S04','CH04.S05'])assert.ok(workflowPlans[id]?.length,'the other narrated gaps found in this revision have explicit plans');
 // Actual visible flights, not just declared arrows, keep participants and captions attached.
 for(const flow of all){
  const frame=Math.floor((flow.start+flow.end!-1)/2),{timing,spec}=segmentAt(frame);
  assert.ok(spec);
  assert.ok(routeActors[flow.route].every(actor=>visibleActorsForScene(spec!).has(actor)));
  assert.ok(visibleReplayFlowsAt(frame).some(item=>item.start===flow.start&&item.route===flow.route));
  if(!flow.caption)continue;
  const motion=replayPacketAt(frame,flow.start,flow.route)!,framing=framingFor(spec!,diagramForMoment(timing,frame-timing.from).diagram);
  const caption=packetCaptionAt(motion.pos,flow.caption,motion.heading,framing.anchorRoutes);
  assert.ok(framing.anchorRoutes.every(route=>!routeCrossesBounds(route,caption.bounds,8)));
 }
});

test('qf3 scope follows story participants and both complete recaps return the answer to Guest',()=>{
 assert.deepEqual([...visibleActorsForScene(QF3_SCENES['CH03.S06'])],['server'],'MCP/backend display flags cannot add idle actors during validation');
 for(const id of ['CH03.S07','CH03.S08','CH04.S01'])assert.deepEqual(new Set(visibleActorsForScene(QF3_SCENES[id])),new Set(['server','booking']),id);
 assert.ok(!visibleActorsForScene(QF3_SCENES['CH05.S01']).has('client'),'missing dates must not show an unused tool-call client');
 assert.ok(!visibleActorsForScene(QF3_SCENES['CH05.S02']).has('booking'),'invalid input must not imply a backend lookup');
 for(const spec of Object.values(QF3_SCENES)){
  const visible=visibleActorsForScene(spec);
  for(const actor of visible)assert.ok(spec.activeActors.includes(actor)||actor==='host','only an ownership enclosure may be derived');
  const timing=timeline.segments.find(segment=>segment.id===spec.sceneId)!;
  for(const flow of sceneActivityFor(timing).flows)assert.ok(routeActors[flow.route].every(actor=>visible.has(actor)),`${spec.sceneId}: no route outside participation scope`);
  if(!spec.workflowSummary)continue;
  const recap=recapActivityFor(timing,diagramProjectionAt,timeline.fps);
  assert.ok(workflowActors.every(actor=>visible.has(actor)));
  const engaged=new Set(recap.events.flatMap(event=>[...event.ids]));
  assert.ok(workflowActors.every(actor=>engaged.has(actor)),'every summary block has an actual authored participation beat');
  assert.equal(recap.flows[0].route,'userToHost');assert.equal(recap.flows.at(-1)!.route,'hostToUser');
  for(let i=1;i<recap.flights.length;i++)assert.ok(recap.flights[i].start>recap.flights[i-1].arrival);
  const answer=recap.flights.at(-1)!;
  assert.ok(answer.arrival<timing.from+timing.durationInFrames,'the answer completes within unchanged narration timing');
  const flow=chapterPlaybackAt(answer.arrival,timing).flows.find(flow=>flow.route==='hostToUser')!;
  assert.equal(replayPacketAt(answer.arrival,flow.start,flow.route)!.arrivalFrame,answer.arrival);
  assert.ok(recapReceiptsAt(answer.arrival,timing).some(receipt=>receipt.actor==='user'&&receipt.frame===answer.arrival));
  assert.ok(chapterPlaybackAt(answer.arrival,timing).active.has('user'));
 }
});
import {replayPacketAt,packetGeometryAt,firstPacketArrivalAt,visibleReplayFlowsAt,qf3MotionBoundaries} from './packet-motion';
import {resolveCueSounds} from '../audio/cue-plan';

test('qf3 one-shot flights retain readable projected speed and do not restart at scene cuts',()=>{
 let checked=0;
 const discovery=timeline.segments.find(s=>s.id==='CH02.S01')!;
 const samples=['serverToClient','clientToModel'].map(route=>{const flow=chapterFlowPlan(discovery).flows.find(flow=>flow.route===route)!;return Math.floor((flow.start+flow.end!-1)/2);});
 for(const frame of samples){
  const {timing}=segmentAt(frame),sample=packetGeometryAt(frame);
  for(const flow of visibleReplayFlowsAt(frame).filter(flow=>flow.route==='serverToClient'||flow.route==='clientToModel')){
   const a=replayPacketAt(frame,flow.start,flow.route)!,b=replayPacketAt(frame+1,flow.start,flow.route)!;
   assert.ok(Math.abs(Math.hypot(b.pos.x-a.pos.x,b.pos.y-a.pos.y)*sample.cameraScale*timeline.fps-110)<1e-7);
   const first=firstPacketArrivalAt(flow.start,flow.route)!;
   assert.equal(replayPacketAt(first,flow.start,flow.route)!.firstArrivalFrame,first);
   assert.equal(replayPacketAt(first-1,flow.start,flow.route)!.arrivalFrame,undefined);
   assert.equal(replayPacketAt(first+1,flow.start,flow.route),null);
   checked++;
  }
 }
 assert.equal(checked,2);
 const transition=timeline.segments.find(s=>s.id==='CH02.S03')!;
 for(const frame of [transition.from,transition.from+24,transition.from+48]){
  assert.equal(visibleReplayFlowsAt(frame).some(flow=>flow.route==='serverToClient'),false,'a scene cut cannot restart the completed definition delivery');
 }
});

test('qf3 serializes every narrated exchange and holds completion while blocks stay active',()=>{
 const chapters=timeline.segments.filter((segment,index,all)=>QF3_SCENES[segment.id]&&all.findIndex(s=>s.chapterId===segment.chapterId)===index);
 for(const timing of chapters){
  const plan=chapterFlowPlan(timing);
  for(const [index,flow] of plan.flows.entries()){
   assert.ok(flow.end!==undefined&&flow.end>flow.start);
   if(index>0)assert.ok(flow.start>=plan.flows[index-1].end!,`${timing.chapterId}: no overlapping request/response legs`);
   const mid=Math.floor((flow.start+flow.end!-1)/2),current=segmentAt(mid).timing;
   assert.equal(chapterPlaybackAt(mid,current).movingFlows.length,1);
   assert.equal(chapterPlaybackAt(mid,current).movingFlows[0].route,flow.route);
   assert.equal(firstPacketArrivalAt(flow.start,flow.route),flow.end!-1);
   assert.equal(replayPacketAt(flow.end!,flow.start,flow.route),null);
  }
 }
 const recap=timeline.segments.find(segment=>segment.id==='CH06.S01')!;
 for(const local of [426,501,561,621]){
  const frame=recap.from+local;
  const routes=visibleReplayFlowsAt(frame).map(flow=>flow.route);
  assert.equal(routes.length,1);
  assert.ok(['bookingToServer','serverToClient','clientToModel','hostToUser'].includes(routes[0]),'the return cannot emit another outbound request');
 }
 for(const id of ['CH06.S01','CH06.S03']){
  const segment=timeline.segments.find(segment=>segment.id===id)!;
  const frame=sceneActivityFor(segment).flows.at(-1)!.end!;
  const {timing}=segmentAt(frame),state=chapterPlaybackAt(frame,timing);
  assert.equal(visibleReplayFlowsAt(frame).length,0);
  assert.ok(workflowActors.every(actor=>state.active.has(actor)));
  assert.ok(recapReceiptsAt(frame,timing).some(receipt=>receipt.actor==='user'));
 }
 const validation=chapterFlowPlan(timeline.segments.find(s=>s.id==='CH05.S02')!).flows;
 const invalid=validation.filter(flow=>flow.transactionId==='invalid-dates');
 assert.deepEqual(invalid.map(flow=>flow.route),['clientToServer','serverToClient'],'invalid arguments never query the backend');
 assert.ok(validation.some(flow=>flow.transactionId==='backend-unavailable'&&flow.route==='serverToClient'&&flow.outcome==='rejected'));
 assert.ok(validation.some(flow=>flow.transactionId==='room-booked'&&flow.route==='serverToClient'&&flow.outcome==='verified'),'a later distinct counterexample retains its separate result');
});
import {qf3SoundCues} from './presentation';

test('qf3 visible one-shot passages have matching audio and completed passages stay silent',()=>{
 const sounds=resolveCueSounds(qf3SoundCues),boundaries=qf3MotionBoundaries();
 assert.equal(new Set(sounds.map(sound=>sound.id)).size,sounds.length);
 const plans=timeline.segments.filter((s,i,a)=>QF3_SCENES[s.id]&&a.findIndex(x=>x.chapterId===s.chapterId)===i).flatMap(s=>chapterFlowPlan(s).flows);
 const frames=new Set([20850,21960,...plans.flatMap(flow=>[Math.floor((flow.start+flow.end!-1)/2),flow.end!]),...boundaries.slice(0,-1).map((frame,i)=>Math.floor((frame+boundaries[i+1])/2))]);
 const checked=new Set<string>();
 for(const frame of frames){
  const flows=visibleReplayFlowsAt(frame);
  for(const flow of flows){
   const motion=replayPacketAt(frame,flow.start,flow.route);if(!motion||motion.opacity===0)continue;
   const active=sounds.filter(sound=>sound.id.startsWith(`qf3-motion:${flow.start}:${flow.route}:`)&&frame>=sound.from&&frame<sound.from+sound.durationFrames);
   assert.equal(active.length,1,`${frame}/${flow.route}: moving packet requires exactly one travel sound`);
   assert.ok(active[0].volume>0&&active[0].volume<=.06);
   checked.add(`${flow.start}:${flow.route}`);
  }
  for(const sound of sounds.filter(sound=>frame>=sound.from&&frame<sound.from+sound.durationFrames)){
   assert.ok(flows.some(flow=>sound.id.startsWith(`qf3-motion:${flow.start}:${flow.route}:`)),`${frame}: hidden route must not play travel sound`);
  }
 }
 assert.equal(checked.size,plans.length,'every bounded flight, including errors and both recaps, has movement audio');
 assert.ok(qf3SoundCues.every(cue=>cue.kind==='travel'),'motion coverage must not repeat operation/decision sounds');
});
import {CLOSING_CHAPTER_SEQUENCE,raisedCardMetrics,roadmapCardMetrics,SceneCanvas,VideoRoadmap} from '../style2';
import roadmapConfig from './roadmap.json';
import {routeLength,pointOnRoute,routeHeadingAt} from '../style2/motion';
import {platformSideAnchor} from '../style2/IsoPlatform';
import {audioConfig} from '../audio/config';
import captionConfig from '../../config/captions.json';
import transitionConfig from '../../config/transitions.json';
import {takeawayAt,takeawayCuesFor,textAt} from './text-cues';

test('qf3 gives every complete takeaway one synchronized cue and a readable narration window',()=>{
 let cards=0;
 for(const spec of Object.values(QF3_SCENES)){
  const timing=timeline.segments.find(segment=>segment.id===spec.sceneId)!;
  if(lessonAt(spec,timing,0))continue;
  const cues=takeawayCuesFor(spec,timing).sort((a,b)=>a.titleAt-b.titleAt);
  assert.equal(new Set(cues.map(cue=>cue.titleAt)).size,spec.cards.length,spec.sceneId);
  for(const [i,cue] of cues.entries()){
   const until=cues[i+1]?.titleAt??timing.durationInFrames;
   assert.ok(cue.titleAt>=0);
   assert.equal(cue.titleAt,cue.bodyAt,'a one-idea card cannot show an orphan title');
   assert.ok(until-cue.bodyAt>=45,`${spec.sceneId}: complete summary has reading time`);
   assert.equal(takeawayAt(spec,timing,cue.bodyAt)?.card,cue.card);
   assert.equal(takeawayAt(spec,timing,until-1)?.card,cue.card);
   cards++;
  }
 }
 assert.equal(cards,19);
 const hook=timeline.segments.find(segment=>segment.id==='CH00.S01')!,hookSpec=QF3_SCENES[hook.id];
 assert.equal(takeawayAt(hookSpec,hook,100),undefined,'do not mount a title-only card while the initial question is narrated');
 const riskAt=textAt(hook,'It answers yes'),evidenceAt=textAt(hook,'But another guest');
 assert.equal(takeawayAt(hookSpec,hook,riskAt-1),undefined);
 assert.equal(takeawayAt(hookSpec,hook,riskAt)?.card.title,'The Risk');
 assert.deepEqual(takeawayCuesFor(hookSpec,hook).map(cue=>[cue.titleAt,cue.bodyAt]),[[riskAt,riskAt],[evidenceAt,evidenceAt]]);
 const first=timeline.segments.find(segment=>segment.id==='CH01.S01')!,spec=QF3_SCENES[first.id];
 const cues=takeawayCuesFor(spec,first);
 assert.equal(takeawayAt(spec,first,cues[0].titleAt)?.card,spec.cards[0]);
 assert.equal(takeawayAt(spec,first,cues[1].titleAt)?.card,spec.cards[1]);
 const reordered=timeline.segments.find(segment=>segment.id==='CH01.S02')!,reorderedSpec=QF3_SCENES[reordered.id];
 const earliest=takeawayCuesFor(reorderedSpec,reordered).find(cue=>cue.card===reorderedSpec.cards[1])!;
 assert.equal(takeawayAt(reorderedSpec,reordered,earliest.titleAt)?.card,reorderedSpec.cards[1]);
 assert.equal(takeawayAt(reorderedSpec,reordered,reordered.durationInFrames-1)?.card,reorderedSpec.cards[0]);
});

test('qf3 introduces arguments, failures and recap ideas at their actual spoken cues',()=>{
 for(const spec of Object.values(QF3_SCENES)){
  const timing=timeline.segments.find(segment=>segment.id===spec.sceneId)!;
  for(const field of lessonAt(spec,timing,0)?.fields??[])assert.ok(Number.isFinite(field.at)&&field.at!>=0&&field.at!+30<timing.durationInFrames,`${spec.sceneId}/${field.name}: reveal and hold fit unchanged scene`);
 }
 const lesson=(id:string)=>{const timing=timeline.segments.find(segment=>segment.id===id)!;return {timing,fields:lessonAt(QF3_SCENES[id],timing,0)!.fields};};
 const request=lesson('CH03.S04');
 assert.equal(request.fields[0].at,textAt(request.timing,'check availability'));
 for(const field of request.fields.slice(1))assert.equal(field.at,textAt(request.timing,'three arguments'));
 const missing=lesson('CH05.S01');
 assert.equal(missing.fields[1].at,textAt(missing.timing,'never confirms which nights'));
 assert.equal(missing.fields[2].at,textAt(missing.timing,4));
 const reply=lesson('CH04.S04');
 assert.equal(reply.fields[3].at,textAt(reply.timing,3));
 const recap=lesson('CH06.S01');
 assert.ok(recap.fields[0].at!<recap.fields[1].at!&&recap.fields[1].at!<recap.fields[2].at!);
 assert.equal(recap.fields[2].at,textAt(recap.timing,'receives the result'));
 const comparison=timeline.segments.find(segment=>segment.id==='CH05.S05')!;
 for(const [i,state] of comparisonAt(comparison).entries()){
  assert.equal(state.titleAt,textAt(comparison,i+1));
  assert.ok(state.fields.every(field=>field.at===state.titleAt));
 }
 assert.throws(()=>textAt(recap.timing,'never spoken here'),/not found/);
 assert.throws(()=>textAt(recap.timing,99),/Missing text cue/);
});

test('every qf3 chapter and visible actor participates in the shared reference system',()=>{
 const types={user:'guest',model:'ai-model',client:'mcp-client',server:'mcp-server',booking:'booking-system'};
 const omissions:string[]=[];
 for(const timing of timeline.segments){
  const spec=QF3_SCENES[timing.id];if(!spec||timing.id==='CH05.S05')continue;
  const local=Math.min(200,timing.durationInFrames-24),diagram=diagramForMoment(timing,local).diagram,frame=framingFor(spec,diagram);
  const placement=visualAnchorPlacementFor(frame.cameraBounds,{x:80,y:300,width:1760,height:470},frame.anchorObstacles.filter(b=>b!==frame.hostBoundary),1.65,frame.anchorRoutes);
  if(frame.hostActors.length){
   const context=actorReferenceContext(timing.from,timing.from+timing.durationInFrames,true,'ai-application');
   const resolved=resolveVisualAnchors('host',context),anchor={x:frame.hostBoundary.x+frame.hostBoundary.width/2,y:frame.hostBoundary.y+42};
   if(!visualAnchorRowLayout(anchor,resolved.logos.length,placement.available,placement.obstacles,30,false,placement.cameraScale).visible)omissions.push(`${timing.id}/host`);
  }
  for(const [id,type] of Object.entries(types)){
   if(!frame.visibleActors.has(id as keyof typeof types))continue;
   const context=actorReferenceContext(timing.from,timing.from+timing.durationInFrames);
   const resolved=resolveVisualAnchors(type,context);
   assert.ok(resolved.logos.length||resolved.roleSymbol,`${timing.id}/${id}: missing reference mapping`);
   const layout=visualAnchorRowLayout(frame.labelPositions[id as keyof typeof frame.labelPositions],resolved.roleSymbol?1:resolved.logos.length,placement.available,placement.obstacles,30,false,placement.cameraScale,0);
   if(!layout.visible)omissions.push(`${timing.id}/${id}`);
   if(frame.hostActors.includes(id as 'model'|'client'))assert.ok(containsBounds(frame.hostBoundary,layout.bounds,12/placement.cameraScale),`${timing.id}/${id}: logo row must clear its group border by 12px`);
  }
 }
 assert.deepEqual(omissions,[],'References must fit every existing visible actor, not just selected timestamps');
});

test('sparse qf3 diagrams keep readable blocks and compact only two-actor port gaps',()=>{
 let count=0;
 for(const [id,spec] of Object.entries(QF3_SCENES)){
  if(id==='CH05.S05')continue;
  const diagram=diagramForScene(id),frame=framingFor(spec,diagram);
  const keys=[...frame.visibleActors].filter((id):id is keyof typeof nodes=>id!=='host');
  if(keys.length<2||keys.length>3)continue;
  count++;
  const items=keys.map(key=>diagram.nodes[key]);
  const span=Math.max(...items.map(n=>n.x+n.width))-Math.min(...items.map(n=>n.x));
  const camera=fitDiagramView(frame.cameraBounds,{x:80,y:300,width:1760,height:470},1.65);
  assert.ok(span*camera.scale>=1760*(keys.length===2?.58:.84),`${id}: sparse diagram must retain readable travel space`);
  if(keys.length===2){
   assert.ok(diagram.cameraReference,`${id}: two-block layout must carry reference poses`);
   const baseline={...diagram,...diagram.cameraReference,cameraReference:undefined},baselineFrame=framingFor(spec,baseline);
   const baselineCamera=fitDiagramView(baselineFrame.cameraBounds,{x:80,y:300,width:1760,height:470},1.65);
   const gap=(poses:typeof diagram.nodes)=>{
    const [a,b]=keys.map(key=>poses[key]).sort((a,b)=>a.x-b.x);
    return b.x+platformSideAnchor(b.width,b.height,'left').x-a.x-platformSideAnchor(a.width,a.height,'right').x;
   };
   assert.ok(camera.scale<=baselineCamera.scale+1e-10,`${id}: fitting must not undo compaction`);
   assert.ok(Math.abs(gap(diagram.nodes)*camera.scale/(gap(baseline.nodes)*baselineCamera.scale)-2/3)<.005,`${id}: visible port gap must remain two thirds`);
  }else assert.equal(diagram.cameraReference,undefined,`${id}: three-block framing remains unchanged`);
  for(const key of keys){assert.equal(diagram.nodes[key].width,nodes[key].width);assert.equal(diagram.nodes[key].height,nodes[key].height);}
 }
 assert.ok(count>10);
});

test('qf3 retains one official ID, the required implementation chapter and closing sequence', () => {
  assert.match(qf3Spec.id, /^qf[1-9][0-9]*$/);
  assert.equal(qf3Spec.id, 'qf3');
  assert.equal(qf3Spec.width, 1920);
  assert.equal(qf3Spec.height, 1080);
  assert.equal(qf3Spec.fps, 30);
  assert.ok(qf3Spec.durationInFrames / qf3Spec.fps >= 600);
  assert.equal(timeline.chapters.length, 11);
  assert.equal(timeline.segments.length, 44);
  assert.deepEqual(
    timeline.chapters.slice(-3,-1).map((c) => c.chapterId),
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
      assert.equal(segment.durationInFrames, JSON.parse(readFileSync('config/outro.json','utf8')).durationInFrames);
      assert.ok(segment.durationInFrames >= 150 && segment.durationInFrames <= 180);
      assert.ok(segment.audioDurationSeconds * 30 <= segment.durationInFrames);
      assert.equal(segment.audioFrom, segment.from);
      assert.equal(segment.asset, 'audio/engine/outro-thanks.mp3');
    } else if (segment.kind === 'QUICKFLOW_INTRO') {
      assert.equal(segment.durationInFrames, 300);
      assert.equal(segment.audioFrom, segment.from + 12);
      assert.equal(segment.asset, 'audio/engine/intro-narration.mp3');
      assert.ok(segment.audioFrom + Math.ceil(segment.audioDurationSeconds * 30) <= end);
    } else {
      assert.equal(segment.audioFrom, segment.from + 12);
      assert.ok(segment.audioFrom + Math.ceil(segment.audioDurationSeconds * 30) <= end);
      if(segment.kind!=='ROADMAP')assert.ok(QF3_SCENES[segment.id]||implementationPrompts.variants.some(v=>v.sceneId===segment.id), `Missing scene visual config for ${segment.id}`);
    }
  }
  assert.equal(end, qf3Spec.durationInFrames);
  assert.equal(segmentAt(end - 1).timing.kind, 'END_SCREEN');
  assert.deepEqual(timeline.segments.slice(-3).map(s=>s.kind),['QUICKFLOW_INTRO','OUTRO_THANKS','END_SCREEN']);
  const screen=timeline.segments.at(-1)!;
  assert.equal(screen.from+screen.durationInFrames,end);
  assert.ok(screen.durationInFrames>=5*30&&screen.durationInFrames<=20*30);
  assert.ok(timeline.captions.every(c=>c.to<=screen.from));
});

test('all qf3 narration assets use fixed en-US-GuyNeural voice and match sha256', () => {
  assert.equal(timeline.voice, 'en-US-GuyNeural');
  assert.equal(timeline.voice, audioConfig.englishVoice);
  for (const segment of timeline.segments) {
    if (segment.kind === 'END_SCREEN') continue;
    const bytes = readFileSync(new URL(`../../public/${segment.asset}`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), segment.sha256);
    for (const c of segment.cues) {
      assert.ok(c.startFrame >= 12 && c.startFrame < segment.durationInFrames);
      assert.ok(c.endFrame > c.startFrame && c.endFrame <= segment.durationInFrames);
    }
  }
});

test('qf3 roadmap includes the required implementation chapter and keeps the three-second hold',()=>{
 const roadmap=timeline.segments.find(s=>s.kind==='ROADMAP')!;
 assert.ok(roadmap);
 assert.equal(timeline.segments.filter(s=>s.kind==='ROADMAP').length,1);
 const roadmapView=renderToStaticMarkup(React.createElement(VideoRoadmap,{frame:roadmap.from+300,from:roadmap.from,durationInFrames:roadmap.durationInFrames,chapters:timeline.navigation,revealFrames:timeline.roadmap.revealFrames}));
 assert.match(roadmapView,/aria-label="OUR JOURNEY"/,'qf3 inherits the engine heading without its own copy');
 assert.equal(timeline.navigation.length,7);
 assert.deepEqual(timeline.navigation.map(c=>c.id),['CH01','CH02','CH03','CH04','CH05','CH06','build-it-with-ai']);
 const overview=roadmapLayout(timeline.navigation);
 assert.equal(overview.columns,2);
 assert.equal(overview.rows,4);
 assert.equal(overview.cards.at(-1)!.width,850);
 assert.equal(overview.cards.at(-1)!.height,overview.cards[0].height);
 assert.equal(overview.cards.at(-1)!.x,535);
 assert.equal(overview.cards.at(-1)!.x+overview.cards.at(-1)!.width/2,960);
 assert.equal(overview.cards.at(-1)!.y,794);
 for(const local of [0,12,150,179,300,roadmap.durationInFrames-1]){
  const picture=renderToStaticMarkup(React.createElement(VideoRoadmap,{frame:roadmap.from+local,from:roadmap.from,durationInFrames:roadmap.durationInFrames,chapters:timeline.navigation,revealFrames:timeline.roadmap.revealFrames}));
  assert.equal((picture.match(/data-roadmap-chapter=/g)??[]).length,7);
  for(const chapter of timeline.navigation)assert.ok(picture.includes(chapter.title));
  assert.ok(!picture.includes('data-page='));
 }
 for(const entry of timeline.navigation){
  const chapter=timeline.chapters.find(c=>c.chapterId===entry.id)!;
  assert.equal(entry.title,chapter.title);
  assert.equal(entry.from,chapter.from);
  assert.ok(entry.outcome.length>0);
  const copy=roadmapCardMetrics(entry.title,entry.outcome,850,178);
  assert.equal(copy.contentTop,(178-copy.contentHeight)/2);
  assert.ok(copy.contentTop>=14,'actual QF3 journey copy must retain balanced safe padding');
 }
 assert.equal(roadmap.from,1537,'Approved hook must remain unchanged');
 assert.equal(roadmap.from+roadmap.durationInFrames,timeline.navigation[0].from);
 assert.ok(roadmap.durationInFrames>=8*30&&roadmap.durationInFrames<=15*30);
 assert.equal(roadmap.from+roadmap.durationInFrames-roadmap.audioFrom!-Math.ceil(roadmap.audioDurationSeconds*30),3*30,'the post-audio hold is exactly three seconds');
 assert.ok(timeline.roadmap.revealFrames.at(-1)!+12<=roadmap.audioFrom!-roadmap.from+Math.ceil(roadmap.audioDurationSeconds*30),'all seven entries finish revealing before the hold');
 assert.equal(timeline.navigation.at(-1)!.to,timeline.chapters.find(c=>c.kind==='QUICKFLOW_INTRO')!.from);
});

test('qf3 opening has an audience label, followed by roadmap and numbered content navigation',()=>{
 const navigation={chapters:timeline.navigation,openingLabel:roadmapConfig.openingLabel};
 const headerAt=(frame:number)=>renderToStaticMarkup(React.createElement(SceneCanvas,{
  id:'qf3-opening-header',frame,navigation,soundEnabled:false,scene:'internal',heading:'The question',children:null,
 }));
 for(const frame of [0,21*30,35*30,43*30,49*30,timeline.roadmap.from-1]){
  const html=headerAt(frame);
  assert.match(html,/data-chapter-label="true"[^>]*>The Starting Question</);
  assert.ok(!html.includes('data-chapter-counter='));
 }
 const roadmap=renderToStaticMarkup(React.createElement(VideoRoadmap,{
  frame:timeline.roadmap.from,from:timeline.roadmap.from,durationInFrames:timeline.roadmap.durationInFrames,
  chapters:timeline.navigation,revealFrames:timeline.roadmap.revealFrames,
 }));
 assert.ok(!roadmap.includes(roadmapConfig.openingLabel));
 assert.ok(!roadmap.includes('data-chapter-counter='));
 const firstChapter=headerAt(timeline.navigation[0].from);
 assert.match(firstChapter,/CHAPTER 1 OF 7/);
 assert.match(firstChapter,/data-chapter-label="true"[^>]*>The Missing Connection</);
 assert.ok(!firstChapter.includes(roadmapConfig.openingLabel));
 for(const frame of [-1,timeline.navigation.at(-1)!.to]){
  const html=headerAt(frame);
  assert.ok(!html.includes(roadmapConfig.openingLabel));
  assert.ok(!html.includes('data-chapter-counter='));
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

test('closing components own their narration once without duplicate global audio',()=>{
 const global=timeline.segments.filter(segment=>segment.asset&&segment.audioFrom!==null&&timelineOwnsNarration(segment.kind));
 assert.equal(global.length,41,'all story, roadmap and implementation narration remains on the global track');
 for(const kind of ['QUICKFLOW_INTRO','OUTRO_THANKS','END_SCREEN'])assert.equal(timelineOwnsNarration(kind),false);
 for(const kind of ['PROLOGUE','MAIN','EPILOGUE','ROADMAP'])assert.equal(timelineOwnsNarration(kind),true);
 assert.ok(!global.some(segment=>segment.asset?.includes('intro-narration')||segment.asset?.includes('outro-thanks')));
 assert.match(readFileSync(new URL('./Qf3.tsx',import.meta.url),'utf8'),/timelineOwnsNarration\(s.kind\)/);
});

test('qf3 is registered once, resolves shared functional actor shapes (not qf2 silhouettes), and mounts Vietnamese StudioReviewCaptions', () => {
  const registry = readFileSync(new URL('../index.tsx', import.meta.url), 'utf8');
  assert.equal((registry.match(/id="qf3"/g) ?? []).length, 1);
  const comp = readFileSync(new URL('./Qf3.tsx', import.meta.url), 'utf8');
  assert.ok(comp.includes('StudioReviewCaptions'));
  assert.ok(!comp.includes('timeline.captions'));
  assert.ok(!comp.includes('silhouette='), 'qf3 must use episode-specific artwork instead of qf2 silhouette presets');
  for(const actor of ['guest','ai-model','mcp-client','mcp-server']) assert.ok(comp.includes(`actorKey="${actor}"`));
  assert.ok(comp.includes("actorKey={bookingVariant==='hotel'?'booking-system':bookingVariant}"));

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

  const ytTranslations = JSON.parse(readFileSync(new URL('../../docs/qf3/youtube-translations.json', import.meta.url), 'utf8')) as Record<string, {title: string; description: string}>;
  for (const lang of captionConfig.deliveryLanguages) {
    const p = new URL(`../../docs/qf3/qf3.${lang}.srt`, import.meta.url);
    assert.ok(existsSync(p), `Missing subtitle file for ${lang}`);
    const entry = ytTranslations[lang];
    assert.ok(entry && entry.title.trim().length > 0 && entry.title.length <= 100 && !/[<>]/.test(entry.title), `Invalid YouTube title for ${lang}`);
    assert.ok(entry && entry.description.trim().length > 0 && entry.description.length <= 5000 && !/[<>]/.test(entry.description), `Invalid YouTube description for ${lang}`);
    const blocks = readFileSync(p, 'utf8').trim().split(/\r?\n\r?\n/);
    assert.equal(blocks.length, enBlocks.length);
    for (let i = 0; i < blocks.length; i++) {
      assert.deepEqual(blocks[i].split(/\r?\n/).slice(0, 2), enBlocks[i].split(/\r?\n/).slice(0, 2));
    }
  }

  const review = JSON.parse(readFileSync(new URL('./review-captions.generated.json', import.meta.url), 'utf8'));
  assert.equal(review.sourceEnglishSha256, createHash('sha256').update(readFileSync(enSrtPath)).digest('hex'));
  assert.equal(review.cues.length, enBlocks.length);
  const subtitleManifest=JSON.parse(readFileSync(new URL('../../docs/qf3/subtitles.manifest.json',import.meta.url),'utf8'));
  assert.equal(subtitleManifest.sourceEnglishSha256,review.sourceEnglishSha256,'retiming must refresh subtitle source binding');
  for(const language of captionConfig.deliveryLanguages)assert.equal(subtitleManifest.sha256[language],createHash('sha256').update(readFileSync(new URL(`../../docs/qf3/qf3.${language}.srt`,import.meta.url))).digest('hex'));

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
  for(const card of spec.cards){
   const metrics=raisedCardMetrics(card.title,[card.lines[0]],1040,27,34,76,'icon-row');
   assert.ok(810+metrics.height<=970,`${id}: ${card.title} exceeds footer clearance`);
  }
 }
});


test('hook is a paced story over 30s and chapter activation persists across scene cuts then resets',()=>{
 assert.ok(timeline.chapters[1].from>=30*30);
 assert.ok(timeline.segments.filter(s=>s.chapterId==='CH00'&&s.kind!=='ROADMAP').every(s=>s.audioDurationSeconds>=10));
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
   for(const flow of state.flows){
    const sample=Math.min(segment.from+segment.durationInFrames-1,flow.start+68);
    assert.deepEqual(replayPacketAt(sample,flow.start,flow.route),replayPacketAt(sample,flow.start,flow.route),'seeking preserves motion without a fixed four-second cycle');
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
   assert.ok(Math.abs(anchor.x-(node.x+node.width/2))<45);
  }
 }
});

test('qf3 comparison status cards fit grouped fields and retain every narration reveal',()=>{
 const segment=timeline.segments.find(s=>s.id==='CH05.S05')!;
 for(const [i,lesson] of comparisonAt(segment).entries()){
  const metrics=statusPanelMetrics(lesson.title,lesson.fields,850,470);
  assert.equal(metrics.cells.length,3);
  assert.equal(metrics.cells[0].y,metrics.headerHeight+20);
  assert.equal(metrics.cells.at(-1)!.y+metrics.cells.at(-1)!.height,470-24);
  for(const [index,cell] of metrics.cells.entries()){
   assert.ok(containsBounds({x:0,y:0,width:850,height:470},cell,24));
   assert.equal(cell.at,lesson.fields[index].at);
   assert.equal(cell.value,lesson.fields[index].value);
   assert.ok(cell.labelY-20*.8>=12);
   assert.ok(cell.valueY+(cell.values.length-1)*30+26*.25<=cell.height-12);
   if(index)assert.equal(cell.y-(metrics.cells[index-1].y+metrics.cells[index-1].height),12);
  }
  const render=(frame:number)=>renderToStaticMarkup(React.createElement('svg',null,React.createElement(MechanismPanel,{x:80+i*910,y:300,width:850,height:470,concise:true,template:'status',icon:i===0?'result':'warning',frame,...lesson})));
  const final=render(segment.durationInFrames);
  assert.match(final,/data-status-panel="grouped"/);
  assert.equal((final.match(/data-status-cell="true"/g)??[]).length,3);
  assert.doesNotMatch(final,/>ALTERNATIVE [AB]/);
  for(const field of lesson.fields){
   const before=render(field.at!-1),after=render(field.at!+14);
   assert.ok(before.includes(`data-semantic-field="${field.name}" data-value-revealed="false" opacity="0"`));
   assert.ok(after.includes(`data-semantic-field="${field.name}" data-value-revealed="true" opacity="1"`));
  }
 }
 assert.throws(()=>statusPanelMetrics('A status',[{name:'Value',value:'W'.repeat(100)}],850,470),/field overflow/);
 assert.throws(()=>statusPanelMetrics('A status',[{name:'Value',value:'Result'}],850,130),/panel overflow/);
});

test('semantic panels fit all scene/cue states and preserve the single transaction inputs',()=>{
 let count=0;
 for(const segment of timeline.segments){
  const spec=QF3_SCENES[segment.id];if(!spec)continue;
  for(const local of [0,...segment.cues.map(c=>c.startFrame),segment.durationInFrames-1]){
   const lesson=lessonAt(spec,segment,local);if(!lesson)continue;count++;
   const html=renderToStaticMarkup(React.createElement('svg',null,React.createElement(MechanismPanel,{x:1140,y:300,width:700,height:470,frame:local,template:templatesFor(spec).panel,icon:templatesFor(spec).icon,...lesson})));
   assert.ok(!html.includes('NaN'));assert.match(html,/data-mechanism-panel=/);
   const strip=renderToStaticMarkup(React.createElement('svg',null,React.createElement(MechanismStrip,{x:80,y:786,width:1760,height:184,frame:local,...lesson})));
   assert.match(strip,/data-strip-layout="grouped-fields"/);
   assert.match(strip,/data-strip-title="true" x="880" text-anchor="middle"/);
   assert.doesNotMatch(strip,/<path/,'grouped fields must not reintroduce decorative rules');
   const fieldText=[...strip.matchAll(/data-strip-(?:label|value)="true" x="([^"]+)" text-anchor="middle"/g)];
   const metrics=mechanismStripMetrics(lesson.title,lesson.fields,1760,184);
   assert.equal(fieldText.length,metrics.cells.reduce((sum,cell)=>sum+1+cell.lines.length,0));
   for(const match of fieldText)assert.ok(Math.abs(Number(match[1])-metrics.cells[0].width/2)<.001,'each label and value line has its own centered anchor');
   for(const [i,cell] of metrics.cells.entries()){
    assert.ok(containsBounds({x:0,y:0,width:1760,height:184},cell,24));
    if(i)assert.equal(cell.x-(metrics.cells[i-1].x+metrics.cells[i-1].width),16);
    assert.ok(cell.lines.length<=2);
    assert.ok(Math.abs(cell.textX+cell.textWidth/2-cell.width/2)<.001,'field text group is horizontally centered');
    assert.ok(Math.abs(cell.contentTop+cell.contentHeight/2-cell.height/2)<.001,'field text group is vertically centered');
    assert.ok(cell.textX>=16&&cell.contentTop>=8,'centered text retains safe padding');
   }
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
 const stripAt=(frame:number)=>renderToStaticMarkup(React.createElement('svg',null,React.createElement(MechanismStrip,{x:80,y:786,width:1760,height:184,frame,...lesson})));
 assert.match(stripAt(query.cues[4].startFrame-1),/data-semantic-field="Fri Dec 18 · night 1" data-value-revealed="false" opacity="0"/);
 assert.match(stripAt(query.cues[4].startFrame+14),/data-semantic-field="Fri Dec 18 · night 1" data-value-revealed="true" opacity="1"/);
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


test('qf3 result captions stay clear of the actual connectors during scene continuity and return travel',()=>{
 const timing=timeline.segments.find(s=>s.id==='CH04.S05')!,spec=QF3_SCENES[timing.id];
 for(const local of [0,24,48]){
  const diagram=diagramForMoment(timing,local).diagram,framing=framingFor(spec,diagram);
  for(const track of [diagram.routes.serverToBooking,diagram.routes.bookingToServer])for(let i=0;i<=60;i++){
   const progress=i/60,point=pointOnRoute(track,progress);
   const pose=packetCaptionAt(point,'RECORD',routeHeadingAt(track,progress),framing.anchorRoutes);
   for(const route of framing.anchorRoutes)assert.ok(!routeCrossesBounds(route,pose.bounds,8));
  }
 }
 const source=readFileSync(new URL('./Qf3.tsx',import.meta.url),'utf8');
 assert.ok(source.includes('captionRoutes={current.anchorRoutes}'));
});


test('qf3 shares one complete stable actor-color roster across every diagram scene',()=>{
 const colors=assignActorColors(qf3Actors);
 assert.equal(colors.size,5);
 assert.equal(new Set(colors.values()).size,5);
 assert.equal(colors.get('qf3-server'),'#FB923C');
 assert.equal(colors.get('qf3-booking'),'#34D399');
 for(const spec of Object.values(QF3_SCENES)){
  const ids=framingFor(spec,diagramForScene(spec.sceneId)).visibleActors;
  const visible=[...ids].filter(id=>id!=='host').map(id=>colors.get(`qf3-${id}`));
  assert.ok(visible.every(Boolean),spec.sceneId);
  assert.equal(new Set(visible).size,visible.length,spec.sceneId);
 }
 const source=readFileSync(new URL('./Qf3.tsx',import.meta.url),'utf8');
 assert.ok(source.includes('actors={qf3Actors}'));
});
