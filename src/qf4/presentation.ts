import {packetTravelCues, type SoundCue} from '../audio/cue-plan';
import type {PacketPassWindow} from '../style2/packetMotion';
import {QF4_SCENES, timeline, type Qf4Segment, type RouteKey} from './model';
import {packetPassWindows, qf4MotionBoundaries, visibleReplayFlowsAt} from './model';

/** Domain content stays here; pass/visibility intersection and playback policy belong to the engine. */
const planMotionSounds = (): readonly SoundCue[] => {
  const boundaries = qf4MotionBoundaries();
  const flows = new Map<string, {start: number; end: number; route: RouteKey; visible: PacketPassWindow[]}>();
  for (let i = 0; i < boundaries.length - 1; i++) {
    const from = boundaries[i];
    const to = boundaries[i + 1];
    const seg = timeline.segments.find((s) => from >= s.from && from < s.from + s.durationInFrames);
    if (!seg || !QF4_SCENES[seg.id]) continue;
    for (const flow of visibleReplayFlowsAt(from)) {
      const end = (flow.end ?? seg.from + seg.durationInFrames) - 1;
      const key = `${flow.start}:${flow.route}`;
      let entry = flows.get(key);
      if (!entry) {
        entry = {start: flow.start, end, route: flow.route, visible: []};
        flows.set(key, entry);
      }
      entry.visible.push({from, to});
    }
  }
  return [...flows]
    .flatMap(([key, flow]) =>
      packetTravelCues(
        `qf4-motion:${key}`,
        packetPassWindows(flow.start, flow.end, flow.route),
        flow.visible,
        timeline.fps,
      ),
    )
    .sort((a, b) => a.frame - b.frame || a.id.localeCompare(b.id));
};

export const qf4SoundCues = planMotionSounds();

export const soundCuesForSegment = (timing: Qf4Segment): SoundCue[] =>
  qf4SoundCues.filter((cue) => cue.frame >= timing.from && cue.frame < timing.from + timing.durationInFrames);
