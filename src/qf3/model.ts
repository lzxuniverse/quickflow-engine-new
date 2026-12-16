import timeline from './timeline.generated.json';
import {attachedRoute, portPoint} from '../style2/routing';
import {pointOnRoute, reveal, routeLength, routeSegment} from '../style2/motion';
import {QF3_SCENES, type SceneVisualSpec} from './scenes.data';

export {timeline, QF3_SCENES};
export type Qf3Segment = (typeof timeline.segments)[number];
export type Qf3Chapter = (typeof timeline.chapters)[number];
export type Qf3Cue = Qf3Segment['cues'][number];

export const qf3Spec = {
  id: 'qf3',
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
  const spec: SceneVisualSpec | undefined = QF3_SCENES[timing.id];
  return {timing, chapter, spec, local: frame - timing.from};
};

export const cueFrame = (timing: Qf3Segment, index: number): number => {
  const c = timing.cues[index];
  return c ? c.startFrame : 12;
};

export const cueEndFrame = (timing: Qf3Segment, index: number): number => {
  const c = timing.cues[index];
  return c ? c.endFrame : Math.max(24, timing.durationInFrames - 15);
};

// Recurring 6-actor MCP architecture geometry (1920x1080 safe region y=285..710).
export const hostBoundary = {x: 410, y: 285, width: 420, height: 425} as const;

export const nodes = {
  user: {
    x: 88,
    y: 415,
    width: 215,
    height: 145,
    treatment: 'compact' as const,
    ports: [
      {id: 'out', x: 215, y: 52, direction: 'out' as const},
      {id: 'in', x: 215, y: 102, direction: 'in' as const},
    ],
  },
  model: {
    x: 470,
    y: 350,
    width: 300,
    height: 104,
    treatment: 'compact' as const,
    ports: [
      {id: 'in-user', x: 0, y: 52, direction: 'in' as const},
      {id: 'out-user', x: 0, y: 80, direction: 'out' as const},
      {id: 'out-client', x: 110, y: 104, direction: 'out' as const},
      {id: 'in-client', x: 190, y: 104, direction: 'in' as const},
      {id: 'right', x: 300, y: 52, direction: 'out' as const},
    ],
  },
  client: {
    x: 470,
    y: 540,
    width: 300,
    height: 104,
    treatment: 'compact' as const,
    ports: [
      {id: 'in-model', x: 110, y: 0, direction: 'in' as const},
      {id: 'out-model', x: 190, y: 0, direction: 'out' as const},
      {id: 'out', x: 300, y: 34, direction: 'out' as const},
      {id: 'in', x: 300, y: 76, direction: 'in' as const},
    ],
  },
  server: {
    x: 1110,
    y: 445,
    width: 270,
    height: 185,
    treatment: 'compact' as const,
    ports: [
      {id: 'in', x: 0, y: 129, direction: 'in' as const},
      {id: 'out-client', x: 0, y: 171, direction: 'out' as const},
      {id: 'out-booking', x: 270, y: 66, direction: 'out' as const},
      {id: 'in-booking', x: 270, y: 129, direction: 'in' as const},
    ],
  },
  booking: {
    x: 1560,
    y: 445,
    width: 270,
    height: 185,
    treatment: 'compact' as const,
    ports: [
      {id: 'in', x: 0, y: 66, direction: 'in' as const},
      {id: 'out', x: 0, y: 129, direction: 'out' as const},
    ],
  },
} as const;

export const routes = {
  userToHost: attachedRoute({node: nodes.user, port: 'out'}, {node: nodes.model, port: 'in-user'}, [
    {x: 355, y: 467},
    {x: 355, y: 402},
  ]),
  hostToUser: attachedRoute({node: nodes.model, port: 'out-user'}, {node: nodes.user, port: 'in'}, [
    {x: 355, y: 430},
    {x: 355, y: 517},
  ]),
  modelToClient: attachedRoute({node: nodes.model, port: 'out-client'}, {node: nodes.client, port: 'in-model'}),
  clientToModel: attachedRoute({node: nodes.client, port: 'out-model'}, {node: nodes.model, port: 'in-client'}),
  clientToServer: attachedRoute({node: nodes.client, port: 'out'}, {node: nodes.server, port: 'in'}),
  serverToClient: attachedRoute({node: nodes.server, port: 'out-client'}, {node: nodes.client, port: 'in'}),
  serverToBooking: attachedRoute({node: nodes.server, port: 'out-booking'}, {node: nodes.booking, port: 'in'}),
  bookingToServer: attachedRoute({node: nodes.booking, port: 'out'}, {node: nodes.server, port: 'in-booking'}),
  modelToBookingUnknown: [
    portPoint(nodes.model, 'right'),
    {x: 1695, y: 402},
    {x: 1695, y: 445},
  ] as const,
} as const;

export type RouteKey = Exclude<keyof typeof routes, 'modelToBookingUnknown'>;

const dockTrack = (points: readonly {x: number; y: number}[]) => {
  const len = routeLength(points);
  if (len <= 28) return points;
  return routeSegment(points, 0, (len - 22) / len);
};

export const tracks: Record<RouteKey, readonly {x: number; y: number}[]> = {
  userToHost: dockTrack(routes.userToHost),
  hostToUser: dockTrack(routes.hostToUser),
  modelToClient: dockTrack(routes.modelToClient),
  clientToModel: dockTrack(routes.clientToModel),
  clientToServer: dockTrack(routes.clientToServer),
  serverToClient: dockTrack(routes.serverToClient),
  serverToBooking: dockTrack(routes.serverToBooking),
  bookingToServer: dockTrack(routes.bookingToServer),
};

export const packetStateAt = (
  routeKey: RouteKey,
  localFrame: number,
  startFrame: number,
  durationFrames = 48,
) => {
  const track = tracks[routeKey];
  const progress = reveal(localFrame, startFrame, durationFrames);
  const pos = pointOnRoute(track, progress);
  const visible = localFrame >= startFrame;
  const moving = localFrame >= startFrame && localFrame < startFrame + durationFrames;
  const arrived = localFrame >= startFrame + durationFrames;
  return {track, progress, pos, visible, moving, arrived, arrivalFrame: startFrame + durationFrames};
};
