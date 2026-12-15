# QuickFlow Product Flow engine update - 2026-12-14

Scope: ENGINE only. Implemented in E:/Media/wt-cx, branch cx. No commits, merges or other-worktree edits. No episode-specific migration was performed, including qf2. Existing consumers naturally inherit shared default changes.

## Reference inspected

Owner reference: https://videohive.net/item/saas-promo-software-ai-product-showcase/65199861 (FXDNZ SaaS Promo). The listing was read for context; it is a promotional template, not the authority for QuickFlow content. All three supplied screenshots were available. The supplied local MP4 was confirmed as 1920x1080 H.264, 60fps, 50.005 seconds, with 48kHz stereo AAC. Chrome successfully played it unmuted at 19s, advancing to 19.584s with no media error. Reference-only frames were decoded to the OS temporary directory at 0.35, 0.9, 1.6, 10.2, 10.8, 19.2, 19.8 and 32.5 seconds. These are source-reference inspection, not Remotion composition exports.

Observed: staged centered headline reveals; quiet section markers; slim dark cards with restrained luminous edges; front-facing text and recognizable UI/icon forms; staged evidence/card readiness; a layered overview UI sliding into a different detailed panel. The owner workflow screenshot supplies connector convergence/short moving highlight guidance. QuickFlow implements original technology explanations rather than the reference's SaaS dashboard or marketing copy.

Audio stream decode/signal analysis succeeded (mean -9.9dB, peak 0dB), but subjective sound character, music/percussion balance, exact easing curves and event-to-sound relationships were not verified by listening or complete frame-by-frame motion analysis. No source reference audio, project assets or imagery is embedded in the engine. No paid template/service was purchased. QuickFlow's no-music and original source-SFX conventions remain intact.

## Shared implementation files

- `src/style2/tokens.ts`: preserve navy/brand accents and font family; add Product Flow title/edge/surface and frame-independent timing tokens; reduce generic secondary depth.
- `src/style2/scene.tsx`: centered adaptive headline/eyebrow, pale blue-cyan emphasis, one quiet corner light, unchanged wordmark, opening/architecture/evidence/results kinds, and inherited frame/fps/cue-origin context.
- `src/style2/motion.ts`, `src/style2/staging.tsx`: pure one-shot settle/entrance and continuous-view interpolation; cue-driven optional stagger; one complete diagram tree moves together. No animation loops/randomness or hardcoded episode length.
- `src/diagram.tsx`: default rounded icon panels with colored terminal/check/service glyphs, restrained hero emphasis and inherited entrance opacity. Existing ports and connectors retain their actual coordinates. Normalized episode artwork, identity, activity, thin route, packet and status APIs remain available. No episode imports or assets.
- `src/style2/presentation.tsx`: slim dark cards, larger light headings, restrained active edges, shallow backplates and cue entrances. SceneTransition replaces oversized shutters with a bounded ink dissolve/slide while MechanicalTransition remains a compatible API at existing boundary windows. Existing transition source-audio settings are not changed.
- `src/style2/SceneLayouts.tsx`: original OpeningEmphasis, EvidenceLayout, ResultCard and TakeawayLayout blocks with caller-owned technical content and cues.
- `src/audio/cue-plan.ts`, `src/audio/CueAudio.tsx`: optional event hooks, disabled by default. Unmapped arrival/state events stay silent; an explicitly enabled transition may reuse the existing mechanical source. Source sounds are only scheduled inside supplied measured speech gaps. Does not generate media, change narration or touch subtitle generation. Do not duplicate an existing TransitionSound boundary.
- `src/style2/index.ts`: normal production API exports all defaults and new scene/cue helpers; no per-episode theme/CSS copy is required.
- `src/style2/DefaultsExample.tsx`: existing QuickFlowDefaults registration demonstrates architecture, one-tree close-up, evidence and takeaways through that normal API. The existing 180-frame engine-lab duration and all composition registrations are preserved. The example is a pause/seek demonstration rather than a narrated episode.
- `src/style2/defaults.test.tsx`, `scripts/shared-defaults-preview-check.mjs`, `docs/shared-defaults-check.json`: focused contract and Studio evidence.
- `AGENTS.md`, `docs/VISUAL_DNA.md`: canonical direction updated in place, including normal API, motion conventions and verified/unverified reference details.

## Verification completed

`npm run check` once: TypeScript plus all 11 focused tests passed (7 existing episode/source invariants and 4 shared-default/motion/audio checks). Checks include fixed narrator/audio hashes, final cue/timeline/SRT integrity, standalone shared-default inheritance, bounded path pulse, deterministic reverse seeking, opening/results APIs and optional sound scheduling in speech gaps.

`node scripts/shared-defaults-preview-check.mjs` once: passed through the unchanged normal Studio root entry at http://localhost:3000/QuickFlowDefaults.

| State | Frame | Timecode | Actual evidence |
| --- | ---: | --- | --- |
| Diagram and packet | 60 | 00:02.000 | New DNA inherited; 3 colored icon panels, compact/hero/compact treatments, 3 plain labels; one packet and cyan lead; 2.5px route; endpoint gap 0px. |
| Continuous close-up | 84 | 00:02.800 | One complete diagram under the shared view transform; packet identity retained; endpoint discrepancy below 0.01px after transform; no lingering pulse. |
| Text-heavy evidence | 120 | 00:04.000 | 3 dark evidence cards, settled entrance; no nonempty text outside its card/canvas. |
| Takeaways | 175 | 00:05.833 | 3 takeaway cards with inherited typography/materials and stagger; no nonempty text outside its card/canvas. |

All four states: finite geometry, no label plates/hanging leaders, no episode markup and no page errors. `git diff --check` passed. These are live DOM/geometry checks, not direct aesthetic review, listening or proof of readability at every playback scale. No production screenshot/contact-sheet inspection, review-fix-repeat loop, Remotion render/export, publishing or upload occurred.

## Unchanged boundaries

No files under src/qf2, public/audio/qf2 or docs/qf2 were changed. src/index.tsx, fixed narrator/caption/transition configuration, audio generation and INPUT.zip handling are untouched. Existing episode scripts, timing, captions and registration remain authoritative. Any episode-specific Product Flow reflow/migration is a separate task.

## Review/integration

One independently reviewable ENGINE patch; no episode dependency. Review the shared implementation, canonical rules and evidence together, then use the existing reviewed-main integration process. After integration, clean AG/CX branches can inherit the defaults from main. This implementation has not been merged into main or installed into AG's worktree.


## Owner correction: connection sound is implemented, not a disabled hook

The original delivery left reference-inspired event audio disabled. This correction adds default original travel/arrival/verified/rejected WAV assets through config/events.json and scripts/generate-flow-sounds.py. SceneCanvas accepts soundCues and enables CueAudio automatically; normal cue data uses the same send/arrival/decision frames as the visual. Explicit speech gaps remain enforceable; otherwise low gains support narration. No reference audio is copied and no subjective matching claim is made.

QuickFlowDefaults now demonstrates travel f20..70 (00:00.667..00:02.333), arrival f70 (00:02.333), verified f86 (00:02.867). Studio audio capture confirmed the travel source actually plays unmuted, gain 0.045 and playbackRate 1.2, with nonzero decoded signal; evidence: docs/flow-audio-check.json and scripts/flow-audio-preview-check.mjs. This does not establish subjective sound quality or exact similarity to the template.

Typecheck passed. The first test run exposed an old fixture missing the custom mechanical asset's explicit 0.8s duration; corrected that fixture and all 11 tests passed. No composition render/export or qf2 cue migration. New/updated files for this correction: config/events.json; public/audio/engine/flow-*.wav; scripts/generate-flow-sounds.py; scripts/flow-audio-preview-check.mjs; docs/flow-audio-check.json; src/audio/cue-plan.ts; src/audio/CueAudio.tsx; src/style2/scene.tsx; src/style2/DefaultsExample.tsx; src/style2/defaults.test.tsx; docs/VISUAL_DNA.md and this handoff. ENGINE scope; no commits/merges.


### Connection sound target clarified: 03 / AUTOMATE

The owner identified the moving line-highlight passage, rather than transitions or arrival notifications. Refined the original travel WAV to one shaped air pulse (removed sustained tone), disabled looping in CueAudio, and normalized concurrent line-pass gains. QuickFlowDefaults now isolates travel sound at f20..70 / 00:00.667..00:02.333; arrival/state presets remain available but are not mixed into this audition. Typecheck and all 11 tests passed, including seven simultaneous travel cues staying inside one shared gain budget. The short Studio audio-signal check confirms unmuted playback with loop=false; no subjective timbre-match claim. No qf2 migration or composition render/export.
