# QuickFlow Visual DNA — Style 2

Style 2 is the canonical production direction. `qf2` is the sole active production composition for webhook episode 2. The 60-second pilot remains on disk, unregistered and unchanged. The earlier `QuickFlowWebhookStyleTest` source remains as a retired artifact; it is not registered or a production-check target. Keep episode content separate from shared foundations.

## Production ownership and routine workflow

Follow the canonical [parallel-production and low-overhead rules in AGENTS.md](../AGENTS.md#parallel-production-and-ownership). AG (Antigravity) and CX (CodeX) are both active production agents; task assignments define deliverables, separate file/asset ownership and one integration owner per active composition. Concurrent repository work uses separate Git worktrees and branches. Coordinate shared engine changes through one designated owner. Both agents use this Visual DNA, shared brand tokens, fixed narrator and production rules. Keep routine work local, verify the affected result, and stop when verified; broaden checks only for shared changes or required repository checks. Preserve the one-active-composition and never-auto-render rules below.

## Independent QC handoff

On owner request, prepare the independent CG (ChatGPT chatbot)/GE (Gemini chatbot) tester prompt using [QC_WORKFLOW.md](QC_WORKFLOW.md). That document is authoritative for QC roles, current-context packaging, Studio review scope and the returned production fix/improvement prompt. Production checks remain scoped and do not become an automatic visual review-fix-repeat loop.

## Editorial standard

Official long-form episodes follow the canonical [QuickFlow Episode Format and templates](EPISODE_FORMAT.md). Its six chapter roles define episode structure; the motion guidance below applies within scenes, not as an alternative chapter outline.

## Official composition naming

Official video composition IDs use lowercase qf followed by the positive episode number, with no separator and no leading zeros: qf1, qf2, qf12. The accepted pattern is ^qf[1-9][0-9]*$. Keep one stable active ID per video. Do not rename unrelated legacy episodes as part of a new assignment. All outline, script and handoff templates refer to this canonical naming rule.

## Composition lifecycle and narration

- Every video has exactly one active Remotion composition with a stable ID. Apply visual, timing, audio, caption and QA fixes to it directly. Do not create revision, narrated/silent or QA variants; use Git history for earlier versions. Scope checks to the active composition and affected scene/time range.
- The independent `Engine-labs/Style2MotionLab` demonstrates engine behavior; it is not a version of the webhook video. Production checks use the assigned active episode; the current webhook target is `qf2`.
- English narrator: Edge TTS **en-US-GuyNeural**, fixed centrally in [config/audio.json](../config/audio.json) and consumed through [audio/config.ts](../src/audio/config.ts). Never substitute another voice silently. Retain the setting and report a concrete service/tool blocker if unavailable.
- Standalone scene voiceover generation is allowed when authorized; composition audio/video/still export remains prohibited without a separate owner request. [generate-narration.py](../scripts/generate-narration.py) creates only source MP3s, checks them with FFmpeg/ffprobe and preserves Edge word boundaries. It reuses valid source checkpoints and never invokes Remotion exports.
- Keep the provided script and scene windows in `pilot/narration.script.json`; generated durations/word cues live in `pilot/narration.generated.json`. The existing composition mounts these assets with `Sequence`/`Audio`. Visual decisions and movement read measured spoken cues, not guessed timestamps. This pass has no caption overlay, music or effects.

## Separate English caption delivery

This is the authoritative caption policy for AG (Antigravity) and CX (CodeX). Every official long-form QuickFlow episode delivers a separate, timed English `.srt` file for the owner to upload manually to YouTube Studio. Viewers choose whether to enable captions.

### Default multilingual subtitle package

Whenever a task builds, updates or delivers episode subtitles, CX/AG automatically completes the language set in [config/captions.json](../config/captions.json), without asking the owner for each language. English remains the mandatory source. Default delivery is English (`en`), Vietnamese (`vi`), Spanish (`es`), French (`fr`), German (`de`) and Brazilian Portuguese (`pt-BR`). This is an agent workflow requirement; the configuration file is not itself a translation service or an automatic npm hook. An explicit owner language override takes precedence.

- Deliver one plain UTF-8 SRT per language as `<composition-id>.<language-code>.srt`, in the episode's existing subtitle delivery directory. For qf2 this is `docs/qf2/`: `qf2.en.srt`, `qf2.vi.srt`, `qf2.es.srt`, `qf2.fr.srt`, `qf2.de.srt`, `qf2.pt-BR.srt`. List all delivered paths and any missing/stale files in the handoff; do not claim the package complete if a required language is absent.
- Translate from the final English SRT with full sentence/scene context, preserving technical meaning, negation, actor identities, IDs, code and protocol terms. Use natural concise target-language copy and readable line breaks. Do not generate dubbed audio or change the composition, narration or source timings for translation.
- Preserve English cue IDs/count and exact start/end timestamps in every translation. Translate across adjacent cue context when necessary, distributing the meaning over the same cue windows. Do not duplicate the full translated sentence into every fragment or omit fragments.
- Translate each needed passage once. Reuse valid translations for unchanged English text. If only timestamps change, copy the new timing onto existing translations without retranslating. If source text changes, update only affected passages plus any adjacent context needed for grammar. Never silently retain stale translations.
- Perform one lightweight local structural check: all required files present, UTF-8 readable, sequential cue IDs, nonempty text, ordered non-overlapping timestamps within the final timeline, and identical IDs/timing to English. Preserve language-appropriate wrapping. Fix a concrete structural failure locally; do not add back-translation, multiple-model review, ASR/alignment, Studio playback sweeps, video QA or recurring review-fix loops.
- Keep this inside the assigned subtitle task, using available agent translation capability. No paid translation service, heavy dependency/model installation, extra agents or background/startup job is authorized. A video edit unrelated to subtitles does not trigger rebuilding or rechecking the language package.

Keep narration subtitles out of the production picture. Studio displays the separate Vietnamese reviewer panel by default under the policy below. Do not mount a narration subtitle overlay in the production composition. Preserve intentional headings, node labels, diagram annotations, code snippets and takeaway cards; they are graphic content, not narration subtitles.

### Vietnamese Studio preview

Every narrated production video must mount `src/studio/ReviewCaptions.tsx` with episode-owned review cues. The shared defaults in `config/captions.json` are CC enabled, Vietnamese selected and normal 1x playback on opening. This applies during production, not just at final handoff, and requires no per-video owner request. Keep CC on/off, Vietnamese/English selection and the 1x restore control available to the owner. An explicit later manual speed or language change remains possible.

- Reuse the shared component rather than copying it or creating another composition. Import the episode's generated review cue data and mount `<StudioReviewCaptions cues={reviewCaptions.cues}/>` once beside its picture/audio. Do not override the shared defaults per episode unless the owner asks.
- Prepare Vietnamese review text as soon as timed English narration/subtitle cues are available. Use the current script as context, preserve IDs/technical meaning and share the English timing. If an episode is still being built, display available passages and identify missing data honestly; do not invent narration for silent sections, labs or unnarrated prototypes.
- Keep English text/timing and Vietnamese review data in step during script/audio/caption revisions. Translate only changed passages; timing-only changes reuse the translations. The packaging utility `scripts/prepare-review-captions.py --episode <id>` produces reviewer data from the episode's English SRT and `review-vi.json`. A label/layout edit with unchanged speech/timing reuses the existing data.
- The panel is a Studio document-body portal outside the composition artwork, gated by `isStudio && !isRendering && !isClientSideRendering` before any DOM effects mount. It must never enter video, still, frame or audio exports. Narration stays English; production graphic text, FPS and audio assets are not changed to implement reviewer captions.
- This reading aid is not an automatic QC pass or a trigger for the full publication-language package. Use only a lightweight cue/source structure check when reviewer data changes and a short affected UI check for component changes. No ASR, audio regeneration, full playback sweep, back-translation or review loop. Missing data is reported in the panel/handoff, not repaired through a heavy automatic audit.


Use the final narration text and measured word timings, not outline estimates. Reuse [scripts/captions.py](../scripts/captions.py) for phrase grouping and standalone SRT serialization; it has no episode dependencies and never invokes a renderer. Deliver `<composition-id>.en.srt`, record its exact path in the episode handoff, and verify full spoken-text coverage, readable phrase breaks, ordered non-overlapping cues and bounds within the final timeline. Spot-check technical terms and timing near the beginning, middle and end. An SRT text delivery never authorizes composition export or an upload.

## Audio-Visual Synchronization Check

CX/AG owns synchronization as part of building the video. Integrate it into P04/P05 using measured word timings bound to the actual audio assets, explicit speech-to-event anchors, correct frame conversion and causal state order. Content correctness and synchronization remain production responsibilities. This is not a separate automatic QA pass or review gate.

- During initial construction, derive all speech-linked cues from the measured audio timeline. Reuse existing deterministic timeline/asset checks; do not add a second full-video audit after building.
- For revisions, check only changed cues and their direct joins/dependencies. A label-position edit does not authorize an audio check. For global timing changes, recompute affected frame mappings and use existing fast checks; do not automatically listen/replay or recognize the entire video.
- Use a short affected Studio interval when needed to confirm a specific timing behavior. Stop once the assigned defect and its local verification are complete. Do not introduce repeated sample grids, per-segment playback sweeps, multiple-model comparisons, review-fix-repeat loops or mandatory evidence dossiers.
- Narrated owner review defaults to Studio playback at 1x and the configured narrator rate. A saved Studio acceleration is not a source-audio defect. Restore normal playback for review and expose the current speed clearly; do not slow/regenerate narration or alter timeline FPS to compensate for player speed. If the owner explicitly selects accelerated playback, keep that distinct from normal-rate review.
- Preserve Remotion's default media synchronization tolerance during routine production. Do not tighten `acceptableTimeShiftInSeconds` to make clock samples pass: repeated resync seeks can make speech stutter, especially at accelerated Studio playback. A source cue correction must not be implemented by repeatedly seeking the audio. If a specific playback fix changes this setting, verify continuous progression and seek counts briefly at the owner's playback speed; clock proximity alone is not success.
- Full-video ASR, forced alignment, multi-model analysis, full playback audits and large evidence collection are diagnostic tools, not routine production requirements. Run a full audit only on an explicit owner request for that audit. A confirmed local fault permits a targeted diagnosis using existing tools; it does not authorize expanding into a full-video audit or installing a new heavy stack automatically.
- Keep verified timing/checkpoints for unchanged audio and reuse them by asset hash. Never regenerate or reanalyze unchanged audio simply because a video was revised. Preserve completed corrections and existing evidence without requiring new reports for every edit.
- Never attach heavy diagnostics to Studio startup, npm run check, builds, narration generation or delivery. Do not install/download analysis models merely to satisfy a generic readiness checklist. No new mandatory QA infrastructure or quota-consuming audit loops without explicit owner instruction.
- Report the checks actually performed and any concrete mismatch or uncertainty concisely. Fix a confirmed defect in scope; do not fabricate precision, direct listening or a full-sync certification from metadata checks. Lack of a full ASR/playback audit alone is not a delivery blocker. A known unresolved timing defect must still be disclosed.
- Independent CG/GE browser QC is supplementary and runs only when requested. No render/export, screenshots, duplicate composition, upload or publication is authorized by synchronization work.

## Production readiness checklist

This is the authoritative long-form duration policy for both AG (Antigravity) and CX (CodeX).

- [ ] Prepare the Chapter Outline, Script and final-timeline publication handoff using [QuickFlow Episode Format](EPISODE_FORMAT.md), including its conditional implementation segment when applicable.
- [ ] Deliver the English source and complete configured multilingual SRT package under the [caption policy](#separate-english-caption-delivery), reusing valid translations and performing only the scoped lightweight checks. Keep the default production picture free of narration subtitle overlays.
- [ ] Build speech-linked cues from measured audio timing and verify affected behavior using the [scoped synchronization rules](#audio-visual-synchronization-check). Reuse valid results; disclose known mismatches. Do not require a separate full-video audit, ASR pass or evidence dossier for delivery.

- [ ] Classify the deliverable: every official QuickFlow long-form episode intended for YouTube publication must have a final composition timeline of at least **10:00 (600 seconds)**. Studio-only prototypes, pilots, labs and short previews are exempt. Preserve `QuickFlowWorkflowPilot60` at 1,800 frames / 30 fps (60 seconds).
- [ ] Plan for the minimum during scripting and storyboarding. There is no fixed upper limit: extend beyond ten minutes whenever the workflow, mechanism or outcome needs more explanation.
- [ ] At production readiness, inspect the active composition's actual final `durationInFrames` and `fps`, including any resolved metadata overrides. Evaluate `durationInFrames / fps >= 600` without rounding: exactly 10:00 passes; any shorter official final production timeline fails readiness. At 30 fps the minimum is 18,000 frames. No general production-duration validator currently exists; this is a readiness checklist check, not a new validation framework.
- [ ] If the completed timeline is short, add substantive explanation or a useful example. Do not pad with blank frames, repeated material, slowed voiceover or an extended outro.
- [ ] Keep one active composition with a stable ID per video; make required duration changes in place. This policy does not authorize rewriting existing videos or rendering/exporting compositions.

QuickFlow sets its internal floor at 10:00 to stay above YouTube's current 8:00 mid-roll eligibility threshold for monetized videos. Final duration alone does not guarantee ad delivery. Source: [YouTube Help - Manage mid-roll ad breaks in long videos](https://support.google.com/youtube/answer/6175006?hl=en), verified 2026-12-12.

## Placement contract

- Use [layout.ts](../src/style2/layout.ts) for shared spacing and ownership. `nodeArtworkBounds` reserves artwork/extrusion/shadows without a pedestal. `nodeLabelAnchor` places plain, 30px screen-facing names directly below their icon at a shared 40px baseline gap; no label plate or hanging leader. `labelSide: above`, `labelOffset` and legacy `labelPosition` remain explicit layout choices. Reserve all label bounds when moving them.
- Use `OutcomeBadge.anchor` plus an explicit `offset` for a packet or terminal-port outcome. `stopAnchor` identifies the rejection symbol below its input port. Keep external callouts in an annotation gutter, clear of the route and group border; they need not sit inside the owning group's fill. Use one primary label per outcome.
- Fit a group with `fitBoundary` over `labeledNodeBounds` for visible members and transient states. Reserve 32px padding and a separate 56px title band; default boundaries have an 0.08 fill, a subdued 1.25px border and a quiet title. Meaningful groups, not individual decorations, own the boundary.
- `sceneRegions` separates heading, diagram and optional explanation. Proportions are scene-owned: the pilot's incoming route layout uses almost the full height, while the signature scene puts a stacked comparison beside the mechanism. `SceneCanvas` shares heading typography and optional `diagnostics` bounds overlays. Keep the viewpoint isometric and stable while reflowing the 2D layout.
- Bound the moving envelope (44px wide, 32px high) and its attached compact ID badge (64px total vertical footprint), optional status mark and transient port cues. Long IDs widen their badge. `FocusSweep.clip` restricts operation effects to artwork; titles and names stay clear. Intentional port contact is not unrelated overlap.
- Keep English short, explain plain-language roles before acronyms, and give each beat one message. Drop repeated route/outcome copy or footers instead of shrinking readable type. Pure `textBounds` estimates support layout; actual Studio SVG boxes remain the check for the known layouts.

## Readable ownership, cards and footer

- Node names are plain, screen-facing text directly below their icons. Enclosed badges are reserved for packet identities, states and short technical callouts. Outcomes retain an explicit owner/anchor/offset but do not add hanging leaders by default. Fit labels and states with their owning content, keeping route and title gutters clear.
- Packet identity stays attached to the envelope, using a compact ID badge; episodes establish what that ID means (for example Webhook A/B) in their content. `Packet.label` retains the full semantic name in accessible metadata. Outside transport scenes, keep identity in the owning evidence/card header rather than duplicating a parked packet.
- Packets stay centered on their actual transport polyline and stop with their envelope nose at the visible input. An episode may supply an explicit internal transfer path to preserve continuity through processing; keep exactly one instance per message. Never hide or duplicate a packet merely because it approaches a node. Inactive routes remain visible.
- Use shared `RaisedCard` for front-facing dark glass information cards: white/light text, wrapping, restrained accent edges and a 7px/9px shallow backplate. The `active` prop emphasizes the current step through the existing episode cues; idle cards remain readable without competing equally. `CompletePrompt` inherits this treatment. No white card face is the default.
- At 1920x1080 reserve heading to y=250, main content approximately y=280..960, and a separate footer y=995..1080. `ChapterProgress` owns the fixed footer lane with the bar at y=1040. Do not place a scene-local progress line inside the diagram. Distribute the main nodes/cards over the content area; leave deliberate breathing room without pushing everything into the upper third.
- Keep the navy background and approved brand colors. Stronger glass depth and illumination belong to the focal node; secondary nodes use compact 2D or shallow 2.5D shapes. Filled faces, readable type and quiet edges provide separation without permanent glow.
- When real product examples help, `PlatformExamples` receives episode-owned names, monograms and colors and attaches them to the relevant node. Preserve the generic role label (OTA/PMS/etc.). Mark them as illustrative examples; never imply a real vendor uses the fictional signing contract, endorses the video, or supports an unverified integration. These are named example chips, not a claim to official logo artwork.
- `CompletePrompt` shows all implementation text in readable columns on stable raised cards, with left-to-right reading order and room to pause/screenshot. Its source must match the complete prompt in the description. Do not replace the prompt with a goal card and a direction to leave the video. No screenshot capture or composition export is part of implementation verification.

## Approved reference implementation (14 December 2026)

The owner-approved “Two plausible messages enter the hotel system” reference defines the default visual language, not episode content. Never embed the reference as a backdrop. `SceneCanvas` supplies the navy canvas, official LZX — QUICKFLOW wordmark, white left-aligned headline and restrained cyan-to-violet underline. `ChapterProgress` supplies compact chapter markers. These shared defaults apply to both AG and CX through the normal production components.

`IsoNode` defaults to compact treatment, plain node names and no decorative pedestal/leader. Use `treatment="hero"` for the focal object, and `attention` plus frame-driven activity for focus transfer. Optional silhouette artwork remains generic; episode-specific identity artwork enters through the normalized `artwork` slot. The engine owns sizing, focus and labels; artwork must not hide engine DOM via CSS. qf2 retains hotel imagery and vendor logos as episode assets. Cards, code, comparisons and takeaways share these primitives without adopting webhook-specific topology.

In qf2, two outside sender lanes meet separate amber verifier inputs; checks and PMS stay inside the hotel boundary. Cyan identifies transport, amber identifies authentication, violet identifies the PMS, and green only follows signature success. A signature pass never means a confirmed booking. Preserve the current script, narration, cues and sidecars.

## Standard new-video entry point

Import `SceneCanvas`, `IsoNode`, `Connector`, `Packet`, `RoutePulse` and `RaisedCard` from [src/style2/index.ts](../src/style2/index.ts). This is the normal shared scene API; it re-exports the existing production primitives without episode imports or a required theme override. The same defaults are active for direct legacy imports from `diagram.tsx` / `style2/presentation.tsx`, so AG and CX inherit them through either path.

The independent [DefaultsExample](../src/style2/DefaultsExample.tsx), registered as `Engine-labs / QuickFlowDefaults` in the standard `src/index.tsx` Studio entry, demonstrates normal source/service nodes with no treatment override, one explicit hero, attached routes, a compact packet, a subdued ownership boundary and dark cards. It imports only the shared scene API and Remotion. It is an engine example, not a second qf2 composition or production episode. `defaults.test.tsx` and `scripts/shared-defaults-preview-check.mjs` provide focused non-exporting contract/Studio evidence.

## Identity and hierarchy

- Use the navy canvas, approved accent palette and existing Arial/Helvetica typography in [tokens.ts](../src/style2/tokens.ts). Use the magenta/violet/cyan gradient selectively for a short headline or brand emphasis. Horizontal, sentence-case labels take priority over display type.
- Reserve green/red for actual success/rejection. Always pair them with words, a distinct symbol or a clear route/stop position. `Outcome`, `outcomeColor`, `OutcomeMark` and `OutcomeBadge` implement this contract.
- Keep object identity separate from activity and semantic status. Episodes supply `NodeMaterial` to `IsoNode`; the engine supplies neutral `baseMaterial` only as a fallback. The blue terminal, amber verifier and violet stack live in [webhook/materials.ts](../src/webhook/materials.ts), not engine role-to-color defaults. Amber in this episode means processing, never success. The brand headline gradient stays selective.
- Preserve generous diagram space. One focal point per beat; quiet inactive elements. Comparison panels belong only to comparison beats and must leave the final diagram free to explain the result.

## Diagram and node geometry

- Screen-space connectors, arrowheads, port markers, labels and packet identities remain readable in a small preview. [routing.ts](../src/style2/routing.ts) derives `attachedRoute` endpoints from the **same port definitions** used by `IsoNode`. Connections run output → input, with manual orthogonal waypoints where needed. No general auto-layout is provided.
- `Connector` preserves the actual endpoint-to-port path. Idle lines are muted at 2.5px / 0.8 opacity; a light open arrow sits 13px before the receiving port, so the full connector still meets the port. A blocked route retains that attachment and disables its arrow; the episode/port supplies one stop marker. `activeProgress` may trace the current segment at 3px, while `RoutePulse` supplies a bounded cyan lead 16px ahead of the packet along the same polyline.
- Use one useful, short horizontal edge label per route. `EdgeLabel` defaults to the longest horizontal segment's midpoint, 48px above the route; use 60px below or select a segment when the layout needs it. Keep labels away from ports/branch points and leave room for packets and object faces. Do not substitute repeated route labels for arrow direction.
- Separate parallel service lanes generously (target at least 96px outside short port fan-outs). Explicit turns and independent arrival ports make branch ownership visible. The branch lab's two service lanes are 320px apart. Use only the routing capabilities the scene requires.
- Use editable SVG 2.5D artwork: one shared extrusion vector (60 right, 30 up), shallow faces, restrained highlights, consistent shading and grounded shadows. `IsoBlock` and `IsoNode` in [diagram.tsx](../src/diagram.tsx) implement client/monitor, verifier/shield and server/stack silhouettes.
- Build depth from **filled faces**, not outlines or glow: a light top, clearly colored front, and darker side that separates from navy. `NodeMaterial` supplies these planes plus inset, rim and lit colors. `IsoBlock` renders filled planes, a restrained specular rim and a soft under-base shadow; the silhouette must remain readable with outlines and glow disabled.
- Shared `light` tokens enforce upper-left illumination: restrained front-face gradient, a narrow filled bevel, down/right cast shadow, contact shadow at the base, and occlusion where parts meet. Use `IsoBlock.depth` for smaller raised details while preserving the angle. None of these depend on activity or glow.
- Give each role distinct construction: the terminal has a thick frame and recessed lit screen, the module separates input slots, comparison plates and an extruded output manifold, and the stack has filled layers with visible gaps and inter-layer shadows. Keep inactive objects solid and recognizable.
- Compact is the default `IsoNode` treatment for secondary services and senders. Explicit `treatment="hero"` opts the current subject into stronger depth and lighting. Names stay 30px in both treatments. In qf2, HMAC is the hero; freshness, PMS and senders stay compact. Automatic receive/process activity can temporarily restore focus without changing node identity.
- Use `attention` to quiet a previous focal node after its operation while keeping its filled identity readable. Activity can restore local contrast automatically; a bright identity material must not permanently dominate the next beat. Comparison labels belong to the comparison beat; one primary status label accompanies each final outcome.
- Maintain stable orientation. This prototype has no camera travel, perspective or parallax. Linear, branched, parallel and layered layouts may all use the same components; do not bake the webhook layout into shared artwork.
- Add a `SystemBoundary` only for meaningful ownership or processing, not around every object. Place its readable heading inside a reserved top band. Level 0 uses a subtle fill and solid border; level 1 uses an inset fill and dashed border. Nest using children when two services belong to a platform, with visible padding between borders. The HMAC boundary owns its verifier and booking-validation node; the lab nests Worker services inside QuickFlow platform.

## Motion and explanation

Use the shared deterministic `MechanicalTransition` for scene/chapter boundaries and `TransitionSound` with `config/transitions.json` for the original mechanical source stinger. This owner-approved transition treatment supersedes the old no-SFX convention; music remains absent. Shutters close/open within the existing lead/tail gaps, with a stronger chapter accent, without lengthening scenes, altering speech timing or hiding spoken content. The 0.8s source stinger runs from 12 frames before to 12 frames after the boundary at 30fps, ending when the next audio window starts. Use the configured quiet gains (scene 0.12, chapter 0.2), no loud continuous effects, no film/game samples and no repeated flashes. The source asset is reproducible with `scripts/generate-mechanical-transition.py`; reuse it instead of generating new sounds for every episode. Keep transition settings separate from narrator settings so they do not invalidate TTS caches.


- Within a scene, establish → track request → show operation → reveal outcome. Progressively reveal the diagram; make a reaction follow arrival rather than anticipate it. For voiced episodes align changes to narration; allow reading time in silent scenes.
- `Packet` retains an arbitrary stable identity and receives its outcome from the episode. Only the episode owns routes, identities, labels, timings and decisions. `Connector` supplies directional arrows; `FocusSweep` and `OutcomeBadge` provide local emphasis and feedback.
- A sweep highlights an operation. Do not turn it into a countdown, attacker scanner or a competing focal point. Keep it short and localized.
- Use a brief staggered assembly/settle before traffic starts, with labels and ports fixed. `IsoNode.assembly` controls the artwork only. Trace connector introduction in workflow order; preserve the viewpoint thereafter.
- [activity.ts](../src/style2/activity.ts) owns typed, frame-driven transition behavior. Episodes supply arrival/process/decision frames, not loops or bespoke transition math. Pass `activityAt` into `IsoNode.state` and `receiveAt` into the affected `NodePort.receive`.

| State | Shared treatment |
| --- | --- |
| Idle | Full material and depth, low emphasis, neutral route; no idle loop. |
| Receiving | Input-port reaction and one short light pulse traveling inward. |
| Processing | Plates engage; a controlled highlight crosses the working detail once; local brightness increases. |
| Resolved | Processing light and motion settle; attention transfers to the outgoing request or receiver. |
| Rejected | The relevant input port terminates visibly with a bar and octagonal cross; packet and readable outcome stay nearby. |

- `NodeActivity` controls the optional clipped send-screen sweep. `NodePort.outcome` handles individual rejected inputs when a node processes mixed outcomes; a rejected node state marks its input automatically. Receiving or resolving is not a confirmed booking.
- `RoutePulse` supplies a short **leading** highlight on the packet's actual polyline. `PacketTrail` and `routeSegment` preserve bends behind it. `Connector.activeProgress` with `activeOutcome` traces an allowed route in sync with the packet. Stop all travel and transient cues during the final hold; avoid full-scene glow and competing active nodes.
- Drive every animated prop from the Remotion frame. [motion.ts](../src/style2/motion.ts) contains pure reveal/easing and distance-based route helpers; [timeline.ts](../src/timeline.ts) owns the prototype's timing. Reverse scrubbing must restore exactly the same state.
- `ComparisonPanel` accepts symbolic marks, decisions and descriptions from the episode. Show received/expected evidence before the corresponding packet outcome changes its movement; fade or collapse the panel during resolution.
- Keep final text to information the diagram cannot already convey. The reference scene retains only the distinction between a verified signature and a confirmed booking; packet positions, the green route, and the physical rejection marker carry the outcomes.

## Reference lineage and validation

Concept A supplies the primary navy/isometric look; B supplies local emphasis; C supplies ports, routing, ownership boundaries and blocked outcomes. The original local PNGs are references, never flattened scene backgrounds. ByteByteGo informs clear diagram explanation and progressive reveal; QuickFlow owns the visual identity. Exclude the references' unrelated checkout/Redis/TTL/locking content.

Run `npm run check` once for TypeScript and active-episode tests. With Studio running, scope live checks to the active composition and affected cue range. For narrated videos keep playback unmuted. Programmatic DOM/geometry and audio-signal checks do not establish visual quality or subjective listening quality; report that limit accurately.

The active webhook video clips its sweep away from the group title/node label, anchors rejection to B's terminal with a border gutter, removes duplicated route wording, and fits the PMS base and title within its group. The earlier 450-frame prototype is retired, not an alternate active deliverable.

The 1,800-frame pilot uses four named scene files under [pilot/scenes](../src/pilot/scenes): Context (0–12s), Incoming routes (12–27s), Signature check (27–45s), Outcomes (45–60s). It shares materials, packet IDs, node geometry, routes, activity states and comparison marks. A remains spatially continuous across the first cut; the same verifier and queued A/B anchors morph into/out of the mechanism close-up. Scene-local files own copy, regions and choreography. Narration is added to this same ID; source emission, entry-port arrivals, match/mismatch, movement and the rejection marker follow actual word metadata. The final scene has no comparison panel and never confirms a booking.

[Style2MotionLab](../src/style2-lab.tsx) is the independent 360-frame Source → Router → parallel Service A/B preview. [lab-model.ts](../src/lab-model.ts) owns its distinct topology and event frames. Three compact nodes, one hero, and nested platform/worker boundaries exercise density and grouping. Attention passes through router, A, B and outcomes. A completes; B rejects by default (`reject: false` enables its continuing path). Glow and object outlines default off; color remains on. Both previews support `grayscale` for non-hue inspection.

Scope live checks to the affected active-video scene or time range: port attachment, route visibility, focus transfer, label clearance, deterministic seeks and spoken cues as applicable. The independent engine lab is checked only when a shared change affects it; it is not a webhook QA variant. These checks establish implementation behavior, not aesthetic approval; direct visual-quality inspection must be reported separately.

Run `npm run check` for TypeScript and active qf2 readiness tests. With Studio on port 3000, `node scripts/production-preview-check.mjs` checks representative qf2 cue moments and live narration/captions without media export. `scripts/preview-check.mjs` forwards to the same active target. Retired prototype scripts and historical evidence are not current production check instructions. Results belong in the assigned episode's handoff; programmatic playback checks do not imply direct listening or owner visual approval.

**Never auto render.** Source work, checks and Studio preview do not authorize any media export. Follow the permanent rule in root [AGENTS.md](../AGENTS.md).
