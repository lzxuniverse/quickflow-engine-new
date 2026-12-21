import type {SoundCue} from '../style2';
import {QF3_SCENES, chapterPlaybackAt,cueFrame, timeline, type Qf3Segment} from './model';
import {firstPacketArrivalAt,packetFlightEndAt} from './packet-motion';
import type {RouteKey} from './model';

/** Subtle Product Flow travel cues aligned to measured qf3 packet motion. */
export const soundCuesForSegment = (timing: Qf3Segment): SoundCue[] => {
  const spec = QF3_SCENES[timing.id];
  if (!spec) return [];
  const cues: SoundCue[] = [];
  const addTravel = (tag: string, startLocal: number, route:RouteKey) => {
    const start=timing.from+startLocal,flow=chapterPlaybackAt(start,timing).flows.find(flow=>flow.route===route);
    // Continuing direction markers do not start another operation or travel sound.
    if(!flow||flow.start!==start)return;
    const arrival=firstPacketArrivalAt(start,route);
    const finish = Math.min((arrival??packetFlightEndAt(start,route)+1)-timing.from, timing.durationInFrames - 12);
    if (finish <= startLocal) return;
    cues.push({
      id: `${timing.id}-${tag}`,
      kind: 'travel',
      frame: timing.from + startLocal,
      durationSeconds: (finish - startLocal) / 30,
    });
  };
  if (spec.packet) {
    addTravel('p1', cueFrame(timing, spec.packet.cueIndex ?? 0), spec.packet.route);
  }
  if (spec.secondaryPacket) {
    addTravel('p2', cueFrame(timing, spec.secondaryPacket.cueIndex), spec.secondaryPacket.route);
  }
  return cues;
};

export const qf3SoundCues: readonly SoundCue[] = timeline.segments.flatMap((timing) =>
  soundCuesForSegment(timing),
);
