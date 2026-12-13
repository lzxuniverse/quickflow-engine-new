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

Keep narration subtitles out of the production picture and the default Studio preview. Do not mount a narration subtitle overlay in the production composition. Preserve intentional headings, node labels, diagram annotations, code snippets and takeaway cards; they are graphic content, not narration subtitles.

Use the final narration text and measured word timings, not outline estimates. Reuse [scripts/captions.py](../scripts/captions.py) for phrase grouping and standalone SRT serialization; it has no episode dependencies and never invokes a renderer. Deliver `<composition-id>.en.srt`, record its exact path in the episode handoff, and verify full spoken-text coverage, readable phrase breaks, ordered non-overlapping cues and bounds within the final timeline. Spot-check technical terms and timing near the beginning, middle and end. An SRT text delivery never authorizes composition export or an upload.

## Production readiness checklist

This is the authoritative long-form duration policy for both AG (Antigravity) and CX (CodeX).

- [ ] Prepare the Chapter Outline, Script and final-timeline publication handoff using [QuickFlow Episode Format](EPISODE_FORMAT.md), including its conditional implementation segment when applicable.
- [ ] Deliver and verify the separate English SRT under the [caption policy](#separate-english-caption-delivery); confirm the default production preview has no narration subtitle overlay while intentional graphic text remains.

- [ ] Classify the deliverable: every official QuickFlow long-form episode intended for YouTube publication must have a final composition timeline of at least **10:00 (600 seconds)**. Studio-only prototypes, pilots, labs and short previews are exempt. Preserve `QuickFlowWorkflowPilot60` at 1,800 frames / 30 fps (60 seconds).
- [ ] Plan for the minimum during scripting and storyboarding. There is no fixed upper limit: extend beyond ten minutes whenever the workflow, mechanism or outcome needs more explanation.
- [ ] At production readiness, inspect the active composition's actual final `durationInFrames` and `fps`, including any resolved metadata overrides. Evaluate `durationInFrames / fps >= 600` without rounding: exactly 10:00 passes; any shorter official final production timeline fails readiness. At 30 fps the minimum is 18,000 frames. No general production-duration validator currently exists; this is a readiness checklist check, not a new validation framework.
- [ ] If the completed timeline is short, add substantive explanation or a useful example. Do not pad with blank frames, repeated material, slowed voiceover or an extended outro.
- [ ] Keep one active composition with a stable ID per video; make required duration changes in place. This policy does not authorize rewriting existing videos or rendering/exporting compositions.

QuickFlow sets its internal floor at 10:00 to stay above YouTube's current 8:00 mid-roll eligibility threshold for monetized videos. Final duration alone does not guarantee ad delivery. Source: [YouTube Help - Manage mid-roll ad breaks in long videos](https://support.google.com/youtube/answer/6175006?hl=en), verified 2026-12-12.

## Placement contract

- Use [layout.ts](../src/style2/layout.ts), not independent canvas positions, for ownership and spacing. `nodeArtworkBounds` includes the full isometric base and a conservative cast-shadow envelope. `IsoNode` places its title below those bounds with `nodeLabelAnchor`; adjust using `labelOffset`. `labelPosition` remains for legacy lab compatibility, not new scenes.
- Use `OutcomeBadge.anchor` plus an explicit `offset` for a packet or terminal-port outcome. `stopAnchor` identifies the rejection symbol below its input port. Keep external callouts in an annotation gutter, clear of the route and group border; they need not sit inside the owning group's fill. Use one primary label per outcome.
- Fit a group with `fitBoundary` over `labeledNodeBounds` for all visible members, including bases and shadows. Reserve 32px padding and a separate 56px title band. The group title follows the boundary at a safe inset, never an unrelated coordinate. Deliberate route crossings identify entry and exit ports.
- `sceneRegions` separates heading, diagram and optional explanation. Proportions are scene-owned: the pilot's incoming route layout uses almost the full height, while the signature scene puts a stacked comparison beside the mechanism. `SceneCanvas` shares heading typography and optional `diagnostics` bounds overlays. Keep the viewpoint isometric and stable while reflowing the 2D layout.
- Bound moving packets (64 × 48 plus status mark), port pulses and operation effects as well as static objects. `FocusSweep.clip` restricts the cue to `nodeArtworkBounds`; titles and node labels remain outside that envelope. In-node labels/artwork and deliberate port contact are intentional overlaps; unrelated text/objects/effects are not.
- Keep English short, explain plain-language roles before acronyms, and give each beat one message. Drop repeated route/outcome copy or footers instead of shrinking readable type. Pure `textBounds` estimates support layout; actual Studio SVG boxes remain the check for the known layouts.

## Identity and hierarchy

- Use the navy canvas, approved accent palette and existing Arial/Helvetica typography in [tokens.ts](../src/style2/tokens.ts). Use the magenta/violet/cyan gradient selectively for a short headline or brand emphasis. Horizontal, sentence-case labels take priority over display type.
- Reserve green/red for actual success/rejection. Always pair them with words, a distinct symbol or a clear route/stop position. `Outcome`, `outcomeColor`, `OutcomeMark` and `OutcomeBadge` implement this contract.
- Keep object identity separate from activity and semantic status. Episodes supply `NodeMaterial` to `IsoNode`; the engine supplies neutral `baseMaterial` only as a fallback. The blue terminal, amber verifier and violet stack live in [webhook/materials.ts](../src/webhook/materials.ts), not engine role-to-color defaults. Amber in this episode means processing, never success. The brand headline gradient stays selective.
- Preserve generous diagram space. One focal point per beat; quiet inactive elements. Comparison panels belong only to comparison beats and must leave the final diagram free to explain the result.

## Diagram and node geometry

- Screen-space connectors, arrowheads, port markers, labels and packet identities remain readable in a small preview. [routing.ts](../src/style2/routing.ts) derives `attachedRoute` endpoints from the **same port definitions** used by `IsoNode`. Connections run output → input, with manual orthogonal waypoints where needed. No general auto-layout is provided.
- `Connector` uses filled, receiving-end arrowheads set back from the port circle so the arrow remains visible. Quiet routes retain at least 0.68 opacity on navy. Current routes add a thicker semantic trace and a short traveling highlight. A blocked route trims to the relevant port's terminal bar and disables its arrow; the packet and rejection symbol stay nearby.
- Use one useful, short horizontal edge label per route. `EdgeLabel` defaults to the longest horizontal segment's midpoint, 48px above the route; use 60px below or select a segment when the layout needs it. Keep labels away from ports/branch points and leave room for packets and object faces. Do not substitute repeated route labels for arrow direction.
- Separate parallel service lanes generously (target at least 96px outside short port fan-outs). Explicit turns and independent arrival ports make branch ownership visible. The branch lab's two service lanes are 320px apart. Use only the routing capabilities the scene requires.
- Use editable SVG 2.5D artwork: one shared extrusion vector (60 right, 30 up), shallow faces, restrained highlights, consistent shading and grounded shadows. `IsoBlock` and `IsoNode` in [diagram.tsx](../src/diagram.tsx) implement client/monitor, verifier/shield and server/stack silhouettes.
- Build depth from **filled faces**, not outlines or glow: a light top, clearly colored front, and darker side that separates from navy. `NodeMaterial` supplies these planes plus inset, rim and lit colors. `IsoBlock` renders filled planes, a restrained specular rim and a soft under-base shadow; the silhouette must remain readable with outlines and glow disabled.
- Shared `light` tokens enforce upper-left illumination: restrained front-face gradient, a narrow filled bevel, down/right cast shadow, contact shadow at the base, and occlusion where parts meet. Use `IsoBlock.depth` for smaller raised details while preserving the angle. None of these depend on activity or glow.
- Give each role distinct construction: the terminal has a thick frame and recessed lit screen, the module separates input slots, comparison plates and an extruded output manifold, and the stack has filled layers with visible gaps and inter-layer shadows. Keep inactive objects solid and recognizable.
- Choose `IsoNode.treatment="hero"` for the few objects that carry the explanation; retain layered parts and working details. Choose `"compact"` for supporting services or context: the same angle, material, ports, shadows and state semantics, with simpler geometry and a smaller footprint. Compact names remain 32px; do not shrink labels along with the artwork. In the HMAC clip the three workflow roles are heroes; the branch lab makes the router a hero and the source/services compact.
- Use `attention` to quiet a previous focal node after its operation while keeping its filled identity readable. Activity can restore local contrast automatically; a bright identity material must not permanently dominate the next beat. Comparison labels belong to the comparison beat; one primary status label accompanies each final outcome.
- Maintain stable orientation. This prototype has no camera travel, perspective or parallax. Linear, branched, parallel and layered layouts may all use the same components; do not bake the webhook layout into shared artwork.
- Add a `SystemBoundary` only for meaningful ownership or processing, not around every object. Place its readable heading inside a reserved top band. Level 0 uses a subtle fill and solid border; level 1 uses an inset fill and dashed border. Nest using children when two services belong to a platform, with visible padding between borders. The HMAC boundary owns its verifier and booking-validation node; the lab nests Worker services inside QuickFlow platform.

## Motion and explanation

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
