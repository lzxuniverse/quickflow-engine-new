# Production preview handoff

**Archived pilot evidence:** qf2 is now the sole active production composition for webhook episode 2. Current status and checks are in [qf2/HANDOFF.md](qf2/HANDOFF.md). Both webhook prototypes remain on disk and are unregistered. Do not use their URLs or checks as current production targets.

**Lifecycle update:** the sections below record the earlier silent implementation and its historical checks. They are not current check instructions. The sole active webhook composition is now `QuickFlowWorkflowPilot60`, narrated in place with `en-US-GuyNeural`. `QuickFlowWebhookStyleTest` is unregistered; its source remains on disk. Current checks target the active pilot and affected cue frames only.

## Updated narration — 2026-12-12

- Updated the supplied routes, signature and outcome passages in place; Context was unchanged and its verified asset reused. Voice remains `en-US-GuyNeural` at +0% rate in `config/audio.json`. No layout, artwork or animation implementation changed.
- FFprobe durations: Context 11.400s, routes 11.256s, signature 13.680s, outcomes 13.584s. Generated assets decoded successfully with FFmpeg. Final audio ends at 00:58.584, leaving 1.416s before the end; the last spoken word ends at 00:57.713.
- Measured pauses: 0.8625s before “A matches”, 0.875s before “B doesn’t”. Match now appears at 00:37.13 and Mismatch at 00:39.08. Existing word-driven cues retain A movement at 00:46.23, arrival at 00:48.13 and B's stop marker at 00:49.17.
- One `npm run check` passed: TypeScript and six active-pilot tests.
- Live Studio opened the existing active composition; retired prototype remained absent. Decision text was checked one frame before/at frames 1123 and 1178. Unmuted playback from 00:37.00 and 00:46.18 advanced through 00:40.15 and 00:49.27 with nonzero speech RMS (0.193 / 0.234), volume 1 and audio/timeline alignment within 0.2s. B's stop marker was absent/present at frames 1486/1487; A reached its destination at frame 1799. No browser errors.
- Programmatic playback/cue verification passed; subjective listening remains pending. Captions were not configured. No composition media was rendered or exported.

## Earlier narration pass — 2026-12-12 (superseded script)

- `npm run check`: TypeScript and six active-pilot tests passed.
- Four standalone GuyNeural assets were generated, decoded with FFmpeg, and measured with FFprobe: 11.400 / 11.112 / 13.848 / 12.744 seconds. All fit their scene windows at the default voice rate.
- Word metadata drives Match at 00:37.18, Mismatch at 00:39.12, A's movement at 00:46.23, receiving-port arrival at 00:48.13, and B's stop marker at 00:49.17.
- Live Studio registration check: the retired webhook prototype is absent; the active pilot remains registered. The independent engine lab remains separate.
- Unmuted live playback started at 00:37.06 and 00:46.18, advancing through 00:40.22 and 00:50.10. The matching speech assets played at volume 1 with nonzero captured-stream RMS (0.189 and 0.195); no browser errors occurred. This establishes audio playback and timeline progression, not subjective listening or visual-quality approval. Direct listening remains pending.
- No Remotion media render or export executed.

Workspace verified: `E:\Media\quickflow-engine-new`. No production files from another repository were used. Existing concept references were preserved. No additional problem-frame screenshots were present; the supplied frame numbers and source were sufficient.

## Deliverables and changed files

- Shared: `src/style2/layout.ts`, `src/style2/scene.tsx`, `src/style2/appearance.tsx`, `src/diagram.tsx`.
- Old clip: `src/scene.tsx`, `src/timeline.ts`; reusable fictional face/marks in `src/webhook/VerifierFace.tsx`, `src/webhook/signatures.ts`.
- Pilot: `src/pilot/config.ts`, `model.ts`, `StoryNodes.tsx`, `WorkflowPilot.tsx`, `pilot.test.ts`; `scenes/ContextScene.tsx`, `context.config.ts`, `IncomingRoutesScene.tsx`, `SignatureScene.tsx`, `OutcomesScene.tsx`.
- Registration/checks: `src/index.tsx`, `package.json`, `scripts/preview-check.mjs`, `scripts/production-preview-check.mjs`, `scripts/isolated-edit-check.mjs`.
- Rules/handoff: `AGENTS.md`, `docs/VISUAL_DNA.md`, `README.md`, this file, `docs/isolated-edit-evidence.json`.

`QuickFlowWebhookStyleTest`: silent, 1920 × 1080, 30 fps, 450 frames. Its sweep is clipped, the rejection label is terminal-owned, repeated route wording is removed, and PMS/base/title insets are fitted.

`QuickFlowWorkflowPilot60`: silent, 1920 × 1080, 30 fps, 1,800 frames. Four distinct Context / Incoming routes / Signature check / Outcomes layouts share the same engine primitives and stable A/B identities. The existing branch lab remains available.

## Checks actually performed

- `npm run check` passed; `npm test` passed all 18 tests, including exact timing, scene-boundary continuity, separated decisions, final hold, fitted bounds and anchored rejection spacing.
- `node scripts/preview-check.mjs` passed the existing webhook/branch-lab regression checks.
- `node scripts/production-preview-check.mjs --play-once` passed at exactly 480px Studio preview width for both requested compositions. The old clip was checked at frames 230, 250, 271, 366, 402, 419 and 443. Pilot checks covered one or more frames in every scene, the cuts into/out of comparison, and the mechanism reflow.
- Live DOM geometry checks covered text/text, text/object, text/packet, group-border, clipped-effect envelopes, and group insets. Deliberate in-node artwork and packet-port contact were excluded as intentional. Seeking restored the same state. No runtime errors or audio elements were found.
- One complete final muted pilot playback at 480px reached the end in 60 seconds, with all four scene states observed through the live Studio DOM. This was playback, not rendering/export.
- `node scripts/isolated-edit-check.mjs` changed “A booking message arrives.” to “A booking message enters.”, checked only Context frame 150, restored the exact file and checked Context again. No shared component was edited, and no other scene was rechecked for that demonstration. The restored SHA-256 and measured time are in `isolated-edit-evidence.json`.

These were programmatic live Studio checks. Direct visual/aesthetic inspection was not completed, so visual-quality approval remains pending. No screenshots, stills, videos or frame sequences were generated.

## Measured milestones

Elapsed wall time measured from the start of implementation to each initial implementation milestone: shared engine/old-clip changes **510 seconds (8m 30s)**; initial pilot build **314 seconds (5m 14s)**. Later validation fixes, documentation and playback time are outside those initial-build intervals. The isolated edit + restore demonstration took **7.615 seconds**.

From the workspace root, open Studio with:

```powershell
npm run dev -- --port=3000
```

Open `/QuickFlowWorkflowPilot60` on the local Studio server. The retired prototype is not a production target. No export command is provided.

RENDER EXECUTED: NO
