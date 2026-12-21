import {templatesFor} from './template-plan';
import {BadgeFrame} from '../style2/templates';
import {reveal} from '../style2/motion';
import {MechanismPanel,MechanismStrip} from '../style2';
import {lessonAt,packetMeaning,comparisonAt} from './teaching';
import {takeawayAt} from './text-cues';
import {artworkAttachmentAt} from '../style2/attachments';
import React,{useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {
  ChapterProgress,
  VideoRoadmap,
  EndScreen,
  TakeawayCard,
  DiagramViewport,
  Connector,
  EngineTypography,
  IsoNode,
  OutcomeBadge,
  Packet,
  QuickFlowIntro,
  RoutePulse,
  SceneCanvas,
  SceneTransition,
  SystemBoundary,
  activityAt,
  activationAmountAt,
  palette as C,
  receiveAt,
  replayArrivalAt,
} from '../style2';
import {OutroThanksComposition} from '../style2/SceneLayouts';
import {sceneRegions} from '../style2/layout';
import {framingFor,endpoints} from './framing';
import {pathData,routeSegment} from '../style2/motion';
import {TransitionSound} from '../audio/TransitionSound';
import {audioConfig} from '../audio/config';
import {StudioReviewCaptions} from '../studio/ReviewCaptions';
import reviewCaptions from './review-captions.generated.json';
import roadmapConfig from './roadmap.json';
import {
  QF3_SCENES,
  qf3Actors,
  cueFrame,
  diagramForMoment,
  chapterPlaybackAt,
  replayPacketAt,
  packetStateAt,
  segmentAt,
  timeline,
  type Qf3Segment,
} from './model';
import type {ActorId, SceneVisualSpec} from './scenes.data';
import {qf3SoundCues} from './presentation';
import {visualAnchorHeaderMetrics,actorReferenceContext,visualAnchorDesign,visualAnchorPlacementFor} from '../style2/visualAnchors';




const chapterNavigation={chapters:timeline.navigation,openingLabel:roadmapConfig.openingLabel};

const transitionBoundaries = timeline.segments.slice(1).map((s, i) => ({
    frame: s.from,
    chapter: s.chapter !== timeline.segments[i].chapter,
  }));

const Qf3SourceAudio=React.memo(()=><>
 <TransitionSound boundaries={transitionBoundaries.filter(b=>b.chapter)}/>
      {timeline.segments.map((s) =>
        s.asset && s.audioFrom !== null && s.kind !== 'OUTRO_THANKS' ? (
          <Sequence
            key={s.id}
            from={s.audioFrom}
            durationInFrames={Math.ceil(s.audioDurationSeconds * 30)}
            layout="none"
            name={`Guy · ${s.id}`}
          >
            <Audio src={staticFile(s.asset)} volume={1} />
          </Sequence>
        ) : null,
      )}
</>);

const ArchitectureStage: React.FC<{spec: SceneVisualSpec; timing: Qf3Segment; local: number}> = ({
  spec,
  timing,
  local,
}) => {
  const motion=diagramForMoment(timing,local),diagram=motion.diagram;
  const {nodes,routes}=diagram;
  const current=useMemo(()=>framingFor(spec,diagram),[spec,diagram]);
  const target=useMemo(()=>framingFor(spec,motion.target),[spec,motion.target]);
  const previous=useMemo(()=>motion.previous&&motion.previousSpec?framingFor(motion.previousSpec,motion.previous):null,[motion.previousSpec,motion.previous]);
  const visibleActors=new Set(current.visibleActors);
  if(previous&&motion.progress<1)for(const actor of previous.visibleActors)visibleActors.add(actor);
  const visibilityOf=(actor:ActorId)=>current.visibleActors.has(actor)?previous&&!previous.visibleActors.has(actor)?motion.progress:1:1-motion.progress;
  const {labelPositions,hostActors,unknown,unknownCenter}=current;
  const hostBoundary=previous&&previous.hostActors.length?Object.fromEntries(Object.entries(current.hostBoundary).map(([key,value])=>[key,previous.hostBoundary[key as keyof typeof previous.hostBoundary]+(value-previous.hostBoundary[key as keyof typeof previous.hostBoundary])*motion.progress])) as typeof current.hostBoundary:current.hostBoundary;
  const cameraBounds=target.cameraBounds;
  const lesson=lessonAt(spec,timing,local);
  const templates=templatesFor(spec),priorTemplates=templatesFor(motion.previousSpec??spec);
  const priorTiming=motion.previousSpec?timeline.segments.find(segment=>segment.id===motion.previousSpec!.sceneId):undefined;
  const priorLesson=motion.previousSpec&&priorTiming?lessonAt(motion.previousSpec,priorTiming,priorTiming.durationInFrames-1):null;
  const viewportWidth=1760;
  const referenceFor=(actor:ActorId)=>actorReferenceContext(timing.from,timing.from+timing.durationInFrames,actor==='host'?hostActors.length>0:visibilityOf(actor)>0,actor==='host'?'ai-application':undefined);
  const anchorPlacement=visualAnchorPlacementFor(cameraBounds,{x:80,y:300,width:viewportWidth,height:470},current.anchorObstacles.filter(b=>b!==current.hostBoundary),1.65,current.anchorRoutes);
  const hostAnchorPlacement=visualAnchorPlacementFor(cameraBounds,{x:80,y:300,width:viewportWidth,height:470},current.anchorObstacles.filter(b=>b!==current.hostBoundary),1.65,current.anchorRoutes);
  const hostHeader=visualAnchorHeaderMetrics(hostAnchorPlacement.cameraScale,Boolean(spec.permissionGate&&spec.permissionGate!=='none'));
  const playback=chapterPlaybackAt(timing.from+local,timing);
  const levelOf=(id:string)=>activationAmountAt(timing.from+local,playback.began.get(id),12);
  const attentionOf=(id:ActorId)=>levelOf(id);
  const statusAnchor=artworkAttachmentAt(nodes.booking,timing.from+local,30,playback.began.get('booking'),attentionOf('booking'),{x:nodes.booking.width/2,y:-20});
  const p1=spec.packet?packetStateAt(spec.packet.route,local,cueFrame(timing,spec.packet.cueIndex??0),120,routes):null;
  const p2=spec.secondaryPacket?packetStateAt(spec.secondaryPacket.route,local,cueFrame(timing,spec.secondaryPacket.cueIndex),120,routes):null;

  const serverReceive =
    (spec.packet?.route === 'clientToServer' && p1 ? receiveAt(local, p1.arrivalFrame) : undefined) ??
    (spec.packet?.route === 'bookingToServer' && p1 ? receiveAt(local, p1.arrivalFrame) : undefined);
  const bookingReceive =
    spec.packet?.route === 'serverToBooking' && p1 ? receiveAt(local, p1.arrivalFrame) : undefined;
  const clientReceive =
    (spec.packet?.route === 'serverToClient' && p1 ? receiveAt(local, p1.arrivalFrame) : undefined) ??
    (spec.secondaryPacket?.route === 'serverToClient' && p2 ? receiveAt(local, p2.arrivalFrame) : undefined);

  const replayArrivalsFor = (actor: ActorId) =>
    playback.flows
      .filter((flow) => endpoints[flow.route][1] === actor && endpoints[flow.route].every((a) => visibleActors.has(a)))
      .map((flow) => replayArrivalAt(timing.from + local, flow.start, 120, 18))
      .filter((frame): frame is number => frame !== undefined)
      .map((globalFrame) => globalFrame - timing.from);

  const userState = activityAt(local, {arrivals: replayArrivalsFor('user')});
  const modelState = activityAt(local, {arrivals: replayArrivalsFor('model')});
  const clientState = activityAt(local, {
    arrivals: [
      ...(spec.packet?.route === 'serverToClient' && p1 ? [p1.arrivalFrame] : []),
      ...(spec.secondaryPacket?.route === 'serverToClient' && p2 ? [p2.arrivalFrame] : []),
      ...replayArrivalsFor('client'),
    ],
  });

  const serverState = activityAt(local, {
    arrivals: [
      ...(spec.packet?.route === 'clientToServer' && p1
        ? [p1.arrivalFrame]
        : spec.packet?.route === 'bookingToServer' && p1
          ? [p1.arrivalFrame]
          : []),
      ...replayArrivalsFor('server'),
    ],
    rejectedAt: spec.blockedValidation && p1 ? p1.arrivalFrame : undefined,
  });

  const bookingState = activityAt(local, {
    arrivals: [
      ...(spec.packet?.route === 'serverToBooking' && p1 ? [p1.arrivalFrame] : []),
      ...replayArrivalsFor('booking'),
    ],
    rejectedAt: spec.blockedBackend && p1 ? p1.arrivalFrame : undefined,
  });

  // Dynamic backend title & artwork variant for CH06.S02 ("Same pattern, new tools")
  let bookingLabel = spec.backendLabel ?? 'Booking System';
  let bookingVariant: 'hotel' | 'calendar' | 'database' | 'codebase' = 'hotel';
  if (spec.sceneId === 'CH06.S02') {
    if (local >= cueFrame(timing, 3)) {
      bookingLabel = 'Codebase';
      bookingVariant = 'codebase';
    } else if (local >= cueFrame(timing, 2)) {
      bookingLabel = 'Database';
      bookingVariant = 'database';
    } else if (local >= cueFrame(timing, 1)) {
      bookingLabel = 'Calendar';
      bookingVariant = 'calendar';
    }
  }

  // One teaching surface: detail panel OR a cue-selected takeaway, never both.
  const currentTakeaway=takeawayAt(spec,timing,local);
  const currentCard=currentTakeaway?.card;

  return (
    <g data-layout="qf3-architecture" data-scene-id={spec.sceneId} data-topology-purpose={diagram.purpose}>
      <g opacity={spec.sceneId==='CH05.S05'?1-reveal(local,0,24):motion.previousSpec?.sceneId==='CH05.S05'?reveal(local,0,24):1}>
      {(spec.sceneId!=='CH05.S05'||local<24)&&<DiagramViewport content={cameraBounds} previousContent={previous?.cameraBounds} viewport={{x:80,y:300,width:viewportWidth,height:470}} maxScale={1.65} referenceRowReserve={visualAnchorDesign.cameraReserve}>
      {/* Host System Boundary enclosing Model + MCP Client */}
      {hostActors.length>0&&<SystemBoundary
        id="qf3-host"
        x={hostBoundary.x}
        y={hostBoundary.y}
        width={hostBoundary.width}
        height={hostBoundary.height}
        label="AI Application / Host"
        actorKey="host"
        visualAnchorContext={referenceFor('host')}
        visualAnchorPlacement={hostAnchorPlacement}
        opacity={.35+.65*levelOf('host')}
      />}

      {/* One conduit per pair. Responses reverse that conduit instead of adding a loop. */}
      {([
        {id:'guest-model',forward:'userToHost',back:'hostToUser',visible:visibleActors.has('user')&&visibleActors.has('model')},
        {id:'model-client',forward:'modelToClient',back:'clientToModel',visible:visibleActors.has('model')&&visibleActors.has('client')},
        {id:'client-server',forward:'clientToServer',back:'serverToClient',visible:visibleActors.has('client')&&visibleActors.has('server')},
        {id:'server-booking',forward:'serverToBooking',back:'bookingToServer',visible:Boolean(spec.showBackendLink)},
      ] as const).map(link=>{
        const primary=spec.packet?.route===link.forward||spec.packet?.route===link.back;
        const secondary=spec.secondaryPacket?.route===link.back;
        if(!link.visible&&!primary&&!secondary)return null;
        const replay=playback.flows.find(flow=>flow.route===link.forward||flow.route===link.back);
        const reverse=replay?.route===link.back;
        const active=playback.active.has(`route:${link.forward}`)||playback.active.has(`route:${link.back}`);
        return <Connector key={link.id} id={`qf3-${link.id}`} points={routes[reverse?link.back:link.forward]} quiet={!active} emphasis={Math.max(levelOf(`route:${link.forward}`),levelOf(`route:${link.back}`))} opacity={Math.min(...endpoints[link.forward].map(visibilityOf))} showArrow={false} activeOutcome={replay?.outcome} outcome={active&&replay?.outcome==='rejected'?'rejected':'pending'} blocked={link.id==='server-booking'&&Boolean(spec.blockedBackend||spec.blockedValidation)}/>;
      })}
      {spec.dashedUnknownLink&&<g data-testid="qf3-unknown-link" opacity={.35+.65*Math.min(levelOf('model'),levelOf('booking'))}>
       {[routeSegment(unknown,0,.43),routeSegment(unknown,.57,1)].map((segment,i)=><path key={i} d={pathData(segment)} fill="none" stroke={C.amber} strokeWidth="2.5" strokeDasharray="8 8" opacity=".7"/>)}
       <path d={`M${unknownCenter.x-9} ${unknownCenter.y-9} l18 18 m0 -18 l-18 18`} stroke={C.amber} strokeWidth="3"/>
       <text x={unknownCenter.x} y={unknownCenter.y-35} textAnchor="middle" fontSize="24">No direct connection</text>
      </g>}

      {/* Hook-only live prompt pill above Guest in CH00.S01 */}
      {spec.sceneId === 'CH00.S01' && (
        <g data-testid="qf3-hook-prompt-pill" data-attachment-owner="qf3-user" opacity={visibilityOf('user')*(.35+.65*levelOf('user'))}>
          <BadgeFrame x={nodes.user.x+nodes.user.width/2-124} y={nodes.user.y-48} width={248} height={40} template="tag" accent={C.cyan}/>
          <text x={nodes.user.x+nodes.user.width/2} y={nodes.user.y-22} textAnchor="middle" fill={C.cyan} fontSize="19" fontWeight="700">
            "ROOM 402 FREE?"
          </text>
        </g>
      )}


      {/* Optional Permission Gate indicator inside Host */}
      {spec.permissionGate && spec.permissionGate !== 'none' && (
        <g data-testid="qf3-permission-gate" data-attachment-owner="qf3-host" opacity={.35+.65*levelOf('host')}>
          <BadgeFrame x={hostBoundary.x+hostBoundary.width/2-130} y={hostBoundary.y+hostHeader.secondaryTop} width={260} height={34} template="tag" accent={spec.permissionGate==='approved'?C.green:C.amber}/>
          <text
            x={hostBoundary.x+hostBoundary.width/2}
            y={hostBoundary.y+hostHeader.secondaryTop+23}
            textAnchor="middle"
            fill={spec.permissionGate === 'approved' ? C.green : C.amber}
            fontSize="19"
            fontWeight="700"
          >
            {spec.permissionGate === 'approved' ? 'READ-ONLY APPROVED' : 'PERMISSION GATE'}
          </text>
        </g>
      )}

      {/* Nodes share the engine composition-clock rhythm; activeSince gates entry only. */}
      {visibleActors.has('user')&&(
      <IsoNode
        id="qf3-user"
        showPorts={false}
        enterAt={timing.from-18}
        role="client"
        actorCategory="human"
        actorKey="guest"
        visualAnchorContext={referenceFor('user')}
        visualAnchorPlacement={anchorPlacement}
        {...nodes.user}
        treatment={spec.heroActor === 'user' ? 'hero' : 'compact'}
        label="Guest"
        attention={attentionOf('user')}
        activeSince={playback.began.get('user')}
        opacity={visibilityOf('user')}
        labelPosition={labelPositions.user}
        state={userState}
      />
      )}
      {visibleActors.has('model')&&(
      <IsoNode
        id="qf3-model"
        showPorts={false}
        enterAt={timing.from-18}
        role="verifier"
        actorCategory="intelligence"
        actorKey="ai-model"
        visualAnchorContext={referenceFor('model')}
        visualAnchorPlacement={anchorPlacement}
        {...nodes.model}
        treatment={spec.heroActor === 'model' ? 'hero' : 'compact'}
        label="AI Model"
        attention={attentionOf('model')}
        activeSince={playback.began.get('model')}
        opacity={visibilityOf('model')}
        labelPosition={labelPositions.model}
        state={modelState}
      />
      )}
      {visibleActors.has('client')&&(
      <IsoNode
        id="qf3-client"
        showPorts={false}
        enterAt={timing.from-18}
        role="client"
        actorCategory="communication"
        actorKey="mcp-client"
        visualAnchorContext={referenceFor('client')}
        visualAnchorPlacement={anchorPlacement}
        {...nodes.client}
        treatment={spec.heroActor === 'client' ? 'hero' : 'compact'}
        label="MCP Client"
        attention={attentionOf('client')}
        activeSince={playback.began.get('client')}
        opacity={visibilityOf('client')}
        labelPosition={labelPositions.client}
        state={clientState}
        ports={nodes.client.ports.map((p) => ({
          ...p,
          receive: p.id === 'in' ? clientReceive : undefined,
        }))}
      />
      )}
      {visibleActors.has('server')&&(
      <IsoNode
        id="qf3-server"
        showPorts={false}
        enterAt={timing.from-18}
        role="verifier"
        actorCategory="execution"
        actorKey="mcp-server"
        visualAnchorContext={referenceFor('server')}
        visualAnchorPlacement={anchorPlacement}
        {...nodes.server}
        treatment={spec.heroActor === 'server' ? 'hero' : 'compact'}
        label="MCP Server"
        attention={attentionOf('server')}
        activeSince={playback.began.get('server')}
        opacity={visibilityOf('server')}
        labelPosition={labelPositions.server}
        state={serverState}
        ports={nodes.server.ports.map((p) => ({
          ...p,
          receive: p.id === 'in' || p.id === 'in-booking' ? serverReceive : undefined,
        }))}
      />
      )}
      {visibleActors.has('booking')&&(
      <IsoNode
        id="qf3-booking"
        showPorts={false}
        enterAt={timing.from-18}
        role="server"
        actorCategory="data"
        actorKey={bookingVariant==='hotel'?'booking-system':bookingVariant}
        visualAnchorContext={referenceFor('booking')}
        visualAnchorPlacement={anchorPlacement}
        {...nodes.booking}
        treatment={spec.heroActor === 'booking' ? 'hero' : 'compact'}
        label={bookingLabel}
        attention={attentionOf('booking')}
        activeSince={playback.began.get('booking')}
        opacity={visibilityOf('booking')}
        labelPosition={labelPositions.booking}
        state={bookingState}
        ports={nodes.booking.ports.map((p) => ({
          ...p,
          receive: p.id === 'in' ? bookingReceive : undefined,
        }))}
      />
      )}

      {/* Status remains inactive until its owner is introduced in this chapter. */}
      {spec.bookingStatus && visibleActors.has('booking') && (
        <g opacity={visibilityOf('booking')*(.35+.65*levelOf('booking'))}><OutcomeBadge
          id="qf3-booking-status"
          anchor={statusAnchor}
          offset={{x: 0, y: 0}}
          owner="qf3-booking"
          template="glass"
          label={spec.sceneId==='CH03.S07'&&local<cueFrame(timing,4)?'Checking records…':spec.bookingStatus}
          outcome={spec.bookingOutcome ?? 'pending'}
        /></g>
      )}

      {/* Visual direction replays do not repeat backend work, narration or SFX. */}
      {playback.flows.filter(flow=>endpoints[flow.route].every(actor=>visibleActors.has(actor))).map(flow=>{
       const replay=replayPacketAt(timing.from+local,flow.start,flow.route,routes,64);
       if(!replay)return null;
       return <g key={flow.route} data-direction-replay={flow.route} data-flow-start={flow.start} data-route-progress={replay.progress} opacity={replay.opacity}>
        <RoutePulse id={`replay-${flow.route}`} points={replay.track} progress={replay.progress} moving outcome={flow.outcome}/>
        <Packet captionRoutes={current.anchorRoutes} badgeTemplate={flow.outcome==='rejected'?'signal':flow.route==='clientToServer'||flow.route==='serverToClient'?'bracket':'tag'} caption={spec.sceneId==='CH03.S02'?(flow.route==='userToHost'?'CONFIRM':'ASK'):packetMeaning(timing.chapterId,flow.route)} id={flow.id} label={`${flow.label} · direction replay`} x={replay.pos.x} y={replay.pos.y} outcome={flow.outcome} showLabel={flow.id!=='FLOW'&&!(timing.chapterId==='CH02'&&flow.id==='DEF')} heading={replay.heading} showOutcomeMark={flow.outcome==='rejected'}/>
       </g>;
      })}

      </DiagramViewport>}
      </g>

      {lesson&&spec.sceneId!=='CH05.S05'&&<g opacity={reveal(local,0,18)}><MechanismStrip x={80} y={786} width={1760} height={184} frame={local} template={templates.panel} icon={templates.icon} accent={templates.accent} {...lesson}/></g>}
      {spec.sceneId==='CH05.S05'&&local<24&&priorLesson&&<g opacity={1-reveal(local,0,24)}><MechanismStrip x={80} y={786} width={1760} height={184} frame={Infinity} template={priorTemplates.panel} icon={priorTemplates.icon} accent={priorTemplates.accent} {...priorLesson}/></g>}
      {spec.sceneId!=='CH05.S05'&&motion.previousSpec?.sceneId==='CH05.S05'&&local<24&&comparisonAt(priorTiming??timing).map((state,i)=><g key={state.title} opacity={1-reveal(local,0,24)}><MechanismPanel concise x={80+i*910} y={300} width={850} height={470} frame={Infinity} template="status" icon={i===0?'result':'warning'} accent={i===0?'#50CFFF':'#FFAF7E'} {...state}/></g>)}
      {spec.sceneId==='CH05.S05'&&comparisonAt(timing).map((state,i)=><g key={state.title} opacity={reveal(local,state.titleAt??0,18)}><MechanismPanel concise x={80+i*910} y={300} width={850} height={470} frame={local} template="status" icon={i===0?'result':'warning'} accent={i===0?'#50CFFF':'#FFAF7E'} {...state}/></g>)}
      {!lesson&&currentCard&&currentTakeaway&&<g data-region="qf3-takeaway" opacity={reveal(local,currentTakeaway.titleAt,18)}>
        <TakeawayCard x={440} y={810} width={1040} title={currentCard.title}
          summary={currentCard.lines[0]} accent={currentCard.accent??C.cyan}
          template="icon-row" icon={currentCard.icon} textTiming={{frame:local,titleAt:currentTakeaway.titleAt,bodyAt:currentTakeaway.bodyAt}}/>
      </g>}

    </g>
  );
};

export const Qf3: React.FC = () => {
  const frame = useCurrentFrame();
  const {timing, chapter, spec, local} = segmentAt(frame);

  if (timeline.voice !== audioConfig.englishVoice) {
    throw Error('qf3 voice differs from fixed channel voice; regenerate, never substitute.');
  }

  return (
    <>
      {timing.kind === 'ROADMAP' ? (
        <VideoRoadmap frame={frame} from={timing.from} durationInFrames={timing.durationInFrames}
          chapters={chapterNavigation.chapters} revealFrames={timeline.roadmap.revealFrames}/>
      ) : timing.kind === 'OUTRO_THANKS' ? (
        <Sequence from={timing.from} durationInFrames={timing.durationInFrames}>
          <OutroThanksComposition />
        </Sequence>
      ) : timing.kind === 'QUICKFLOW_INTRO' ? (
        <Sequence from={timing.from} durationInFrames={timing.durationInFrames}>
          <QuickFlowIntro />
        </Sequence>
      ) : timing.kind === 'END_SCREEN' || !spec ? (
        <EndScreen episodeId={timeline.id} testId="qf3-end-screen"/>
      ) : (
        <SceneCanvas
          id="qf3-diagram"
          frame={frame}
          fps={30}
          entranceAt={timing.from}
          headingAt={chapter.from===0?undefined:chapter.from}
          soundCues={qf3SoundCues}
          kind={spec.kind}
          scene={`${timing.chapterId} · ${chapter.title}`}
          navigation={chapterNavigation}
          actors={qf3Actors}
          heading={spec.heading}
          glow
          outlines
          regions={sceneRegions(285, 965)}
        >
          <ArchitectureStage spec={spec} timing={timing} local={local} />
          <ChapterProgress
            frame={frame}
            duration={chapterNavigation.chapters.at(-1)!.to}
            chapters={chapterNavigation.chapters}
            navigation={chapterNavigation}
          />
        </SceneCanvas>
      )}
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <svg viewBox="0 0 1920 1080" width="1920" height="1080">
          <EngineTypography />
          {transitionBoundaries.filter(b=>b.chapter).map((b) => (
            <SceneTransition key={b.frame} frame={frame} boundary={b.frame} chapter={b.chapter} />
          ))}
        </svg>
      </AbsoluteFill>

      <StudioReviewCaptions cues={reviewCaptions.cues} />
      <Qf3SourceAudio />
    </>
  );
};
