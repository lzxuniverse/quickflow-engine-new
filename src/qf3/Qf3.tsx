import React,{useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {
  ChapterProgress,
  DiagramViewport,
  raisedCardMetrics,
  Connector,
  EngineTypography,
  IsoNode,
  OutcomeBadge,
  Packet,
  QuickFlowIntro,
  RaisedCard,
  RoutePulse,
  SceneCanvas,
  SceneTransition,
  SystemBoundary,
  activityAt,
  activationAmountAt,
  palette as C,
  receiveAt,
} from '../style2';
import {OutroThanksComposition} from '../style2/SceneLayouts';
import {sceneRegions} from '../style2/layout';
import {framingFor,endpoints} from './framing';
import {pathData,routeSegment} from '../style2/motion';
import {TransitionSound} from '../audio/TransitionSound';
import {audioConfig} from '../audio/config';
import {StudioReviewCaptions} from '../studio/ReviewCaptions';
import reviewCaptions from './review-captions.generated.json';
import {
  QF3_SCENES,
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
import {
  AiModelArtwork,
  BookingSystemArtwork,
  GuestArtwork,
  McpClientArtwork,
  McpServerArtwork,
} from './McpArtwork';

const chapterBridges:Record<string,string>={
 CH01:'First, separate model knowledge from the hotel’s live records.',
 CH02:'The actors are connected. Now discover which tool can check Room 402.',
 CH03:'The tool is known. Now authorize and send the room-and-dates check.',
 CH04:'The backend has answered. Return that evidence to the assistant.',
 CH05:'A check can fail. Keep “booked” separate from “could not verify”.',
 CH06:'Reassemble the same discovery → call → result mechanism.',
};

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

const EndScreen: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <svg data-testid="qf3-end-screen" viewBox="0 0 1920 1080" width="1920" height="1080">
      <EngineTypography />
      <g data-region="brand">
        <text x="64" y="55" fill={C.cyan} fontSize="27" fontWeight="700" letterSpacing="2">
          LZX — QUICKFLOW
        </text>
      </g>
      <text x="960" y="175" textAnchor="middle" fill={C.text} fontSize="64" fontWeight="800">
        MCP ZERO TO HERO · EPISODE 1
      </text>
      <text x="960" y="230" textAnchor="middle" fill={C.muted} fontSize="28" fontWeight="500">
        Model decides · Host coordinates · MCP connects · External systems supply the facts
      </text>
      {/* Two reserved 16:9 YouTube End Screen video slots */}
      <rect x="130" y="340" width="680" height="382" rx="22" fill="#0B172B" stroke={C.cyan} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="10 8" />
      <text x="470" y="542" textAnchor="middle" fill={C.muted} fontSize="24">
        NEXT VIDEO
      </text>
      <rect x="1110" y="340" width="680" height="382" rx="22" fill="#0B172B" stroke={C.violet} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="10 8" />
      <text x="1450" y="542" textAnchor="middle" fill={C.muted} fontSize="24">
        PLAYLIST
      </text>
      {/* Reserved YouTube Subscribe overlay area */}
      <circle cx="960" cy="530" r="96" fill="#0B172B" stroke={C.cyan} strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="8 6" />
      <text x="960" y="538" textAnchor="middle" fill={C.muted} fontSize="22">
        SUBSCRIBE
      </text>
    </svg>
  </AbsoluteFill>
);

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
  const {labelPositions,hostActors,statusAnchor,mcpAnchor,unknown,unknownCenter}=current;
  const hostBoundary=previous&&previous.hostActors.length?Object.fromEntries(Object.entries(current.hostBoundary).map(([key,value])=>[key,previous.hostBoundary[key as keyof typeof previous.hostBoundary]+(value-previous.hostBoundary[key as keyof typeof previous.hostBoundary])*motion.progress])) as typeof current.hostBoundary:current.hostBoundary;
  const cameraBounds=target.cameraBounds;
  const playback=chapterPlaybackAt(timing.from+local,timing);
  const levelOf=(id:string)=>activationAmountAt(timing.from+local,playback.began.get(id),12);
  const attentionOf=(id:ActorId)=>levelOf(id);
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

  const serverState = activityAt(local, {
    arrivals:
      spec.packet?.route === 'clientToServer' && p1
        ? [p1.arrivalFrame]
        : spec.packet?.route === 'bookingToServer' && p1
          ? [p1.arrivalFrame]
          : undefined,
    rejectedAt: spec.blockedValidation && p1 ? p1.arrivalFrame : undefined,
  });

  const bookingState = activityAt(local, {
    arrivals: spec.packet?.route === 'serverToBooking' && p1 ? [p1.arrivalFrame] : undefined,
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

  // Evidence card row layout (y=738..956)
  const cardCount = spec.cards.length;
  const cardGap = 36;
  const totalWidth = 1776;
  const cardWidth = Math.floor((totalWidth - cardGap * (cardCount - 1)) / Math.max(1, cardCount));

  const cardStyle=[26,24,22].map(size=>({size,lineHeight:size+6,bodyTop:80})).find(style=>spec.cards.every(card=>raisedCardMetrics(card.title,card.lines,cardWidth,style.size,style.lineHeight,style.bodyTop).height<=160));
  if(!cardStyle)throw Error(`Evidence cards exceed reserved footer in ${spec.sceneId}`);

  return (
    <g data-layout="qf3-architecture" data-scene-id={spec.sceneId} data-topology-purpose={diagram.purpose}>
      <DiagramViewport content={cameraBounds} previousContent={previous?.cameraBounds} viewport={{x:80,y:300,width:1760,height:470}} maxScale={1.65}>
      {/* Host System Boundary enclosing Model + MCP Client */}
      {hostActors.length>0&&<SystemBoundary
        id="qf3-host"
        x={hostBoundary.x}
        y={hostBoundary.y}
        width={hostBoundary.width}
        height={hostBoundary.height}
        label="AI Application / Host"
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
        return <Connector key={link.id} id={`qf3-${link.id}`} points={routes[reverse?link.back:link.forward]} quiet={!active} emphasis={Math.max(levelOf(`route:${link.forward}`),levelOf(`route:${link.back}`))} opacity={Math.min(...endpoints[link.forward].map(visibilityOf))} showArrow={active} activeOutcome={replay?.outcome} outcome={active&&replay?.outcome==='rejected'?'rejected':'pending'} blocked={link.id==='server-booking'&&Boolean(spec.blockedBackend||spec.blockedValidation)}/>;
      })}
      {spec.dashedUnknownLink&&<g data-testid="qf3-unknown-link" opacity={.35+.65*Math.min(levelOf('model'),levelOf('booking'))}>
       {[routeSegment(unknown,0,.43),routeSegment(unknown,.57,1)].map((segment,i)=><path key={i} d={pathData(segment)} fill="none" stroke={C.amber} strokeWidth="2.5" strokeDasharray="8 8" opacity=".7"/>)}
       <path d={`M${unknownCenter.x-9} ${unknownCenter.y-9} l18 18 m0 -18 l-18 18`} stroke={C.amber} strokeWidth="3"/>
       <text x={unknownCenter.x} y={unknownCenter.y-35} textAnchor="middle" fontSize="24">No direct connection</text>
      </g>}

      {/* Hook-only live prompt pill above Guest in CH00.S01 */}
      {spec.sceneId === 'CH00.S01' && (
        <g data-testid="qf3-hook-prompt-pill" opacity={.35+.65*levelOf('user')}>
          <rect x={nodes.user.x} y={nodes.user.y-48} width="248" height="40" rx="12" fill="#0B192C" stroke={C.cyan} strokeWidth="1.8" />
          <text x={nodes.user.x+124} y={nodes.user.y-22} textAnchor="middle" fill={C.cyan} fontSize="19" fontWeight="700">
            "ROOM 402 FREE?"
          </text>
        </g>
      )}

      {spec.showMcpLabel&&<g data-testid="qf3-mcp-bridge-label" opacity={.35+.65*Math.max(levelOf('route:clientToServer'),levelOf('route:serverToClient'))}><text x={mcpAnchor.x} y={mcpAnchor.y} textAnchor="middle" fontSize="26" fontWeight="700">MCP</text></g>}

      {/* Optional Permission Gate indicator inside Host */}
      {spec.permissionGate && spec.permissionGate !== 'none' && (
        <g data-testid="qf3-permission-gate" opacity={.35+.65*levelOf('host')}>
          <rect
            x={hostBoundary.x+hostBoundary.width/2-130}
            y={hostBoundary.y+60}
            width="260"
            height="34"
            rx="10"
            fill="#0D2234"
            stroke={spec.permissionGate === 'approved' ? C.green : C.amber}
            strokeWidth="1.6"
          />
          <text
            x={hostBoundary.x+hostBoundary.width/2}
            y={hostBoundary.y+83}
            textAnchor="middle"
            fill={spec.permissionGate === 'approved' ? C.green : C.amber}
            fontSize="19"
            fontWeight="700"
          >
            {spec.permissionGate === 'approved' ? 'READ-ONLY APPROVED' : 'PERMISSION GATE'}
          </text>
        </g>
      )}

      {/* Nodes — episode-specific MCP artwork with 1:1 unstretched shapes */}
      {visibleActors.has('user')&&(
      <IsoNode
        id="qf3-user"
        showPorts={false}
        enterAt={timing.from-18}
        role="client"
        artwork={<GuestArtwork w={nodes.user.width} h={nodes.user.height} />}
        {...nodes.user}
        treatment={spec.heroActor === 'user' ? 'hero' : 'compact'}
        label="Guest"
        accent={C.cyan}
        attention={attentionOf('user')}
        opacity={visibilityOf('user')}
        labelPosition={labelPositions.user}
      />
      )}
      {visibleActors.has('model')&&(
      <IsoNode
        id="qf3-model"
        showPorts={false}
        enterAt={timing.from-18}
        role="verifier"
        artwork={<AiModelArtwork w={nodes.model.width} h={nodes.model.height} />}
        {...nodes.model}
        treatment={spec.heroActor === 'model' ? 'hero' : 'compact'}
        label="AI Model"
        accent={C.violet}
        attention={attentionOf('model')}
        opacity={visibilityOf('model')}
        labelPosition={labelPositions.model}
      />
      )}
      {visibleActors.has('client')&&(
      <IsoNode
        id="qf3-client"
        showPorts={false}
        enterAt={timing.from-18}
        role="client"
        artwork={<McpClientArtwork w={nodes.client.width} h={nodes.client.height} />}
        {...nodes.client}
        treatment={spec.heroActor === 'client' ? 'hero' : 'compact'}
        label="MCP Client"
        accent={C.cyan}
        attention={attentionOf('client')}
        opacity={visibilityOf('client')}
        labelPosition={labelPositions.client}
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
        artwork={<McpServerArtwork w={nodes.server.width} h={nodes.server.height} />}
        {...nodes.server}
        treatment={spec.heroActor === 'server' ? 'hero' : 'compact'}
        label="MCP Server"
        accent="#B7D96B"
        attention={attentionOf('server')}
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
        artwork={<BookingSystemArtwork variant={bookingVariant} w={nodes.booking.width} h={nodes.booking.height} />}
        {...nodes.booking}
        treatment={spec.heroActor === 'booking' ? 'hero' : 'compact'}
        label={bookingLabel}
        accent="#468CFF"
        attention={attentionOf('booking')}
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
        <g opacity={.35+.65*levelOf('booking')}><OutcomeBadge
          id="qf3-booking-status"
          anchor={statusAnchor}
          offset={{x: 0, y: 0}}
          owner="qf3-booking"
          label={spec.bookingStatus}
          outcome={spec.bookingOutcome ?? 'pending'}
        /></g>
      )}

      {/* Visual direction replays do not repeat backend work, narration or SFX. */}
      {playback.flows.filter(flow=>endpoints[flow.route].every(actor=>visibleActors.has(actor))).map(flow=>{
       const replay=replayPacketAt(timing.from+local,flow.start,flow.route,routes);
       if(!replay)return null;
       return <g key={flow.route} data-direction-replay={flow.route} data-flow-start={flow.start} data-route-progress={replay.progress} opacity={replay.opacity}>
        <RoutePulse id={`replay-${flow.route}`} points={replay.track} progress={replay.progress} moving outcome={flow.outcome}/>
        <Packet id={flow.id} label={`${flow.label} · direction replay`} x={replay.pos.x} y={replay.pos.y} outcome={flow.outcome} showLabel={flow.id!=='FLOW'} heading={replay.heading} showOutcomeMark={flow.outcome==='rejected'}/>
       </g>;
      })}

      </DiagramViewport>

      {/* Lower Evidence / Detail Cards (auto-sized height with generous padding so text never clips) */}
      <g data-region="qf3-evidence-strip">
        {spec.cards.map((card, i) => {
          const isHighlighted =
            playback.active.has(`detail:${spec.sceneId}:${card.highlightOnCue??0}`);
          return (
            <RaisedCard
              key={`evidence-card-${i}`}
              x={72 + i * (cardWidth + cardGap)}
              y={810}
              width={cardWidth}
              title={card.title}
              lines={card.lines}
              accent={card.accent ?? C.cyan}
              active={isHighlighted}
              emphasis={levelOf(`detail:${spec.sceneId}:${card.highlightOnCue??0}`)}
              textSize={cardStyle.size}
              lineHeight={cardStyle.lineHeight}
              bodyTop={cardStyle.bodyTop}
              order={i}
              enterAt={timing.from-36}
            />
          );
        })}
      </g>
    </g>
  );
};

export const Qf3: React.FC = () => {
  const frame = useCurrentFrame();
  const {timing, chapter, spec, local} = segmentAt(frame);

  if (timeline.voice !== audioConfig.englishVoice) {
    throw Error('qf3 voice differs from fixed channel voice; regenerate, never substitute.');
  }

  const narratedChapters = timeline.chapters
    .filter((c) => c.kind !== 'END_SCREEN' && c.kind !== 'OUTRO_THANKS' && c.kind !== 'QUICKFLOW_INTRO')
    .map((c) => ({from: c.from, title: c.title}));

  const narratedEndFrame =
    timeline.chapters.find((c) => c.kind === 'END_SCREEN')?.from ?? timeline.durationInFrames;

  return (
    <>
      {timing.kind === 'OUTRO_THANKS' ? (
        <Sequence from={timing.from} durationInFrames={timing.durationInFrames}>
          <OutroThanksComposition />
        </Sequence>
      ) : timing.kind === 'QUICKFLOW_INTRO' ? (
        <Sequence from={timing.from} durationInFrames={timing.durationInFrames}>
          <QuickFlowIntro />
        </Sequence>
      ) : timing.kind === 'END_SCREEN' || !spec ? (
        <EndScreen />
      ) : (
        <SceneCanvas
          id="qf3-diagram"
          frame={frame}
          fps={30}
          entranceAt={timing.from}
          headingAt={chapter.from}
          soundCues={qf3SoundCues}
          kind={spec.kind}
          scene={`${timing.chapterId} · ${chapter.title}`}
          heading={spec.heading}
          message={timing.from===chapter.from?(chapterBridges[timing.chapterId]??spec.subtitle):spec.subtitle}
          glow
          outlines
          regions={sceneRegions(285, 965)}
        >
          <ArchitectureStage spec={spec} timing={timing} local={local} />
          <ChapterProgress
            frame={frame}
            duration={narratedEndFrame}
            chapters={narratedChapters}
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
