import type {SoundCue} from '../style2';
import {QF3_SCENES, cueFrame, timeline, type Qf3Segment} from './model';

/** Subtle Product Flow travel cues aligned to measured qf3 packet motion. */
export const soundCuesForSegment = (timing: Qf3Segment): SoundCue[] => {
  const spec = QF3_SCENES[timing.id];
  if (!spec) return [];
  const cues: SoundCue[] = [];
  const addTravel = (tag: string, startLocal: number, durationFrames = 120) => {
    const finish = Math.min(startLocal + durationFrames, timing.durationInFrames - 12);
    if (finish <= startLocal) return;
    cues.push({
      id: `${timing.id}-${tag}`,
      kind: 'travel',
      frame: timing.from + startLocal,
      durationSeconds: (finish - startLocal) / 30,
    });
  };
  if (spec.packet) {
    addTravel('p1', cueFrame(timing, spec.packet.cueIndex ?? 0), 120);
  }
  if (spec.secondaryPacket) {
    addTravel('p2', cueFrame(timing, spec.secondaryPacket.cueIndex), 120);
  }
  return cues;
};

export const qf3SoundCues: readonly SoundCue[] = timeline.segments.flatMap((timing) =>
  soundCuesForSegment(timing),
);
