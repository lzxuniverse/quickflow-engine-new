import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import audioConfig from '../../config/audio.json';
import captionsConfig from '../../config/captions.json';
import timeline from './timeline.generated.json';
import sources from './narration.sources.json';
import implementationPrompts from './implementation-prompts.json';
import reviewCaptions from './review-captions.generated.json';
import {QF4_SCENES, qf4Actors, qf4Spec, visibleActorsForScene} from './model';
import {qf4SoundCues} from './presentation';
import {implementationPromptViews} from './template-plan';
import {promptComposerLayout} from '../style2';

const root = process.cwd();

test('qf4 canonical chapter narration matches the measured audio source after editorial revisions', () => {
  const packageRoot = path.join(root, 'docs/qf4/input/qf4-input');
  const manifest = JSON.parse(fs.readFileSync(path.join(packageRoot, 'production-manifest.json'), 'utf8'));
  const byId = new Map(sources.segments.map((segment) => [segment.id, segment]));
  const master = fs.readFileSync(path.join(packageRoot, 'MASTER_SCRIPT.md'), 'utf8');
  for (const relative of manifest.chapters) {
    const chapter = JSON.parse(fs.readFileSync(path.join(packageRoot, relative), 'utf8'));
    for (const scene of chapter.scenes) {
      if (!scene.ttsText) continue;
      assert.equal(byId.get(scene.sceneId)?.text, scene.ttsText, `stale narration: ${scene.sceneId}`);
      assert.ok(master.includes(scene.narrationText), `stale script mirror: ${scene.sceneId}`);
      for (const cue of scene.motionCues) {
        if (cue.triggerPhrase) assert.ok(scene.ttsText.includes(cue.triggerPhrase), `stale cue: ${scene.sceneId}`);
      }
    }
  }
});

test('qf4 has one official ID, ordered chapters, roadmap, Build It With AI, and closing sequence', () => {
  assert.equal(timeline.id, 'qf4');
  assert.equal(qf4Spec.id, 'qf4');
  assert.equal(qf4Spec.fps, 30);
  assert.ok(timeline.durationInFrames >= 18000, 'qf4 must exceed 600s');
  assert.equal(timeline.voice, audioConfig.englishVoice);

  const chapterIds = timeline.chapters.map((c) => c.chapterId);
  assert.deepEqual(chapterIds, [
    'CH00',
    'CH01',
    'CH02',
    'CH03',
    'CH04',
    'CH05',
    'CH06',
    'CH07',
    'build-it-with-ai',
    'quickflowintro',
    'thanks-for-watching',
    'CH08',
  ]);
  assert.ok(timeline.segments.some((s) => s.kind === 'ROADMAP'));

  assert.equal(implementationPrompts.variants.length, 3);
  assert.equal(implementationPromptViews.length, 3);
  for (const view of implementationPromptViews) {
    assert.ok(promptComposerLayout(view, 3).height > 0);
  }
  const indexTsx = fs.readFileSync(path.join(root, 'src/index.tsx'), 'utf8');
  assert.match(indexTsx, /id="qf4"/);
  assert.ok(qf4Actors.length >= 8);
  for (const scene of Object.values(QF4_SCENES)) {
    assert.ok(visibleActorsForScene(scene).size > 0, `scene ${scene.sceneId} has visible actors`);
  }
  assert.ok(qf4SoundCues.length > 0, 'qf4 has packet motion sound cues');
});

test('all qf4 narration assets use fixed en-US-GuyNeural voice and match sha256', () => {
  for (const seg of sources.segments) {
    assert.equal(seg.voice, 'en-US-GuyNeural');
    const file = path.join(root, 'public', seg.asset);
    assert.ok(fs.existsSync(file), `missing audio ${seg.asset}`);
    const digest = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    assert.equal(digest, seg.sha256, `sha256 mismatch for ${seg.id}`);
  }
});

test('qf4 multilingual SRTs, Studio review captions, and out/ deliverables exist and validate', () => {
  const manifestPath = path.join(root, 'docs/qf4/subtitles.manifest.json');
  assert.ok(fs.existsSync(manifestPath));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.deepEqual(manifest.languages, captionsConfig.deliveryLanguages);
  for (const lang of captionsConfig.deliveryLanguages) {
    const srtPath = path.join(root, 'docs/qf4', `qf4.${lang}.srt`);
    assert.ok(fs.existsSync(srtPath), `missing ${srtPath}`);
  }
  assert.equal(reviewCaptions.cues.length, manifest.cueCount);

  const ytTranslations = JSON.parse(
    fs.readFileSync(path.join(root, 'docs/qf4/youtube-translations.json'), 'utf8'),
  );
  for (const lang of captionsConfig.deliveryLanguages) {
    const entry = ytTranslations[lang];
    assert.ok(entry?.title && entry?.description, `missing translation ${lang}`);
    assert.ok(!/[<>]/.test(entry.title + entry.description), `angle brackets forbidden in ${lang}`);
    assert.ok(entry.title.length <= 100 && entry.description.length <= 5000);
  }

  for (const rel of [
    'out/qf4-Thumbnail-Prompt.md',
    'out/qf4-Captions.en.srt',
    'out/qf4-Implementation-Prompt.md',
    'out/qf4-YouTube-Package.md',
    'docs/qf4/CG_TESTING_PROMPT.md',
  ]) {
    assert.ok(fs.existsSync(path.join(root, rel)), `missing deliverable ${rel}`);
  }

  const implOut = fs.readFileSync(path.join(root, 'out/qf4-Implementation-Prompt.md'), 'utf8');
  const ytOut = fs.readFileSync(path.join(root, 'out/qf4-YouTube-Package.md'), 'utf8');
  for (const variant of implementationPrompts.variants) {
    assert.ok(implOut.includes(variant.prompt), `out/qf4-Implementation-Prompt.md missing ${variant.language}`);
    assert.ok(ytOut.includes(variant.prompt), `out/qf4-YouTube-Package.md missing ${variant.language}`);
  }
});

test('qf4 comparison and coexistence scenes resolve all structural links including host-client and server-api', () => {
  const {QF4_SCENES, visibleActorsForScene, routeActors} = require('./model');
  const {resolveSceneLinks} = require('../style2');
  const linkPairs = [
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
  for (const id of ['CH00-S02', 'CH03-S01', 'CH03-S02', 'CH05-S01', 'CH06-S01', 'CH07-S01']) {
    const spec = QF4_SCENES[id];
    const resolved = resolveSceneLinks({
      links: linkPairs,
      routes: routeActors,
      visibleActors: visibleActorsForScene(spec),
      explicitRoutes: [...spec.flows.map((f: any) => f.route), ...(spec.connections ?? [])],
    });
    assert.ok(resolved.some((l: any) => l.id === 'server-api'), `${id} missing server-api link`);
    if (id !== 'CH06-S01') {
      assert.ok(resolved.some((l: any) => l.id === 'host-client'), `${id} missing host-client link`);
    } else {
      assert.ok(resolved.some((l: any) => l.id === 'adapter-api'), `${id} missing adapter-api link`);
    }
  }
});

test('all qf4 scenes pass engine diagram clearance with zero node, boundary, or route-node overlaps', () => {
  const {QF4_SCENES, diagramForSpec, framingFor, routeActors, visibleActorsForScene} = require('./model');
  const {assertDiagramClearance} = require('../style2');
  for (const spec of Object.values(QF4_SCENES) as any[]) {
    const diagram = diagramForSpec(spec);
    const visibleActors = visibleActorsForScene(spec);
    const framing = framingFor(spec, diagram);
    const {visualAnchorHeaderMetrics} = require('../style2/visualAnchors');
    const hostHeader = visualAnchorHeaderMetrics(
      framing.camera.scale,
      Boolean(spec.permissionGate && spec.permissionGate !== 'none'),
    );
    const boundary =
      spec.showHostBoundary && visibleActors.has('host') && framing.hostContents.width > 0
        ? {
            x: framing.hostContents.x - 40,
            y: framing.hostContents.y - hostHeader.titleBand,
            width: framing.hostContents.width + 80,
            height: framing.hostContents.height + hostHeader.titleBand + 40,
          }
        : undefined;
    const routes = [...spec.flows.map((f: any) => f.route), ...(spec.connections ?? [])].map((route: string) => ({
      from: routeActors[route][0],
      to: routeActors[route][1],
      points: diagram.routes[route],
    }));
    assertDiagramClearance({
      nodes: diagram.nodes,
      visibleActors,
      boundary,
      boundaryMembers: new Set(['host', 'adapter', 'client']),
      routes,
    });
    if (boundary) {
      const {QF4_VIEWPORT, QF4_MAX_SCALE} = require('./model');
      const {diagramViewAt} = require('../style2/layout');
      const {visualAnchorDesign} = require('../style2/visualAnchors');
      const pose = diagramViewAt(framing.cameraBounds, QF4_VIEWPORT, {
        maxScale: QF4_MAX_SCALE,
        referenceRowReserve: visualAnchorDesign.cameraReserve,
        frame: 0,
        origin: 0,
      });
      const top = pose.y + boundary.y * pose.scale;
      const bottom = pose.y + (boundary.y + boundary.height) * pose.scale;
      assert.ok(top >= QF4_VIEWPORT.y, `${spec.sceneId} boundary top ${top} clipped above ${QF4_VIEWPORT.y}`);
      assert.ok(
        bottom <= QF4_VIEWPORT.y + QF4_VIEWPORT.height,
        `${spec.sceneId} boundary bottom ${bottom} clipped below ${QF4_VIEWPORT.y + QF4_VIEWPORT.height}`,
      );
    }
  }
});
