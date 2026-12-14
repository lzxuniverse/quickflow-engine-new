# qf2 Studio review handoff

## Owner-requested presentation revision — 2026-12-14

Applied the supplied screenshot findings directly to the existing qf2 composition. Node titles now use bright owner-linked plates; outcome badges have an explicit owner and visible leader. Reflowed the hotel lane, used an above-node Freshness + dedupe label, reserved the PMS approach/dock for the whole packet, and placed rejection/status callouts in clear gutters. Packets are envelope-shaped and labeled Webhook A/B with source definitions at first appearance; removed parked A glyphs from explanation/card scenes. Message packets are hidden while passing through node faces rather than drawn over the artwork.

Progress is in a fixed footer at y=995..1080 (bar y=1040), separate from main content. Main cards use shared raised 2.5D light faces, darker readable text and visible depth. Shared palette/material/connector defaults are brighter against navy. OTA/PMS nodes carry attached named platform-example chips (monograms plus names, not official logos); see SOURCES.md for scope and provider-neutral boundaries.

Added deterministic mechanical shutters and an original 0.8-second procedural source stinger at scene/chapter boundaries. Configured in `config/transitions.json`, independently of narrator settings to preserve TTS caches. SFX sits entirely between narration audio windows, at quiet scene/chapter gains. No film/game sample, music, narration regeneration, duration change or caption/timing change. Original narration asset hashes still pass.

Both implementation beats display the exact complete 346-word description prompt in a stable three-column card layout, readable at 22px in the 1080p composition. No mandatory trip to the description; viewers can pause/screenshot. Source: `src/qf2/implementation-prompt.json`, checked against YOUTUBE_DESCRIPTION.md.

Verification actually completed: TypeScript and seven qf2 tests passed; both reviewer-caption guard/source tests passed. Scoped live DOM/bounds checks passed for affected overview, context, cards, comparison, byte and implementation moments; final rechecks at frames 961, 8509, 12025, 14250, 19769, 20947 and 23189 found no text/card overflow or label-plate/connector collisions and confirmed the footer remains separate. All 346 prompt words were present. A short first-transition playback check confirmed the configured source SFX is active, unmuted at 1x and scene gain 0.12. No screenshots/contact sheets, AI visual review loop, full-video audio audit, render or export. Owner aesthetic/listening approval remains with the owner.

Scope/integration split: ENGINE is shared diagram labels/packets/outcomes, bright tokens/layout helpers, raised cards/platform/footer/full-prompt/transition components, original SFX/config/generator and permanent rules. EPISODE is qf2's layout/routes/docking, labels/example content, prompt source, consumer tests, webhook material/face adjustments and source/handoff notes. Review/integrate ENGINE independently before EPISODE; shared helpers import no episode assets. This revision is uncommitted and has not been pushed.

## Current subtitle delivery — owner scope: English, Vietnamese, Spanish

The owner narrowed qf2's initial publication package to three languages. All three standalone UTF-8 SRT files are now delivered: [English](qf2.en.srt), [Vietnamese](qf2.vi.srt) and [Spanish](qf2.es.srt). Each has 220 cues with identical cue IDs and exact English timestamps, ordered without overlap and within 12:53. Vietnamese reuses the existing reviewer translation; Spanish uses neutral Spanish. Translation lines wrap at 52 characters, at most two lines per current cue. English SRT, audio, composition and reviewer timing were not changed by this packaging task.

Episode override and English text binding: `src/qf2/subtitles.config.json`. Spanish source: `src/qf2/subtitles.es.json`; Vietnamese source: `src/qf2/review-vi.json`. Delivery/source hashes: [subtitles.manifest.json](subtitles.manifest.json). Repackage existing translations with `python scripts/package-subtitles.py --episode qf2`; changed English text requires updating affected translations and the text binding, while timing-only updates reuse translated text. No audio analysis, Studio sweep, media export or upload is involved.

Scope split: ENGINE is the reusable packaging utility; EPISODE is qf2's three-language override, translations, SRTs and manifest. No commits or merges were created. The general six-language engine default remains available for other episodes; qf2 currently follows this explicit owner override.

## Playback regression correction

The owner reported stuttering across the timeline after the 50 ms Audio tolerance was introduced. Removed that override from every qf2 Audio instance and restored Remotion defaults. The old 81.7 ms clock-pass claim below describes the superseded setting and must not justify reintroducing it. Retain the source cue/SRT corrections. Short current Studio checks: opening segment at 1x and 2x, and compare-a at 2x; each 3-second measurement had zero seeking/waiting events and uninterrupted media-time advancement (about 3 s at 1x and 6 s at 2x). No direct listening or full-video playback is claimed. MP3 assets were not modified.

## Owner-requested Vietnamese Studio reading aid

`qf2` mounts the shared Studio-only reviewer panel, default on in Vietnamese for this episode. Opening the reviewer resets Studio playback to 1x, including any saved 2x/4x setting. The panel displays the current speed and provides a one-click 1x restore control. Explicit later manual speed changes remain possible; source narration and FPS are unchanged. The bottom-right panel has CC on/off and Vietnamese/English selection, follows Play/scrub/reverse seeks, and lives in the Studio document body outside the composition artwork. Rendering and client-rendering environments return null before portal/DOM effects mount. No narration, scene timing or production picture was changed for this aid.

All 220 current English SRT windows have Vietnamese review translations in `src/qf2/review-vi.json`; `review-captions.generated.json` packages their exact millisecond timing plus the English source hash. After an intentional source/subtitle change, update affected translations and run `python scripts/prepare-review-captions.py --episode qf2`. Stale English content/timing is caught by `npx tsx --test src/qf2/review-captions.test.ts`. These are reviewer assets, not a claim that the six-language publication SRT package has been delivered. No audio analysis or video QA is triggered.

Scope: ENGINE is the reusable `src/studio/ReviewCaptions.tsx`, packaging utility and preview policy; EPISODE is the qf2 translation, generated cue data, mount/default-on setting, focused checks and this handoff. Review ENGINE separately, then integrate the dependent EPISODE changes. No commit or merge was created.

## Current audio-visual synchronization check — 2026-12-13

The audit below is historical, opt-in diagnostic work, not the routine workflow. Do not rerun its full recognition/alignment/playback commands on updates or delivery unless the owner explicitly requests a full audit. Preserve the resulting timing corrections and use the current scoped ENGINE synchronization rules.

Workspace: `E:\Media\wt-cx`, branch `cx`, integration owner CX. Current technical synchronization evidence: [SYNC_CHECK.json](SYNC_CHECK.json), including dirty source hashes. This section supersedes historical cue/SRT timing claims below. No composition media was exported.

Decoded and hash-verified all 32 final MP3s; independently recognized their speech using local Whisper, then aligned the final waveform with a second acoustic CTC model. Corrected 49 of 51 declared cues by 1–4 frames; 50 cues drive speech-linked events and one describes B's already-rejected state. The final audio, narration text, scene windows, chapter starts and 23,190-frame duration are unchanged. `src/qf2/audio.alignment.json` binds the acoustic word/cue data to asset hashes. Updated the measured timeline, script cue documentation and separate English SRT (now 220 cues). The generator reuses this alignment and rejects changed audio rather than silently applying stale timings.

Final live Studio checks passed: all 51 cue snapshots with reverse seeks, 31 joins, and 480 playback-clock samples across start/middle/end of every narration segment. Maximum observed clock error: 81.7 ms, below the 100 ms policy limit. The qf2 Audio setting now limits acceptable preview time shift to 50 ms. Visual event anchors round to the nearest frame (at most 16.7 ms rounding); acoustic boundary uncertainty is estimated at 60 ms, not sample-exact or perceptual listening certification. 27 event anchors use an observed onset after silence; 23 use CTC boundary estimates. TypeScript and all five existing episode tests passed.

Recognition limits: letter names and technical spellings can be ambiguous to ASR. In particular, “B stays” in verified-next and an earlier “A” mention in recap remain ambiguous to the recognizers; this is not proof of a mispronunciation. The former does not trigger a new decision: B is already rejected throughout that scene. Direct listening, subjective pronunciation approval and owner visual approval are not claimed. Raw acoustic evidence is [Whisper](sync-audio-evidence.json), [CTC](sync-ctc-evidence.json), [terminology-context recognition](sync-context-recognition.json) and [Studio](sync-studio-evidence.json). Raw pre-fix audio/model comparisons are retained; the applied alignment and final Studio evidence identify the current timing.

Reproduction (standalone analysis and live preview only): install `scripts/requirements-sync.txt` in a local virtual environment, plus the free CPU Torch build from the official PyTorch wheel index. Run `python scripts/verify-narration-sync.py --episode qf2`, `python scripts/align-narration-ctc.py`, and `node scripts/check-qf2-sync.mjs` with Studio running. `scripts/apply-qf2-audio-alignment.py` applies the checked acoustic timing and sidecar SRT without synthesizing audio or exporting a composition. Inspect uncertainties before applying new alignment. Do not run heavy recognition inference concurrently with playback measurements.

Scope/integration: ENGINE contains reusable source-audio verification, dependency instructions and the local-venv ignore rule. EPISODE contains qf2 alignment/application, live checks, cue/SRT changes and evidence. Keep these separate from prior ENGINE policy changes and prior episode layout fixes when staging/reviewing. No commits or merges were created.

Title: **How Systems Know a Webhook Is Real**  
Active composition: **qf2**  
Integration owner: **Codex**  
Workspace verified: E:\Media\quickflow-engine-new  
Studio: http://localhost:3000/qf2

Launch from the project root with: npm run dev -- --port=3000.

## Final production timeline

- 1920 × 1080, 30 fps, 23,190 frames = **773 seconds / 12:53**.
- At least 600 seconds: passed using actual frame count divided by FPS. This is the full production composition, not a stretched pilot.
- Six ordered chapter roles, 32 content beats, 1,809 narrated words. The approximately 10:30 planning target expanded for substantive mechanism and defensive failure examples. Normal-rate TTS and measured audio determine the final timing.
- One active composition for this episode. Both superseded prototypes are unregistered; their source files, durations and reusable assets remain. The independent engine lab is preserved.

## Narration and captions

- Shared voice: en-US-GuyNeural in config/audio.json; +0% rate, +0Hz pitch, no voice substitution.
- 32 standalone source MP3s generated with the existing Edge TTS client; FFprobe measured durations and FFmpeg decoded the assets without exporting a composition.
- Separate timed English SRT: **E:\Media\quickflow-engine-new\docs\qf2\qf2.en.srt** ([delivery file](qf2.en.srt)), 221 cues, ready for the owner to upload manually to YouTube Studio. Restored script punctuation, readable phrase breaks, no overlaps. The production composition and default Studio preview contain no narration subtitle overlay; intentional graphic text and the existing scene layout are preserved.
- Measured word boundaries drive packet departure/arrival, local port reactions, Match, Rejected, freshness rejection and duplicate handling. Frame state is deterministic when scrubbed.
- Narration assets total 743.688 seconds. Each beat adds 12 leading frames and 15 trailing frames plus frame rounding. Final source audio ends at 12:52.472; final hold ends at 12:53.000. Natural source tails also follow the last spoken words.
- Voiceover only; no music or sound effects.

## Final chapters

| Role | Start frame | Studio timecode | Publication timestamp | Title |
| --- | --- | --- | --- | --- |
| Hook | 0 | 00:00.00 | 00:00 | Two messages. One decision. |
| The Real-World Setup | 1356 | 00:45.06 | 00:45 | A booking becomes a notification |
| Follow the Flow | 4164 | 02:18.24 | 02:18 | Follow message A |
| Under the Hood | 7619 | 04:13.29 | 04:13 | The signature check, unpacked |
| When Things Go Wrong | 14762 | 08:12.02 | 08:12 | Valid does not mean new |
| Takeaways | 19187 | 10:39.17 | 10:39 | Check before you act |

Publication timestamps use final timeline chapter starts, rounded down to whole seconds for description text. Exact frame starts are retained above.

## Separate SRT pass — current checks

- ENGINE: docs/VISUAL_DNA.md is the authoritative caption policy, linked from AGENTS.md; docs/EPISODE_FORMAT.md templates require a separate SRT delivery path and clean picture. scripts/captions.py contains reusable episode-independent phrase grouping/SRT serialization.
- EPISODE: Qf2.tsx removes only the narration strip. generate-qf2.py reuses the helper and supports --captions-only; qf2.en.srt is the owner-upload delivery. Caption tests, preview expectations and episode documentation now reflect sidecar captions.
- npm run check: TypeScript and all five qf2 tests passed. The SRT test verifies complete final-script text coverage, ordered non-overlapping timestamps within 773 seconds, measured frame-time boundaries, and at most two lines of 42 characters. Existing asset hashes, episode duration and cue tests also pass.
- Live Studio check: node scripts/production-preview-check.mjs --clean-captions passed at frames 1842 (01:01.12) and 11389 (06:19.19). No subtitle overlay; the chapter heading, guest card, travel agency/Hotel PMS labels and Received/Expected verifier labels remain. Unmuted speech signal and audio/timeline sync passed in both ranges; no browser errors. Evidence: [srt-preview-check.json](srt-preview-check.json). Direct listening and owner visual review remain pending.
- SRT text and timing were spot-checked near the beginning, middle and final cue, including H M A C, SHA two fifty six, JSON and idempotent processing. Terminology follows the final spoken script. The full script is covered; no narration, audio timing, animation, chapter timing, ID or duration changed. No new composition or upload.
- Integration plan (no commits created): first review/integrate the ENGINE helper and rule/template changes; then integrate the qf2 pipeline, overlay removal, delivery, tests and documentation which depend on that helper.

## Original build checks (historical burned-in-caption implementation)

- npm run check: TypeScript and all four qf2 tests passed. Covers composition ID/specs, minimum runtime, contiguous measured scene/audio windows, source MP3 hashes, bounded nonoverlapping captions, cue ordering, deterministic state, destination position and registry retirement.
- node scripts/production-preview-check.mjs: passed at 25% Studio scale (480px), checking the representative frames below. No browser errors. No screenshots, contact sheets or media exports.
- Match and rejection outcomes were checked one frame before/at their spoken cues, then sought away and back to confirm deterministic results.

| Representative moment | Frame | Studio timecode |
| --- | --- | --- |
| Hook payoff | 961 | 00:32.01 |
| Incoming route | 4287 | 02:22.27 |
| Sender signing | 8509 | 04:43.19 |
| Original bytes | 9885 | 05:29.15 |
| Signature A | 11389 | 06:19.19 |
| Rejection B | 12020 | 06:40.20 |
| Replay | 16477 | 09:09.07 |
| Freshness rejection | 17249 | 09:34.29 |
| Duplicate handling | 17999 | 09:59.29 |
| Final recap | 19769 | 10:58.29 |
| Build It With AI | 20947 | 11:38.07 |
| Final hold | 23189 | 12:52.29 |

Original unmuted narration/caption spot checks (historical overlay):

- audio/qf2/compare-a.mp3: live playback through 06:22.23, volume 1, nonzero speech signal (peak RMS 0.229), audio/timeline difference 0.000s. Caption present and matched measured metadata.
- audio/qf2/verified-next.mp3: live playback through 07:53.18, volume 1, nonzero speech signal (peak RMS 0.223), audio/timeline difference 0.045s. Caption present and matched measured metadata.

Evidence: [studio-check.json](studio-check.json). Initial checks found and resolved an inherited pilot asset-path reference and a one-frame caption rounding overlap. A local-coordinate false positive in the DOM bounds check was corrected to use actual screen bounds. Final checks passed.

## Source and publication package

- [Chapter Outline](OUTLINE.md): six objectives, initial estimates and actual starts.
- [Script](SCRIPT.md): complete narration, visual direction, on-screen text, layouts and measured cues.
- [Source notes](SOURCES.md): RFC HMAC, GitHub, Stripe and Node.js documentation with claim mapping and explicit illustrative protocol.
- [YouTube description draft](YOUTUBE_DESCRIPTION.md): final chapters plus one complete standalone English Build It With AI prompt. The prompt inspects the viewer's provider contract, uses established APIs, verifies before effects, retains normal booking validation and tests valid/invalid/missing/altered/stale/duplicate cases as supported. Draft length: 4,190 characters.
- Engine rules: official composition naming is defined once in docs/VISUAL_DNA.md and discoverable from AGENTS.md; templates link to it.

## Review limits and blockers

No technical blocker remains. Programmatic Studio playback confirms audio signal, timeline progression, cue states and caption text; it does not establish subjective narration quality or owner visual approval. **Direct listening and owner visual review remain pending**, including a complete end-to-end watch. No AI aesthetic QA or screenshot inspection was performed.

The slowest observed work was generating the 32 cloud TTS assets. Valid assets were cached and reused while correcting metadata, with no unnecessary resynthesis.

RENDER EXECUTED: NO


## Approved reference implementation - 2026-12-14

ENGINE files: src/style2/scene.tsx, src/style2/presentation.tsx, src/diagram.tsx, docs/VISUAL_DNA.md. Shared defaults now provide white left-aligned headlines, the LZX wordmark with cyan/violet emphasis, compact chapter markers, close-fitting shallow hero bases, screen-facing label plates, and editable reservation/source/shield/clock/hotel silhouettes. Generic role artwork and existing frame-driven ports/routes/states remain reusable. No reference bitmap is embedded.

EPISODE files: src/qf2/Qf2.tsx, src/qf2/model.ts, src/webhook/materials.ts. All six chapters inherit the shared canvas, hierarchy and footer. Overview/route beats use distinct reservation/source senders, separate verifier inputs, layered amber HMAC, cyan freshness clock and violet hotel. Context/signing use matching silhouettes. Comparison, envelope, code/bytes, validation, freshness, dedupe and takeaways retain their content with the shared presentation. B rejection feedback anchors to its verifier input. Script, narration, generated timing, subtitle sidecar, ID, dimensions, fps and 23,190-frame duration are unchanged.

Checks: npm run check passed TypeScript and all seven existing tests after fixing an initial JSX syntax error. Live Studio DOM checks (scripts/visual-dna-check.mjs) passed at eight states: no duplicate packets, nonfinite geometry or text outside the canvas. Evidence: docs/qf2/visual-dna-check.json. Connector endpoints remain derived from node ports. Direct visual inspection was not performed: reference fidelity, label/line clearance, perceived motion and small-preview readability remain for independent review. No rendering, capture, export, upload or publishing.

Independent QC: qf2 at http://localhost:3000/qf2. Hook before verification 00:08.300 (f249), rejection reveal 00:28.100 (f843), downstream handoff 00:32.133 (f964). Remaining chapter representatives: 00:48.533 (f1456), 02:22.133 (f4264), 04:17.300 (f7719), 08:15.400 (f14862), 10:42.900 (f19287).

Integration: no commits created. Review/integrate ENGINE component and documentation hunks first, then EPISODE changes that depend on the new silhouettes, plus the episode check script/evidence. Preserve unrelated pre-existing uncommitted work. Do not merge the whole mixed branch. Shared changes have not reached main or AG's worktree.


## qf2-only reference icon refinement - 2026-12-14

Scope: EPISODE only. Added src/qf2/ReferenceArtwork.tsx and wired it in src/qf2/Qf2.tsx. No further shared engine changes in this task. Artwork adds beveled glass plates, amber shield/key HMAC, layered cyan clock, violet hotel with lit windows/awning/planters, hotel-reservation terminal, neutral antenna appliance, and envelope plus identity-plate packets. Existing IsoNode owns ports, labels and frame-driven state; artwork is scoped to qf2 through a local wrapper. The existing comparison evidence, routes, decisions, narration, timing and subtitle sources are preserved. All qf2 node/packet consumers use the local artwork; other episodes do not import it.

Validation: npm run check passed TypeScript and all seven existing tests. git diff --check completed. No direct visual review, screenshots or exports. Review in qf2 Studio at 00:08.300, 00:28.100 and 00:32.133 for the overview; the prior chapter QC timecodes above also apply. Visual fidelity/readability remain owner review items. No commits created; review these EPISODE files independently of pre-existing ENGINE changes.


## qf2-only dark glass, label clearance and platform logos - 2026-12-14

Scope: EPISODE only. Files: src/qf2/GlassPresentation.tsx, src/qf2/ReferenceArtwork.tsx, src/qf2/Qf2.tsx, public/qf2/logos/*, scripts/qf2-glass-layout-check.mjs, docs/qf2/glass-layout-check.json. No shared default changes in this revision.

Replaced all qf2 information cards and full-prompt cards with dark translucent glass, white type, restrained accent borders and shallow offset tinted backing. Wrapped long text to the owning card. Comparison evidence now uses a dark translucent panel, colored symbol identities and colored outcome words. Outcome badges use the same dark material. Local node labels center on their actual object; Freshness + dedupe uses two lines to separate it from the verifier label. Removed external platform rows, which also restores separation between Travel agency and Separate source. Real logo assets are embedded inside the reservation terminal and PMS; sources are recorded in public/qf2/logos/sources.json. These remain illustrative platforms, not integration claims. The chapter hierarchy, narration, timing, routes, input port coordinates and subtitle sources remain unchanged.

Checks: npm run check passed TypeScript and all seven existing tests. A later live Studio DOM geometry pass covered 32 segment cue states: no label/outcome-plate overlaps, nonempty card text outside its owning face, white card/panel faces, or external platform badges. Initial detector falsely flagged empty prompt spacer text; corrected to ignore empty text and reran successfully. No screenshot, export, render, subjective visual QA or automatic review loop. Small-preview appearance and final aesthetic approval remain with the owner. Existing QC timecodes above remain valid; freshness example: timestamp segment; comparison example: compare-b segment (exact tested frames in glass-layout-check.json).

No commits created. This EPISODE revision can be reviewed separately from earlier uncommitted ENGINE changes and depends on the current shared node/port primitives. Logo assets load locally rather than from runtime network URLs.


## qf2 flow clarity revision - 2026-12-14

Scope: EPISODE only. Source changes: src/qf2/Qf2.tsx, src/qf2/model.ts, src/qf2/ReferenceArtwork.tsx, src/qf2/GlassPresentation.tsx, and new src/qf2/FlowPrimitives.tsx. Validation: src/qf2/flow-preview-check.mjs and docs/qf2/flow-preview-check.json. No shared engine, Visual DNA, other episode, logo asset, script, timeline, narration or subtitle edits. Existing composition remains qf2 (1920x1080, 30fps, 23,190 frames / 12:53).

Hook: smaller distinct senders; episode-scoped hiding removes shared pedestals, and reservation artwork loses its decorative stand. Plain names sit directly below icons with no plate or hanging leader. Amber HMAC has the largest silhouette; small clock/PMS receive focus as A advances. The hotel ownership boundary uses a thin subdued border via styles scoped to qf2's SVG. Incoming lanes and the straight downstream spine derive endpoints from actual node ports. Packet artwork is centered on its route with compact attached A/B labels; incoming/destination tracks reserve only the 22px envelope nose, not the old 104px gap. Exactly one A and B render during overview shots, without the former node-intersection visibility filter. A's post-verification route begins at its existing dock and crosses the verifier through entry/output waypoints before proceeding downstream, preserving continuity. B stops with one compact terminal cross at its actual HMAC input. Both packets retain neutral materials; the separate Signature verified state badge does not imply booking validation. Resting routes are thin/muted, a bounded cyan lead follows the focused packet, and downstream traces/port reactions follow the existing cues with distance-based arrival calculation updated for the new geometry.

Comparable diagrams: plain labels, shallow shadows and removed pedestals apply through qf2's local node wrapper. All qf2 connectors use the local thin route treatment. The context route now attaches to its actual current ports. Dark information cards retain front-facing text with a smaller/quieter backplate and border; the freshness scene transfers card emphasis at its existing process/rejection cues. Comparison evidence, technical meaning and chapter order are preserved.

Verification actually completed: npx tsc --noEmit once (passed). node src/qf2/flow-preview-check.mjs once (passed): the three requested Hook states plus five related scene states. Live Studio DOM/geometry checks verify exactly one A and B, packet centers on their visible routes at the three Hook samples, all four connector endpoint pairs meeting actual port coordinates within 0.01px, the single rejection marker at the reveal/handoff samples, the subdued boundary style, finite geometry and no overlap between plain node-label groups. No screenshots, direct visual-quality inspection, render/export, listening audit, autonomous QA loop, upload or publish. Small-preview readability, arrow/badge clearance through motion and aesthetic quality still require owner/independent visual review; the sampled DOM checks do not establish those subjective results.

Independent QC (qf2, http://localhost:3000/qf2):
- A/B inbound: 00:05.000, frame 150.
- Accept/reject: 00:28.100, frame 843.
- Downstream handoff: 00:32.133, frame 964.
- Context ports: 00:53.533, frame 1606.
- Signing: 04:43.733, frame 8512.
- Comparison: 06:40.800, frame 12024.
- Freshness focus: 09:29.633, frame 17089.
- Dedupe: 10:00.067, frame 18002.

Integration: one EPISODE patch, no ENGINE dependency introduced and no commits created. Review the five source files together with the episode check/evidence/handoff. No main integration or other worktree edits performed.


## Shared-default migration - 2026-12-14

See ../SHARED_DEFAULTS_HANDOFF.md for the independently mergeable ENGINE implementation, EPISODE migration, validation evidence and integration order. qf2 now imports shared routes/packets/cards/states/comparison primitives directly, without GlassPresentation/FlowPrimitives or local default-style CSS. ReferenceArtwork retains only episode identity artwork/logos via the shared artwork slot. HMAC is explicitly hero; secondary nodes inherit compact treatment. Narration, script, topology, scene order, timing, duration, resolution/fps and subtitle sidecar remain unchanged. No second qf2 composition was created.

Checks: npm run check once passed all 9 checks including TypeScript; scoped live Studio DOM/geometry checks passed, including arrival 00:08.333 (f250), accept/reject 00:28.100 (f843) and handoff 00:32.133 (f964). The standard API's independent QuickFlowDefaults consumer passed at 00:02.000 and 00:04.000 without episode imports or override styles. No media render/export or direct visual-quality review. Final owner visual approval remains pending. No commits or merges; integrate ENGINE first, then this EPISODE migration.
