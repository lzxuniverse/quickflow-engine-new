import {chapterNavigationDesign} from './tokens';
import {chapterProgressDesign,statusPanelDesign,roadmapCardDesign} from './tokens';
import {assignActorColors,DiagramActorColors} from './actor-colors';
import {actorIdentityPalette} from './tokens';
import {VideoRoadmap,roadmapCardMetrics,roadmapLayout,navigationAt,ChapterProgress} from './index';
import * as Engine from './index';
import {DefaultsExampleView} from './DefaultsExample';
import {introEffectVolumeAt} from './QuickFlowIntro';
import {BadgeFrame,TEMPLATE_CATALOG} from './templates';
import {artworkPoseAt,artworkAttachmentAt,packetCaptionAt,routeCrossesBounds} from './attachments';
import {roundedRoute,routeHeadingAt,pointOnRoute} from './motion';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {EngineTypography} from './typography';
import {ChannelName,channelUnderlineAt} from './ChannelName';
import {channelUnderlineDesign} from './tokens';
import {StageTimingProvider} from './staging';
import {EndScreen} from './EndScreen';
import {activeArtworkAt,activationAmountAt,directionReplayAt,latchedIdsAt,replayProgressAt,replayArrivalAt,activityAt,chapterActivityAt,type ChapterFlow} from './activity';
import {Style2Appearance} from './appearance';
import {IsoNode,SystemBoundary,Connector,Packet,RaisedCard,CompletePrompt,HOT_PROMPT_LANGUAGES,RoutePulse,attachedRoute,nodeLabelAnchor,labeledNodeBounds,diagramRules,visualDefaults,entranceAt,viewAt,resolveCueSounds,OpeningEmphasis,ResultCard,OutroThanks,QuickFlowIntroView,quickFlowIntroSpec,quickFlowIntroChapter,CLOSING_CHAPTER_SEQUENCE,SceneCanvas,channelBranding,resolveChannelBranding,isChannelBrandVisible,semanticActorPalette,resolveActorCategory,resolveActorAccent} from './index';
import {spreadSparseNodes,sparseDiagramLayout,reserveDiagramBounds,unionBounds,fitDiagramView,containsBounds,textBounds} from './layout';
import {actorDefinitions,resolveSemanticActor} from './actors';
import {SemanticActorArtwork} from './ActorArtwork';
import {resolveVisualAnchors,visualAnchorAssets,visualAnchorRowLayout,type VisualAnchorContext} from './visualAnchors';
import {VisualAnchorRow} from './VisualAnchorRow';
import {createHash} from 'node:crypto';
import {channelArtwork} from './tokens';
import {cardLineWidth,promptTextRuns,promptComposerLayout} from './presentation';
import {createPacketReplay,packetMotionDesign} from './packetMotion';
import {packetTravelCues} from '../audio/cue-plan';
import {resolveSceneParticipants,compileWorkflowRecap,compileSequentialFlows,assertWorkflowCoverage,type WorkflowCoverage} from './participation';
import {receiveAt,type PacketReceipt} from './activity';
import {receiveForPort,type RoutePort} from './routing';
import {platformReceivePoint} from './IsoPlatform';

test('receipt ownership selects only the actual input across direction changes and seeks',()=>{
 const endpoints={request:{to:{actor:'server',port:'left'}},data:{to:{actor:'server',port:'right'}},reply:{to:{actor:'client',port:'in'}}};
 const receipts:PacketReceipt[]=[{frame:100,actor:'server',route:'request'},{frame:140,actor:'server',route:'data'},{frame:180,actor:'client',route:'reply'}];
 const port=(id:string,direction:'in'|'out'='in'):RoutePort=>({id,direction,x:0,y:0});
 const cue=(frame:number,actor:string,id:string,direction:'in'|'out'='in')=>receiveForPort(frame,actor,port(id,direction),receipts,endpoints);
 assert.equal(cue(99,'server','left'),undefined);
 assert.equal(cue(100,'server','left')?.portId,'left');
 assert.equal(cue(107,'server','right'),undefined,'request does not flash the other input');
 assert.equal(cue(107,'client','in'),undefined,'sender does not receive its own request');
 assert.equal(cue(107,'server','left','out'),undefined);
 assert.equal(cue(116,'server','left'),undefined,'receipt ends after the existing 16 frames');
 assert.equal(cue(147,'server','right')?.portId,'right');
 assert.equal(cue(147,'server','left'),undefined);
 assert.deepEqual(cue(107,'server','left'),{...receiveAt(107,100),portId:'left'},'reverse seek restores request receipt');
 assert.throws(()=>receiveForPort(100,'server',port('left'),[{frame:100,actor:'server',route:'reply'}],endpoints),/route target/);
 const concurrent=[{frame:100,actor:'server',route:'request'},{frame:100,actor:'server',route:'data'}];
 assert.equal(receiveForPort(107,'server',port('right'),concurrent,endpoints)?.portId,'right');
 assert.equal(receiveForPort(107,'server',port('left'),concurrent,endpoints)?.portId,'left');
});

test('input pulses move toward the platform center from every side, independently of artwork pose',()=>{
 for(const [width,height] of [[140,100],[260,240],[280,240]]){
  const center={x:width/2,y:height-width*.49+40*(width*1.14/240)};
  for(const side of ['left','right','top','bottom'] as const){
   const port=platformSideAnchor(width,height,side);
   let distance=Infinity;
   for(const travel of [0,.25,.5,.75,1]){
    const point=platformReceivePoint(width,height,port,travel),next=Math.hypot(point.x-center.x,point.y-center.y);
    assert.ok(next<distance,`${side} must move inward`);distance=next;
    assert.ok(point.x>=Math.min(port.x,center.x)&&point.x<=Math.max(port.x,center.x));
    assert.ok(point.y>=Math.min(port.y,center.y)&&point.y<=Math.max(port.y,center.y));
   }
  }
 }
 const width=260,height=240;
 const left={id:'left',...platformSideAnchor(width,height,'left'),direction:'in' as const},right={id:'right',...platformSideAnchor(width,height,'right'),direction:'in' as const};
 const cue=receiveAt(107,100);
 const render=(ports:Engine.NodePort[],frame=107)=>renderToStaticMarkup(<svg><StageTimingProvider value={{frame,fps:30,origin:0}}><IsoNode id="receive-target" x={0} y={0} width={width} height={height} role="verifier" actorKey="mcp-server" label="Server" activeSince={0} showPorts={false} ports={ports}/></StageTimingProvider></svg>);
 const ports=[left,{...right,receive:{...cue,portId:'right'}},{...right,id:'output',direction:'out' as const,receive:cue}];
 for(const frame of [107,197]){
  const html=render(ports,frame);
  assert.match(html,/data-platform-input-pulses="true" clip-path="url\(#platform-[^)]+-receive-clip\)"/);
  assert.match(html,/data-testid="receive-target-right-inward" data-receive-port="right"/);
  assert.ok(!html.includes('receive-target-left-inward')&&!html.includes('receive-target-output-inward'));
  assert.ok(html.indexOf('receive-target-right-inward')<html.indexOf('receive-target-artwork'),'pulse is fixed under platform, outside transformed artwork');
 }
 const ambiguous=render([{...left,receive:cue},{...right,receive:cue}]);
 assert.match(ambiguous,/data-platform-receive="true"/);
 assert.ok(!ambiguous.includes('data-platform-input-pulses'),'legacy actor-only broadcast keeps perimeter feedback without guessed ports');
 assert.match(render([{...left,receive:cue}]),/receive-target-left-inward/,'unambiguous legacy input stays compatible');
 assert.ok(!render([{...left,receive:{...cue,portId:'right'}}]).includes('data-platform-input-pulses'),'wrong bound port is rejected');
 assert.equal(Engine.receiveForPort,receiveForPort);
 assert.equal(Engine.platformReceivePoint,platformReceivePoint);
});

test('workflow coverage rejects missing replies and distinguishes intentional stages from static explanations',()=>{
 const routes={call:['client','server'],query:['server','data'],data:['data','server'],result:['server','client']} as const;
 const participants=new Set(['client','server','data']);
 const flows=(['call','query','data','result'] as const).map((route,index)=>({route,start:index*60,end:(index+1)*60,id:'illustration',label:'Protocol pattern',outcome:'pending' as const}));
 const contract:WorkflowCoverage<keyof typeof routes>={kind:'exchange',routes:['call','query','data','result'],reason:'Explain the shared request/integration/result pattern.'};
 const input={contract,flows,routes,participants,from:0,to:300};
 assert.doesNotThrow(()=>assertWorkflowCoverage(input));
 assert.throws(()=>assertWorkflowCoverage({...input,contract:undefined}),/Missing narrated/);
 assert.throws(()=>assertWorkflowCoverage({...input,flows:flows.slice(0,2)}),/Incomplete workflow/);
 assert.throws(()=>assertWorkflowCoverage({...input,flows:[flows[1],flows[0],flows[2],flows[3]].map((flow,index)=>({...flow,start:index*60,end:(index+1)*60}))}),/path\/order/);
 assert.throws(()=>assertWorkflowCoverage({...input,contract:{kind:'exchange',routes:['query'],reason:'Incorrectly one-way.'},flows:[flows[1]]}),/connected return/);
 assert.throws(()=>assertWorkflowCoverage({...input,participants:new Set(['client','server'])}),/hidden participant/);
 assert.throws(()=>assertWorkflowCoverage({...input,to:220}),/complete inside/);
 assert.throws(()=>assertWorkflowCoverage({...input,flows:flows.map((flow,index)=>index===1?{...flow,start:50}:flow)}),/overlap/);
 assert.doesNotThrow(()=>assertWorkflowCoverage({...input,flows:[flows[0]],contract:{kind:'stage',routes:['call'],reason:'The response is explained in the next named scene.'}}));
 const still:WorkflowCoverage<keyof typeof routes>={kind:'static',reason:'Explain schema fields without running a query.'};
 assert.doesNotThrow(()=>assertWorkflowCoverage({...input,contract:still,flows:[]}));
 assert.throws(()=>assertWorkflowCoverage({...input,contract:still}),/invent packet activity/);
 assert.throws(()=>assertWorkflowCoverage({...input,contract:{kind:'static',reason:''},flows:[]}),/Missing narrated/);
 assert.doesNotThrow(()=>assertWorkflowCoverage({...input,flows:[flows[0],{...flows[1],start:0,end:60}],contract:{kind:'stage',routes:['call','query'],parallel:true,reason:'Explicit concurrent independent branches in the authored content.'}}));
});

test('scene participation is explicit and workflow recaps cannot leave an actor unengaged',()=>{
 const groups=[{owner:'application',members:['model','client']}];
 assert.deepEqual([...resolveSceneParticipants(['model'],{groups})],['model','application'],'ownership must not pull in a second child');
 assert.throws(()=>resolveSceneParticipants(['model'],{flows:[['model','client']]}),/not a scene participant/);
 assert.throws(()=>resolveSceneParticipants(['model','model']),/Duplicate/);
 assert.throws(()=>resolveSceneParticipants(['user','model'],{summary:{workflow:['user','model','backend'],beats:[{actors:['user','model']}]}}),/omits actor/);
 assert.throws(()=>resolveSceneParticipants(['user','model','backend'],{summary:{workflow:['user','model','backend'],beats:[{actors:['model','backend']}]}}),/no participation beat: user/);
 assert.throws(()=>resolveSceneParticipants(['user','model','unrelated'],{summary:{workflow:['user','model'],beats:[{actors:['user','model']}]}}),/unrelated actor/);
 assert.equal(resolveSceneParticipants(['user','model','backend'],{summary:{workflow:['user','model','backend'],beats:[{actors:['user','model']},{actors:['model','backend']},{actors:['backend','user']}]}}).size,3);
 const beats=[{key:'question',at:0,route:'out' as const,actors:['user','service'],id:'Q',label:'Question'},
  {key:'answer',at:20,after:'question',route:'back' as const,actors:['service','user'],id:'A',label:'Answer'}];
 const input={beats,routes:{out:['user','service'] as const,back:['service','user'] as const},start:0,end:200,fps:30,sampleAt:()=>({points:[{x:0,y:0},{x:220,y:0}],cameraScale:1})};
 const recap=compileWorkflowRecap(input);
 assert.equal(recap.flights[1].start,recap.flights[0].arrival+1,'next beat waits for a visible actual arrival');
 assert.equal(recap.receipts.at(-1)!.actor,'user','the workflow returns its answer to the initiating actor');
 assert.throws(()=>compileWorkflowRecap({...input,end:30}),/cannot complete/);
 assert.throws(()=>compileWorkflowRecap({...input,beats:[{...beats[0],after:'missing'}]}),/Unresolved/);
});

test('a sequential exchange finishes each hop without restarting requests during its return',()=>{
 const routes={request:['user','app'],query:['app','backend'],record:['backend','app'],answer:['app','user']} as const;
 const flow=(route:keyof typeof routes,start:number,id:string=route,transactionId='one')=>({route,start,id,transactionId,label:id,outcome:'pending' as const,until:900});
 const input={flows:[flow('request',0),flow('query',20),flow('record',40),flow('answer',60),flow('request',250,'FLOW'),flow('query',260,'FLOW')],routes,start:0,end:900,fps:30,sampleAt:()=>({points:[{x:0,y:0},{x:220,y:0}],cameraScale:1})};
 const compiled=compileSequentialFlows(input);
 assert.deepEqual(compiled.flows.map(flow=>flow.route),['request','query','record','answer']);
 for(let i=1;i<compiled.flows.length;i++)assert.ok(compiled.flows[i].start>=compiled.flows[i-1].end!);
 const state=(frame:number)=>chapterActivityAt(frame,[{frame:0,ids:['user','app','backend']}],compiled.flows,routes);
 for(const flow of compiled.flows){
  assert.equal(state(flow.start+10).movingFlows.length,1);
  assert.equal(state(flow.start+10).movingFlows[0].route,flow.route);
 }
 assert.equal(state(compiled.flows.at(-1)!.end!).movingFlows.length,0);
 assert.equal(state(899).active.size,3,'packet completion must not dim the participating actors');
 assert.equal(compiled.receipts.at(-1)!.actor,'user');
 assert.deepEqual(state(20),state(20),'seeks do not inherit playback history');
 const separate=compileSequentialFlows({...input,flows:[...input.flows,flow('request',500,'new','two')]});
 assert.equal(separate.flows.at(-1)!.start,500,'only an explicitly distinct example starts another same-direction operation');
 const nextOperation=compileSequentialFlows({...input,flows:[...input.flows,flow('query',500,'another-call')]});
 assert.equal(nextOperation.flows.at(-1)!.id,'another-call','an explicitly different message identity is not swallowed as repeated focus');
 assert.throws(()=>compileSequentialFlows({...input,end:30}),/cannot complete/);
});
import {platformSideAnchor} from './IsoPlatform';
import {cardTextOpacityAt,singleIdeaTiming,narratedItemAt,spokenCueFrame} from './textTiming';
import {MechanismPanel,MechanismStrip} from './MechanismPanel';

test('semantic text timing follows measured words and remains deterministic when seeking',()=>{
 const words=[{text:'Let’s',startSeconds:0,endSeconds:.2},{text:'check,',startSeconds:.3,endSeconds:.6},{text:'then',startSeconds:.7,endSeconds:.9},{text:'CHECK.',startSeconds:1.2,endSeconds:1.5}];
 assert.equal(spokenCueFrame(words,"let's check",{offsetFrames:12}),12);
 assert.equal(spokenCueFrame(words,'check',{fps:24,offsetFrames:12,occurrence:2}),41);
 assert.throws(()=>spokenCueFrame(words,'missing phrase'),/not found/);
 assert.throws(()=>spokenCueFrame(words,'check',{occurrence:3}),/not found/);
 assert.throws(()=>spokenCueFrame(words,'check',{fps:0}),/Invalid/);
 assert.throws(()=>spokenCueFrame(words,'check',{offsetFrames:NaN}),/Invalid/);
 const items=[{titleAt:100,id:'later'},{titleAt:20,id:'earlier'}];
 assert.equal(narratedItemAt(items,19),undefined);
 for(const frame of [120,20,99,100,20])assert.equal(narratedItemAt(items,frame)?.id,frame<100?'earlier':'later');
});

test('multi-idea cards and panels reveal semantic groups without layout shifts or dim future data',()=>{
 assert.deepEqual(cardTextOpacityAt(),{title:1,body:1});
 assert.deepEqual(cardTextOpacityAt({frame:40,titleAt:10,bodyAt:50}),{title:1,body:0});
 const render=(frame:number)=>renderToStaticMarkup(<svg><RaisedCard x={0} y={0} width={800} title="A complete title" lines={['One complete supporting idea','Another related teaching point']} textTiming={{frame,titleAt:10,bodyAt:50}}/></svg>);
 const early=render(40),late=render(64);
 assert.match(early,/data-card-title="true"[^>]*opacity="1">A complete title/);
 assert.match(early,/data-card-body="true"[^>]*opacity="0">One complete supporting idea/);
 assert.equal(early.replace(/opacity="[^"]+"/g,''),late.replace(/opacity="[^"]+"/g,''));
 const result=renderToStaticMarkup(<svg><ResultCard x={0} y={0} width={600} title="Result" detail="Complete supporting idea" state={{label:'Verified',outcome:'verified'}} textTiming={{frame:40,titleAt:10,bodyAt:50}}/></svg>);
 assert.match(result,/data-result-card="true" data-card-reveal="together" opacity="0"/);
 assert.match(result,/data-result-state="verified"/);
 assert.doesNotMatch(result,/<text[^>]*opacity=/,'a one-idea result and its state share their complete surface fade');
 for(const Component of [MechanismPanel,MechanismStrip]){
  const panel=(frame:number)=>renderToStaticMarkup(<svg><Component x={0} y={0} width={800} height={470} title="Context" eyebrow="" note="" fields={[{name:'Result',value:'Complete value',at:50}]} frame={frame}/></svg>);
  assert.match(panel(49),/data-semantic-field="Result" data-value-revealed="false" opacity="0"/);
  assert.match(panel(57),/data-semantic-field="Result" data-value-revealed="false" opacity="0.5"/);
  assert.match(panel(64),/data-semantic-field="Result" data-value-revealed="true" opacity="1"/);
  const field=panel(57).match(/<g data-semantic-field="Result"[^>]*>(.*?)<\/g>/)![1];
  assert.doesNotMatch(field,/<text[^>]*opacity=/,'field labels and values share one reveal');
 }
});

test('single-idea cards fade their surface, icon, title and wrapped summary together at the later safe cue',()=>{
 assert.deepEqual(singleIdeaTiming({frame:20,titleAt:10,bodyAt:50}),{frame:20,titleAt:50,bodyAt:50});
 assert.equal(singleIdeaTiming({titleAt:70,bodyAt:50}).bodyAt,70,'never reveal either semantic part before its safe cue');
 const summary='One complete supporting sentence can wrap over several lines while remaining a single semantic idea for the audience.';
 const render=(frame:number)=>renderToStaticMarkup(<svg><Engine.TakeawayCard x={0} y={0} width={600} title="A complete title" summary={summary} icon="warning" textTiming={{frame,titleAt:10,bodyAt:50}}/></svg>);
 const hidden=render(40),half=render(57),complete=render(64);
 for(const [html,opacity] of [[hidden,0],[half,.5],[complete,1]] as const){
  assert.match(html,new RegExp(`data-card-reveal="together" opacity="${opacity}"`));
  assert.doesNotMatch(html,/<text[^>]*opacity=/,'no independent title/body fade can split a one-idea card');
  assert.ok((html.match(/data-card-body="true"/g)??[]).length>1,'line wrapping does not create separate ideas');
 }
 assert.equal(hidden.replace(/opacity="[^"]+"/g,''),complete.replace(/opacity="[^"]+"/g,''),'final geometry and text stay reserved before the common reveal');
 assert.equal(render(57),half,'reverse seeking restores the same whole-card fade');
 const untimed=renderToStaticMarkup(<svg><Engine.TakeawayCard x={0} y={0} width={600} title="Static title" summary="Static summary"/></svg>);
 assert.match(untimed,/data-card-reveal="staged" opacity="1"/,'untimed callers retain their existing visible surface');
});

test('real-world anchors require reliable context and offline approved assets',()=>{
 const context:VisualAnchorContext={purpose:'practical-example',focal:true,from:0,until:120};
 assert.equal(resolveVisualAnchors('calendar',context).logos[0]?.name,'Google Calendar');
 assert.equal(resolveVisualAnchors('host',{...context,category:'ai-application'}).logos[0]?.name,'ChatGPT');
 assert.equal(resolveVisualAnchors('booking-system',context).logos[0]?.name,'Cloudbeds');
 for(const actor of ['guest','unknown','database','file-system'])assert.equal(resolveVisualAnchors(actor,context).logos.length,0,actor);
 for(const change of [{focal:false},{dense:true},{alreadyEstablished:true},{purpose:'mechanism' as const},{purpose:'packet-flow' as const},{relation:'verified-integration' as const}]){
  assert.equal(resolveVisualAnchors('calendar',{...context,...change}).logos.length,0);
 }
 assert.equal(resolveVisualAnchors('calendar').logos.length,0);
 assert.equal(resolveVisualAnchors('client',context).logos.length,0,'generic client is not automatically an AI application');
 assert.equal(resolveVisualAnchors('ai-agent',context).logos.length,0,'agent is not automatically a workflow SaaS');
 assert.equal(resolveVisualAnchors('ai-model',context).logos[0]?.name,'GPT models','model must resolve model-family metadata, not application metadata');
 assert.equal(resolveVisualAnchors('mcp-client',context).logos[0]?.name,'Claude Desktop');
 assert.equal(resolveVisualAnchors('mcp-server',context).logos[0]?.name,'GitHub MCP Server');
 assert.equal(resolveVisualAnchors('booking-system',{...context,category:'booking-platform'}).logos.length,0,'PMS is not a marketplace');
 for(const asset of Object.values(visualAnchorAssets)){
  const bytes=readFileSync(new URL(`../../public/${asset.path}`,import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256);
  assert.ok(bytes.length>500);
  if(asset.path.endsWith('.svg'))assert.doesNotMatch(bytes.toString(),/<script|(?:href|src)=["']https?:/);
 }
 // Git's Windows checkout filters must preserve the same approved source bytes.
 const checked=new Set<string>();
 for(const asset of Object.values(visualAnchorAssets))if(asset.path.endsWith('.svg')&&!checked.has(asset.path)){
  checked.add(asset.path);
  const bytes=execFileSync('git',['-c','core.autocrlf=true','cat-file','--filters',`HEAD:public/${asset.path}`],{cwd:new URL('../../',import.meta.url)});
  assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,`Windows checkout altered ${asset.path}`);
 }
 const available={x:0,y:0,width:600,height:300},anchor={x:300,y:100};
 const layout=visualAnchorRowLayout(anchor,1,available);
 assert.ok(layout.visible);
 assert.equal(layout.bounds.x+layout.bounds.width/2,anchor.x);
 assert.equal(visualAnchorRowLayout(anchor,1,available,[layout.bounds]).visible,false);
 assert.equal(visualAnchorRowLayout(anchor,1,undefined).visible,false);
 assert.equal(visualAnchorRowLayout(anchor,1,available,[],30,false,.3).visible,false);
 const html=renderToStaticMarkup(<svg><VisualAnchorRow actor="calendar" owner="schedule" anchor={anchor} context={context} placement={{available}} frame={60} active/></svg>);
 assert.match(html,/data-anchor-product="Google Calendar"/);
 assert.match(html,/preserveAspectRatio="xMidYMid meet"/);
 assert.doesNotMatch(html,/<rect|<filter|https?:/);
 const hidden=renderToStaticMarkup(<svg><VisualAnchorRow actor="calendar" owner="schedule" anchor={anchor} context={context} placement={{available}} frame={120} active/></svg>);
 assert.doesNotMatch(hidden,/<image/);
});

test('functional vocabulary resolves renderable distinct shapes, aliases and independent state effects',()=>{
 const shapes=new Set<string>();
 for(const [actor,definition] of Object.entries(actorDefinitions)){
  const resolved=resolveSemanticActor({actor});
  assert.equal(resolved.diagnostic,undefined,actor);
  assert.equal(resolved.category,definition.category);
  assert.equal(resolved.accent,semanticActorPalette[definition.category]);
  assert.notEqual(resolved.shape,'neutral-object');
  assert.ok(!shapes.has(resolved.shape),`Duplicate geometry family: ${actor}`);
  shapes.add(resolved.shape);
  assert.deepEqual(resolved.stateEffects,['idle','receiving','processing','resolved','rejected']);
  for(const alias of definition.aliases) assert.equal(resolveSemanticActor({actor:alias}).functionalActor,actor);
  const html=renderToStaticMarkup(<svg><SemanticActorArtwork actor={actor}/></svg>);
  assert.match(html,/<(?:path|polygon|rect|ellipse)/,actor);
  assert.doesNotMatch(html,/NaN|undefined|neutral-object/);
 }
 assert.equal(shapes.size,27);
 assert.equal(resolveSemanticActor({actor:'mystery-box',role:'server'}).shape,'neutral-object');
 assert.match(resolveSemanticActor({actor:'mystery-box'}).diagnostic!,/Unresolved/);
 assert.equal(resolveSemanticActor({category:'data'}).shape,'neutral-object');
 assert.equal(resolveSemanticActor({actor:'MCP_Client'}).functionalActor,'mcp-client');
});

test('booking and calendar geometry differ without text, color or badges and fit shared node path',()=>{
 const markup=(actor:string)=>renderToStaticMarkup(<svg><IsoNode id="actor" actorKey={actor} role="server" x={0} y={0} width={390} height={240} label="Actor" ports={[]} artwork={<circle r="999"/>}/></svg>);
 const booking=markup('booking-system'),calendar=markup('calendar');
 assert.match(booking,/data-semantic-shape="room-inventory"/);
 assert.match(calendar,/data-semantic-shape="calendar-grid"/);
 for(const html of [booking,calendar]){
  assert.match(html,/data-actor-accent="#60A5FA"/);
  assert.doesNotMatch(html,/r="999"|>402<|>CAL</);
 }
 assert.match(booking,/data-iso-solid="glass-box"/);
 assert.match(calendar,/data-iso-solid="panel"/);
});

const source={x:100,y:200,width:140,height:100,ports:[{id:'out',x:140,y:50,direction:'out' as const}]};
const target={x:500,y:200,width:140,height:100,ports:[{id:'in',x:0,y:50,direction:'in' as const}]};

test('engine typography keeps nested labels flat, readable and case-preserving',()=>{
 const html=renderToStaticMarkup(<svg><EngineTypography/><g><text>Nested label</text></g></svg>);
 assert.match(html,/data-engine-typography=/);
 assert.match(html,/font-family:Arial, Helvetica, sans-serif !important/);
 assert.match(html,/text-transform:none !important/);
 assert.match(html,/filter:none !important/);
 assert.match(html,/stroke:none !important/);

 assert.ok(!html.includes('QuickFlow Reference'));



 assert.ok(!html.includes('feSpecularLighting'));

 for(const name of ['scene.tsx','QuickFlowIntro.tsx','../style2-lab.tsx']){
  assert.match(readFileSync(new URL(name,import.meta.url),'utf8'),/<EngineTypography\/>/);
 }
 assert.ok(textBounds('WWWW',{x:0,y:0},30).width>textBounds('IIII',{x:0,y:0},30).width);
 assert.ok(textBounds('lowercase',{x:0,y:0},30).width<textBounds('LOWERCASE',{x:0,y:0},30).width);
});

test('normal shared entry inherits compact/plain nodes and dark cards without episode dependencies',()=>{
 const html=renderToStaticMarkup(<svg><IsoNode id="new-source" role="client" {...source} label="Source" accent="#69E8FF"/><IsoNode id="focal" role="verifier" {...target} treatment="hero" label="Check" accent="#FFD477"/><RaisedCard x={100} y={500} width={600} title="Current step" lines={['Follow the request.']}/></svg>);
 assert.match(html,/data-treatment="compact"/);assert.match(html,/data-treatment="hero"/);
 assert.match(html,/data-label-style="plain"/);assert.match(html,/data-card-material="dark-glass"/);
 assert.equal((html.match(/data-engine-platform="layered-isometric"/g)??[]).length,2);
 assert.equal((html.match(/data-platform-orbit="focus"/g)??[]).length,1);
 const resources=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(resources).size,resources.length,'shared foundations must not collide in one scene');
 const unlit=renderToStaticMarkup(<Style2Appearance glow={false} outlines={false}><svg><IsoNode id="unlit" role="client" {...source} label="Source" accent="#69E8FF"/></svg></Style2Appearance>);
 assert.match(unlit,/data-engine-platform="layered-isometric"/);
 assert.ok(!unlit.includes('data-platform-light="bloom"'));
 assert.ok(!html.includes('NaN')&&!unlit.includes('NaN'));

 assert.ok(!html.includes('data-label-plate')&&!html.includes('data-owner-leader'));
 const p=nodeLabelAnchor(source);assert.equal(p.y,source.y+source.height+50);
 assert.ok(containsBounds(labeledNodeBounds(source,'Source'),textBounds('Source',p,30)));
 for(const name of ['index.ts','DefaultsExample.tsx'])assert.ok(!readFileSync(new URL(name,import.meta.url),'utf8').includes('qf2'));
});

test('shared route keeps both actual ports and compact neutral packet identity; cyan lead is bounded',()=>{
 const points=attachedRoute({node:source,port:'out'},{node:target,port:'in'});
 assert.deepEqual(points,[{x:240,y:250},{x:500,y:250}]);
 const html=renderToStaticMarkup(<svg><Connector id="new-route" points={points}/><Packet id="R" label="Request R" x={360} y={250} outcome="pending"/><RoutePulse id="request" points={points} progress={.5} moving outcome="pending"/></svg>);
 assert.match(html,/M240 250 L500 250/);assert.match(html,/stroke-width="3"/);
 assert.match(html,/data-message-label="Request R"/);assert.match(html,/>R<\/text>/);
 assert.ok(html.includes(visualDefaults.packetLead));assert.equal(diagramRules.routeWidth,3);
 const stopped=renderToStaticMarkup(<svg><RoutePulse id="request" points={points} progress={1} moving={false} outcome="verified"/></svg>);
 assert.ok(!stopped.includes('leading-pulse'));
});


test('cue entrances and continuous views settle once and restore exactly on reverse seek',()=>{
 assert.equal(entranceAt(4,10).opacity,0);assert.equal(entranceAt(50,10).opacity,1);
 const from={x:0,y:0,scale:1},to={x:-95,y:-45,scale:1.12};
 assert.deepEqual(viewAt(0,72,from,to),from);assert.deepEqual(viewAt(120,72,from,to),to);
 const midway=viewAt(84,72,from,to);assert.deepEqual(midway,viewAt(84,72,from,to));
 assert.ok(midway.scale>1&&midway.scale<1.12);
 const html=renderToStaticMarkup(<svg><OpeningEmphasis statement="Follow the cause." detail="Make the mechanism visible."/><ResultCard title="Identity" detail="Keep one request identity." x={0} y={0} width={550}/></svg>);
 assert.match(html,/data-layout="opening-emphasis"/);assert.match(html,/data-result-card="true"/);
});

test('event audio has default source assets and respects explicit speech gaps',()=>{
 assert.equal(resolveCueSounds([{id:'default-arrival',kind:'arrival',frame:50}],[{from:0,to:100}]).length,1);
 const travel=resolveCueSounds([{id:'R',kind:'travel',frame:20,durationSeconds:50/30}])[0];assert.equal(travel.durationFrames,50);assert.ok(travel.volume<=.06);assert.ok(travel.asset.endsWith('flow-travel.wav'));
 const long=resolveCueSounds([{id:'long-route',kind:'travel',frame:20,durationSeconds:12}])[0];assert.equal(long.playbackRate,2/12);
 const parallel=resolveCueSounds(Array.from({length:7},(_,i)=>({id:String(i),kind:'travel' as const,frame:20,durationSeconds:50/30})));
 assert.ok(parallel.reduce((sum,c)=>sum+c.volume,0)<=.0450001);
 const cue={id:'arrival',kind:'arrival' as const,frame:50,asset:'audio/engine/mechanical-transition.wav',durationSeconds:.8};
 assert.deepEqual(resolveCueSounds([cue],[{from:0,to:60}]),[]);
 const scheduled=resolveCueSounds([cue],[{from:40,to:90}]);assert.equal(scheduled.length,1);assert.equal(scheduled[0].durationFrames,24);assert.ok(scheduled[0].volume<=.2);
});

test('movement audio follows every explicitly repeated pass without restarting at scene cuts',()=>{
 const replay=createPacketReplay({start:0,end:300,fps:30,playback:'repeat',clearance:0,sampleAt:()=>({points:[{x:0,y:0},{x:330,y:0}],cameraScale:1})});
 const passes=replay.passes();
 assert.ok(passes.length>=3,'later visual passes must be represented');
 const cues=packetTravelCues('request',passes,[{from:0,to:50},{from:50,to:100},{from:109,to:300}]);
 assert.equal(cues[0].frame,0);assert.equal(cues[0].durationSeconds,3,'adjacent visible scenes keep one continuous pass');
 for(const frame of [45,150,250])assert.equal(cues.filter(cue=>frame>=cue.frame&&frame<cue.frame+cue.durationSeconds!*30).length,1);
 for(const frame of [95,105,205])assert.equal(cues.filter(cue=>frame>=cue.frame&&frame<cue.frame+cue.durationSeconds!*30).length,0,'invisible reposition is silent');
 assert.ok(cues.every(cue=>cue.kind==='travel'),'replay sound never creates arrival/verified/error operation events');
 const clipped=resolveCueSounds(packetTravelCues('clipped',[{from:0,to:120}],[{from:30,to:60},{from:75,to:90}]))[0];
 assert.equal(clipped.playbackRate,.5,'partial visibility retains the full-pass playback rate');
 assert.equal(clipped.trimBefore,15,'partial visibility seeks into the original source instead of restarting it');
 assert.equal(clipped.durationFrames,30);
 assert.throws(()=>packetTravelCues('bad',[{from:5,to:4}],[{from:0,to:10}]),/pass window/);
 assert.throws(()=>resolveCueSounds([{id:'bad',kind:'travel',frame:10,durationSeconds:1,motionWindow:{from:20,to:50}}]),/motion sound window/);
});

test('shared outro scene and ~5s voiceover asset are present and valid',()=>{
 const html=renderToStaticMarkup(<svg><OutroThanks/></svg>);
 assert.match(html,/data-layout="outro-thanks"/);
 assert.match(html,/THANKS FOR WATCHING/);
 assert.match(html,/LIKE • SUBSCRIBE • SHARE/);
 const outro=JSON.parse(fs.readFileSync('config/outro.json','utf8'));
 assert.equal(outro.voice,'en-US-GuyNeural');
 assert.ok(outro.audioDurationSeconds>=3&&outro.audioDurationSeconds<=5.5);
 assert.ok(outro.durationInFrames>=150&&outro.durationInFrames<=180);
 assert.ok(fs.existsSync(`public/${outro.asset}`));
});

test('CompletePrompt renders a full prompt in one single card and supports 3-5 hot language variants',()=>{
 const single=renderToStaticMarkup(<svg><CompletePrompt prompt="Implement defensive webhook checks before business side effects."/></svg>);
 assert.equal((single.match(/data-card-face="true"/g)??[]).length,1);
 assert.match(single,/data-full-prompt="true"/);
 const variants=HOT_PROMPT_LANGUAGES.map(language=>({language,prompt:`Implement verification in ${language} before booking mutations.`}));
 const multi=renderToStaticMarkup(<svg><CompletePrompt variants={variants} activeIndex={1}/></svg>);
 assert.equal((multi.match(/data-card-face="true"/g)??[]).length,1);
 assert.match(multi,/data-prompt-language="Python"/);
 assert.match(multi,/data-prompt-count="5"/);
 assert.equal((multi.match(/data-prompt-tab="/g)??[]).length,5);
 assert.match(multi,/data-card-body="true"[^>]*font-size="32"/);
 assert.match(multi,/data-prompt-composer="agent-input"/);
 assert.match(multi,/data-composer-header="true"/);
 assert.match(multi,/data-composer-input="true"/);
 assert.match(multi,/data-composer-toolbar="true"/);
 assert.ok(!single.includes('data-prompt-composer'),'legacy prompt-only presentation stays compatible');
 assert.throws(()=>renderToStaticMarkup(<svg><CompletePrompt variants={[{language:'Example',title:'Heading '.repeat(100),prompt:'Do this task.'}]}/></svg>),/toolbar width/);
 assert.throws(()=>renderToStaticMarkup(<svg><CompletePrompt variants={[{language:'Example',prompt:'Long complete instruction. '.repeat(250)}]}/></svg>),/do not clip text or shrink type/);
 assert.throws(()=>renderToStaticMarkup(<svg><CompletePrompt variants={[{language:'Example',prompt:'identifier'.repeat(100)}]}/></svg>),/do not clip text or shrink type/);
});

test('prompt accents preserve copy and classify technical text without episode-specific rules',()=>{
 const copy='Build an API using user_id and isReady; READY means true. Test tools/call. Docs: https://example.com/sdk. Preserve café, < and >.';
 const terms=['Build','user_id','isReady','READY','true','tools/call'];
 const runs=promptTextRuns(copy,terms);
 assert.equal(runs.map(run=>run.text).join(''),copy);
 for(const [text,kind] of [['Build','instruction'],['user_id','identifier'],['isReady','identifier'],['READY','literal'],['true','literal'],['tools/call','identifier'],['https://example.com/sdk.','reference']]){
  assert.ok(runs.some(run=>run.text===text&&run.kind===kind),`${text}: ${kind}`);
 }
 assert.ok(!promptTextRuns(copy).some(run=>run.kind==='instruction'),'ordinary verbs are not automatically emphasized');
 assert.ok(!promptTextRuns(copy,[]).some(run=>run.kind==='identifier'||run.kind==='literal'),'authored empty selection keeps only references accented');
 const html=renderToStaticMarkup(<svg><EngineTypography/><CompletePrompt variants={[{language:'Example',prompt:copy,highlightTerms:terms}]}/></svg>);
 for(const kind of ['instruction','identifier','literal','reference'])assert.ok(html.includes(`data-prompt-token="${kind}"`));
 assert.match(html,/data-prompt-token="reference"[^>]*text-decoration="underline"/);
 assert.ok(html.includes('[data-prompt-token="identifier"] {fill:#67E8F9 !important;}'));
});

test('prompt composer adapts to paragraph length with full-width equal tabs and protected padding',()=>{
 const short={language:'Example',prompt:'Validate inputs and return a structured response.'};
 const paragraphs=Array.from({length:3},()=>(short.prompt+' ').repeat(8).trim());
 const long={...short,prompt:paragraphs.join(' '),paragraphs};
 const compact=promptComposerLayout(short,3),expanded=promptComposerLayout(long,3);
 assert.ok(expanded.y<compact.y,'longer copy uses available space above');
 for(const variant of [short,long])for(const count of [1,3,5]){
  const layout=promptComposerLayout(variant,count);
  assert.ok(layout.y>=208&&layout.y<=264);
  assert.equal(layout.y+layout.height,970,'footer stays on its existing surface');
  assert.ok(Math.abs(layout.tabWidth*count+14*(count-1)-layout.width)<.001,'tabs span the entire panel equally');
  assert.ok(layout.rows.at(-1)!.baseline+32*.28+32<=layout.input.height+.001);
  assert.equal(layout.rows.map(row=>row.text).join(' '),variant.prompt.replace(/\s+/g,' ').trim());
 }
 assert.throws(()=>promptComposerLayout({...short,paragraphs:['Different copy']},3),/canonical copy/);
});

test('QuickFlowIntro renders 10s (300-frame) Iron-Man-style intro with circuit traces, 3 crystals, texts and audio',()=>{
 assert.equal(quickFlowIntroSpec.durationInFrames,300);
 assert.equal(quickFlowIntroSpec.fps,30);
 assert.deepEqual(CLOSING_CHAPTER_SEQUENCE,['quickflowintro','thanks-for-watching']);
 assert.equal(quickFlowIntroChapter.id,'quickflowintro');
 assert.equal(quickFlowIntroChapter.durationInFrames,300);
 const html=renderToStaticMarkup(<QuickFlowIntroView frame={200}/>);
 assert.match(html,/data-testid="quickflow-intro"/);
 assert.match(html,/data-intro-logo="crystals"/);
 assert.match(html,/LZX - QUICKFLOW/);
 assert.match(html,/HOW TECHNOLOGY REALLY WORKS/);
 assert.ok(fs.existsSync('public/audio/engine/intro-ironman.wav'));
});


test('diagram camera fits and centers a whole group inside its reserved viewport',()=>{
 const content={x:50,y:200,width:700,height:500},view={x:80,y:300,width:1760,height:470};
 const pose=fitDiagramView(content,view,1.65);
 const projected={x:content.x*pose.scale+pose.x,y:content.y*pose.scale+pose.y,width:content.width*pose.scale,height:content.height*pose.scale};
 assert.ok(containsBounds(view,projected));
 assert.ok(Math.abs(projected.x+projected.width/2-view.x-view.width/2)<1e-8);
 assert.ok(Math.abs(projected.y+projected.height/2-view.y-view.height/2)<1e-8);
});


test('chapter activation latches and direction replay stays deterministic without rerunning work',()=>{
 const events=[{frame:12,ids:['actor-A','edge-A-B']},{frame:90,ids:['actor-B']}];
 assert.equal(latchedIdsAt(0,events).size,0);
 assert.ok(latchedIdsAt(150,events).has('actor-A'));
 assert.ok(latchedIdsAt(150,events).has('edge-A-B'));
 assert.ok(latchedIdsAt(150,events).has('actor-B'));
 assert.equal(latchedIdsAt(0,events).size,0,'reverse seek must not retain mutable state');
 assert.equal(replayProgressAt(11,12),null);
 assert.equal(replayProgressAt(101,12),1);
 assert.equal(replayProgressAt(102,12),0);
 assert.equal(replayProgressAt(160,12),replayProgressAt(250,12));
});


test('rounded route heading follows velocity and replay reposition is invisible',()=>{
 const route=roundedRoute([{x:500,y:0},{x:250,y:0},{x:250,y:200},{x:0,y:200}]);
 assert.deepEqual(route[0],{x:500,y:0});assert.deepEqual(route.at(-1),{x:0,y:200});
 for(let i=1;i<99;i++){
  const p=i/100,a=pointOnRoute(route,p-.0001),b=pointOnRoute(route,p+.0001),h=routeHeadingAt(route,p)*Math.PI/180;
  assert.ok((b.x-a.x)*Math.cos(h)+(b.y-a.y)*Math.sin(h)>0);
 }
 assert.equal(directionReplayAt(119,0)?.opacity,0);
 assert.equal(directionReplayAt(120,0)?.opacity,0);
 assert.equal(directionReplayAt(137,0)?.opacity,0);
 assert.equal(directionReplayAt(138,0)?.opacity,0);
 assert.ok((directionReplayAt(158,0)?.opacity??0)>0);
});


test('latched emphasis rises smoothly and stays on without flashing or decaying',()=>{
 assert.equal(activationAmountAt(15,undefined),0);
 assert.equal(activationAmountAt(14,15),0);
 assert.equal(activationAmountAt(15,15),0);
 assert.ok(activationAmountAt(18,15)>0&&activationAmountAt(18,15)<.5);
 assert.equal(activationAmountAt(21,15),.5);
 assert.equal(activationAmountAt(27,15),1);
 assert.equal(activationAmountAt(1000,15),1);
});

test('active artwork motion is bounded, deterministic and inactive artwork stays still',()=>{
 assert.deepEqual(activeArtworkAt(150,30,undefined,1),{y:0,angle:0,scale:0.88,glow:0});
 assert.deepEqual(activeArtworkAt(0,30,0,1),{y:0,angle:0,scale:0.88,glow:0});
 for(let frame=0;frame<600;frame++){
  const pose=activeArtworkAt(frame,30,0,1);
  assert.ok(Math.abs(pose.y)<=12&&Math.abs(pose.angle)<=2&&pose.scale>=.88&&pose.scale<=1.06&&pose.glow<=1);
  assert.deepEqual(pose,activeArtworkAt(frame,30,0,1));
 }
 const html=renderToStaticMarkup(<svg><Connector id="traffic" points={[{x:0,y:0},{x:200,y:0}]} quiet={false}/><Packet id="request" x={80} y={0} outcome="pending" heading={180}/></svg>);
 assert.ok(!html.includes('marker-end=')&&!html.includes('data-packet-direction='));
 assert.match(html,/data-packet-material="glass-data"/);
});

test('node names share platform center and packet badges reserve a visual gap',()=>{
 const anchor=nodeLabelAnchor({x:100,y:200,width:260,height:240});
 assert.equal(anchor.x,230);
 assert.equal(anchor.y,490);
 const html=renderToStaticMarkup(<svg><Packet id="2" x={50} y={50} outcome="pending"/></svg>);
 assert.match(html,/translate\(-22 29\)/);
 assert.match(html,/y="42" dominant-baseline="central" text-anchor="middle"/);
});

test('packet caption and identity share the moving object coordinate system',()=>{
 const html=renderToStaticMarkup(<svg><Packet id="2" caption="MCP" x={320} y={100} outcome="pending"/></svg>);
 assert.match(html,/transform="translate\(320 100\)"/);
 assert.match(html,/data-packet-caption="true" x="0" y="-35" text-anchor="middle"/);
 assert.match(html,/>MCP<\/text>/);
 const source=readFileSync(new URL('../qf3/Qf3.tsx',import.meta.url),'utf8');
 assert.ok(!source.includes('qf3-mcp-bridge-label'));
});

test('artwork attachments use the exact floating, scaling and rotating artwork pose',()=>{
 const node={x:130,y:240,width:260,height:240},local={x:130,y:-20};
 for(let frame=0;frame<600;frame++){
  const pose=artworkPoseAt(node.width,node.height,frame,30,0,1),point=pose.point(local);
  const anchor=artworkAttachmentAt(node,frame,30,0,1,local);
  assert.equal(anchor.x,node.x+point.x);assert.equal(anchor.y,node.y+point.y);
  assert.ok(Number.isFinite(anchor.x)&&Number.isFinite(anchor.y));
 }
});

test('group titles center on their own current boundary rather than a fixed left inset',()=>{
 const html=renderToStaticMarkup(<svg><SystemBoundary id="host" x={100} y={200} width={500} height={400} label="AI Application / Host"/></svg>);
 assert.match(html,/data-group-title="host" data-attachment-owner="host" data-attachment-space="boundary" x="350" y="242" text-anchor="middle"/);
});

test('SystemBoundary fits current content poses instead of a stale interpolated rectangle',()=>{
 for(const x of [100,500,900,500,100]){
  const html=renderToStaticMarkup(<svg><SystemBoundary id="moving-group" x={0} y={0} width={100} height={100} contentBounds={[{x,y:200,width:240,height:300}]} padding={40} titleBand={80} label="Application"/></svg>);
  assert.ok(html.includes(`data-boundary-body="true" x="${x-40}" y="80" width="320" height="460"`));
  assert.ok(html.includes(`data-group-title="moving-group" data-attachment-owner="moving-group" data-attachment-space="boundary" x="${x+120}" y="122"`));
 }
});

test('badge and card template families preserve content and explicit geometry',()=>{
 for(const template of Object.keys(TEMPLATE_CATALOG.badges) as (keyof typeof TEMPLATE_CATALOG.badges)[]){
  const html=renderToStaticMarkup(<svg><BadgeFrame x={20} y={30} width={160} height={40} template={template}/></svg>);
  assert.match(html,new RegExp(`data-badge-template="${template}"`));
  assert.match(html,/transform="translate\(20 30\)"/);assert.ok(!html.includes('NaN'));
 }
 for(const template of Object.keys(TEMPLATE_CATALOG.cards) as (keyof typeof TEMPLATE_CATALOG.cards)[]){
  const html=renderToStaticMarkup(<svg><RaisedCard x={20} y={30} width={600} title="Tool result" lines={['isError: false','available: true']} template={template}/></svg>);
  assert.match(html,new RegExp(`data-card-template="${template}"`));assert.match(html,/>Tool result<\/text>/);assert.match(html,/>available: true<\/text>/);
 }
});


test('active artwork zoom loops without rotation or flattening',()=>{
 const small=artworkPoseAt(260,240,210,30,0,1),large=artworkPoseAt(260,240,105,30,0,1);
 assert.ok(Math.abs(small.scale-.88)<1e-9);assert.ok(Math.abs(large.scale-1.06)<1e-9);
 assert.equal(large.angle,0);assert.ok(!large.transform.includes('rotate')&&!large.transform.includes('skew'));
 assert.equal(artworkPoseAt(260,240,72,30,undefined,1).scale,0.88);
});

test('global channel branding is subtle, aligned, scaled, and appears after 1.5s',()=>{
 const hd=resolveChannelBranding(1920,1080);
 assert.equal(hd.x,72);
 assert.equal(hd.y,32);
 assert.equal(hd.width,250);
 assert.equal(hd.opacity,1);
 assert.ok(Math.abs(hd.height-250*240/2020)<1e-9);

 const uhd=resolveChannelBranding(3840,2160);
 assert.equal(uhd.x,144);
 assert.equal(uhd.y,64);
 assert.equal(uhd.width,500);
 assert.equal(uhd.opacity,1);

 assert.equal(isChannelBrandVisible({frame:0,fps:30}),false);
 assert.equal(isChannelBrandVisible({frame:44,fps:30}),false);
 assert.equal(isChannelBrandVisible({frame:45,fps:30}),true);
 assert.equal(isChannelBrandVisible({frame:600,fps:30,showBrand:false}),false);
 assert.equal(channelBranding.openingHookSeconds,1.5);

 const hookHtml=renderToStaticMarkup(<SceneCanvas id="hook" frame={0} headingAt={0} soundEnabled={false} scene="CH00" heading="Opening hook"><g/></SceneCanvas>);
 assert.ok(!hookHtml.includes('data-region="brand"'));
 assert.match(hookHtml,/data-motion="settle" opacity="1"/);

 const mainHtml=renderToStaticMarkup(<SceneCanvas id="main" frame={450} soundEnabled={false} scene="CH02" chapterLabel="Step 1" heading="Main scene"><g/></SceneCanvas>);
 assert.match(mainHtml,/data-region="brand"/);
 assert.match(mainHtml,/data-channel-name="owner-artwork" x="72" y="32" width="250"/);
 assert.match(mainHtml,/viewBox="75 250 2020 240"/);
 assert.ok(mainHtml.includes('LZX%20-%20Quickflow%20metallic%20techno%20lettering.png')||mainHtml.includes('LZX - Quickflow metallic techno lettering.png'));
 assert.ok(!mainHtml.includes('data-canonical-role="channel"'));
 assert.equal(createHash('sha256').update(readFileSync(`public/${channelArtwork.source}`)).digest('hex'),'162c95d566ef231f2c7cc8d5d0ef15102c39d1241239d47f5941b5346614e3b4');
 assert.match(mainHtml,/data-chapter-label="true" x="1848" y="55"/);

 const suppressedHtml=renderToStaticMarkup(<SceneCanvas id="thumb" frame={600} showBrand={false} soundEnabled={false} scene="CH02" heading="Hero visual"><g/></SceneCanvas>);
 assert.ok(!suppressedHtml.includes('data-region="brand"'));
});

test('target IsoPlatform perimeter flashes when a connection packet arrives and stays idle otherwise',()=>{
 assert.equal(replayArrivalAt(50,10,120,18),undefined);
 assert.equal(replayArrivalAt(124,10,120,18),124);
 assert.equal(replayArrivalAt(262,10,120,18),262);

 const idleHtml=renderToStaticMarkup(<svg><IsoNode id="idle-target" role="verifier" {...target} label="Target" accent="#56CFFF" state={activityAt(50,{arrivals:[124]})}/></svg>);
 assert.ok(!idleHtml.includes('data-platform-receive="true"'));

 const arriveHtml=renderToStaticMarkup(<svg><IsoNode id="arrive-target" role="verifier" {...target} label="Target" accent="#56CFFF" state={activityAt(124,{arrivals:[124]})}/></svg>);
 assert.match(arriveHtml,/data-platform-receive="true"/);

 const fadedHtml=renderToStaticMarkup(<svg><IsoNode id="faded-target" role="verifier" {...target} label="Target" accent="#56CFFF" state={activityAt(140,{arrivals:[124]})}/></svg>);
 assert.ok(!fadedHtml.includes('data-platform-receive="true"'));
});

test('channel underline draws and glides once without enclosing or changing the artwork',()=>{
 const render=(frame:number,origin=0,variant:'plain'|'underlined'|'nameplate'='underlined',width=250)=>renderToStaticMarkup(<svg><StageTimingProvider value={{frame,fps:30,origin}}><ChannelName x={72} y={32} width={width} variant={variant}/></StageTimingProvider></svg>);
 const drawMid=channelBranding.openingHookSeconds+channelUnderlineDesign.revealDelaySeconds+channelUnderlineDesign.revealDurationSeconds/2;
 const sweepMid=channelBranding.openingHookSeconds+channelUnderlineDesign.sweepDelaySeconds+channelUnderlineDesign.sweepDurationSeconds/2;
 for(const fps of [24,30,60]){
  assert.deepEqual(channelUnderlineAt(0,fps),{draw:0,sweep:null});
  assert.deepEqual(channelUnderlineAt(channelBranding.openingHookSeconds*fps,fps),{draw:0,sweep:null});
  assert.ok(Math.abs(channelUnderlineAt(drawMid*fps,fps).draw-.5)<1e-12);
  assert.ok(Math.abs(channelUnderlineAt(sweepMid*fps,fps).sweep!-.5)<1e-12);
  assert.deepEqual(channelUnderlineAt((sweepMid+1)*fps,fps),{draw:1,sweep:null});
 }
 assert.deepEqual(channelUnderlineAt(Infinity),{draw:1,sweep:null},'static consumers have a completed underline');
 const frame=sweepMid*30,during=render(frame),after=render(450),plain=render(frame,0,'plain');
 assert.match(during,/data-channel-decoration="underline"/);
 assert.match(during,/data-channel-underline-sweep=/);
 assert.doesNotMatch(render(45),/data-channel-underline=/,'no dot before the line starts drawing');
 assert.doesNotMatch(after,/data-channel-underline-sweep=/);
 assert.doesNotMatch(render(450,450),/data-channel-underline-sweep=/,'new scene mounting cannot restart motion');
 assert.equal(render(frame),during,'reverse seeks restore the same frame');
 assert.equal(during,render(frame,frame),'scene origin must not control brand animation');
 assert.equal(during,render(frame,0,'nameplate'),'legacy presentation alias renders the same open underline');
 assert.equal(during.match(/<svg data-channel-name=.*?<\/svg>/)?.[0],plain.match(/<svg data-channel-name=.*?<\/svg>/)?.[0],'same original image, crop, position, width and opacity');
 assert.doesNotMatch(during,/<rect|<filter|<animate|<mask|<clipPath|filter=|animation:|data-channel-nameplate/,'there is no enclosure, logo filter or CSS animation');
 assert.doesNotMatch(plain,/data-channel-decoration|data-channel-underline/,'hero/plain mode stays compatible');
 const line=(html:string)=>{
  const match=html.match(/data-channel-underline="[^"]+" d="M([^ ]+) ([^ ]+) H([^"]+)"/)!;
  return {x:Number(match[1]),y:Number(match[2]),width:Number(match[3])-Number(match[1])};
 };
 const normal=line(after),large=line(render(frame,0,'underlined',500)),partial=line(render(drawMid*30));
 assert.equal(normal.x,72);assert.equal(normal.width,250);
 assert.ok(Math.abs(normal.y-(32+250*channelBranding.aspectRatio)-channelUnderlineDesign.gap)<1e-12,'underline attaches directly below the existing artwork viewport');
 assert.ok(normal.y+channelUnderlineDesign.strokeWidth<96-20,'underline clears the existing scene-title lane');
 assert.ok(Math.abs(partial.width-normal.width/2)<1e-10,'line grows smoothly from the left');
 assert.equal(large.width,normal.width*2);assert.ok(Math.abs((large.y-32)-(normal.y-32)*2)<1e-10);
 const multiple=renderToStaticMarkup(<svg><StageTimingProvider value={{frame,fps:30,origin:0}}><ChannelName variant="underlined" x={72} y={32}/><ChannelName variant="underlined" x={700} y={32}/></StageTimingProvider></svg>);
 const ids=[...multiple.matchAll(/<linearGradient id="([^"]+)"/g)].map(match=>match[1]);
 assert.equal(ids.length,4);assert.equal(new Set(ids).size,4);
 for(const id of ids)assert.ok(multiple.includes(`stroke="url(#${id})"`));
 const end=renderToStaticMarkup(<EndScreen/>);
 assert.match(end,/data-channel-decoration="underline"/);
 assert.doesNotMatch(end,/data-channel-underline-sweep=|data-channel-nameplate/);
});

test('semantic actor color system differentiates actor objects while preserving unified IsoPlatform',()=>{
 assert.equal(semanticActorPalette.human,'#E2E8F0');
 assert.equal(semanticActorPalette.intelligence,'#A78BFA');
 assert.equal(semanticActorPalette.communication,'#22D3EE');
 assert.equal(semanticActorPalette.execution,'#FBBF24');
 assert.equal(semanticActorPalette.data,'#60A5FA');

 assert.equal(resolveActorCategory({actor:'qf3-user'}),'human');
 assert.equal(resolveActorAccent({actor:'ai-model'}),'#A78BFA');
 assert.equal(resolveActorAccent({actor:'mcp-client'}),'#22D3EE');
 assert.equal(resolveActorAccent({actor:'mcp-server'}),'#FBBF24');
 assert.equal(resolveActorAccent({actor:'booking-system'}),'#60A5FA');
 assert.equal(resolveActorCategory({actor:'mystery-box'}),'unknown');
 assert.equal(resolveActorAccent({actor:'mystery-box'}),semanticActorPalette.fallback);
 assert.equal(resolveActorCategory({role:'verifier'}),'intelligence');

 const html=renderToStaticMarkup(<svg><IsoNode id="qf3-server" role="verifier" actorCategory="execution" {...target} label="MCP Server" accent="#FBBF24"/></svg>);
 assert.match(html,/data-actor-category="execution"/);
 assert.match(html,/data-actor-accent="#FBBF24"/);
 assert.ok(html.includes(`stroke="${visualDefaults.platformAccent}"`),'IsoPlatform must retain unified platform accent');
});


test('active blocks share zoom bob and glow phase regardless of activation cue or emphasis',()=>{
 for(const fps of [24,30,60])for(let frame=4*fps;frame<12*fps;frame+=7){
  const reference=activeArtworkAt(frame,fps,0,1);
  for(const [first,strength] of [[12,.4],[48,.8],[72,1]]){
   assert.deepEqual(activeArtworkAt(frame,fps,first,strength),reference);
   const pose=artworkPoseAt(260,240,frame,fps,first,strength);
   const attached=artworkAttachmentAt({x:10,y:20,width:260,height:240},frame,fps,first,strength,{x:180,y:30});
   assert.deepEqual(attached,{x:10+pose.point({x:180,y:30}).x,y:20+pose.point({x:180,y:30}).y});
  }
 }
 assert.deepEqual(activeArtworkAt(150,30,0,0),{y:0,angle:0,scale:0.88,glow:0});
 assert.deepEqual(activeArtworkAt(50,30,100,1),{y:0,angle:0,scale:0.88,glow:0});
 assert.ok(activeArtworkAt(150,30,0,1).scale>=0.88,'active artwork must stay at or above inactive minimum scale');
});


test('icon-row centers wrapped title and body as one stack and preserves semantic title styling',()=>{
 for(const [icon,title,summary,width] of [
  ['integration','Real Tool + Backend','Use an existing authorized integration',1040],
  ['intelligence','AI Model','Logically coordinated component',1040],
  ['evidence','The Missing Evidence','A recent booking changes the answer',1040],
  ['evidence','A longer evidence heading that must wrap','A longer supporting explanation that also wraps in a narrow card',420],
 ] as const){
  const html=renderToStaticMarkup(<svg><EngineTypography/><RaisedCard x={0} y={0} width={width} title={title} lines={[summary]} template="icon-row" icon={icon} textSize={27} lineHeight={34} bodyTop={76}/></svg>);
  assert.match(html,new RegExp(`data-template-icon="${icon}"`));
  const contentLeft=Number(html.match(/data-card-content-x="([^"]+)"/)![1]);
  const contentWidth=Number(html.match(/data-card-content-width="([^"]+)"/)![1]);
  assert.ok(Math.abs(contentLeft+contentWidth/2-width/2)<.001,'whole icon/text group must share the card center');
  assert.ok(contentLeft>=28,'centered content retains side padding');
  const titleRows=[...html.matchAll(/<text data-card-title="true"[^>]*y="([^"]+)"/g)].map(m=>Number(m[1]));
  const bodyRows=[...html.matchAll(/<text data-card-body="true"[^>]*y="([^"]+)"/g)].map(m=>Number(m[1]));
  const height=Number(html.match(/data-card-face="true"[^>]*height="([^"]+)"/)![1]);
  const stackCenter=(titleRows[0]-28*.8+bodyRows.at(-1)!+27*.22)/2;
  assert.ok(Math.abs(stackCenter-height/2)<.001,`${title}: text and icon must share vertical center`);
  assert.ok(titleRows[0]-28*.8>=20);
  assert.ok(bodyRows.at(-1)!+27*.22<=height-20);
  assert.match(html,/data-card-template="icon-row".*?data-card-title.*?fill:#22BDF2 !important/);
  assert.doesNotMatch(html,/text:first-of-type/);
 }
});


test('reference rows prefer three distinct platforms, stay legible and contain no visible qualifiers',()=>{
 const context={purpose:'actor-reference',focal:true,from:0,until:120} as const;
 for(const [actor,category] of [['host','ai-application'],['ai-model','ai-model'],['booking-system','property-management']] as const){
  const result=resolveVisualAnchors(actor,{...context,category});
  assert.equal(result.logos.length,3);
  assert.equal(new Set(result.logos.map(l=>l.path)).size,3);
 }
 assert.equal(resolveVisualAnchors('calendar',context).logos.length,2);
 assert.equal(resolveVisualAnchors('mcp-client',context).logos.length,3);
 assert.equal(resolveVisualAnchors('mcp-server',context).logos.length,3);
 const clients=resolveVisualAnchors('mcp-client',context).logos.map(l=>l.path);
 assert.ok(resolveVisualAnchors('mcp-server',context).logos.every(l=>!clients.includes(l.path)));
 for(const scale of [.5,.7,1,1.5]){
  const layout=visualAnchorRowLayout({x:300,y:100},3,{x:0,y:0,width:600,height:400},[],30,false,scale);
  assert.ok(layout.visible);
  assert.ok(Math.abs(layout.size*scale-36)<.0001);
  assert.ok(Math.abs(layout.gap*scale-12)<.0001);
  assert.equal(layout.indicator,0);
 }
 const html=renderToStaticMarkup(<svg><VisualAnchorRow actor="host" owner="host" anchor={{x:300,y:100}} context={{...context,category:'ai-application'}} placement={{available:{x:0,y:0,width:600,height:400}}} frame={60} active/></svg>);
 assert.equal((html.match(/data-anchor-product=/g)??[]).length,3);
 assert.doesNotMatch(html,/<text|e\.g\.|>Like<|>Uses<|>Linked</);
});


test('sparse diagrams compact two-block gaps while preserving three-block spacing and node dimensions',()=>{
 const nodes={a:{x:0,y:20,width:200,height:180},b:{x:400,y:20,width:200,height:180},c:{x:800,y:100,width:200,height:180},d:{x:1200,y:100,width:200,height:180}};
 const expanded=spreadSparseNodes(nodes,['a','b']);
 const baseline=spreadSparseNodes(nodes,['a','b'],{twoBlockConnectionScale:1});
 const gap=(poses:typeof nodes)=>poses.b.x+platformSideAnchor(poses.b.width,poses.b.height,'left').x-poses.a.x-platformSideAnchor(poses.a.width,poses.a.height,'right').x;
 assert.ok(Math.abs(gap(expanded)/gap(baseline)-2/3)<1e-10);
 assert.equal((expanded.a.x+expanded.b.x)/2,(baseline.a.x+baseline.b.x)/2);
 assert.ok(expanded.b.x-expanded.a.x>nodes.b.x-nodes.a.x);
 for(const id of ['a','b','c','d'] as const){
  assert.equal(expanded[id].width,nodes[id].width);
  assert.equal(expanded[id].height,nodes[id].height);
  assert.equal(expanded[id].y,nodes[id].y);
 }
 assert.equal(nodes.a.x,0,'layout input is immutable');
 assert.equal(spreadSparseNodes(nodes,['a','b','c','d']),nodes,'dense diagrams keep their authored placement');
 assert.equal(spreadSparseNodes(nodes,['a']),nodes);
 const vertical={a:nodes.a,b:{...nodes.b,x:0,y:400}};
 assert.equal(spreadSparseNodes(vertical,['a','b']),vertical);
 const wide={...nodes,b:{...nodes.b,x:3000}};
 assert.ok(spreadSparseNodes(wide,['a','b']).b.x<wide.b.x,'already-wide two-block scenes also compact');
 assert.throws(()=>spreadSparseNodes(nodes,['a','b'],{twoBlockConnectionScale:0}),/connection scale/);
 const layout=sparseDiagramLayout(nodes,['a','b']);
 assert.deepEqual(layout.nodes,expanded);assert.deepEqual(layout.cameraReferenceNodes,baseline);
 const visibleBounds=(poses:typeof nodes)=>unionBounds([poses.a,poses.b]);
 const view={x:80,y:300,width:1760,height:470},before=visibleBounds(baseline),after=visibleBounds(expanded);
 const baselineCamera=fitDiagramView(before,view,1.65),naiveCamera=fitDiagramView(after,view,1.65);
 assert.ok(naiveCamera.scale>baselineCamera.scale,'ordinary fit would undo part of the compaction');
 const reserved=reserveDiagramBounds(after,before),camera=fitDiagramView(reserved,view,1.65);
 assert.equal(camera.scale,baselineCamera.scale,'reference framing prevents compensating zoom');
 assert.ok(Math.abs(gap(expanded)*camera.scale/(gap(baseline)*baselineCamera.scale)-2/3)<1e-10,'the ratio must hold after camera fit');
 assert.ok(containsBounds(reserved,after));
 assert.equal(reserveDiagramBounds(after),after,'ordinary scene bounds remain compatible');
 assert.equal(sparseDiagramLayout(nodes,['a','b','c']).cameraReferenceNodes,undefined);
 assert.equal(sparseDiagramLayout(vertical,['a','b']).cameraReferenceNodes,undefined);
});

test('packet flights default to one pass with projected speed, stable phase and an actual receipt',()=>{
 const make=(length:number,scale=1,fps=30)=>createPacketReplay({start:10,end:1200,fps,clearance:0,sampleAt:()=>({points:[{x:0,y:0},{x:length,y:0}],cameraScale:scale})});
 for(const [length,scale,fps] of [[330,1,30],[990,1,30],[660,.5,30],[330,1,60]]){
  const motion=make(length,scale,fps),a=motion.at(30)!,b=motion.at(31)!;
  assert.ok(Math.abs((b.pos.x-a.pos.x)*scale*fps-packetMotionDesign.pixelsPerSecond)<1e-8);
  const arrival=motion.firstArrival()!;
  assert.equal(arrival,10+Math.ceil(length*scale/packetMotionDesign.pixelsPerSecond*fps-1e-10));
  assert.equal(motion.at(arrival-1)!.arrivalFrame,undefined);
  assert.equal(motion.at(arrival)!.arrivalFrame,arrival);
  assert.equal(motion.at(arrival+3),null);
  assert.deepEqual(motion.passes(),[{from:10,to:arrival}],'one passage only, including after seeking far beyond completion');
  const later=motion.at(arrival+100);
  motion.at(30);assert.deepEqual(motion.at(arrival+100),later,'reverse seeks do not change the schedule');
 }
 const short=make(10);assert.ok(short.firstArrival()!-10>=59,'short routes retain a reading window');
 const interrupted=createPacketReplay({start:0,end:20,fps:30,clearance:0,sampleAt:()=>({points:[{x:0,y:0},{x:1000,y:0}],cameraScale:1})});
 assert.equal(interrupted.firstArrival(),undefined,'an interrupted flight must not invent a receive event');
 assert.equal(interrupted.at(21),null);
 const changing=createPacketReplay({start:0,end:600,fps:30,clearance:0,sampleAt:frame=>({points:[{x:0,y:0},{x:1000-600*Math.max(0,Math.min(1,(frame-100)/48)),y:0}],cameraScale:1})});
 for(let frame=95;frame<=153;frame++){
  const a=changing.at(frame-1)!,b=changing.at(frame)!;
  assert.ok(b.progress>a.progress,'route morphing must not reset or jump the phase');
  assert.ok(Math.abs((b.progress-a.progress)*b.screenLength*30-110)<1e-8);
 }
 assert.throws(()=>createPacketReplay({start:0,end:100,fps:0,sampleAt:()=>({points:[{x:0,y:0}],cameraScale:1})}),/window/);
});

 test('intro assembly effects duck around measured speech',()=>{assert.equal(introEffectVolumeAt(0),1);assert.equal(introEffectVolumeAt(12),0.18);assert.equal(introEffectVolumeAt(100),0.18);assert.equal(introEffectVolumeAt(180),1);});


test('roadmap, header counter and minimal footer share content navigation and restore on seeks',()=>{
 const chapters=Array.from({length:6},(_,i)=>({id:`topic-${i}`,title:`Topic ${i+1}`,outcome:'Understand the mechanism',from:600+i*300,to:900+i*300}));
 assert.equal(navigationAt(chapters,599),undefined);
 assert.equal(navigationAt(chapters,2400),undefined);
 assert.equal(navigationAt(chapters,900)?.index,2);
 assert.equal(navigationAt(chapters,600)?.index,1);
 const html=renderToStaticMarkup(<SceneCanvas id="navigation" frame={1000} navigation={{chapters}} soundEnabled={false} scene="internal" heading="Mechanism"><ChapterProgress frame={1000} duration={2400} chapters={chapters} navigation={{chapters}}/></SceneCanvas>);
 assert.match(html,/CHAPTER 2 OF 6/);
 assert.match(html,/data-chapter-label="true"[^>]*>Topic 2</);
 assert.equal((html.match(/data-chapter-state="completed"/g)??[]).length,1);
 assert.equal((html.match(/data-chapter-state="current"/g)??[]).length,1);
 assert.equal((html.match(/data-chapter-state="upcoming"/g)??[]).length,4);
 const footer=html.slice(html.indexOf('data-region="progress-footer"'));
 assert.ok(!footer.includes('<text'));
 const roadmap=renderToStaticMarkup(<VideoRoadmap frame={450} from={300} durationInFrames={360} chapters={chapters} revealFrames={[12,30,48,66,84,102]}/>);
 assert.match(roadmap,/aria-label="OUR JOURNEY"/,'the shared default invites narrator and audience into one journey');
 for(const chapter of chapters)assert.ok(roadmap.includes(chapter.title));
 assert.equal((roadmap.match(/data-roadmap-divider="true"/g)??[]).length,6);
 assert.equal(roadmapCardDesign.ordinalGradient,chapterProgressDesign.activeGradient,'reuse the one brand gradient');
 for(const color of roadmapCardDesign.ordinalGradient)assert.ok(roadmap.includes(`stop-color="${color}"`));
 assert.match(roadmap,/data-roadmap-ordinal="true"[^>]*fill="url\(#roadmap-ordinal-/);
 assert.match(roadmap,/\[data-roadmap-ordinal\] \{fill:var\(--roadmap-ordinal-fill\) !important/,'generic body CSS must preserve the ordinal gradient');
 assert.ok(roadmap.includes(`fill:${roadmapCardDesign.outcome} !important;font-weight:400`));
 assert.ok(!roadmap.includes('data-chapter-counter='));
 assert.equal((roadmap.match(/data-chapter-state="upcoming"/g)??[]).length,6);
});

test('roadmap keeps every chapter in one readable overview at every cue and on reverse seeks',()=>{
 const chapters=Array.from({length:7},(_,i)=>({id:`c${i}`,title:`Subject ${i}`,outcome:'A useful outcome',from:1000+i*300,to:1300+i*300}));
 const first=renderToStaticMarkup(<VideoRoadmap frame={30} from={0} durationInFrames={420} chapters={chapters} revealFrames={[12,24,36,48,60,72,222]}/>);
 const last=renderToStaticMarkup(<VideoRoadmap frame={300} from={0} durationInFrames={420} chapters={chapters} revealFrames={[12,24,36,48,60,72,222]}/>);
 const beforeFormerSplit=renderToStaticMarkup(<VideoRoadmap frame={211} from={0} durationInFrames={420} chapters={chapters} revealFrames={[12,24,36,48,60,72,222]}/>);
 for(const html of [first,last,beforeFormerSplit]){
  assert.match(html,/data-roadmap-overview="all-chapters"/);
  assert.ok(!html.includes('data-page='));
  assert.equal((html.match(/data-roadmap-chapter=/g)??[]).length,7);
  for(const chapter of chapters)assert.ok(html.includes(chapter.title));
  assert.equal((html.match(/data-roadmap-chapter="[^"]+"[^>]*opacity="1"/g)??[]).length,7,'focus cues must not hide or dim any card');
 }
 const layout=roadmapLayout(chapters);
 assert.equal(layout.columns,2);
 assert.equal(layout.rows,4);
 assert.equal(layout.cards.at(-1)!.width,layout.cards[0].width);
 assert.equal(layout.cards.at(-1)!.height,layout.cards[0].height);
 assert.equal(layout.cards.at(-1)!.x+layout.cards.at(-1)!.width/2,960);
 assert.equal(layout.cards.at(-1)!.fullWidth,false);
 for(const count of [1,3,6,7,8,10,13]){
  const sequence=Array.from({length:count},(_,i)=>({title:`Subject ${i}`,outcome:'A useful outcome'}));
  const {cards}=roadmapLayout(sequence);
  assert.equal(cards.length,count);
  assert.equal(new Set(cards.map(card=>card.width)).size,1,'all chapter cards use the same width');
  assert.equal(new Set(cards.map(card=>card.height)).size,1,'all chapter cards use the same height');
  for(const [i,card] of cards.entries()){
   assert.equal(card.copy.titleSize,32);assert.equal(card.copy.outcomeSize,26);assert.equal(card.copy.ordinalSize,48);
   assert.ok(card.copy.contentTop>=14);
   assert.ok(card.x>=80&&card.x+card.width<=1840&&card.y>=290&&card.y+card.height<=940);
   for(const other of cards.slice(i+1))assert.ok(card.x+card.width<=other.x||other.x+other.width<=card.x||card.y+card.height<=other.y||other.y+other.height<=card.y,'chapter cards must not overlap');
  }
 }
 assert.throws(()=>roadmapLayout(Array.from({length:100},()=>({title:'Topic',outcome:'A useful outcome'}))),/cannot fit readably/,'excessive copy fails explicitly rather than hiding pages or shrinking text');
 const single=renderToStaticMarkup(<VideoRoadmap frame={30} from={0} durationInFrames={240} chapters={chapters.slice(0,1)} revealFrames={[12]}/>);
 assert.equal((single.match(/data-roadmap-chapter=/g)??[]).length,1);
});

test('roadmap card copy balances short and wrapped content without changing the type scale',()=>{
 const shortTitle='A concise topic',shortOutcome='A useful learning outcome';
 const longTitle='Understanding how applications discover and execute available tools';
 const longOutcome='See how the application retrieves information and returns an answer supported by the tool result';
 for(const [title,outcome] of [[shortTitle,shortOutcome],[longTitle,shortOutcome],[shortTitle,longOutcome],[longTitle,longOutcome]]){
  const copy=roadmapCardMetrics(title,outcome,850,178);
  assert.equal(copy.textX,120);assert.equal(copy.textWidth,702);
  assert.equal(copy.titleSize,32);assert.equal(copy.outcomeSize,26);assert.equal(copy.ordinalSize,48);
  const top=copy.titleY-copy.titleAscent;
  const bottom=copy.outcomeY+(copy.outcomeLines.length-1)*copy.outcomeLine+copy.outcomeDescent;
  assert.ok(Math.abs(top-(178-bottom))<1e-10,'complete title/outcome stack has balanced vertical padding');
  assert.ok(top>=14&&bottom<=164,'wrapped copy retains safe padding');
  assert.ok(copy.outcomeY-copy.outcomeAscent-(copy.titleY+(copy.titleLines.length-1)*copy.titleLine+copy.titleDescent)>=14,'title and outcome remain distinct');
  assert.equal(copy.ordinalY+(copy.ordinalDescent-copy.ordinalAscent)/2,89,'ordinal centers on the complete stack');
  assert.ok(copy.ordinalX+cardLineWidth('06',copy.ordinalSize,true)/2<=copy.dividerX-16,'number has its own lane before the divider');
  assert.ok(copy.textX-copy.dividerX>=20,'copy starts after the divider gutter');
  assert.ok(copy.dividerTop>=24&&copy.dividerBottom<=178-24,'separator stays within padded card bounds');
  assert.equal((copy.dividerTop+copy.dividerBottom)/2,89);
 }
 assert.equal(roadmapCardMetrics(longTitle,longOutcome,850,178).titleLines.length,2);
 assert.equal(roadmapCardMetrics(longTitle,longOutcome,850,178).outcomeLines.length,2);
 assert.throws(()=>roadmapCardMetrics('W'.repeat(100),shortOutcome,850,178),/Shorten roadmap/);
 assert.throws(()=>roadmapCardMetrics(longTitle,longOutcome,850,100),/card height/);
});


test('packet captions clear connector bends, reverse travel and nearby crossing segments',()=>{
 const bend=[{x:0,y:0},{x:200,y:0},{x:200,y:90},{x:500,y:90}];
 for(const track of [bend,[...bend].reverse()])for(let i=0;i<=100;i++){
  const point=pointOnRoute(track,i/100),heading=routeHeadingAt(track,i/100);
  const pose=packetCaptionAt(point,'RECORD',heading,[bend]);
  assert.ok(!routeCrossesBounds(bend,pose.bounds,8));
  assert.deepEqual(pose,packetCaptionAt(point,'RECORD',heading,[bend]));
 }
 const point={x:200,y:35},nearby=[{x:190,y:-10},{x:400,y:-10}];
 const pose=packetCaptionAt(point,'RECORD',90,[bend,nearby]);
 assert.ok(!routeCrossesBounds(bend,pose.bounds,8));
 assert.ok(!routeCrossesBounds(nearby,pose.bounds,8));
 const original=packetCaptionAt({x:20,y:0},'CALL',0,[[{x:0,y:0},{x:200,y:0}]]);
 assert.equal(original.x,0);assert.equal(original.y,-35);
});


test('diagram identity colors are unique, deterministic and stable with repeated actor roles',()=>{
 const actors=Array.from({length:10},(_,i)=>({id:`actor-${i}`,actor:'ai-model' as const}));
 const colors=assignActorColors(actors);
 assert.equal(new Set(colors.values()).size,actors.length);
 assert.deepEqual([...colors],[...assignActorColors([...actors].reverse())]);
 for(const value of [actorIdentityPalette.green,actorIdentityPalette.orange,actorIdentityPalette.neonGreen])assert.ok([...colors.values()].includes(value));
 assert.throws(()=>assignActorColors([...actors,{id:'overflow',actor:'ai-model'}]),/exhausted/);
 assert.throws(()=>assignActorColors([{id:'same'},{id:'same'}]),/unique/);
});

test('assigned identity colors reach actual artwork and surfaces without tinting platforms',()=>{
 const actors=[{id:'first',actor:'mcp-server' as const},{id:'second',actor:'mcp-server' as const}];
 const colors=assignActorColors(actors);
 const node=(id:string)=><IsoNode id={id} actorKey="mcp-server" role="server" label={id} x={0} y={0} width={200} height={220} ports={[]}/>;
 const html=renderToStaticMarkup(<SceneCanvas id="color-test" scene="test" heading="ACTOR COLORS" frame={300} actors={actors} soundEnabled={false}>{node('first')}{node('second')}</SceneCanvas>);
 for(const color of colors.values()){
  assert.ok(html.includes(`data-actor-artwork-accent="${color}"`));
  assert.ok(html.includes(`stroke="${color}"`),'Assembly must consume the assigned accent, not reset to its category');
 }
 assert.ok(html.includes(`stroke="${visualDefaults.platformAccent}"`));
 const subset=renderToStaticMarkup(<DiagramActorColors actors={actors}>{node('second')}</DiagramActorColors>);
 assert.ok(subset.includes(`data-actor-accent="${colors.get('second')}"`));
 assert.throws(()=>renderToStaticMarkup(<DiagramActorColors actors={actors}>{node('missing')}</DiagramActorColors>),/missing from/);
});


test('chapter footer clearly separates past, current and future with measured in-chapter progress',()=>{
 const chapters=Array.from({length:6},(_,i)=>({id:`c${i}`,title:`Topic ${i}`,outcome:'Outcome',from:i*300,to:(i+1)*300}));
 const render=(frame:number)=>renderToStaticMarkup(<ChapterProgress frame={frame} duration={1800} chapters={chapters} navigation={{chapters}}/>);
 const fifth=render(1350);
 assert.equal((fifth.match(/data-chapter-state="completed"/g)??[]).length,4);
 assert.equal((fifth.match(/data-chapter-state="current"/g)??[]).length,1);
 assert.equal((fifth.match(/data-chapter-state="upcoming"/g)??[]).length,1);
 assert.match(fifth,/data-chapter-progress="0.5"/);
 assert.match(fifth,/data-progress-fill="true"[^>]*width="48"/);
 assert.equal(chapterProgressDesign.activeGradient,Engine.canonicalTypographyTokens.gradient,'reuse the authoritative brand palette');
 for(const color of [...chapterProgressDesign.activeGradient,chapterProgressDesign.upcoming,chapterProgressDesign.currentBorder])assert.ok(fifth.includes(color));
 const gradient=fifth.match(/<linearGradient id="([^"]+)"([^>]*)>(.*?)<\/linearGradient>/)!;
 assert.equal((fifth.match(/<linearGradient /g)??[]).length,1);
 assert.match(gradient[2],/gradientUnits="userSpaceOnUse" x1="622" x2="1134" y1="1031" y2="1031"/);
 assert.equal(gradient[3],'<stop offset="0%" stop-color="#D946EF"></stop><stop offset="50%" stop-color="#7563FF"></stop><stop offset="100%" stop-color="#22D3EE"></stop>');
 assert.equal((fifth.match(new RegExp(`fill="url\\(#${gradient[1]}\\)"`,'g'))??[]).length,5,'completed chapters and partial current fill share a single paint');
 assert.match(fifth,/<rect x="622" y="1027" width="96" height="8" rx="4"/);
 assert.match(fifth,/<rect x="1086" y="1025" width="96" height="12" rx="6"/);
 assert.match(fifth,/<rect x="1202" y="1028" width="96" height="6" rx="3" fill="#263B51"/);
 for(const [frame,paintedEnd] of [[-1,622.000001],[0,622.000001],[150,670],[300,718],[450,786],[900,950],[1050,1018],[1500,1182],[1650,1250],[1800,1298]]){
  const sample=render(frame),coordinates=sample.match(/<linearGradient id="[^"]+"([^>]*)>/)![1];
  assert.match(coordinates,/x1="622"/,'Magenta stays at the first segment');
  assert.equal(Number(coordinates.match(/x2="([^"]+)"/)![1]),paintedEnd,'Cyan must sit at the rightmost painted pixel, including chapter boundaries');
  assert.match(coordinates,/y1="1031" y2="1031"/);
  assert.equal(sample.match(/<linearGradient[^>]*>(.*?)<\/linearGradient>/)![1],gradient[3],'all three brand stops remain present');
  assert.doesNotMatch(sample,/<filter|<animate|<text/,'no additional effects or footer labels');
  assert.doesNotMatch(sample,/data-progress-head|<path|<polygon/,'chapter progress has no triangular playhead');
 }
 const multiple=renderToStaticMarkup(<svg><ChapterProgress frame={1350} duration={1800} chapters={chapters}/><ChapterProgress frame={1350} duration={1800} chapters={chapters}/></svg>);
 const ids=[...multiple.matchAll(/<linearGradient id="([^"]+)"/g)].map(match=>match[1]);
 assert.equal(new Set(ids).size,2,'multiple instances isolate their SVG resources');
 for(const id of ids)assert.ok(multiple.includes(`fill="url(#${id})"`));
 assert.ok(chapterProgressDesign.currentHeight>chapterProgressDesign.completedHeight);
 assert.ok(chapterProgressDesign.completedHeight>chapterProgressDesign.upcomingHeight);
 assert.ok(!fifth.includes('<text'));
 assert.ok(render(1200).includes('data-chapter-state="current" data-chapter-progress="0"'));
 assert.equal((render(1500).match(/data-chapter-state="completed"/g)??[]).length,5);
 assert.equal((render(1800).match(/data-chapter-state="completed"/g)??[]).length,6);
 assert.ok(!render(1800).includes('data-progress-head'));
 assert.equal((render(-1).match(/data-chapter-state="upcoming"/g)??[]).length,6);
 assert.equal((render(900).match(/data-chapter-state="completed"/g)??[]).length,3);
 assert.equal(render(1350),fifth);
 const legacy=renderToStaticMarkup(<ChapterProgress frame={1350} duration={1800} chapters={chapters}/>);
 assert.equal(legacy,fifth);
});

test('status panel text hierarchy survives the shared typography rules',()=>{
 const css=renderToStaticMarkup(<EngineTypography/>);
 assert.ok(css.includes('[data-status-title] {fill:var(--status-accent) !important;}'));
 assert.ok(css.includes(`[data-status-label] {fill:${statusPanelDesign.label} !important;}`));
 assert.ok(css.includes(`[data-status-value] {fill:${statusPanelDesign.value} !important;}`));
});


test('chapter navigation title and counter share central cyan without a gray chrome override',()=>{
 const chapters=[{id:'chapter',title:'Tool Discovery',outcome:'Outcome',from:0,to:300}];
 const html=renderToStaticMarkup(<SceneCanvas id="neon-chapter" scene="test" heading="DISCOVER TOOLS" frame={100} navigation={{chapters}} soundEnabled={false}>{null}</SceneCanvas>);
 assert.equal(chapterNavigationDesign.titleColor,'#22D3EE');
 assert.equal(chapterNavigationDesign.counterColor,chapterNavigationDesign.titleColor);
 assert.match(html,/data-chapter-label="true"[^>]*fill="#22D3EE"[^>]*font-size="24"/);
 assert.match(html,/data-chapter-counter="true"[^>]*fill="#22D3EE"/);
 assert.ok(html.includes('text[data-chapter-label] {fill:#22D3EE !important;}'));
 assert.ok(html.includes('text[data-chapter-counter] {fill:#22D3EE !important;}'));
 assert.ok(html.includes(':not([data-chapter-label]):not([data-chapter-counter])'));
});


test('chapter activity is reusable across productions and coalesces repeated same-direction cues',()=>{
 const endpoints={request:['caller','service'],response:['service','caller'],work:['service','worker']} as const;
 const events=[{frame:20,ids:['service']},{frame:0,ids:['caller']},{frame:12,ids:['caller']},{frame:80,ids:['worker']}];
 const flow=(route:keyof typeof endpoints,id:string,start:number):ChapterFlow<keyof typeof endpoints>=>({route,id,start,label:id==='FLOW'?'Direction':id,outcome:'pending'});
 const flows=[flow('request','R1',20),flow('request','FLOW',5),flow('request','R1',10),flow('request','FLOW',25),flow('response','FLOW',35),flow('response','RESPONSE',40),flow('request','R2',60),flow('work','TASK',70)];
 const original=JSON.stringify({events,flows});
 const before=Engine.chapterActivityAt(-1,events,flows,endpoints);
 assert.equal(before.active.size,0);assert.equal(before.flows.length,0);
 const request=chapterActivityAt(30,events,flows,endpoints);
 assert.deepEqual([...request.active].sort(),['caller','service']);
 assert.equal(request.began.get('caller'),0);assert.equal(request.began.get('service'),20);
 assert.deepEqual(request.flows,[{route:'request',id:'R1',start:5,label:'R1',outcome:'pending'}]);
 assert.equal(chapterActivityAt(36,events,flows,endpoints).flows[0].route,'request','a direction-only hint cannot replace a real message');
 const response=chapterActivityAt(50,events,flows,endpoints);
 assert.equal(response.flows.length,1);assert.equal(response.flows[0].route,'response');assert.equal(response.flows[0].start,40);
 const next=chapterActivityAt(75,events,flows,endpoints);
 assert.equal(next.flows.length,2);assert.equal(next.flows[0].start,60);assert.equal(next.flows[0].id,'R2');
 assert.equal(chapterActivityAt(75,events,flows,endpoints).active.has('worker'),false);
 assert.equal(chapterActivityAt(85,events,flows,endpoints).active.has('worker'),true);
 assert.deepEqual(chapterActivityAt(30,events,flows,endpoints),request,'reverse seeking is independent of previous frames');
 assert.equal(chapterActivityAt(85,[],[],endpoints).active.size,0,'the next chapter receives its own event list');
 assert.equal(JSON.stringify({events,flows}),original,'source events remain immutable');
});

test('public engine entry and existing defaults example carry the corrected production defaults',()=>{
 const thumb=renderToStaticMarkup(<Engine.ThumbnailCanvas headline="FOLLOW THE DATA"><circle cx="960" cy="700" r="80"/></Engine.ThumbnailCanvas>);
 assert.match(thumb,/data-thumbnail="quickflow"/);
 assert.match(thumb,/data-treatment="metallic"/);
 assert.doesNotMatch(thumb,/data-channel-decoration|<audio|NaN|Infinity/);
 for(const name of ['SceneCanvas','SystemBoundary','ImplementationChapter','CompletePrompt','promptComposerLayout','VideoRoadmap','roadmapLayout','MechanismStrip','MechanismPanel','mechanismStripMetrics','statusPanelMetrics','chapterActivityAt','roadmapCardMetrics','compileSequentialFlows','assertWorkflowCoverage','receiveForPort','spokenCueFrame','EndScreen'] as const)assert.equal(typeof Engine[name],'function');
 assert.equal(Engine.chapterProgressDesign,chapterProgressDesign);
 assert.equal(Engine.chapterNavigationDesign,chapterNavigationDesign);
 const html=renderToStaticMarkup(<DefaultsExampleView frame={60} soundEnabled={false}/>);
 const accents=[...html.matchAll(/data-actor-accent="([^"]+)"/g)].map(match=>match[1]);
 assert.equal(accents.length,3);assert.equal(new Set(accents).size,3,'default scenes demonstrate unique actor colors');
 for(const shape of ['application-terminal','credential-lock','service-module'])assert.ok(html.includes(`data-semantic-shape="${shape}"`));
 assert.ok(html.includes('data-canonical-typography="1.0.0" data-treatment="flat"'));
 assert.ok(html.includes('data-channel-decoration="underline"'));
 assert.doesNotMatch(html,/data-canonical-fallback|data-channel-nameplate/);
 const route=html.match(/data-testid="example-incoming" d="([^"]+)"/)!;
 assert.ok(route,'default connections use shared node ports');
 const variants=['TypeScript','Python','Go'].map(language=>({language,prompt:'Validate event_id. Return success:true.',paragraphs:['Validate event_id.','Return success:true.'],highlightTerms:['event_id','success:true']}));
 const chapter=Engine.implementationPolicy.chapterId;
 const prompt=renderToStaticMarkup(<Engine.ImplementationChapter id="generic-implementation" frame={60} fps={30} from={0} variants={variants} activeIndex={1} navigation={{chapters:[{id:chapter,title:'Build It With AI',outcome:'Build the workflow',from:0,to:180}]}}/>);
 assert.match(prompt,/data-prompt-composer="agent-input"/);
 assert.match(prompt,/data-prompt-language="Python"/);
 assert.match(prompt,/data-prompt-paragraph="1"/);
 assert.match(prompt,/data-prompt-token="identifier"/);
 assert.match(prompt,/data-composer-toolbar="true"/);
 assert.match(prompt,/font-size="32"/);
});

test('resolveSceneLinks includes structural connections and continuing packet routes and rejects missing link definitions',()=>{
 const links=[
  {id:'host-adapter',forward:'hostToAdapter',back:'adapterToHost'},
  {id:'client-server',forward:'clientToServer',back:'serverToClient'},
  {id:'server-api',forward:'serverToApi',back:'apiToServer'},
 ] as const;
 const routes={
  hostToAdapter:['host','adapter'] as const,
  adapterToHost:['adapter','host'] as const,
  hostToClient:['host','client'] as const,
  clientToServer:['client','server'] as const,
  serverToClient:['server','client'] as const,
  serverToApi:['server','api'] as const,
  apiToServer:['api','server'] as const,
 };
 const visible=new Set<'host'|'adapter'|'client'|'server'|'api'>(['host','adapter','client','server','api']);
 const resolved=Engine.resolveSceneLinks({
  links,
  routes,
  visibleActors:visible,
  explicitRoutes:['hostToAdapter','clientToServer'],
  activeRoutes:['serverToApi'],
 });
 assert.deepEqual(resolved.map(l=>l.id),['host-adapter','client-server','server-api']);
 assert.throws(()=>Engine.resolveSceneLinks({
  links,
  routes,
  visibleActors:visible,
  explicitRoutes:['hostToClient'],
 }),/Missing scene link for route: hostToClient/);
});

test('assertDiagramClearance rejects node, boundary, and route-node overlaps and attachedElbowRoute supports shared elbowX',()=>{
 const a={x:100,y:200,width:260,height:230,ports:[{id:'out-right',x:260,y:115,direction:'out' as const}]};
 const b={x:700,y:400,width:260,height:230,ports:[{id:'in-left',x:0,y:115,direction:'in' as const}]};
 const elbow=Engine.attachedElbowRoute({node:a,port:'out-right'},{node:b,port:'in-left'},620);
 assert.equal(elbow[1].x,620);
 assert.equal(elbow[2].x,620);
 assert.throws(()=>Engine.assertDiagramClearance({
  nodes:{a,b},
  visibleActors:new Set(['a','b']),
  boundary:{x:50,y:150,width:700,height:350},
  boundaryMembers:new Set(['a']),
 }),/overlaps group boundary/);
 assert.throws(()=>Engine.assertDiagramClearance({
  nodes:{a,b:{...b,x:860},mid:{x:460,y:200,width:260,height:230}},
  visibleActors:new Set(['a','b','mid']),
  routes:[{from:'a',to:'b',points:[{x:360,y:315},{x:860,y:315}]}],
 }),/crosses node mid/);
 const expanded=Engine.expandDiagramColumns(
  {a:{x:100,y:200,width:260,height:230},b:{x:580,y:200,width:260,height:230},c:{x:1060,y:200,width:260,height:230}},
  new Set(['a','b','c']),
  {x:40,y:205,width:1840,height:590},
  0.72,
 );
 assert.equal(expanded.a.x,100);
 assert.ok(expanded.c.x>1060,'sparse 3-node scene expands horizontally to fill viewport at maxScale');
 assert.equal(expanded.b.x-expanded.a.x,expanded.c.x-expanded.b.x,'expanded column spacing stays uniform');
});
