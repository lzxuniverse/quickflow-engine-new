import React from 'react';
import {Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {ReferenceNode as IsoNode} from './ReferenceArtwork';
import {attachedRoute,portPoint} from '../style2/routing';
import {WorkflowCard,WorkflowPulse as RoutePulse,WorkflowAtmosphere} from './WorkflowLook';
import {ContinuityView} from '../style2';
import {SceneCanvas} from '../style2/scene';
import {Connector,Packet,OutcomeBadge,ComparisonPanel,SystemBoundary,SignatureMarks} from '../diagram';
import {palette as C,type Point} from '../style2/tokens';
import {activityAt,receiveAt} from '../style2/activity';
import {fitBoundary,labeledNodeBounds,sceneRegions} from '../style2/layout';
import {pointOnRoute,reveal,routeLength,routeSegment} from '../style2/motion';
import {qf2SoundCues} from './presentation';
import {expected,receivedB} from '../webhook/signatures';
import {RaisedCard,CompletePrompt,ChapterProgress,MechanicalTransition} from '../style2/presentation';
import implementationPrompt from './implementation-prompt.json';
import {TransitionSound} from '../audio/TransitionSound';
import {audioConfig} from '../audio/config';
import {StudioReviewCaptions} from '../studio/ReviewCaptions';
import reviewCaptions from './review-captions.generated.json';
import {beatAt,bookingTrack,comparisonState,cue,dockA,dockB,incomingA,incomingB,nodes,outgoing,overviewState,routes,script,timeline,type Beat,type Timing} from './model';

type SceneProps={beat:Beat;timing:Timing;f:number};
const text=(label:string,x:number,y:number,size=30,color:string=C.text,anchor:'start'|'middle'|'end'='start')=> <text x={x} y={y} textAnchor={anchor} fill={color} fontSize={size} fontWeight="500">{label}</text>;
const Card=WorkflowCard;

const Overview:React.FC<SceneProps>=({beat,timing,f})=>{
  const s=overviewState(beat,timing,f);
  const hotel={x:750,y:300,width:1100,height:550};
  const state=activityAt(f,{arrivals:[s.incomingArrival],resolvedAt:Number.isFinite(cue(timing,'match'))?cue(timing,'match')+20:undefined});
  const total=routeLength(outgoing);
  const checksIndex=outgoing.findIndex(p=>p.x===portPoint(nodes.checks,'in').x&&p.y===portPoint(nodes.checks,'in').y);
  const checkFraction=routeLength(outgoing.slice(0,checksIndex+1))/total;
  const gateTransfer=routeLength(outgoing.slice(0,checksIndex))/total;
  const bookingStart=1-routeLength(bookingTrack)/total;
  const move=cue(timing,'move');
  // Invert the shared smoothstep so the port reacts when A reaches it.
  const checkTime=0.5-Math.sin(Math.asin(1-2*checkFraction)/3);
  const checksArrival=Number.isFinite(move)?move+Math.max(40,s.arrival-move)*checkTime:Infinity;
  const inReceive=receiveAt(f,s.incomingArrival),outReceive=receiveAt(f,s.arrival);
  return <ContinuityView at={timing.from+cue(timing,'match')} from={{x:0,y:0,scale:1}} to={{x:-24,y:-12,scale:1.025}}><g data-layout="overview" data-a-outcome={s.aOutcome} data-b-outcome={s.bOutcome}>
    <SystemBoundary id="qf2-hotel" {...hotel} label="Hotel system"/>
    <IsoNode id="qf2-ota" role="client" silhouette="reservation" {...nodes.ota} label="Travel agency" accent={C.cyan} attention={s.aMoving?0.7:0.25}/>
    <IsoNode id="qf2-source" order={1} role="client" silhouette="source" {...nodes.source} label="Separate source" accent={C.cyan} attention={s.bMoving&&!s.aMoving?0.7:0.25}/>
    <IsoNode id="qf2-gate" order={1} treatment="hero" role="verifier" silhouette="shield" {...nodes.gate} ports={nodes.gate.ports.map(p=>({...p,receive:p.direction==='in'?inReceive:undefined,outcome:undefined,stopSymbol:false}))} label="Signature verifier" accent={C.amber} state={state} attention={s.progress<checkFraction?1:0.25}>

    </IsoNode>
    <IsoNode id="qf2-checks" order={2} role="verifier" silhouette="clock" {...nodes.checks} label="Freshness + dedupe" accent={C.cyan} attention={s.progress>=checkFraction&&s.progress<bookingStart?1:0.2} ports={nodes.checks.ports.map(p=>({...p,receive:p.direction==='in'?receiveAt(f,checksArrival):undefined}))} state={activityAt(f,{arrivals:[checksArrival],resolvedAt:checksArrival+12})}/>
    <IsoNode id="qf2-pms" order={3} role="server" silhouette="hotel" {...nodes.pms} ports={nodes.pms.ports.map(p=>({...p,receive:outReceive}))} label="Hotel PMS" subtitle="Booking validation" accent={C.violet} attention={s.progress>=bookingStart?1:0.2} state={activityAt(f,{arrivals:[s.arrival]})}/>
    <Connector id="qf2-in-a" points={routes.a} quiet/>
    <Connector id="qf2-in-b" points={routes.b} quiet blocked={s.bOutcome==='rejected'}/>
    <Connector id="qf2-to-checks" points={routes.toChecks} quiet activeProgress={Math.max(0,Math.min(1,(s.progress-gateTransfer)/(checkFraction-gateTransfer)))} activeOutcome="verified"/>
    <Connector id="qf2-to-booking" points={routes.toBooking} quiet activeProgress={Math.max(0,(s.progress-(1-routeLength(bookingTrack)/routeLength(outgoing)))/(routeLength(bookingTrack)/routeLength(outgoing)))} activeOutcome="verified"/>
    <RoutePulse id="in-A" points={incomingA} progress={s.aProgress} moving={s.aMoving} outcome="pending"/>
    <RoutePulse id="in-B" points={incomingB} progress={s.bProgress} moving={s.bMoving} outcome="pending"/>
    <RoutePulse id="out-A" points={outgoing} progress={s.progress} moving={s.moving} outcome="verified"/>
    <Packet id="A" label="Webhook A" {...s.a} outcome={s.aOutcome}/>
    <Packet id="B" label="Webhook B" {...s.b} outcome={s.bOutcome} showOutcomeMark={false}/>
    {s.aOutcome==='verified'&&<OutcomeBadge id="qf2-verified" anchor={{x:nodes.gate.x+nodes.gate.width/2,y:755}} offset={{x:0,y:42}} owner="qf2-gate" label="Signature verified" outcome="verified"/>}
    {s.bOutcome==='rejected'&&<g data-testid="qf2-rejected" transform={`translate(${portPoint(nodes.gate,'b-in').x} ${portPoint(nodes.gate,'b-in').y})`}><circle r="12" fill="#392636" stroke={C.red} strokeWidth="2"/><path d="M-4 -4 l8 8 m0 -8 l-8 8" stroke={C.red} strokeWidth="2.5"/><title>Rejected at HMAC input B</title></g>}

  </g></ContinuityView>;
};

const Context:React.FC<SceneProps>=({beat,timing,f})=>{
  const ota={...nodes.ota,x:670,y:390,width:370,height:176,ports:[{id:'out',x:370,y:88,direction:'out' as const}]};
  const pms={...nodes.pms,x:1440,y:390,width:370,height:176,ports:[{id:'in',x:0,y:88,direction:'in' as const}]};
  const points=attachedRoute({node:ota,port:'out'},{node:pms,port:'in'});
  const packetTrack=routeSegment(points,0,(routeLength(points)-22)/routeLength(points));
  const send=cue(timing,'send'),arrival=Number.isFinite(cue(timing,'arrival'))?cue(timing,'arrival'):send+120;
  const t=reveal(f,send,arrival-send);
  return <g data-layout="context">
    <Card x={110} y={390} width={370} height={176} title="Guest · Maya" lines={['2 nights','Booking BK-204']} accent={C.pink}/>
    <Connector id="guest-choice" points={[{x:480,y:478},{x:670,y:478}]} quiet/>
    <IsoNode id="context-ota" {...ota} role="client" silhouette="reservation" label="Travel agency" accent={C.cyan}/>
    <IsoNode id="context-pms" {...pms} role="server" silhouette="hotel" label="Hotel PMS" accent={C.violet} ports={pms.ports.map(p=>({...p,receive:receiveAt(f,arrival)}))}/>
    <Connector id="notification-route" points={points} quiet/>
    <RoutePulse id="notification" points={points} progress={t} moving={f>=send&&f<arrival} outcome="pending"/>
    {f>=send&&<Packet id="A" label="Webhook A" {...pointOnRoute(packetTrack,t)} outcome="pending"/>}
    <Card x={590} y={675} width={740} height={175} title="Webhook A · Booking notification" lines={['Event: booking.created','Delivery ≠ booking decision']} accent={C.cyan}/>
  </g>;
};

const Envelope:React.FC<SceneProps>=({beat,timing,f})=>{
  const secret=beat.id==='travel-and-store'||beat.id==='contract';
  const process=cue(timing,'process'),send=cue(timing,'send');
  const active=f>=Math.min(process,send);
  return <g data-layout="envelope">
    <Card x={120} y={365} width={480} height={275} title={secret?'Agency · local only':'Message body · raw bytes'} lines={secret?['Secret K','Provisioned out of band','Never attached to delivery']:['event: booking.created','id: evt-204','booking: BK-204 / 2 nights']} accent={C.cyan} active={active}/>
    <Card x={720} y={365} width={480} height={275} title={secret?'Webhook A · Network delivery':'Webhook A · Envelope'} lines={secret?['Original body bytes','Timestamp t','Signature v1']:['Original notification body','Timestamp t','Signature v1 (separate header)']} active={active}/>
    <Card x={1320} y={365} width={480} height={275} title={secret?'Hotel · local only':'What this does not prove'} lines={secret?['Own local copy of K','Same signing contract','Never take K from request']:['Not encrypted by HMAC','Not automatically fresh','Not a confirmed booking']} accent={C.violet}/>
    <Connector id="envelope-link-1" points={[{x:600,y:502},{x:720,y:502}]} quiet/>
    <Connector id="envelope-link-2" points={[{x:1200,y:502},{x:1320,y:502}]} quiet/>
    {text('Illustrative contract · the signing secret is never in the packet',960,790,31,C.muted,'middle')}
  </g>;
};

const Signing:React.FC<SceneProps>=({beat,timing,f})=>{
  const receiver=beat.id==='receiver-recomputes';
  const process=cue(timing,'process'),send=cue(timing,'send');
  const p=reveal(f,process,45),signature=f>=process+45;
  const node={x:810,y:395,width:300,height:220,ports:[{id:'sign-in',x:0,y:110,direction:'in' as const},{id:'sign-out',x:300,y:110,direction:'out' as const}]};
  return <g data-layout="signing">
    <SystemBoundary id="signing-system" x={700} y={290} width={520} height={400} label={receiver?'Hotel system · local recomputation':'Agency system · local signing'}/>
    <Card x={110} y={380} width={450} height={250} title="Agreed signed bytes" lines={['Timestamp + dot + raw body','Original byte sequence','A · evt-204']} active={f>=process}/>
    <Connector id="signed-input" points={[{x:560,y:505},{x:810,y:505}]} quiet/>
    <IsoNode id="hmac-node" treatment="hero" {...node} role="verifier" silhouette="shield" label="HMAC-SHA256" accent={C.amber} state={activityAt(f,{process:{from:process,to:process+45},resolvedAt:process+57})}/>
    {text('Local shared secret K',960,365,28,C.amber,'middle')}
    <Connector id="signature-result" points={[{x:1110,y:505},{x:1360,y:505}]} quiet activeProgress={p}/>
    <RoutePulse id="signature-trace" points={[{x:1110,y:505},{x:1360,y:505}]} progress={p} moving={f>=process&&f<process+45} outcome="pending"/>
    <Card x={1360} y={380} width={450} height={250} title={receiver?'Expected signature':'Webhook A · Signature'} lines={[receiver?'Computed inside hotel':'Header travels with the body', 'K stays inside the system']} active={signature}/>
    {signature&&<SignatureMarks x={1525} y={685} marks={expected} color={C.neutral}/>}
  </g>;
};

const Bytes:React.FC<SceneProps>=({beat,timing,f})=>{
  const exact=beat.id==='signed-input',active=f>=cue(timing,'process');
  return <g data-layout="bytes">
    <Card x={120} y={340} width={1660} title={exact?'Illustrative v1 signed input':'Same JSON meaning does not imply the same bytes'} lines={exact?['UTF-8(timestamp)  +  "."  +  ORIGINAL RAW BODY','HMAC-SHA256(K, signed input) → signature header','Timestamp and raw body are both authenticated']:['Original:     {"nights":2,"ref":"BK-204"}','Reserialized: {"ref":"BK-204", "nights":2}','Whitespace / key order change → different signed bytes']} accent={C.amber} active={active}/>
    {!exact&&<g data-testid="byte-strip">
      {['Original UTF-8','Reserialized UTF-8'].map((label,row)=><g key={label}>
        {text(label,170,690+row*72,30,C.muted)}
        {(row===0?['7B','22','6E','69','67','68']:['7B','22','72','65','66','22']).map((hex,i)=><g key={i}>
          <rect x={570+i*150} y={650+row*72} width="120" height="55" rx="6" fill={i===2?C.amber:C.front}/>
          <text x={630+i*150} y={688+row*72} textAnchor="middle" fill={i===2?C.panel:C.text} fontSize="34" fontWeight={i===2?700:400}>{hex}</text>
        </g>)}
      </g>)}
    </g>}
    {text(exact?'Same construction at both ends. Follow your provider contract.':'Preserve the agreed raw input. Parse for business logic after authentication.',960,835,32,C.muted,'middle')}
  </g>;
};

const Compare:React.FC<SceneProps>=({beat,timing,f})=>{
  const s=comparisonState(beat,timing,f),missing=beat.id==='missing-and-debug';
  const gate={x:370,y:400,width:300,height:240,ports:[{id:'check-a',x:0,y:80,direction:'in' as const},{id:'check-b',x:0,y:150,direction:'in' as const}]};
  const boundary=fitBoundary([labeledNodeBounds(gate,'Signature verifier')],24);
  return <g data-layout="comparison" data-a-outcome={s.a} data-b-outcome={s.b}>
    <SystemBoundary id="qf2-comparison" {...boundary} label="Inside hotel system"/>
    <IsoNode id="comparison-gate" treatment="hero" {...gate} role="verifier" label="Signature verifier" accent={C.amber} state={activityAt(f,{process:s.decision>s.process?{from:s.process,to:Number.isFinite(s.decision)?s.decision:s.process+75}:undefined,resolvedAt:Number.isFinite(s.decision)?s.decision+12:s.process+87})} ports={gate.ports.map(p=>({...p,outcome:p.id==='check-b'?s.b:undefined,stopSymbol:false}))}>
    </IsoNode>
    <Connector id="a-dock" points={[{x:266,y:480},{x:370,y:480}]} quiet/>
    <Connector id="b-dock" points={[{x:266,y:550},{x:370,y:550}]} quiet blocked={s.b==='rejected'}/>
    <Packet id="A" label="Webhook A" x={266} y={480} outcome={s.a}/><Packet id="B" label="Webhook B" x={266} y={550} outcome={s.b} showOutcomeMark={false}/>
    <ComparisonPanel identityHeading="Webhook" x={930} y={350} width={860} layout="stacked" opacity={1} title={missing?'Missing or malformed → stop':f>=s.decision?'Comparison complete':`Comparing ${s.active}`} description={[]} rows={[
      {id:'A',received:expected,expected,outcome:s.a,decision:s.a==='verified'?'✓ Match':'',active:s.active==='A'},
      {id:'B',received:missing?[]:receivedB,expected,outcome:s.b,decision:s.b==='rejected'?'× Reject':'',active:s.active==='B',differenceIndex:!missing&&s.active==='B'?2:undefined},
    ]}/>
    {text('Received value vs locally computed Expected',1360,760,30,C.muted,'middle')}
    {s.b==='rejected'&&<OutcomeBadge id="comparison-rejected" anchor={{x:266,y:572}} offset={{x:-100,y:68}} owner="packet-B" label="Rejected" outcome="rejected"/>}
  </g>;
};

const Layers:React.FC<SceneProps>=({beat,timing,f})=>{
  const move=cue(timing,'move'),active=f>=Math.min(move,cue(timing,'process'));
  return <g data-layout="validation">
    {['Signature check','Freshness + dedupe','Booking validation'].map((title,i)=><React.Fragment key={title}>
      <Card x={120+i*600} y={390} width={480} height={230} title={title} lines={i===0?['Authentic signed input?','No business side effects']:i===1?['Authenticated timestamp','Repeated delivery handling']:['Property, dates, event type','Valid change before mutation']} accent={i===2?C.violet:C.cyan} active={active&&i===2}/>
      {i<2&&<Connector id={`layer-${i}`} points={[{x:600+i*600,y:505},{x:720+i*600,y:505}]} quiet/>}
    </React.Fragment>)}
    {text('Passing one check does not replace the next.',960,820,36,C.muted,'middle')}
  </g>;
};

const Freshness:React.FC<SceneProps>=({beat,timing,f})=>{
  const rejected=f>=cue(timing,'mismatch'),matches=f>=cue(timing,'match')||beat.id==='timestamp';
  const focusFreshness=(beat.id==='timestamp'&&f>=cue(timing,'process'))||rejected,focusSignature=!focusFreshness&&(matches||beat.id==='timestamp');
  return <g data-layout="freshness">
    <Card x={120} y={360} width={480} height={280} title="Webhook A · Signed delivery" lines={['t = original delivery time','Body = original bytes','Signature covers t + body']} active={!focusFreshness&&!focusSignature}/>
    <Connector id="replay-link" points={[{x:600,y:500},{x:720,y:500}]} quiet/>
    <Card x={720} y={360} width={480} height={280} title="1 · Signature" lines={['Recompute from signed input',matches?'✓ Can still match':'Signature does not track age','No freshness claim']} accent={matches?C.green:C.amber} active={focusSignature}/>
    <Connector id="freshness-link" points={[{x:1200,y:500},{x:1320,y:500}]} quiet blocked={rejected}/>
    <Card x={1320} y={360} width={480} height={280} title="2 · Freshness" lines={['Compare signed t to clock',rejected?'× Outside allowed window':'Separate tolerance policy',rejected?'Stop before booking changes':'Check past and future skew']} accent={rejected?C.red:C.violet} active={focusFreshness}/>
    <g transform="translate(760 765)"><circle r="52" fill={C.panel} stroke={C.cyan} strokeWidth="3"/><path d="M0 -34 V0 L25 12" fill="none" stroke={C.text} strokeWidth="5"/><text x="82" y="10" fill={C.muted} fontSize="32" fontWeight="500">Valid signature ≠ fresh delivery</text></g>
  </g>;
};

const Dedupe:React.FC<SceneProps>=({beat,timing,f})=>{
  const seen=f>=cue(timing,'duplicate');
  return <g data-layout="dedupe">
    <Card x={120} y={350} width={480} height={280} title="Retry of webhook A" lines={['Signature valid','Timestamp acceptable','Event ID evt-204']} accent={C.cyan} active/>
    <Connector id="retry-to-ledger" points={[{x:600,y:490},{x:720,y:490}]} quiet/>
    <Card x={720} y={350} width={480} height={280} title="Durable processing record" lines={['evt-204 · already handled',seen?'Repeated work recognized':'Coordinate claims + effects','Transaction / queue pattern']} accent={C.amber} active={seen}/>
    <Connector id="ledger-to-booking" points={[{x:1200,y:490},{x:1320,y:490}]} quiet/>
    <Card x={1320} y={350} width={480} height={280} title="Booking business effect" lines={[seen?'No second mutation':'Validate before mutation','One logical event','Safe to receive again']} accent={C.violet} active={seen}/>
    {text('Freshness limits age. Idempotency makes repetition safe.',960,820,35,C.muted,'middle')}
  </g>;
};

const Implementation:React.FC<SceneProps>=()=> <CompletePrompt prompt={implementationPrompt.prompt}/>;

export const Qf2:React.FC=()=>{
  const frame=useCurrentFrame(),{beat,timing,local}=beatAt(frame);
  if(timeline.voice!==audioConfig.englishVoice)throw Error('qf2 voice differs from fixed channel voice; regenerate, never substitute.');
  const chapter=script.chapters[beat.chapter];
  const Scene=({overview:Overview,route:Overview,context:Context,envelope:Envelope,sign:Signing,bytes:Bytes,compare:Compare,validation:Layers,freshness:Freshness,dedupe:Dedupe,implementation:Implementation} as Record<string,React.FC<SceneProps>>)[beat.layout];
  return <>
    <SceneCanvas id="qf2-diagram" frame={frame} fps={30} entranceAt={beat.chapter===0?0:timing.from} soundCues={qf2SoundCues} kind={beat.id==='two-messages'?'opening':beat.id==='closing'?'results':['overview','route','context','sign'].includes(beat.layout)?'architecture':'evidence'} scene={`${beat.chapter+1} / 6 · ${chapter.role}`} heading={beat.heading} message={beat.layout==='implementation'?'Full prompt · Pause or screenshot · Read columns 1 → 2 → 3':beat.id==='two-messages'?'Webhook A = travel agency · Webhook B = separate source · Both unverified':beat.note} glow={false} outlines regions={sceneRegions(320,960)}>
      <WorkflowAtmosphere chapter={beat.chapter}/>
      <g data-beat={beat.id} transform={['overview','route','implementation','context'].includes(beat.layout)?undefined:'translate(0 45)'}><Scene beat={beat} timing={timing} f={local}/></g>
      <ChapterProgress frame={frame} duration={timeline.durationInFrames} chapters={timeline.chapters}/>
      {timeline.segments.slice(1).map((s,i)=><MechanicalTransition key={s.id} frame={frame} boundary={s.from} chapter={s.chapter!==timeline.segments[i].chapter}/>)}
    </SceneCanvas>
    <TransitionSound boundaries={timeline.segments.slice(1).map((s,i)=>({frame:s.from,chapter:s.chapter!==timeline.segments[i].chapter}))}/>
    <StudioReviewCaptions cues={reviewCaptions.cues}/>
    {timeline.segments.map(s=><Sequence key={s.id} from={s.audioFrom} durationInFrames={Math.ceil(s.audioDurationSeconds*30)} layout="none" name={`Guy · ${s.id}`}><Audio src={staticFile(s.asset)} volume={1}/></Sequence>)}
  </>;
};
