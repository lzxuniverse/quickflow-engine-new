import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {
  ChapterProgress,
  Connector,
  DiagramViewport,
  EndScreen,
  ImplementationChapter,
  IsoNode,
  OutcomeBadge,
  Packet,
  QuickFlowIntro,
  RoutePulse,
  SceneCanvas,
  SceneTransition,
  SystemBoundary,
  TakeawayCard,
  VideoRoadmap,
  EngineTypography,
  activationAmountAt,
  activityAt,
  diagramViewportDefaults,
  palette as C,
  receiveForPort,
  resolveSceneLinks,
} from '../style2';
import {OutroThanksComposition} from '../style2/SceneLayouts';
import {sceneRegions} from '../style2/layout';
import {artworkAttachmentAt} from '../style2/attachments';
import {narratedItemAt, singleIdeaTiming} from '../style2/textTiming';
import {
  actorReferenceContext,
  visualAnchorDesign,
  visualAnchorHeaderMetrics,
  visualAnchorPlacementFor,
} from '../style2/visualAnchors';
import {TransitionSound} from '../audio/TransitionSound';
import {audioConfig, timelineOwnsNarration} from '../audio/config';
import {StudioReviewCaptions} from '../studio/ReviewCaptions';
import implementationPrompts from './implementation-prompts.json';
import {implementationPromptViews, templatesFor} from './template-plan';
import roadmapConfig from './roadmap.json';
import reviewCaptions from './review-captions.generated.json';
import {qf4SoundCues} from './presentation';
import {
  QF4_MAX_SCALE,
  QF4_SCENES,
  QF4_VIEWPORT,
  chapterPlaybackAt,
  cueFrame,
  diagramForMoment,
  framingFor,
  packetReceiptsAt,
  qf4Actors,
  replayPacketAt,
  routeActors,
  segmentAt,
  timeline,
  type Qf4Segment,
} from './model';
import type {ActorId, RouteKey, SceneVisualSpec} from './scenes.data';

const chapterNavigation = {
  chapters: timeline.navigation,
  openingLabel: roadmapConfig.openingLabel,
};

const transitionBoundaries = timeline.segments.slice(1).map((s, i) => ({
  frame: s.from,
  chapter: s.chapter !== timeline.segments[i].chapter,
}));

const ACTOR_META: Record<
  ActorId,
  {
    nodeId: string;
    label: string;
    role: 'client' | 'verifier' | 'server';
    category: 'human' | 'intelligence' | 'communication' | 'execution' | 'data';
    actorKey: string;
    refKind?: 'ai-application';
  }
> = {
  guest: {nodeId: 'qf4-guest', label: 'Guest', role: 'client', category: 'human', actorKey: 'guest'},
  host: {nodeId: 'qf4-host', label: 'AI App', role: 'client', category: 'communication', actorKey: 'host', refKind: 'ai-application'},
  adapter: {nodeId: 'qf4-adapter', label: 'Custom Adapter', role: 'server', category: 'execution', actorKey: 'backend-service'},
  client: {nodeId: 'qf4-client', label: 'MCP Client', role: 'client', category: 'communication', actorKey: 'mcp-client'},
  server: {nodeId: 'qf4-server', label: 'MCP Server', role: 'verifier', category: 'execution', actorKey: 'mcp-server'},
  api: {nodeId: 'qf4-api', label: 'Hotel API', role: 'client', category: 'communication', actorKey: 'api-gateway'},
  hotel: {nodeId: 'qf4-hotel', label: 'Hotel System', role: 'server', category: 'data', actorKey: 'booking-system'},
  apps: {nodeId: 'qf4-apps', label: 'Three AI Apps', role: 'client', category: 'communication', actorKey: 'client', refKind: 'ai-application'},
  services: {nodeId: 'qf4-services', label: 'Three Services', role: 'server', category: 'execution', actorKey: 'backend-service'},
  gate: {nodeId: 'qf4-gate', label: 'Permission Check', role: 'verifier', category: 'execution', actorKey: 'authorization-service'},
};

const ROUTE_ENDPOINTS: Record<RouteKey, {from: {actor: ActorId; port: string}; to: {actor: ActorId; port: string}}> = {
  guestToHost: {from: {actor: 'guest', port: 'out-right'}, to: {actor: 'host', port: 'in-left'}},
  hostToGuest: {from: {actor: 'host', port: 'out-left'}, to: {actor: 'guest', port: 'in-right'}},
  hostToAdapter: {from: {actor: 'host', port: 'out-right'}, to: {actor: 'adapter', port: 'in-left'}},
  adapterToHost: {from: {actor: 'adapter', port: 'out-left'}, to: {actor: 'host', port: 'in-right'}},
  adapterToApi: {from: {actor: 'adapter', port: 'out-right'}, to: {actor: 'api', port: 'in-left'}},
  apiToAdapter: {from: {actor: 'api', port: 'out-left'}, to: {actor: 'adapter', port: 'in-right'}},
  hostToApi: {from: {actor: 'host', port: 'out-right'}, to: {actor: 'api', port: 'in-left'}},
  apiToHost: {from: {actor: 'api', port: 'out-left'}, to: {actor: 'host', port: 'in-right'}},
  hostToClient: {from: {actor: 'host', port: 'out-right'}, to: {actor: 'client', port: 'in-left'}},
  clientToHost: {from: {actor: 'client', port: 'out-left'}, to: {actor: 'host', port: 'in-right'}},
  hostToServer: {from: {actor: 'host', port: 'out-right'}, to: {actor: 'server', port: 'in-left'}},
  serverToHost: {from: {actor: 'server', port: 'out-left'}, to: {actor: 'host', port: 'in-right'}},
  clientToServer: {from: {actor: 'client', port: 'out-right'}, to: {actor: 'server', port: 'in-left'}},
  serverToClient: {from: {actor: 'server', port: 'out-left'}, to: {actor: 'client', port: 'in-right'}},
  serverToApi: {from: {actor: 'server', port: 'out-right'}, to: {actor: 'api', port: 'in-left'}},
  apiToServer: {from: {actor: 'api', port: 'out-left'}, to: {actor: 'server', port: 'in-right'}},
  apiToHotel: {from: {actor: 'api', port: 'out-right'}, to: {actor: 'hotel', port: 'in-left'}},
  hotelToApi: {from: {actor: 'hotel', port: 'out-left'}, to: {actor: 'api', port: 'in-right'}},
  appsToServices: {from: {actor: 'apps', port: 'out-right'}, to: {actor: 'services', port: 'in-left'}},
  appsToClient: {from: {actor: 'apps', port: 'out-right'}, to: {actor: 'client', port: 'in-left'}},
  clientToApps: {from: {actor: 'client', port: 'out-left'}, to: {actor: 'apps', port: 'in-right'}},
  serverToServices: {from: {actor: 'server', port: 'out-right'}, to: {actor: 'services', port: 'in-left'}},
  servicesToServer: {from: {actor: 'services', port: 'out-left'}, to: {actor: 'server', port: 'in-right'}},
  appsToServer: {from: {actor: 'apps', port: 'out-right'}, to: {actor: 'server', port: 'in-left'}},
  serverToApps: {from: {actor: 'server', port: 'out-left'}, to: {actor: 'apps', port: 'in-right'}},
};

const LINK_PAIRS: readonly {id: string; forward: RouteKey; back?: RouteKey}[] = [
  {id: 'guest-host', forward: 'guestToHost', back: 'hostToGuest'},
  {id: 'host-adapter', forward: 'hostToAdapter', back: 'adapterToHost'},
  {id: 'host-client', forward: 'hostToClient', back: 'clientToHost'},
  {id: 'adapter-api', forward: 'adapterToApi', back: 'apiToAdapter'},
  {id: 'host-api', forward: 'hostToApi', back: 'apiToHost'},
  {id: 'host-server', forward: 'hostToServer', back: 'serverToHost'},
  {id: 'client-server', forward: 'clientToServer', back: 'serverToClient'},
  {id: 'server-api', forward: 'serverToApi', back: 'apiToServer'},
  {id: 'api-hotel', forward: 'apiToHotel', back: 'hotelToApi'},
  {id: 'apps-services', forward: 'appsToServices'},
  {id: 'apps-client', forward: 'appsToClient', back: 'clientToApps'},
  {id: 'server-services', forward: 'serverToServices', back: 'servicesToServer'},
  {id: 'apps-server', forward: 'appsToServer', back: 'serverToApps'},
];

const Qf4SourceAudio = React.memo(() => (
  <>
    <TransitionSound boundaries={transitionBoundaries.filter((b) => b.chapter)} />
    {timeline.segments.map((s) =>
      s.asset && s.audioFrom !== null && timelineOwnsNarration(s.kind) ? (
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
));

export const ArchitectureStage: React.FC<{spec: SceneVisualSpec; timing: Qf4Segment; local: number}> = ({
  spec,
  timing,
  local,
}) => {
  const motion = diagramForMoment(timing, local);
  const {diagram} = motion;
  const {nodes, routes} = diagram;
  const current = useMemo(() => framingFor(spec, diagram), [spec, diagram]);
  const target = useMemo(() => framingFor(spec, motion.target), [spec, motion.target]);
  const previous = useMemo(
    () => (motion.previous && motion.previousSpec ? framingFor(motion.previousSpec, motion.previous) : null),
    [motion.previousSpec, motion.previous],
  );
  const visibleActors = new Set(current.visibleActors);
  if (previous && motion.progress < 1) {
    for (const actor of previous.visibleActors) visibleActors.add(actor);
  }
  const visibilityOf = (actor: ActorId) =>
    current.visibleActors.has(actor)
      ? previous && !previous.visibleActors.has(actor)
        ? motion.progress
        : 1
      : 1 - motion.progress;

  const viewportWidth = 1760;
  const cameraBounds = target.cameraBounds;
  const anchorPlacement = visualAnchorPlacementFor(
    cameraBounds,
    QF4_VIEWPORT,
    current.anchorNodes,
    QF4_MAX_SCALE,
    current.anchorRoutes,
  );
  const hostHeader = visualAnchorHeaderMetrics(
    anchorPlacement.cameraScale,
    Boolean(spec.permissionGate && spec.permissionGate !== 'none'),
  );

  const referenceFor = (actor: ActorId) =>
    actorReferenceContext(
      timing.from,
      timing.from + timing.durationInFrames,
      visibilityOf(actor) > 0,
      ACTOR_META[actor].refKind,
    );

  const playback = chapterPlaybackAt(timing.from + local, timing);
  const levelOf = (id: string) => activationAmountAt(timing.from + local, playback.began.get(id), 12);
  const receipts = packetReceiptsAt(timing.from + local, timing);
  const arrivalsFor = (actor: ActorId) =>
    receipts
      .filter((receipt) => receipt.actor === actor)
      .map((receipt) => receipt.frame - timing.from)
      .sort((a, b) => a - b);
  const firstArrivalFor = (actor: ActorId) => arrivalsFor(actor).find((frame) => frame >= 0);

  const receivingPorts = (actor: ActorId) =>
    nodes[actor].ports.map((port: (typeof nodes)[ActorId]['ports'][number]) => ({
      ...port,
      receive: receiveForPort(timing.from + local, actor, port, receipts, ROUTE_ENDPOINTS),
    }));

  const templates = templatesFor(spec);
  const activeFlows = playback.flows.filter(
    (f) => timing.from + local >= f.start && timing.from + local <= (f.end ?? timing.from + timing.durationInFrames),
  );

  const cardItems = spec.cards.map((card) => {
    const start = cueFrame(timing, card.highlightOnCue ?? 0);
    return {card, ...singleIdeaTiming({titleAt: start, bodyAt: start})};
  });
  const currentTakeaway = narratedItemAt(cardItems, local);
  const currentCard = currentTakeaway?.card;

  const badgeCue = spec.statusBadge ? cueFrame(timing, spec.statusBadge.cueIndex ?? 0) : 0;
  const badgeActor = spec.statusBadge?.actor;
  const badgeAnchor = badgeActor
    ? artworkAttachmentAt(
        nodes[badgeActor],
        timing.from + local,
        30,
        playback.began.get(badgeActor),
        levelOf(badgeActor),
        {x: nodes[badgeActor].width / 2, y: -20},
      )
    : null;

  const visibleLinks = resolveSceneLinks({
    links: LINK_PAIRS,
    routes: routeActors,
    visibleActors,
    explicitRoutes: [...spec.flows.map((f) => f.route), ...(spec.connections ?? [])],
    activeRoutes: activeFlows.map((f) => f.route),
  });

  return (
    <g data-layout="qf4-architecture" data-scene-id={spec.sceneId} data-topology-purpose={diagram.purpose}>
      <DiagramViewport
        content={cameraBounds}
        previousContent={previous?.cameraBounds}
        viewport={QF4_VIEWPORT}
        maxScale={QF4_MAX_SCALE}
        referenceRowReserve={visualAnchorDesign.cameraReserve}
      >
        {spec.showHostBoundary && visibleActors.has('host') && current.hostContents.width > 0 && (
          <SystemBoundary
            id="qf4-host-boundary"
            x={current.hostContents.x - 40}
            y={current.hostContents.y - hostHeader.titleBand}
            width={current.hostContents.width + 80}
            height={current.hostContents.height + hostHeader.titleBand + 40}
            contentBounds={[current.hostContents]}
            padding={40}
            titleBand={hostHeader.titleBand}
            label="AI Application / Host"
            actorKey="host"
            visualAnchorContext={referenceFor('host')}
            visualAnchorPlacement={anchorPlacement}
            opacity={0.35 + 0.65 * levelOf('host')}
          />
        )}

        {visibleLinks.map((link) => {
          const [a, b] = routeActors[link.forward];
          const replay = activeFlows.find((flow) => flow.route === link.forward || flow.route === link.back);
          const reverse = replay?.route === link.back;
          const active =
            playback.active.has(`route:${link.forward}`) ||
            (link.back ? playback.active.has(`route:${link.back}`) : false);
          return (
            <Connector
              key={link.id}
              id={`qf4-${link.id}`}
              points={routes[reverse && link.back ? link.back : link.forward]}
              quiet={!active}
              emphasis={Math.max(
                levelOf(`route:${link.forward}`),
                link.back ? levelOf(`route:${link.back}`) : 0,
              )}
              opacity={Math.min(visibilityOf(a), visibilityOf(b))}
              showArrow={false}
              activeOutcome={replay?.outcome}
              outcome={active && replay?.outcome === 'rejected' ? 'rejected' : 'pending'}
              blocked={Boolean(spec.blockedApi && link.id === 'server-api')}
            />
          );
        })}

        {([...visibleActors] as ActorId[]).map((actor) => {
          const meta = ACTOR_META[actor];
          const rejectedAt =
            spec.blockedApi && (actor === 'api' || actor === 'gate') ? firstArrivalFor(actor) : undefined;
          const state = activityAt(local, {arrivals: arrivalsFor(actor), rejectedAt});
          return (
            <IsoNode
              key={actor}
              id={meta.nodeId}
              showPorts={false}
              enterAt={timing.from - 18}
              role={meta.role}
              actorCategory={meta.category}
              actorKey={meta.actorKey}
              visualAnchorContext={referenceFor(actor)}
              visualAnchorPlacement={anchorPlacement}
              {...nodes[actor]}
              treatment={spec.heroActor === actor ? 'hero' : 'compact'}
              label={meta.label}
              attention={levelOf(actor)}
              activeSince={playback.began.get(actor)}
              opacity={visibilityOf(actor)}
              state={state}
              ports={receivingPorts(actor)}
            />
          );
        })}

        {spec.statusBadge && badgeActor && badgeAnchor && visibleActors.has(badgeActor) && local >= badgeCue && (
          <g opacity={visibilityOf(badgeActor) * (0.35 + 0.65 * levelOf(badgeActor))}>
            <OutcomeBadge
              id={`qf4-status-${badgeActor}`}
              anchor={badgeAnchor}
              offset={{x: 0, y: 0}}
              owner={ACTOR_META[badgeActor].nodeId}
              template="glass"
              label={spec.statusBadge.label}
              outcome={spec.statusBadge.outcome}
            />
          </g>
        )}

        {activeFlows.map((flow) => {
          const end = (flow.end ?? timing.from + timing.durationInFrames) - 1;
          const replay = replayPacketAt(timing.from + local, flow.start, end, flow.route);
          if (!replay) return null;
          return (
            <g
              key={`${flow.start}:${flow.route}`}
              data-direction-replay={flow.route}
              data-flow-start={flow.start}
              data-route-progress={replay.progress}
              opacity={replay.opacity}
            >
              <RoutePulse
                id={`replay-${flow.start}-${flow.route}`}
                points={replay.track}
                progress={replay.progress}
                moving
                outcome={flow.outcome}
              />
              <Packet
                captionRoutes={current.anchorRoutes}
                badgeTemplate={
                  flow.outcome === 'rejected'
                    ? 'signal'
                    : flow.route === 'clientToServer' || flow.route === 'serverToClient'
                      ? 'bracket'
                      : 'tag'
                }
                caption={flow.caption ?? flow.label}
                id={flow.id}
                label={flow.label}
                x={replay.pos.x}
                y={replay.pos.y}
                outcome={flow.outcome}
                showLabel={spec.layoutMode !== 'multiply'}
                heading={replay.heading}
                showOutcomeMark={flow.outcome === 'rejected'}
              />
            </g>
          );
        })}
      </DiagramViewport>

      {currentCard && currentTakeaway && (
        <g data-region="qf4-takeaway">
          <TakeawayCard
            x={440}
            y={diagramViewportDefaults.takeawayY}
            width={1040}
            title={currentCard.title}
            summary={currentCard.lines[0]}
            accent={currentCard.accent ?? templates.accent ?? C.cyan}
            template="icon-row"
            icon={currentCard.icon}
            textTiming={{frame: local, titleAt: currentTakeaway.titleAt, bodyAt: currentTakeaway.bodyAt}}
          />
        </g>
      )}
    </g>
  );
};

export const Qf4: React.FC = () => {
  const frame = useCurrentFrame();
  const {timing, chapter, spec, local} = segmentAt(frame);

  if (timeline.voice !== audioConfig.englishVoice) {
    throw Error('qf4 voice differs from fixed channel voice; regenerate, never substitute.');
  }

  return (
    <>
      {timing.kind === 'ROADMAP' ? (
        <VideoRoadmap
          frame={frame}
          from={timing.from}
          durationInFrames={timing.durationInFrames}
          chapters={chapterNavigation.chapters}
          revealFrames={timeline.roadmap.revealFrames}
        />
      ) : timing.chapterId === implementationPrompts.chapterId ? (
        <ImplementationChapter
          id="qf4-implementation"
          frame={frame}
          fps={timeline.fps}
          from={chapter.from}
          variants={implementationPromptViews}
          activeIndex={implementationPrompts.variants.findIndex((variant) => variant.sceneId === timing.id)}
          navigation={chapterNavigation}
        />
      ) : timing.kind === 'OUTRO_THANKS' ? (
        <Sequence from={timing.from} durationInFrames={timing.durationInFrames}>
          <OutroThanksComposition />
        </Sequence>
      ) : timing.kind === 'QUICKFLOW_INTRO' ? (
        <Sequence from={timing.from} durationInFrames={timing.durationInFrames}>
          <QuickFlowIntro />
        </Sequence>
      ) : timing.kind === 'END_SCREEN' || !spec ? (
        <EndScreen episodeId={timeline.id} testId="qf4-end-screen" />
      ) : (
        <SceneCanvas
          id="qf4-diagram"
          frame={frame}
          fps={30}
          entranceAt={timing.from}
          headingAt={chapter.from === 0 ? undefined : chapter.from}
          soundCues={qf4SoundCues}
          kind={spec.kind}
          scene={`${timing.chapterId} · ${chapter.title}`}
          navigation={chapterNavigation}
          actors={qf4Actors}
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
          {transitionBoundaries
            .filter((b) => b.chapter)
            .map((b) => (
              <SceneTransition key={b.frame} frame={frame} boundary={b.frame} chapter={b.chapter} />
            ))}
        </svg>
      </AbsoluteFill>

      <StudioReviewCaptions cues={reviewCaptions.cues} />
      <Qf4SourceAudio />
    </>
  );
};
