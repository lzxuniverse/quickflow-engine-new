import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {QF3_SCENES, qf3Spec, segmentAt, timeline} from './model';
import {qf3SoundCues} from './presentation';
import {CLOSING_CHAPTER_SEQUENCE} from '../style2';
import {audioConfig} from '../audio/config';
import captionConfig from '../../config/captions.json';
import transitionConfig from '../../config/transitions.json';

test('qf3 has official ID, 10 chapters (with required closing sequence), 40 segments, >=600s timeline', () => {
  assert.match(qf3Spec.id, /^qf[1-9][0-9]*$/);
  assert.equal(qf3Spec.id, 'qf3');
  assert.equal(qf3Spec.width, 1920);
  assert.equal(qf3Spec.height, 1080);
  assert.equal(qf3Spec.fps, 30);
  assert.ok(qf3Spec.durationInFrames / qf3Spec.fps >= 600);
  assert.equal(timeline.chapters.length, 10);
  assert.equal(timeline.segments.length, 40);
  assert.deepEqual(
    timeline.chapters.slice(-2).map((c) => c.chapterId),
    [...CLOSING_CHAPTER_SEQUENCE],
  );

  let end = 0;
  for (const segment of timeline.segments) {
    assert.equal(segment.from, end);
    end += segment.durationInFrames;
    if (segment.kind === 'END_SCREEN') {
      assert.equal(segment.durationInFrames, 270);
      assert.equal(segment.audioFrom, null);
      assert.equal(segment.asset, null);
    } else if (segment.kind === 'OUTRO_THANKS') {
      assert.equal(segment.durationInFrames, 317);
      assert.equal(segment.audioFrom, segment.from);
      assert.equal(segment.asset, 'audio/engine/outro-thanks.mp3');
    } else if (segment.kind === 'QUICKFLOW_INTRO') {
      assert.equal(segment.durationInFrames, 300);
      assert.equal(segment.audioFrom, null);
      assert.equal(segment.asset, null);
    } else {
      assert.equal(segment.audioFrom, segment.from + 12);
      assert.ok(segment.audioFrom + Math.ceil(segment.audioDurationSeconds * 30) <= end);
      assert.ok(QF3_SCENES[segment.id], `Missing scene visual config for ${segment.id}`);
    }
  }
  assert.equal(end, qf3Spec.durationInFrames);
  assert.equal(segmentAt(end - 1).timing.id, 'quickflowintro');
});

test('all qf3 narration assets use fixed en-US-GuyNeural voice and match sha256', () => {
  assert.equal(timeline.voice, 'en-US-GuyNeural');
  assert.equal(timeline.voice, audioConfig.englishVoice);
  for (const segment of timeline.segments) {
    if (segment.kind === 'END_SCREEN' || segment.kind === 'QUICKFLOW_INTRO') continue;
    const bytes = readFileSync(new URL(`../../public/${segment.asset}`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), segment.sha256);
    for (const c of segment.cues) {
      assert.ok(c.startFrame >= 12 && c.startFrame < segment.durationInFrames);
      assert.ok(c.endFrame > c.startFrame && c.endFrame <= segment.durationInFrames);
    }
  }
});

test('mechanical transition SFX fits inside narration gaps and covers closing chapters', () => {
  for (let i = 1; i < timeline.segments.length; i++) {
    const prev = timeline.segments[i - 1];
    const next = timeline.segments[i];
    if (next.kind === 'OUTRO_THANKS' || next.kind === 'QUICKFLOW_INTRO') continue;
    const from = next.from - transitionConfig.leadFrames;
    if (prev.audioFrom !== null) {
      assert.ok(prev.audioFrom + Math.ceil(prev.audioDurationSeconds * 30) <= from);
    }
    if (next.audioFrom !== null) {
      assert.ok(from + transitionConfig.durationFrames <= next.audioFrom);
    }
  }
  const comp = readFileSync(new URL('./Qf3.tsx', import.meta.url), 'utf8');
  assert.ok(!comp.includes("b.kind !== 'OUTRO_THANKS'"), 'Closing chapters must also receive SceneTransition & TransitionSound');
  assert.ok(qf3SoundCues.length > 0);
  for (const c of qf3SoundCues) {
    assert.ok(Number.isFinite(c.frame) && (c.durationSeconds ?? 0) > 0);
  }
});

test('qf3 is registered once in src/index.tsx and mounts Vietnamese StudioReviewCaptions without burning subtitles', () => {
  const registry = readFileSync(new URL('../index.tsx', import.meta.url), 'utf8');
  assert.equal((registry.match(/id="qf3"/g) ?? []).length, 1);
  const comp = readFileSync(new URL('./Qf3.tsx', import.meta.url), 'utf8');
  assert.ok(comp.includes('StudioReviewCaptions'));
  assert.ok(!comp.includes('timeline.captions'));
});

test('complete configured multilingual SRT package, review captions, and out/ publishing deliverables exist and validate', () => {
  const enSrtPath = new URL('../../docs/qf3/qf3.en.srt', import.meta.url);
  const enSrt = readFileSync(enSrtPath, 'utf8');
  assert.ok(!enSrt.includes('M C P'), 'TTS token M C P must not leak into captions');
  assert.ok(!enSrt.includes('A I '), 'TTS token A I must not leak into captions');
  const enBlocks = enSrt.trim().split(/\r?\n\r?\n/);
  assert.ok(enBlocks.length > 0);

  for (const lang of captionConfig.deliveryLanguages) {
    const p = new URL(`../../docs/qf3/qf3.${lang}.srt`, import.meta.url);
    assert.ok(existsSync(p), `Missing subtitle file for ${lang}`);
    const blocks = readFileSync(p, 'utf8').trim().split(/\r?\n\r?\n/);
    assert.equal(blocks.length, enBlocks.length);
    for (let i = 0; i < blocks.length; i++) {
      assert.deepEqual(blocks[i].split(/\r?\n/).slice(0, 2), enBlocks[i].split(/\r?\n/).slice(0, 2));
    }
  }

  const review = JSON.parse(readFileSync(new URL('./review-captions.generated.json', import.meta.url), 'utf8'));
  assert.equal(review.sourceEnglishSha256, createHash('sha256').update(readFileSync(enSrtPath)).digest('hex'));
  assert.equal(review.cues.length, enBlocks.length);

  for (const rel of ['out/qf3-Thumbnail-Prompt.md', 'out/qf3-Captions.en.srt', 'out/qf3-YouTube-Package.md']) {
    const p = new URL(`../../${rel}`, import.meta.url);
    assert.ok(existsSync(p), `Missing delivery file ${rel}`);
    assert.ok(readFileSync(p, 'utf8').trim().length > 100);
  }
});
