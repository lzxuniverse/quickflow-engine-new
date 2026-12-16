import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {
  ChapterProgress,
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
  palette as C,
  receiveAt,
} from '../style2';
import {OutroThanksComposition} from '../style2/SceneLayouts';
import {sceneRegions} from '../style2/layout';
import {TransitionSound} from '../audio/TransitionSound';
import {audioConfig} from '../audio/config';
import {StudioReviewCaptions} from '../studio/ReviewCaptions';
import reviewCaptions from './review-captions.generated.json';
import {
  QF3_SCENES,
  cueFrame,
  hostBoundary,
  nodes,
  packetStateAt,
  routes,
  segmentAt,
  timeline,
  type Qf3Segment,
} from './model';
import type {ActorId, SceneVisualSpec} from './scenes.data';
import {qf3SoundCues} from './presentation';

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
  const isActive = (id: ActorId) => spec.activeActors.includes(id);
  const attentionOf = (id: ActorId) => (spec.heroActor === id ? 1 : isActive(id) ? 0.72 : 0.22);

  const p1 = spec.packet
    ? packetStateAt(spec.packet.route, local, cueFrame(timing, spec.packet.cueIndex ?? 0), 48)
    : null;
  const p2 = spec.secondaryPacket
    ? packetStateAt(spec.secondaryPacket.route, local, cueFrame(timing, spec.secondaryPacket.cueIndex), 48)
    : null;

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

  // Dynamic backend title for CH06.S02 ("Same pattern, new tools")
  let bookingLabel = spec.backendLabel ?? 'Booking System';
  if (spec.sceneId === 'CH06.S02') {
    if (local >= cueFrame(timing, 3)) bookingLabel = 'Codebase';
    else if (local >= cueFrame(timing, 2)) bookingLabel = 'Database';
    else if (local >= cueFrame(timing, 1)) bookingLabel = 'Calendar';
  }

  // Evidence card row layout (y=738..956)
  const cardCount = spec.cards.length;
  const cardGap = 36;
  const totalWidth = 1776;
  const cardWidth = Math.floor((totalWidth - cardGap * (cardCount - 1)) / Math.max(1, cardCount));

  return (
    <g data-layout="qf3-architecture" data-scene-id={spec.sceneId}>
      {/* Host System Boundary enclosing Model + MCP Client */}
      <SystemBoundary
        id="qf3-host"
        x={hostBoundary.x}
        y={hostBoundary.y}
        width={hostBoundary.width}
        height={hostBoundary.height}
        label="AI Application / Host"
      />

      {/* Connectors */}
      <Connector id="qf3-user-host" points={routes.userToHost} quiet />
      <Connector id="qf3-host-user" points={routes.hostToUser} quiet />
      <Connector id="qf3-model-client" points={routes.modelToClient} quiet />
      <Connector id="qf3-client-model" points={routes.clientToModel} quiet />
      <Connector id="qf3-client-server" points={routes.clientToServer} quiet />
      <Connector id="qf3-server-client" points={routes.serverToClient} quiet />

      {spec.showBackendLink && (
        <>
          <Connector
            id="qf3-server-booking"
            points={routes.serverToBooking}
            quiet
            blocked={Boolean(spec.blockedBackend || spec.blockedValidation)}
          />
          <Connector
            id="qf3-booking-server"
            points={routes.bookingToServer}
            quiet
            blocked={Boolean(spec.blockedBackend || spec.blockedValidation)}
          />
        </>
      )}

      {/* Dashed unknown direct link (Model -> Booking) when illustrating lack of direct connection */}
      {spec.dashedUnknownLink && (
        <g data-testid="qf3-unknown-link">
          <path
            d={`M${routes.modelToBookingUnknown[0].x} ${routes.modelToBookingUnknown[0].y} L${routes.modelToBookingUnknown[1].x} ${routes.modelToBookingUnknown[1].y} L${routes.modelToBookingUnknown[2].x} ${routes.modelToBookingUnknown[2].y}`}
            fill="none"
            stroke={C.amber}
            strokeWidth="3"
            strokeDasharray="10 10"
            strokeOpacity="0.85"
          />
          <text x="1235" y="388" textAnchor="middle" fill={C.amber} fontSize="24" fontWeight="700">
            NO DIRECT LINK · UNKNOWN
          </text>
        </g>
      )}

      {/* MCP label ONLY between Client and Server */}
      {spec.showMcpLabel && (
        <g data-testid="qf3-mcp-bridge-label">
          <rect x="892" y="514" width="106" height="36" rx="10" fill="#0B172B" stroke={C.cyan} strokeWidth="1.5" />
          <text x="945" y="539" textAnchor="middle" fill={C.cyan} fontSize="22" fontWeight="800" letterSpacing="2">
            MCP
          </text>
        </g>
      )}

      {/* Optional Permission Gate indicator inside Host */}
      {spec.permissionGate && spec.permissionGate !== 'none' && (
        <g data-testid="qf3-permission-gate">
          <rect
            x="490"
            y="482"
            width="260"
            height="34"
            rx="10"
            fill="#0D2234"
            stroke={spec.permissionGate === 'approved' ? C.green : C.amber}
            strokeWidth="1.6"
          />
          <text
            x="620"
            y="505"
            textAnchor="middle"
            fill={spec.permissionGate === 'approved' ? C.green : C.amber}
            fontSize="19"
            fontWeight="700"
          >
            {spec.permissionGate === 'approved' ? 'READ-ONLY APPROVED' : 'PERMISSION GATE'}
          </text>
        </g>
      )}

      {/* Nodes */}
      <IsoNode
        id="qf3-user"
        role="client"
        silhouette="source"
        {...nodes.user}
        treatment={spec.heroActor === 'user' ? 'hero' : 'compact'}
        label="Guest"
        accent={C.cyan}
        attention={attentionOf('user')}
      />
      <IsoNode
        id="qf3-model"
        role="verifier"
        silhouette="reservation"
        {...nodes.model}
        treatment={spec.heroActor === 'model' ? 'hero' : 'compact'}
        label="AI Model"
        accent={C.violet}
        attention={attentionOf('model')}
      />
      <IsoNode
        id="qf3-client"
        role="client"
        silhouette="clock"
        {...nodes.client}
        treatment={spec.heroActor === 'client' ? 'hero' : 'compact'}
        label="MCP Client"
        accent={C.cyan}
        attention={attentionOf('client')}
        ports={nodes.client.ports.map((p) => ({
          ...p,
          receive: p.id === 'in' ? clientReceive : undefined,
        }))}
      />
      <IsoNode
        id="qf3-server"
        role="verifier"
        silhouette="shield"
        {...nodes.server}
        treatment={spec.heroActor === 'server' ? 'hero' : 'compact'}
        label="MCP Server"
        accent={C.amber}
        attention={attentionOf('server')}
        state={serverState}
        ports={nodes.server.ports.map((p) => ({
          ...p,
          receive: p.id === 'in' || p.id === 'in-booking' ? serverReceive : undefined,
        }))}
      />
      <IsoNode
        id="qf3-booking"
        role="server"
        silhouette="hotel"
        {...nodes.booking}
        treatment={spec.heroActor === 'booking' ? 'hero' : 'compact'}
        label={bookingLabel}
        accent={C.violet}
        attention={attentionOf('booking')}
        state={bookingState}
        ports={nodes.booking.ports.map((p) => ({
          ...p,
          receive: p.id === 'in' ? bookingReceive : undefined,
        }))}
      />

      {/* Booking Status Badge when applicable */}
      {spec.bookingStatus && (
        <OutcomeBadge
          id="qf3-booking-status"
          anchor={{x: nodes.booking.x + nodes.booking.width / 2, y: nodes.booking.y - 16}}
          offset={{x: 0, y: -16}}
          owner="qf3-booking"
          label={spec.bookingStatus}
          outcome={spec.bookingOutcome ?? 'pending'}
        />
      )}

      {/* Primary Packet + RoutePulse */}
      {spec.packet && p1 && p1.visible && (
        <>
          <RoutePulse
            id="qf3-pulse-1"
            points={p1.track}
            progress={p1.progress}
            moving={p1.moving}
            outcome={spec.packet.outcome ?? 'pending'}
          />
          <Packet
            id={spec.packet.id}
            label={spec.packet.label}
            x={p1.pos.x}
            y={p1.pos.y}
            outcome={spec.packet.outcome ?? 'pending'}
          />
        </>
      )}

      {/* Secondary Packet + RoutePulse */}
      {spec.secondaryPacket && p2 && p2.visible && (
        <>
          <RoutePulse
            id="qf3-pulse-2"
            points={p2.track}
            progress={p2.progress}
            moving={p2.moving}
            outcome={spec.secondaryPacket.outcome ?? 'pending'}
          />
          <Packet
            id={spec.secondaryPacket.id}
            label={spec.secondaryPacket.label}
            x={p2.pos.x}
            y={p2.pos.y}
            outcome={spec.secondaryPacket.outcome ?? 'pending'}
          />
        </>
      )}

      {/* Lower Evidence / Detail Cards */}
      <g data-region="qf3-evidence-strip">
        {spec.cards.map((card, i) => {
          const isHighlighted =
            card.highlightOnCue !== undefined ? local >= cueFrame(timing, card.highlightOnCue) : i === 0;
          return (
            <RaisedCard
              key={`${spec.sceneId}-card-${i}`}
              x={72 + i * (cardWidth + cardGap)}
              y={742}
              width={cardWidth}
              height={216}
              title={card.title}
              lines={card.lines}
              accent={card.accent ?? C.cyan}
              active={isHighlighted}
              textSize={25}
              lineHeight={40}
              bodyTop={92}
              order={i}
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

  const transitionBoundaries = timeline.segments.slice(1).map((s, i) => ({
    frame: s.from,
    chapter: s.chapter !== timeline.segments[i].chapter,
  }));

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
          soundCues={qf3SoundCues}
          kind={spec.kind}
          scene={`${timing.chapterId} · ${chapter.title}`}
          heading={spec.heading}
          message={spec.subtitle}
          glow={false}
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
          {transitionBoundaries.map((b) => (
            <SceneTransition key={b.frame} frame={frame} boundary={b.frame} chapter={b.chapter} />
          ))}
        </svg>
      </AbsoluteFill>
      <TransitionSound boundaries={transitionBoundaries} />
      <StudioReviewCaptions cues={reviewCaptions.cues} />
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
    </>
  );
};
