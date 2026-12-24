import timeline from './timeline.generated.json';
import introductions from './activation.generated.json';
import {attachedElbowRoute, type RoutePort} from '../style2/routing';
import type {Point} from '../style2/tokens';
import {platformSideAnchor} from '../style2/IsoPlatform';
import {reveal, roundedRoute} from '../style2/motion';
import {chapterActivityAt, type ChapterActivityEvent, type ChapterFlow, type PacketReceipt} from '../style2/activity';
import {compileSequentialFlows} from '../style2/participation';
import {diagramViewAt, fitDiagramView, nodeArtworkBounds, nodeLabelAnchor, textBounds, unionBounds} from '../style2/layout';
import {createPacketReplay, type PacketPassWindow} from '../style2/packetMotion';
import {actorReferenceContext, resolveVisualAnchors, visualAnchorDesign, visualAnchorOwnerBounds} from '../style2/visualAnchors';
import {visibleActorsForScene, routeActors} from './participants';
import {QF4_SCENES, type ActorId, type RouteKey, type SceneVisualSpec} from './scenes.data';

export {timeline, QF4_SCENES, visibleActorsForScene, routeActors};
export type {ActorId, RouteKey, SceneVisualSpec};

export const qf4Actors = [
  {id: 'qf4-guest', actor: 'human'},
  {id: 'qf4-host', actor: 'client'},
  {id: 'qf4-adapter', actor: 'backend-service'},
  {id: 'qf4-client', actor: 'mcp-client'},
  {id: 'qf4-server', actor: 'mcp-server'},
  {id: 'qf4-api', actor: 'api-gateway'},
  {id: 'qf4-hotel', actor: 'booking-system'},
  {id: 'qf4-apps', actor: 'client'},
  {id: 'qf4-services', actor: 'backend-service'},
  {id: 'qf4-gate', actor: 'authorization-service'},
] as const;

export type Qf4Segment = (typeof timeline.segments)[number];
export type Qf4Chapter = (typeof timeline.chapters)[number];
export type Qf4Cue = Qf4Segment['cues'][number];

export const qf4Spec = {
  id: 'qf4',
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: timeline.durationInFrames,
} as const;

export const segmentAt = (frame: number) => {
  const timing =
    timeline.segments.find((s) => frame >= s.from && frame < s.from + s.durationInFrames) ??
    timeline.segments.at(-1)!;
  const chapter = timeline.chapters[timing.chapter];
  const spec: SceneVisualSpec | undefined = QF4_SCENES[timing.id];
  return {timing, chapter, spec, local: frame - timing.from};
};

export const cueFrame = (timing: Qf4Segment, index: number): number => {
  const c = timing.cues[index];
  return c ? c.startFrame : 12;
};

type NodeBox = {
  x: number;
  y: number;
  width: number;
  height: number;
  treatment: 'compact';
  ports: readonly RoutePort[];
};

const makePorts = (w: number, h: number): readonly RoutePort[] => [
  {id: 'in-left', ...platformSideAnchor(w, h, 'left'), direction: 'in'},
  {id: 'out-left', ...platformSideAnchor(w, h, 'left'), direction: 'out'},
  {id: 'in-right', ...platformSideAnchor(w, h, 'right'), direction: 'in'},
  {id: 'out-right', ...platformSideAnchor(w, h, 'right'), direction: 'out'},
  {id: 'in-top', ...platformSideAnchor(w, h, 'top'), direction: 'in'},
  {id: 'out-top', ...platformSideAnchor(w, h, 'top'), direction: 'out'},
  {id: 'in-bottom', ...platformSideAnchor(w, h, 'bottom'), direction: 'in'},
  {id: 'out-bottom', ...platformSideAnchor(w, h, 'bottom'), direction: 'out'},
];

const box = (x: number, y: number, w = 260, h = 230): NodeBox => ({
  x,
  y,
  width: w,
  height: h,
  treatment: 'compact',
  ports: makePorts(w, h),
});

export type DiagramNodes = Record<ActorId, NodeBox>;

const positionsForMode = (mode: SceneVisualSpec['layoutMode']): Record<ActorId, {x: number; y: number}> => {
  switch (mode) {
    case 'comparison':
      return {
        guest: {x: 40, y: 400},
        host: {x: 180, y: 390},
        adapter: {x: 780, y: 220},
        client: {x: 780, y: 560},
        server: {x: 1380, y: 560},
        api: {x: 1980, y: 390},
        hotel: {x: 2580, y: 390},
        apps: {x: 180, y: 390},
        services: {x: 1980, y: 390},
        gate: {x: 1380, y: 220},
      };
    case 'multiply':
      return {
        guest: {x: 100, y: 400},
        host: {x: 260, y: 400},
        adapter: {x: 920, y: 400},
        client: {x: 920, y: 560},
        server: {x: 1560, y: 560},
        api: {x: 1560, y: 400},
        hotel: {x: 2100, y: 400},
        apps: {x: 260, y: 400},
        services: {x: 1560, y: 400},
        gate: {x: 920, y: 220},
      };
    case 'six':
      return {
        guest: {x: 100, y: 400},
        host: {x: 200, y: 400},
        adapter: {x: 820, y: 240},
        client: {x: 820, y: 400},
        server: {x: 1440, y: 400},
        api: {x: 2060, y: 400},
        hotel: {x: 2660, y: 400},
        apps: {x: 200, y: 400},
        services: {x: 2060, y: 400},
        gate: {x: 1440, y: 200},
      };
    case 'failure':
      return {
        guest: {x: 60, y: 420},
        host: {x: 200, y: 420},
        adapter: {x: 780, y: 220},
        client: {x: 760, y: 420},
        gate: {x: 1060, y: 190},
        server: {x: 1360, y: 420},
        api: {x: 1960, y: 420},
        hotel: {x: 2560, y: 420},
        apps: {x: 200, y: 420},
        services: {x: 1960, y: 420},
      };
    case 'decision':
      return {
        guest: {x: 80, y: 400},
        host: {x: 220, y: 390},
        adapter: {x: 860, y: 220},
        client: {x: 860, y: 560},
        server: {x: 860, y: 560},
        api: {x: 1520, y: 390},
        hotel: {x: 2140, y: 390},
        apps: {x: 220, y: 390},
        services: {x: 1520, y: 390},
        gate: {x: 860, y: 220},
      };
    case 'mcp':
    case 'direct':
    default:
      return {
        guest: {x: 120, y: 400},
        host: {x: 720, y: 400},
        adapter: {x: 1320, y: 400},
        client: {x: 1320, y: 400},
        server: {x: 1920, y: 400},
        api: {x: 2520, y: 400},
        hotel: {x: 3120, y: 400},
        apps: {x: 720, y: 400},
        services: {x: 2520, y: 400},
        gate: {x: 1920, y: 200},
      };
  }
};

const routesForNodes = (nodes: DiagramNodes): Record<RouteKey, readonly Point[]> => {
  const connect = (from: ActorId, to: ActorId, fromSide = 'out-right', toSide = 'in-left'): readonly Point[] =>
    roundedRoute(attachedElbowRoute({node: nodes[from], port: fromSide}, {node: nodes[to], port: toSide}));

  return {
    guestToHost: connect('guest', 'host'),
    hostToGuest: [...connect('guest', 'host')].reverse(),
    hostToAdapter: connect('host', 'adapter'),
    adapterToHost: [...connect('host', 'adapter')].reverse(),
    adapterToApi: connect('adapter', 'api'),
    apiToAdapter: [...connect('adapter', 'api')].reverse(),
    hostToApi: connect('host', 'api'),
    apiToHost: [...connect('host', 'api')].reverse(),
    hostToClient: connect('host', 'client'),
    clientToHost: [...connect('host', 'client')].reverse(),
    hostToServer: connect('host', 'server'),
    serverToHost: [...connect('host', 'server')].reverse(),
    clientToServer: connect('client', 'server'),
    serverToClient: [...connect('client', 'server')].reverse(),
    serverToApi: connect('server', 'api'),
    apiToServer: [...connect('server', 'api')].reverse(),
    apiToHotel: connect('api', 'hotel'),
    hotelToApi: [...connect('api', 'hotel')].reverse(),
    appsToServices: connect('apps', 'services'),
    appsToClient: connect('apps', 'client'),
    clientToApps: [...connect('apps', 'client')].reverse(),
    serverToServices: connect('server', 'services'),
    servicesToServer: [...connect('server', 'services')].reverse(),
    appsToServer: connect('apps', 'server'),
    serverToApps: [...connect('apps', 'server')].reverse(),
  };
};

export const diagramForSpec = (spec: SceneVisualSpec) => {
  const pos = positionsForMode(spec.layoutMode);
  const nodes = Object.fromEntries(
    (Object.keys(pos) as ActorId[]).map((id) => [id, box(pos[id].x, pos[id].y)]),
  ) as DiagramNodes;
  return {nodes, routes: routesForNodes(nodes), purpose: spec.layoutMode};
};

export const framingFor = (spec: SceneVisualSpec, diagram: ReturnType<typeof diagramForSpec>) => {
  const visibleActors = visibleActorsForScene(spec);
  const boxes = [...visibleActors].map((id) => diagram.nodes[id]);
  const minX = Math.min(...boxes.map((b) => b.x)) - 120;
  const minY = Math.min(...boxes.map((b) => b.y)) - 90;
  const maxX = Math.max(...boxes.map((b) => b.x + b.width)) + 120;
  const maxY = Math.max(...boxes.map((b) => b.y + b.height)) + 110;
  const cameraBounds = {x: minX, y: minY, width: maxX - minX, height: maxY - minY};

  const anchorNodes = [...visibleActors].map((id) => ({
    x: diagram.nodes[id].x,
    y: diagram.nodes[id].y,
    width: diagram.nodes[id].width,
    height: diagram.nodes[id].height,
  }));
  const anchorRoutes = spec.flows.map((f) => diagram.routes[f.route]);
  const hostMembers: {node: NodeBox; label: string; role: string}[] = [
    ...(visibleActors.has('host') ? [{node: diagram.nodes.host, label: 'AI App', role: 'ai-application'}] : []),
    ...(visibleActors.has('client') ? [{node: diagram.nodes.client, label: 'MCP Client', role: 'mcp-client'}] : []),
  ];
  const camera = fitDiagramView(cameraBounds, {x: 80, y: 300, width: 1760, height: 470}, 1.65);
  const hostBoxes = hostMembers.map(({node, label, role}) => {
    const labelAnchor = nodeLabelAnchor(node);
    const base = unionBounds([nodeArtworkBounds(node), textBounds(label, labelAnchor, 30)]);
    const resolved = resolveVisualAnchors(role, actorReferenceContext(0, Infinity, true, role === 'ai-application' ? 'ai-application' : undefined));
    return visualAnchorOwnerBounds(base, labelAnchor, resolved.roleSymbol ? 1 : resolved.logos.length, camera.scale);
  });
  const hostContents = hostBoxes.length > 0 ? unionBounds(hostBoxes) : {x: 0, y: 0, width: 0, height: 0};

  return {
    visibleActors,
    cameraBounds,
    camera,
    anchorNodes,
    anchorRoutes,
    hostContents,
  };
};

export const diagramForMoment = (timing: Qf4Segment, local: number) => {
  const spec = QF4_SCENES[timing.id];
  const target = diagramForSpec(spec);
  const index = timeline.segments.findIndex((s) => s.id === timing.id);
  const prevSeg = index > 0 ? timeline.segments[index - 1] : undefined;
  const prevSpec = prevSeg && prevSeg.chapterId === timing.chapterId ? QF4_SCENES[prevSeg.id] : undefined;
  if (!prevSpec) {
    return {diagram: target, target, previous: null, previousSpec: null, progress: 1};
  }
  const previous = diagramForSpec(prevSpec);
  const progress = reveal(local, 0, 24);
  if (progress >= 1) {
    return {diagram: target, target, previous, previousSpec: prevSpec, progress: 1};
  }
  const nodes = Object.fromEntries(
    Object.entries(target.nodes).map(([k, node]) => {
      const actor = k as ActorId;
      const old = previous.nodes[actor];
      return [k, {...node, x: old.x + (node.x - old.x) * progress, y: old.y + (node.y - old.y) * progress}];
    }),
  ) as DiagramNodes;
  return {
    diagram: {...target, nodes, routes: routesForNodes(nodes)},
    target,
    previous,
    previousSpec: prevSpec,
    progress,
  };
};

export const diagramProjectionAt = (frame: number) => {
  const {timing, local, spec} = segmentAt(frame);
  if (!spec) throw Error(`No diagram at packet frame ${frame}`);
  const motion = diagramForMoment(timing, local);
  const target = framingFor(spec, motion.target);
  const previous = motion.previousSpec ? framingFor(motion.previousSpec, diagramForSpec(motion.previousSpec)) : undefined;
  const camera = diagramViewAt(target.cameraBounds, {x: 80, y: 300, width: 1760, height: 470}, {
    previousContent: previous?.cameraBounds,
    maxScale: 1.65,
    referenceRowReserve: visualAnchorDesign.cameraReserve,
    frame,
    origin: timing.from,
  });
  return {routes: motion.diagram.routes, cameraScale: camera.scale};
};

export type Qf4ChapterFlow = ChapterFlow<RouteKey>;

type ChapterPlan = {
  flows: readonly Qf4ChapterFlow[];
  events: readonly ChapterActivityEvent[];
  receipts: readonly PacketReceipt<string, RouteKey>[];
};

const chapterFlowsFor = (chapterId: string): ChapterPlan => {
  const segs = timeline.segments.filter((s) => s.chapterId === chapterId && QF4_SCENES[s.id]);
  const rawFlows: (ChapterFlow<RouteKey> & {until: number})[] = [];

  for (const [segIndex, seg] of segs.entries()) {
    const spec = QF4_SCENES[seg.id];
    for (const flow of spec.flows) {
      const start = seg.from + cueFrame(seg, flow.cueIndex);
      let until = seg.from + seg.durationInFrames - 1;
      for (const next of segs.slice(segIndex + 1)) {
        if (!routeActors[flow.route].every((actor) => visibleActorsForScene(QF4_SCENES[next.id]).has(actor))) break;
        until = next.from + next.durationInFrames - 1;
      }
      rawFlows.push({
        id: flow.id,
        label: flow.label,
        caption: flow.caption,
        route: flow.route,
        outcome: flow.outcome ?? 'pending',
        start,
        until,
        transactionId: chapterId,
      });
    }
  }

  const compiled =
    segs.length > 0 && rawFlows.length > 0
      ? compileSequentialFlows({
          flows: rawFlows,
          routes: routeActors,
          start: segs[0].from,
          end: segs.at(-1)!.from + segs.at(-1)!.durationInFrames - 1,
          fps: timeline.fps,
          sampleAt: (frame, route) => {
            const p = diagramProjectionAt(frame);
            return {points: p.routes[route as RouteKey], cameraScale: p.cameraScale};
          },
        })
      : {flows: [], receipts: []};

  const introEvents: ChapterActivityEvent[] = introductions
    .filter((ev) => ev.chapterId === chapterId)
    .map((ev) => ({frame: ev.frame, ids: ev.ids}));

  const flowEvents: ChapterActivityEvent[] = compiled.flows.map((f) => ({
    frame: f.start,
    ids: [...routeActors[f.route as RouteKey], `route:${f.route}`],
  }));

  return {
    flows: compiled.flows as readonly Qf4ChapterFlow[],
    events: [...introEvents, ...flowEvents],
    receipts: compiled.receipts as readonly PacketReceipt<string, RouteKey>[],
  };
};

const chapterCache = new Map<string, ChapterPlan>();
export const chapterFlowPlan = (chapterId: string) => {
  let cached = chapterCache.get(chapterId);
  if (!cached) {
    cached = chapterFlowsFor(chapterId);
    chapterCache.set(chapterId, cached);
  }
  return cached;
};

export const chapterPlaybackAt = (frame: number, timing: Qf4Segment) => {
  const {flows, events} = chapterFlowPlan(timing.chapterId);
  return chapterActivityAt(frame, events, flows, routeActors);
};

const schedules = new Map<string, ReturnType<typeof createPacketReplay>>();
const scheduleFor = (start: number, end: number, routeKey: RouteKey) => {
  const key = `${start}:${end}:${routeKey}`;
  let schedule = schedules.get(key);
  if (!schedule) {
    schedule = createPacketReplay({
      start,
      end,
      fps: timeline.fps,
      sampleAt: (frame) => {
        const sample = diagramProjectionAt(frame);
        return {points: sample.routes[routeKey], cameraScale: sample.cameraScale};
      },
    });
    schedules.set(key, schedule);
  }
  return schedule;
};

export const replayPacketAt = (frame: number, start: number, end: number, routeKey: RouteKey) =>
  scheduleFor(start, end, routeKey).at(frame);

export const packetPassWindows = (start: number, end: number, routeKey: RouteKey): readonly PacketPassWindow[] =>
  scheduleFor(start, end, routeKey).passes();

export const packetReceiptsAt = (frame: number, timing: Qf4Segment): readonly PacketReceipt<string, RouteKey>[] =>
  chapterFlowPlan(timing.chapterId).receipts.filter((receipt) => receipt.frame <= frame);

export const visibleReplayFlowsAt = (frame: number) => {
  const seg = timeline.segments.find((s) => frame >= s.from && frame < s.from + s.durationInFrames);
  if (!seg || !QF4_SCENES[seg.id]) return [];
  const {flows} = chapterFlowPlan(seg.chapterId);
  return flows.filter((f) => frame >= f.start && frame <= (f.end ?? seg.from + seg.durationInFrames));
};

export const qf4MotionBoundaries = (): readonly number[] => {
  const points = new Set<number>([0, timeline.durationInFrames]);
  for (const s of timeline.segments) {
    points.add(s.from);
    points.add(s.from + s.durationInFrames);
    for (const c of s.cues) {
      points.add(s.from + c.startFrame);
    }
    for (const f of chapterFlowPlan(s.chapterId).flows) {
      points.add(f.start);
      if (f.end !== undefined) points.add(f.end);
    }
  }
  return [...points].sort((a, b) => a - b);
};
