# QuickFlow Visual DNA — Product Flow (Style 2 API)

**Current brand display typography authority:** [QuickFlow Canonical Typography v1.0](CANONICAL_HEADLINE.md) is the engine-wide SSoT, replacing the former generated vector/display implementations. Applicable display headlines use the package-backed shared component; approved static brand assets and readable body/subtitle/diagram/code typography remain preserved. Historical display updates below are superseded where they conflict.

QuickFlow Product Flow is the canonical production direction, delivered through the existing Style 2 scene API. `qf2` is the sole active production composition for webhook episode 2. The 60-second pilot remains on disk, unregistered and unchanged. The earlier `QuickFlowWebhookStyleTest` source remains as a retired artifact; it is not registered or a production-check target. Keep episode content separate from shared foundations.

## Current visual and motion direction: Product Flow

The FXDNZ [SaaS Promo reference](https://videohive.net/item/saas-promo-software-ai-product-showcase/65199861), owner screenshots and supplied preview inform polish, not QuickFlow content or branding. Build original system architecture, technical comparisons, data flow and takeaways. Never embed the reference, copy its product UI, use its music, or import its project assets. Keep the official LZX — QUICKFLOW wordmark, navy canvas, brand accents and existing narrator/subtitle workflow. Earlier glass/isometric examples remain lineage rather than a mandatory high-depth style.

- **Hierarchy:** SceneCanvas reserves separate brand, chapter-marker, headline and subtitle lanes with comfortable canvas margins. Display headlines/channel names use the shared CanonicalHeadline vector system, fit uniformly within the scene-specific region and include material/shadow extents. Do not force thumbnail-scale typography onto normal scenes or stretch lines independently. Body text and diagram/card labels remain readable Arial. The navy background receives one quiet corner light, never a competing animated background.
- **Panels and icons:** near-ink front-facing surfaces, thin edges, localized cyan/violet emphasis and at most a 2px/4px shallow backplate. The active step has the strongest edge; inactive type stays readable. Default nodes are recognizable shallow 2.5D objects with visible side faces, thickness or offset glass, not interchangeable flat icon tiles. Shared DimensionalObject provides terminal/reservation, antenna source, clock, stack/hotel and transparent verification-module silhouettes. Use hero emphasis selectively; a verification module uses front/back glass layers, a small internal verification symbol and physical input sockets rather than an oversized shield tile. Retain screen-facing names and compact packet/state badges. Use shared layered isometric foundations under the current owner override; no hanging label lines or continuous animated glow.
- **Flow:** shared attachedRoute/portPoint define connector endpoints from node ports. Idle paths remain quiet; the existing bounded cyan lead follows the same polyline as its message. Preserve a single message identity through focus changes. The route, ports, packets and labels move together in ContinuityView; never animate a view by independently relocating a connector end.
- **Motion:** observed source moments show staged title/panel reveals, short traveling path accents, and layered panels sliding into the next view. Our original implementation uses a bounded 0.6s settle, optional 0.12s stagger, 0.4s focus cue and 0.8s continuous view move; these are QuickFlow timings, not measured claims about the template. MotionGroup/useEntrance inherit SceneCanvas's frame/fps/entranceAt clock. Episodes supply meaningful cue origins/order and activity schedules. Every seek computes the same frame state; no idle loops, random effects, springs or narration retiming.
- **Scene families:** normal SceneCanvas kinds opening/architecture/evidence/results share the same identity and hierarchy. OpeningEmphasis supports a focused technical premise; existing IsoNode/Connector/Packet explain architecture; EvidenceLayout/RaisedCard/ComparisonPanel support front-facing technical detail; ResultCard/TakeawayLayout show conclusions without inventing metrics. Scene content remains caller data. Keep card density readable; split long explanations across existing story beats instead of shrinking type.
- **Transitions:** SceneTransition supplies a short ink dissolve/slide rather than oversized shutters. MechanicalTransition remains a compatible export for existing boundaries. ContinuityView is the preferred overview-to-detail move inside a continuous scene; it preserves a single diagram tree. Keep all existing speech lead/tail windows.
- **Audio:** supplied preview playback and its 48kHz stereo AAC stream were decoded, but sound character and event-to-sound relationships were not verified by listening. Do not claim a matching sound design. SceneCanvas now plays supplied soundCues through CueAudio by default. Travel, arrival, verified and rejected cues map to original procedural QuickFlow source assets in config/events.json. Travel duration follows the route cue window; gains remain quiet under narration. soundEnabled=false is the explicit mute override. An explicitly enabled transition cue can reuse the repository's original mechanical-transition.wav. If speechGaps are supplied, cue playback must fit those windows; without a gap restriction, quiet event gains apply under narration. Custom assets should declare their durationSeconds explicitly. Do not schedule the same boundary with both CueAudio and TransitionSound. The fixed English narrator, no-music convention, caption sidecars, INPUT.zip acceptance and composition registration are unchanged.

Normal production entry: `src/style2/index.ts`. Existing direct imports inherit the same defaults; AG and CX do not copy theme CSS into episodes. SceneCanvas automatically supplies timing and appearance; callers may set kind, fps and entranceAt but do not need to supply a theme. The existing QuickFlowDefaults engine composition demonstrates architecture/continuous focus, evidence and takeaways. Shared consumers inherit shared engine defaults while episode-specific visual styling or choreography remains in the episode directory.

## Chapter activation and repeated direction — latest owner override, 17 December 2026

At each chapter start, all diagram actors, lines, labels, badges and evidence begin inactive. Measured narration/workflow cues **latch** the relevant details active until that chapter ends; introducing the next actor never deactivates the previous one. Scene cuts inside the chapter do not reset activation. Reconstruct activation from chapter events for every frame, including reverse seeks; do not store playback history in mutable React state. `latchedIdsAt` is the shared primitive and qf3's `chapterPlaybackAt` applies actor/route/detail events from the measured timeline. Shared nodes default to zero attention. qf3 keeps already introduced details lit when they reappear in a later scene of the chapter.

Once a directional flow is introduced, replay its packet path continuously (qf3: 120-frame travel, with a short invisible reposition gap and endpoint fades). The latest narrated direction wins on a shared conduit; a response switches the replay to the return direction. Chapter boundaries clear these replays. `directionReplayAt` and the scene's shared route geometry make replay deterministic; older `replayProgressAt` remains a compatibility helper. These repeated markers illustrate direction; they must not trigger repeated requests, writes, state transitions, voiceover or SFX. Keep arrival/decision visuals synchronized with the selected first-flight duration; repeat only the directional marker, never the operation. This explicit directional replay supersedes older blanket non-looping language; it does not authorize unrelated decorative idle loops. Blocked/error paths remain marked as failures.

Reserve at least the shared 72px baseline gap between a platform and its name, including real glyph/shadow bounds. Keep generous actor spacing and frame only the relevant group so packet movement stays legible. qf3 increases its source route lengths again while preserving side-midpoint attachment, camera fitting and safe footer bounds.

## Route motion and scene continuity — browser-debugged owner correction

Use one centerline for connector, packet and leading light. `roundedRoute` samples intentional corners and removes degenerate segments; qf3 derives each reverse route by reversing the exact same sampled points. Align the main processing backbone to one port baseline; do not add tiny vertical jogs just because platform widths differ. `portPoint` rounds world coordinates to a 0.001-unit precision to avoid floating-point pseudo-turns while preserving the same physical side anchors. Keep real dependency branches explicit rather than flattening technically meaningful topology.

`routeHeadingAt` derives the message chevron angle from actual travel tangent; labels stay upright. Never use a fixed right-arrow text glyph for reverse traffic. The shared `Packet` supports `heading` and `showLabel`; generic flow markers need no extra ID badge. qf3 travel now lasts 120 frames (4s), followed by an 18-frame invisible reposition gap with 10-frame endpoint fades. `directionReplayAt` keeps the visible pass linear in arc length; no visible end-to-start teleport. Coalesce repeated cues in the same direction without resetting their start; only a genuine direction change starts a new pass. Receive visuals and one-shot travel audio use the selected first-flight window; replay itself stays silent and never repeats backend work.

Related qf3 scenes use `diagramForMoment` to reposition the same actors over 48 frames, recomputing ports, routes and labels from the same pose. `DiagramViewport.previousContent` moves the camera between the corresponding group bounds over the same interval and clips the diagram to its reserved lane. Fade actors and their connections together; preserve stable actor names. `SceneCanvas.headingAt` lets a chapter introduce its heading once without restarting the heading animation at every short scene. Within a chapter, qf3 no longer overlays an ink wipe or plays a mechanical chapter stinger at each scene boundary. Real chapter and closing boundaries retain their transitions. Short chapter-opening bridge copy ties discovery, call, result and failure handling to the same Room 402 example; measured narration and subtitle timing stay unchanged for this presentation revision.

### Comfort and preview performance — targeted Studio follow-up

A chapter-latched detail should ease from inactive to active over 12 frames, then remain active. Shared `activationAmountAt` supplies this deterministic ramp for block opacity/glow, route emphasis, ownership/badge labels and evidence cards; do not replace the latch with a moving single-actor spotlight. Endpoint replay fades use a smooth easing curve so the hidden reposition does not look like a blink.

Keep static actor artwork, platform faces, SVG/font definitions, scene chrome and planned audio trees reusable between frames. Appearance context values must stay stable when options do not change. Cache immutable episode scene geometry and framing; once a pose is settled, reuse it instead of rebuilding the routes on every packet frame. Only actual motion, emphasis and timing consumers should update. Preserve Studio timeline tracks, controls, caption defaults and all rendering semantics; do not hide features or change narration speed to improve a performance measurement. Preview measurements depend on the browser and machine; report observed rates and occasional dropped frames instead of claiming universal perfect smoothness. This guidance creates no new mandatory benchmark or review gate.

## Adaptive diagram topology

**Choose layout for what the audience needs to understand. Architecture determines topology; narration determines focus; causality determines motion; audience comprehension determines complexity.** Spatial arrangement must explain a real relationship, sequence, dependency, responsibility or system behavior. Keep a consistent visual identity while adapting composition to each scene or narrative beat. Animate architecture to reveal how and why it works, not merely its structure.

**Focused explanatory scenes (owner correction, 20 December 2026):** Select actors that explain the current beat. Omit a participant that would otherwise remain an unexplained isolated block; do not invent a connector or execution to make the picture look complete. An intentionally disconnected actor may remain when its lack of access/connection is itself being explained with a meaningful cue. A snapshot-versus-reservation explanation should focus on the checked data dependency and the possibility of a later change, without depicting an unexecuted reservation. Derive framing and connector endpoints from the selected actors through the existing shared layout; preserve related-scene continuity and narration timing. QF3 CH04.S06 uses only MCP Server and Booking System, retaining its existing evidence panel and backend conduit.

Choose the simplest accurate topology by asking whether the beat teaches processing order, component relationships, centralized coordination, parallel execution, layers, decentralized behavior or feedback. Never invent a central coordinator, stage, dependency or connection for symmetry. Neither a left-to-right pipeline nor a radial arrangement is a universal template.

| Topology | Explanatory purpose | Composition convention |
| --- | --- | --- |
| Linear flow | Request/response lifecycle, sequence, pipeline, end-to-end workflow | Prefer left to right for sequential mechanisms; make start, next step and end explicit. |
| Hub & spoke | Genuine central orchestration, agent capabilities, gateway, broker, control plane or shared service | Put the actual coordinator at the center; highlight only the narrated connections. |
| Fan-out / fan-in | Parallel workers, distributed tasks or result collection | Separate distribution, independent execution and collection; show aggregation only if the mechanism has it. |
| Layered stack | Protocols, application/OS layers, virtualization or abstraction | Separate responsibilities into horizontal or vertical layers; use reveal, highlighting or an exploded view only when explanatory. |
| Distributed mesh | Peers, consensus, gossip, decentralized communication or replication | Preserve peer relationships without fabricating a center; reveal only edges relevant to the beat. |
| Circular loop | Agent reasoning, reconciliation, feedback, iterative optimization or repeated evaluation | Show loop direction, state changes, repetition conditions and the exit. |
| Hybrid | Complex distributed, enterprise, AI or cloud architectures involving several mechanisms | Keep a dominant left-to-right processing backbone with subordinate coordinators, workers or grouped subsystems; prefer this when one topology cannot explain the mechanism accurately. |

### Progressive disclosure and motion

Where useful, establish a simple mental model, introduce essential actors, animate the causal path, then reveal supporting dependencies, parallel work, internals or failure paths. Reassemble the overview only when it reinforces understanding. This is an adaptive approach, not a required chapter sequence or production stage. Keep one primary explanatory focus per beat; quiet inactive actors and connections without falsifying the architecture. Prioritize packet direction, request/response propagation, activation, state changes, task distribution, actual aggregation, decision gates, failure isolation and recovery/rerouting. Avoid unrelated simultaneous animations, decorative particles, excess camera movement and unnecessary HUD elements. Reserve readable labels, clear arrows, balanced spacing and mobile-friendly scale.

Different beats may use different topologies. Preserve actor IDs, labels, semantic colors and recognizable artwork. Prefer meaningful repositioning with connectors recomputed from the moving ports; keep the focal actor recognizable. Use a simple cut or existing transition when morphing makes the mechanism harder to follow. `ContinuityView` moves/scales an entire diagram tree; it does **not** independently morph actor positions. For an actual topology morph, derive node positions, labels, ports, connector waypoints and packet tracks from the same deterministic frame pose before drawing them; otherwise use a cut. Never animate a connector endpoint separately from its actor or invent timings.

### Existing implementation and package compatibility

Topology and visual mode are separate choices. Preserve **A — IsoPlinth**, **B — HeroRingHUD**, **C — TierLane / MetadataPanel**, and the existing `END_SCREEN` contract. These are existing visual-intent names, not new runtime component names or topology enums. Implement through the current Style 2 API and current owner-approved palette, semantic colors, glass/metal lighting and readable typography. Do not reinstate superseded gradient/block lettering or legacy fixed mode ratios.

Use canonical chapter JSON fields `layout`, `actors`, `initialState`, `motionCues`, `camera`, `transition` and `preferredComponents` to carry the scene's explanatory purpose, grouping, topology, direction, disclosure and continuity. No new required fields, visual-mode values, production stages or QA gates. Preserve explicit creative intent, technical relationships and causal outcomes; engineering may adapt geometry and implementation. Reuse `SceneCanvas`/`sceneRegions`, `IsoNode`, `SystemBoundary`, `attachedRoute`/`portPoint`, `Connector`, `Packet`/`RoutePulse`, `MotionGroup`, `ContinuityView` and `SceneTransition`. Existing manual placements and orthogonal/projected waypoints support these arrangements; there is no automatic topology selector or general layout solver. Extend shared capabilities only for a concrete implementation gap, without speculative frameworks or duplicated episode components.

### Focus framing, anchors, travel and footer safety — owner correction

`DiagramViewport` / `fitDiagramView` frame the entire relevant group in a reserved diagram lane, including node artwork, labels, ownership bounds, badges and route annotations. Center the group and fit it at a readable scale; reveal the complete architecture only for an overview. Fit geometry per scene and use the bounded previous-to-next view move described above; actor, edge, packet and annotation transforms stay together, while headings, evidence cards and progress stay in screen space. If a tall layout forces the actor group to become tiny, adapt its geometry to a wide responsibility group rather than merely centering the tiny stack.

`platformSideAnchor` is the single source of truth for sidewall midpoint ports on `IsoPlatform`; source and target must use the appropriate facing sides. `attachedElbowRoute` constructs a direct or single-lane orthogonal route between those real ports. Reserve visible travel space for packets rather than connecting nearly touching nodes. qf3 uses at least 180 source units of travel per route, generous actor gaps and the same measured 48-frame travel cue; camera fitting is verified in representative scenes. Do not lengthen connectors by inventing stages or crossing labels. Derive edge text and badges from the route or owning actor rather than fixed screen coordinates. Absence of a direct connection uses a broken relation with an explicit cross, not a route implying executable flow.

Shared `IsoNode` activity affects the complete block, icon and name: inactive context is dim but visible, the narrated actor or moving packet endpoints are lit, and active connectors have stronger cyan strokes. qf3 latches attention from all measured cue participants and packet endpoints introduced so far in the current chapter; it does not fall back to a pre-lit scene hero. Do not run unrelated idle pulses. `raisedCardMetrics` provides the same wrapping and height calculation as `RaisedCard`; fit complete evidence content into its reserved lane without covering the progress band. qf3 evidence begins at y=810 and ends by y=970, leaving at least 25px before the y=995 progress panel. Choose body sizes 26/24/22 with adequate line spacing; never clip text or hide content to pass a bounds check.

### Scene implementation contract

For scenes with different explanatory layouts, resolve one deterministic geometry object before drawing the scene: actor positions/sizes/ports, meaningful ownership bounds and route points must describe the same pose. Both connectors and packet tracks consume those resolved routes; global default routes must not survive on packets after actors move. A pure episode-owned selector may choose explicit manual layouts by scene purpose; the shared engine supplies rendering, routing, labels, activity and transitions. Preserve package fields and measured cue times. Do not move topic-specific placement into shared components or add a layout solver without a demonstrated need. Verify changed shared invariants and representative consumers proportionally; keep owner visual approval separate.

### Sequential readability and current qf3

qf3 now selects geometry per scene through `diagramForScene` in `src/qf3/model.ts`: the Guest → Model → Client → Server → Booking chain for measured request/response sequences; a focused wide Host responsibility group for CH01.S03, CH02.S04/S05 and CH03.S03 access explanations; and a primary MCP backbone with a subordinate backend dependency for CH01.S01/S04, CH04.S05 and CH06.S03 architecture overviews. Actor visibility follows the scene's active actors, required packet endpoints and explicitly introduced MCP/backend relationships. Unneeded actors are omitted rather than leaving all five in every scene. Related scene changes use implemented 48-frame actor/route/camera continuity; chapter boundaries keep the existing transitions. No fan-out, mesh, coordinator or feedback loop is fabricated to demonstrate all seven supported choices. Reusing a physical conduit for request and response is appropriate when the actual mechanism shares that connection; separate channels, real branches and feedback loops must remain distinct when technically meaningful. Do not apply the single-conduit convention to every architecture. Hide unused sockets, keep useful context quiet and retire transient packet overlays when their role ends. `IsoNode.showPorts` and `Connector.showArrow` provide that control without episode CSS. This mindset update does not itself authorize rebuilding existing scenes, rendering, a full audit or a new review loop.

## Isometric glass direction — owner override, 17 December 2026

Browser-reviewed implementation revision: use the shared `isoPoint`, `GlassBox` and `IsoPanel` primitives (`src/style2/isometric.tsx`) for coherent solid planes and upright module cards. Foundation scaling is uniform in both screen axes; never compress it independently to fit a shallow icon allocation. Episode layouts must reserve adequate island height. qf3's prior person silhouette, flat adapter bar, amber rack and purple database cylinder are replaced by a robot assembly, upright module cards, terminal with server cubes, and a glass data cage around a luminous central model core. Its story-specific routes remain port-derived and measured cues remain unchanged. `attachedRoute` supports explicit `geometry: 'projected'` for screen-projected diagonal links; the default remains orthogonal and direction/finite-coordinate validation still applies. Do not claim exact material or motion equivalence to a raster reference from passing technical tests. Owner-requested browser checks are authorized for this revision, without composition export.


The supplied 18:55 reference supersedes the earlier shallow/no-platform direction for new and active production scenes. Use a near-black navy canvas, blue glass/metal assemblies, layered isometric foundations with bevel rims and contact shadows, localized blue/cyan/violet or lime accent lighting, and thin routed light conduits. The reference establishes appearance; a still image does not specify motion timing or prove an exact animation match. Preserve the existing story, actor identities, topology and measured narration cues rather than copying the reference's seven-island layout into every scene.

`IsoPlatform` is the shared layered foundation used automatically by `IsoNode` for custom and default artwork. Its deck, sidewalls, inset rims and contact shadow fit within the existing artwork allocation; plain screen-facing labels and actual node ports remain separate. Secondary foundations remain compact; the hero gains focus orbits. Node artwork settles above the foundation; episode `IsoNode.artwork` must depict only the domain object itself without extra deck lines, stray base whiskers, or duplicate pedestal traces below the object, since `IsoPlatform` already provides the shared deck surface and accent lines. Whenever a packet/icon on a connection line arrives at a target block (`receive > 0`), `IsoPlatform` flashes its perimeter and sidewall rim lines to signal arrival at the target. Processing highlights consume the existing bounded activity value. `SceneCanvas` defaults to glow enabled, supplies a quiet static isometric floor grid, and keeps headings clear. `Connector` supplies a subtle conduit halo and `RoutePulse` illuminates only its existing traveling segment. No random motion, perpetual idle pulse or new timeline is introduced. Glow/outlines-off remain supported; filled surfaces retain their depth without bloom.

Registered semantic artwork must retain function-specific silhouettes, approved semantic colors and illuminated treatment. Reuse approved shape families across productions; never replace known responsibilities with generic tiles. Text continues to follow the separate owner typography override. Other earlier prescriptions for at-most-4px backplates, no foundations and glow off are superseded by this section; routing, captions, audio, ownership and NEVER AUTO RENDER rules remain in force.

## Production ownership and routine workflow

Follow the canonical [production ownership and handoff rules in AGENTS.md](../AGENTS.md#production-ownership-and-handoffs). Routine production uses one shared working directory (`E:\Media\quickflow-engine-new`), where `main` is the source of truth for the approved engine and Visual DNA and working branches belong to a video or task (`qf2` for webhook episode 2). AG (Antigravity) and CX (CodeX) may hand off a video to each other in that directory on the same branch, with only one agent editing the checkout at a time. An episode task may update both shared engine code and episode code; keep dependent changes together when they must ship together, and state in the handoff which shared behavior changed, which settings are episode-specific, and what remains to be done. Approved engine changes enter `main` through the normal review workflow, not automatically on episode handoff. Keep routine work local, verify the affected result, and stop when verified; broaden checks only for shared changes or required repository checks. Preserve the one-active-composition and never-auto-render rules below.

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

- Use [layout.ts](../src/style2/layout.ts) for shared spacing and ownership. `nodeArtworkBounds` reserves artwork/extrusion/shadows including the shared isometric foundation. `nodeLabelAnchor` places plain, 30px screen-facing names directly below their icon at a shared 72px baseline gap; no label plate or hanging leader. `labelSide: above`, `labelOffset` and legacy `labelPosition` remain explicit layout choices. Reserve all label bounds when moving them.
- Use `OutcomeBadge.anchor` plus an explicit `offset` for a packet or terminal-port outcome. `stopAnchor` identifies the rejection symbol below its input port. Keep external callouts in an annotation gutter, clear of the route and group border; they need not sit inside the owning group's fill. Use one primary label per outcome.
- Fit a group with `fitBoundary` over `labeledNodeBounds` for visible members and transient states. Reserve 32px padding and a separate 56px title band; default boundaries have an 0.08 fill, a subdued 1.25px border and a quiet title. Meaningful groups, not individual decorations, own the boundary.
- `sceneRegions` separates heading, diagram and optional explanation. Proportions are scene-owned: the pilot's incoming route layout uses almost the full height, while the signature scene puts a stacked comparison beside the mechanism. `SceneCanvas` shares heading typography and optional `diagnostics` bounds overlays. Keep the viewpoint isometric and stable while reflowing the 2D layout.
- Bound the moving envelope (44px wide, 32px high) and its attached compact ID badge (64px total vertical footprint), optional status mark and transient port cues. Long IDs widen their badge. `FocusSweep.clip` restricts operation effects to artwork; titles and names stay clear. Intentional port contact is not unrelated overlap.
- Keep English short, explain plain-language roles before acronyms, and give each beat one message. Drop repeated route/outcome copy or footers instead of shrinking readable type. Pure `textBounds` estimates support layout; actual Studio SVG boxes remain the check for the known layouts.

## Readable ownership, cards and footer

- Node names are plain, screen-facing text directly below their icons. Enclosed badges are reserved for packet identities, states and short technical callouts. Outcomes retain an explicit owner/anchor/offset but do not add hanging leaders by default. Fit labels and states with their owning content, keeping route and title gutters clear.
- Packet identity stays attached to the envelope, using a compact ID badge; episodes establish what that ID means (for example Webhook A/B) in their content. `Packet.label` retains the full semantic name in accessible metadata. Outside transport scenes, keep identity in the owning evidence/card header rather than duplicating a parked packet.
- Packets stay centered on their actual transport polyline and stop with their envelope nose at the visible input. An episode may supply an explicit internal transfer path to preserve continuity through processing; keep exactly one instance per message. Never hide or duplicate a packet merely because it approaches a node. Inactive routes remain visible.
- Use shared `RaisedCard` for front-facing dark glass information cards: white/light text, wrapping, restrained accent edges and a 2px/4px shallow backplate. The `active` prop emphasizes the current step through the existing episode cues; idle cards remain readable without competing equally. `CompletePrompt` inherits this treatment. No white card face is the default.
- For new 1920x1080 scenes reserve the heading to approximately y=280 (allow more for a wrapped title), main content around y=330..960, and a separate footer y=995..1080. Legacy episodes may retain their explicit existing region overrides. `ChapterProgress` owns the fixed footer lane with the bar at y=1040. Do not place a scene-local progress line inside the diagram. Distribute the main nodes/cards over the content area; leave deliberate breathing room without pushing everything into the upper third.
- Keep the navy background and approved brand colors. Stronger glass depth and illumination belong to the focal node; secondary nodes use compact isometric assemblies and layered foundations. Filled faces, readable type and quiet edges provide separation without permanent glow.
- Real-world examples follow the [Real-world Visual Anchor System](#real-world-visual-anchor-system): contextual local official product marks immediately below actor labels. Legacy `PlatformExamples` chips remain source-compatible but are not the new authoring path; no decorative containers or invented monograms for brand logos.
- `CompletePrompt` shows each complete implementation prompt inside **one single full-width `RaisedCard`** (never split one prompt across multiple cards), with room to pause/screenshot. When `variants` are provided for 3–5 popular programming languages (`HOT_PROMPT_LANGUAGES`), `CompletePrompt` displays a language tab bar and cycles cleanly through each language's full single-card prompt. Its source must match the complete prompts in the description. Do not replace the prompt with a goal card and a direction to leave the video. No screenshot capture or composition export is part of implementation verification.

## Approved reference implementation (14 December 2026)

The earlier owner-approved “Two plausible messages enter the hotel system” reference establishes the hotel episode identity; the current Product Flow section above defines future engine polish. Never embed the reference as a backdrop. `SceneCanvas` supplies the navy canvas, official LZX — QUICKFLOW wordmark, a compact left-aligned headline with a separate top-right chapter marker. `ChapterProgress` supplies compact chapter markers. These shared defaults apply to both AG and CX through the normal production components.

`IsoNode` defaults to compact treatment, plain node names and the shared isometric foundation without label leaders. Use `treatment="hero"` for the focal object and frame-driven activity for focus transfer. Reuse registered functional shape families through existing `actorKey` under the mandatory [Semantic Actor Shape System](#semantic-actor-shape-system). Episode content and vendor assets remain local. The engine owns normalized artwork sizing, focus, ports, transitions and labels.

In qf2, two outside sender lanes meet separate amber verifier inputs; checks and PMS stay inside the hotel boundary. Cyan identifies transport, amber identifies authentication, violet identifies the PMS, and green only follows signature success. A signature pass never means a confirmed booking. Preserve the current script, narration, cues and sidecars.

## Standard new-video entry point

Import `SceneCanvas`, `IsoNode`, `Connector`, `Packet`, `RoutePulse` and `RaisedCard` from [src/style2/index.ts](../src/style2/index.ts). This is the normal shared scene API; it re-exports the existing production primitives without episode imports or a required theme override. The same defaults are active for direct legacy imports from `diagram.tsx` / `style2/presentation.tsx`, so AG and CX inherit them through either path.

The independent [DefaultsExample](../src/style2/DefaultsExample.tsx), registered as `Engine-labs / QuickFlowDefaults` in the standard `src/index.tsx` Studio entry, demonstrates normal source/service icon panels with no theme override, one explicit hero, attached routes, a compact packet, a subdued ownership boundary, a continuous focus move and dark evidence/takeaway cards. It imports only the shared scene API and Remotion. It is an engine example, not a second qf2 composition or production episode. `defaults.test.tsx` and `scripts/shared-defaults-preview-check.mjs` provide focused non-exporting contract/Studio evidence.

## Engine typography — scoped owner override, 17 December 2026

Latest owner request: **headlines and every text face in OutroThanks / QuickFlowIntro** share the supplied CONNECT CURSOR reference treatment: heavy angular QuickFlow Block, magenta → violet → blue → cyan gradient, lit bevel and dark depth. `EngineTypography` scopes this to `data-heading-line`, `data-layout="outro-thanks"`, `data-intro-channel` and `data-intro-slogan`, with a local font loading barrier. Explicit old depth copies stay hidden so depth is not doubled. The bundled face is reference-directed artwork, not a verified identification of the source font; do not claim pixel-identical typography.

Diagram names, status badges, chapter markers, subtitles and evidence-card text retain **Arial/Helvetica**, flat white/pale-blue faces and normal casing/spacing. Never spread the display material to all text. Keep body typography readable while shared parent activity lighting communicates state. `readable-widths.json` measures body text; `block-widths.json` measures uppercase display headlines. SceneCanvas wraps headlines with display metrics. Preserve the font license and derivative notice with the local display asset.

## Identity and hierarchy

- Use the navy canvas, approved accent palette and shared readable Arial/Helvetica typography in [tokens.ts](../src/style2/tokens.ts). Every visible video text face follows the flat, readable style defined in Engine typography above. Keep labels horizontal and preserve source string contents.
- Reserve green/red for actual success/rejection. Always pair them with words, a distinct symbol or a clear route/stop position. `Outcome`, `outcomeColor`, `OutcomeMark` and `OutcomeBadge` implement this contract.
- Keep object identity separate from activity and semantic status. Episodes supply `NodeMaterial` to `IsoNode`; the engine supplies neutral `baseMaterial` only as a fallback. The blue terminal, amber verifier and violet stack live in [webhook/materials.ts](../src/webhook/materials.ts), not engine role-to-color defaults. Amber in this episode means processing, never success. All video text follows the shared reference typography material.
- Preserve generous diagram space. One focal point per beat; quiet inactive elements. Comparison panels belong only to comparison beats and must leave the final diagram free to explain the result.

## Diagram and node geometry

- Screen-space connectors, port markers, labels and packet identities remain readable in a small preview. [routing.ts](../src/style2/routing.ts) derives `attachedRoute` endpoints from the **same port definitions** used by `IsoNode`. Connections run output → input, with manual orthogonal waypoints where needed. No general auto-layout is provided.
- `Connector` preserves the actual endpoint-to-port path. Connections default to arrow-free lines meeting the receiving port exactly; repeated moving packets convey direction. A blocked route retains that attachment; the episode/port supplies one stop marker. `activeProgress` may trace the current segment at 3px, while `RoutePulse` supplies a bounded cyan lead 16px ahead of the packet along the same polyline.
- Use one useful, short horizontal edge label per route. `EdgeLabel` defaults to the longest horizontal segment's midpoint, 48px above the route; use 60px below or select a segment when the layout needs it. Keep labels away from ports/branch points and leave room for packets and object faces. Do not substitute repeated route labels for visible packet travel.
- - Separate parallel service lanes generously (target at least 96px outside short port fan-outs). **Parallel packet-carrying horizontal lanes** must be separated by at least **72px** vertically so an upper-lane `Packet` and its attached ID badge (`+48px` below route centerline) never collide with a lower-lane connector. When two nodes are **stacked vertically**, route vertical connectors outside the centered `nodeLabelAnchor` text corridor (or set `labelSide="above"` on the upper node) so vertical lines never pass through node labels. Explicit turns and independent arrival ports make branch ownership visible. The branch lab's two service lanes are 320px apart. Use only the routing capabilities the scene requires.
- Use editable SVG 2.5D artwork: one shared extrusion vector (60 right, 30 up), shallow faces, restrained highlights, consistent shading and grounded shadows. `IsoBlock` and `IsoNode` in [diagram.tsx](../src/diagram.tsx) implement client/monitor, verifier/shield and server/stack silhouettes.
- Build depth from **filled faces**, not outlines or glow: a light top, clearly colored front, and darker side that separates from navy. `NodeMaterial` supplies these planes plus inset, rim and lit colors. `IsoBlock` renders filled planes, a restrained specular rim and a soft under-base shadow; the silhouette must remain readable with outlines and glow disabled.
- Shared `light` tokens enforce upper-left illumination: restrained front-face gradient, a narrow filled bevel, down/right cast shadow, contact shadow at the base, and occlusion where parts meet. Use `IsoBlock.depth` for smaller raised details while preserving the angle. None of these depend on activity or glow.
- Give each role distinct construction: the terminal has a thick frame and recessed lit screen, the module separates input slots, comparison plates and an extruded output manifold, and the stack has filled layers with visible gaps and inter-layer shadows. Keep inactive objects solid and recognizable.
- Compact is the default `IsoNode` treatment for secondary services and senders. Explicit `treatment="hero"` opts the current subject into stronger depth and lighting. Names stay 30px in both treatments. In qf2, HMAC is the hero; freshness, PMS and senders stay compact. Automatic receive/process activity can temporarily restore focus without changing node identity.
- Use chapter-latched `attention`: once introduced, a node stays active through the chapter, while not-yet-introduced context remains inactive. Activity can restore local contrast automatically; a bright identity material must not permanently dominate the next beat. Comparison labels belong to the comparison beat; one primary status label accompanies each final outcome.
- Maintain stable orientation. A cue-driven 2D ContinuityView may pan/zoom the complete diagram group for an overview-to-detail move; do not add arbitrary perspective spins, parallax or disconnected endpoint moves. Linear, branched, parallel and layered layouts use the same components without baking in webhook topology.
- Add a `SystemBoundary` only for meaningful ownership or processing, not around every object. Place its readable heading inside a reserved top band. Level 0 uses a subtle fill and solid border; level 1 uses an inset fill and dashed border. Nest using children when two services belong to a platform, with visible padding between borders. The HMAC boundary owns its verifier and booking-validation node; the lab nests Worker services inside QuickFlow platform.

## Motion and explanation

### Transition hierarchy — engine-wide owner rule, 17 December 2026

**Use transitions to mark explanatory boundaries, not every scene ID change.** This is the shared default for all official videos and both AG/CX, independent of topic, topology or visual mode. A scene is an implementation unit; a chapter is a narrative boundary. Transition presence must follow that distinction rather than arbitrary decoration.

| Boundary | Default visual behavior | Default transition sound |
| --- | --- | --- |
| New chapter, including closing chapters | A short shared `SceneTransition` / compatible `MechanicalTransition`, within the existing speech gap | The configured mechanical chapter stinger, quiet under narration and within the allowed speech gap |
| Related scenes or beats inside one chapter | Continue the same diagram and actor identities; reposition connected geometry and pan/zoom only when the explanation needs it | No chapter stinger or automatic scene-boundary SFX |
| Same chapter and nearly unchanged composition | Keep the shot stable; update the relevant state, packet, evidence or emphasis. A barely visible transition is expected here | No transition SFX |
| A genuinely different context inside a chapter, or a morph that would confuse the mechanism | Prefer a simple cut or restrained replacement; use an explicit authored transition only when it helps explain the context change | No automatic chapter stinger; respect any explicit owner/creative direction and normal audio limits |

Preserve actor IDs, recognizable artwork, labels, semantic colors, chapter-latched activation and ongoing packet direction across related scenes. Move ports, routes, labels, badges and packets from the same frame pose; never reset a running flow just to introduce a new scene. Camera and actor repositioning should settle coherently, without briefly rebuilding the entire screen. qf3's 48-frame move at 30fps (about 1.6s) is an existing implementation reference, not a fixed duration for every video; choose a bounded duration compatible with narration, reading time and topology. Keep chapter heading introduction separate from intra-chapter updates.

Use the current components: `DiagramViewport.previousContent` for group camera continuity, `ContinuityView` for a whole-tree view change, existing frame-based motion for actor repositioning, and `SceneCanvas.headingAt` when a chapter should introduce its heading only once. `SceneTransition` and `TransitionSound` are low-level renderers; they do not infer the narrative boundary automatically. In every episode integration, pass the same chapter-only boundary selection to visual transitions and transition audio (for example, `boundaries.filter(b => b.chapter)`). Do not attach either to every scene by default. Explicit context changes must be authored as such; do not guess from a file name or scene number.

Keep the original mechanical asset and gains from `config/transitions.json`; no music, new SFX pack, forced narration retiming or padding. The optional `CueAudio` event hook must not duplicate boundary sounds. No reference film/game/promo samples or mandatory new assets. This policy adds no production stage, QA gate, schema field or review loop. Apply it when building or revising videos; it does not itself trigger a batch rebuild, render or export of older episodes. qf3 already implements this distinction and remains the current consumer example.

- Within a scene, establish → track request → show operation → reveal outcome. Progressively reveal the diagram; make a reaction follow arrival rather than anticipate it. For voiced episodes align changes to narration; allow reading time in silent scenes.
- `Packet` retains an arbitrary stable identity and receives its outcome from the episode. Only the episode owns routes, identities, labels, timings and decisions. `Connector` defaults to arrow-free traffic; `FocusSweep` and `OutcomeBadge` provide local emphasis and feedback.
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

Run `npm run check` once for TypeScript and active-episode tests. With Studio running, scope live checks to the active composition and affected cue range. Whenever the owner explicitly asks to **check** or **review** a video (or a specific scene/section), AG and CX must **inspect the live composition in the Remotion Studio browser** (`http://localhost:3000/<id>`, starting `npm run dev` if needed) at the relevant frames/moments rather than relying only on code/JSON inspection. For narrated videos keep playback unmuted. Programmatic DOM/geometry and audio-signal checks do not establish subjective listening quality; report what was directly inspected in the Studio browser versus what remains unverified.

The active webhook video clips its sweep away from the group title/node label, anchors rejection to B's terminal with a border gutter, removes duplicated route wording, and fits the PMS base and title within its group. The earlier 450-frame prototype is retired, not an alternate active deliverable.

The 1,800-frame pilot uses four named scene files under [pilot/scenes](../src/pilot/scenes): Context (0–12s), Incoming routes (12–27s), Signature check (27–45s), Outcomes (45–60s). It shares materials, packet IDs, node geometry, routes, activity states and comparison marks. A remains spatially continuous across the first cut; the same verifier and queued A/B anchors morph into/out of the mechanism close-up. Scene-local files own copy, regions and choreography. Narration is added to this same ID; source emission, entry-port arrivals, match/mismatch, movement and the rejection marker follow actual word metadata. The final scene has no comparison panel and never confirms a booking.

[Style2MotionLab](../src/style2-lab.tsx) is the independent 360-frame Source → Router → parallel Service A/B preview. [lab-model.ts](../src/lab-model.ts) owns its distinct topology and event frames. Three compact nodes, one hero, and nested platform/worker boundaries exercise density and grouping. Attention passes through router, A, B and outcomes. A completes; B rejects by default (`reject: false` enables its continuing path). Glow and object outlines default off; color remains on. Both previews support `grayscale` for non-hue inspection.

Scope live checks to the affected active-video scene or time range: port attachment, route visibility, focus transfer, label clearance, deterministic seeks and spoken cues as applicable. The independent engine lab is checked only when a shared change affects it; it is not a webhook QA variant. These checks establish implementation behavior, not aesthetic approval; direct visual-quality inspection must be reported separately.

Run `npm run check` for TypeScript and active qf2 readiness tests. With Studio on port 3000, `node scripts/production-preview-check.mjs` checks representative qf2 cue moments and live narration/captions without media export. `scripts/preview-check.mjs` forwards to the same active target. Retired prototype scripts and historical evidence are not current production check instructions. Results belong in the assigned episode's handoff; programmatic playback checks do not imply direct listening or owner visual approval.

**Never auto render.** Source work, checks and Studio preview do not authorize any media export. Follow the permanent rule in root [AGENTS.md](../AGENTS.md).


## Connection audio defaults

A normal new scene supplies the same send/arrival frames to its packet motion and SceneCanvas.soundCues. Example: travel starts at send and uses durationSeconds=(arrival-send)/fps; arrival occurs at the input-port frame; verified/rejected sounds follow the actual decision. These cues play by default rather than requiring an enabled hook. Use config/events.json for reusable asset/gain defaults. The source WAVs are reproducible with scripts/generate-flow-sounds.py and contain no template samples or music. SceneCanvas keeps sound outside the SVG; CueAudio uses frame-scoped Sequence windows, source playback rate and short gain fades. No wall-clock trigger or render/export is involved. Existing episode narration, subtitle sidecars and cue data remain unchanged until explicitly migrated.


Connection sound target: the owner's clarified reference is the moving line-highlight passage in FXDNZ section 03 / AUTOMATE, rather than scene changes or destination notifications. The shared travel source now uses a single shaped air pulse with no sustained oscillator and no audio looping. Each cue follows one line-pass window; simultaneous travel cues share the gain budget to avoid seven parallel lines becoming seven times louder. The engine example isolates travel audio for audition, without arrival/verified pings. This is an original approximation; exact source timbre has not been verified by subjective listening.


## Hook correction acceptance - 2026-12-14

The rejected oversized headline/flat-icon treatment is superseded by the compact heading and recognizable shallow-object contracts above. The existing qf2 Hook is the acceptance consumer: inbound 00:05.000 (f150), verification 00:28.100 (f843). In the owner-requested single visual pass, both states were inspected directly at Remotion Studio Fit (912x513 canvas on a 1600x1000 viewport). The headline was one line with margins, the chapter marker was separated, the diagram occupied the main area, and distinct object silhouettes/glass thickness remained visible. A/B retained neutral styling before the decision; physical HMAC sockets, connected lanes and the single B rejection marker were visible. This specific owner-requested check does not authorize an automatic visual review loop or replace final owner approval.

Shared route defaults are 3px with 0.95 idle opacity and a brighter muted blue-gray material; active short highlights remain tied to packet motion. Do not recover visual contrast by making all nodes glow or enclosing every label. Webhook topology, HMAC/HOTEL/ROOM captions and real illustrative logos remain qf2-owned content; generic shapes, materials, sockets, headline layout and contrast belong to the engine.

### Active artwork and arrow-free traffic (owner update, 2026-12-18)

Connections default to no arrowheads. Direction is conveyed by the repeated moving message along the exact connector path. Shared Packet uses an editable glass data prism, without a rectangular chevron face; episode-owned message IDs and outcomes remain intact. qf3 uses this default.

Once introduced, chapter-latched actors keep their emphasis. Their artwork above the platform gently floats, tilts and breathes light on a slow frame-driven cycle; inactive artwork stays still. Use `IsoNode.activeSince` with the first chapter activation frame to preserve continuity across related shots. Shared `activeArtworkAt` bounds motion to 12px, 2 degrees and 5.5% scale with a smooth onset. Foundations, labels and connection ports remain fixed. This explicit active-artwork treatment supersedes older restrictions on decorative loops only for active objects; it never repeats operations or audio cues.


Owner readability update (2026-12-18): scene headlines now use clean Arial Bold, with the existing brand gradient but without bevel, outline or depth filtering. This supersedes the angular QuickFlow Block requirement for scene headlines; closing typography keeps its existing treatment. Active artwork has a more visible 4.8s cycle: up/down travel of 12px, rotation up to 2 degrees, scale from 1 to 1.055 and breathing glow. Scale and rotation pivot around the artwork center; platforms, labels and ports remain stable.


Label attachment correction (2026-12-18): node names align exactly with the platform center (no legacy +8px extrusion offset), at a 50px baseline gap below node height. Packet identity badges center on the packet axis, with an 8px gap below the prism and vertically centered text. When a caption identifies a moving packet, pass `Packet.caption`: caption, icon and identity badge share one translated group and center axis. qf3 attaches MCP to its client/server packet, replacing the detached route-midpoint label.


### Annotation ownership across the whole timeline

Every diagram annotation has one semantic owner and follows its current pose, not a saved coordinate from an earlier scene. Three attachment spaces are supported:
- Platform: node names use `nodeLabelAnchor`, centered below the stable foundation. They follow node repositioning/camera changes, without bouncing with artwork.
- Artwork: `artworkPoseAt` supplies both the SVG transform and the mathematical point mapping; `artworkAttachmentAt` uses that exact mapping for upright badges above floating/rotating/scaling artwork. qf3 booking status uses this through every chapter and backend variant.
- Packet: caption, identity and outcome mark live in the packet's translated group. They follow forward/reverse/repeated travel together.

Boundary labels/gates follow current boundary bounds; route-owned labels follow current route points. Keep annotation opacity/visibility and camera context with the owner, and reserve the full motion/annotation envelope when fitting. Never fix a drifting label with a timestamp-specific x/y adjustment. Shared NodeLabel also honors its explicit `anchor` prop. Current qf3 applies the contract across all scenes, including Guest question, node names, Host permission badge, backend status, unknown-link annotation and MCP packets. Static heading, footer and closing-layout copy remain owned by their layout regions.

SystemBoundary titles center at `x + width / 2` with `textAnchor="middle"`, following the current boundary width during scene changes. No fixed left-inset heading for diagram ownership groups.


### Historical typography reference (08:50; superseded by CanonicalHeadline)
Headline and closing display text now follow the supplied HOW LOCAL MCP WORKS reference: tall, heavy chamfered capitals, flat faces, magenta/violet through light blue to cyan, without stroke, bevel, extrusion or glow filters. QuickFlow Block is rebuilt with narrower proportions, open E/P/R counters and corrected M/W silhouettes; advance metrics are regenerated with the font. This supersedes both the Arial headline override and the earlier beveled display treatment. Small node names, badges, subtitles and explanatory copy retain readable Arial. Reference-directed typography is not a verified identification or exact reproduction of the reference font.


Owner correction, 2026-12-18: both headlines AND channel names (scene brand, end screen, intro) use the shared QuickFlow Reference face and brand gradient. The old QuickFlow Block approximation is superseded: Reference has triangular A, tall narrow O counters, distinct D, chamfered C, and proportionally wider M/W. Source font identity remains unverified; do not describe it as an exact font match. Small diagram annotations/body copy remain Arial. The generated reference font has its own filename/family to avoid retaining a cached old face.


### Historical typography override: readability (after 09:04; superseded for display headlines)
The owner rejected the custom polygonal display font as unreadable in five actual qf3 scenes. Headline, channel name and closing display text now use Arial Bold 700, flat off-white #F5F8FC, restrained 0.01em tracking, without gradient, bevel, outline, extrusion or custom replacement glyphs. This supersedes all prior QuickFlow Block/Reference display-font requirements. Scene heading wrapping uses the body/Arial advance table, matching the actual rendered face. Keep reference artwork as aesthetic context, not permission to sacrifice readable letterforms. Existing custom font assets remain preserved but are no longer loaded by EngineTypography.


### Teach message meaning, not only motion (2026-12-18)
Use shared `MechanismPanel` for readable, cue-driven semantic detail beside the focused diagram. It owns generic field layout, measured wrapping, reserved bounds and 14-frame value reveal; episode code supplies labels, values, cue frames and notes. Show definition → concrete arguments → invocation → backend evidence → result → answer, with stable IDs and inputs. Generic decorative packets alone cannot explain an exchange. Caption packets with concise semantic roles and keep long payloads in the adjacent panel.

Preserve owner-requested repeated direction motion, but label it as illustrative, not another execution. Do not let generic emphasis cues replace a known message ID or reverse a completed exchange without an actual authored reply. Counterexamples and alternative branches must be visibly distinguished from the main simulated dataset. Gate result values across every presentation (panel, status and footer) at the same narration cue. Compare negative business answers and execution failures as separate explicit states. Keep narration and measured timing when correct; synchronize the visual teaching to existing cues rather than extending the episode.


### Flexible badge and card templates (owner references, 2026-12-18)
Use the [shared template catalog](TEMPLATE_CATALOG.md) and its preserved owner reference sheets. Engine APIs expose six BadgeFrame families, four RaisedCard families and five MechanismPanel layouts. Select a small coherent family by semantic role—protocol, capability, procedure, payload, state or comparison—rather than applying one appearance to the whole episode or choosing randomly. The qf3 plan in src/qf3/template-plan.ts demonstrates authored selection by chapter/scene purpose. Keep readable typography, semantic colors, attachment ownership, cue reveal, measured wrapping and reserved regions. Percentages/charts/gauges require actual meaningful data; never fabricate statistics to decorate a conceptual video.


### Current canonical display typography
The owner's CanonicalHeadline task supersedes earlier display-font experiments. Use the [canonical vector system and integration guide](CANONICAL_HEADLINE.md): locally stored reference-reconstructed/extrapolated glyphs, official #D946EF → #7563FF → #22D3EE whole-line gradient, proportional glossy bevel/extrusion, measured one/two-line fit, unique SVG resources and optional deterministic entrances. Scene headline, channel, OpeningEmphasis, OutroThanks and QuickFlowIntro share the component. Preserve readable non-display annotations and badge/card templates. The original font is not established; no pixel-perfect reproduction claim is made.


CanonicalHeadline readability correction (2026-12-18): use the shared 180-unit tracking / 700-unit word-space defaults, reduced bevel/extrusion and opened counters from the canonical library. Normalize outline winding consistently before even-odd masks/clips. Preserve clear inter-glyph space after depth is applied; do not restore thumbnail-tight spacing at video viewing size. These readability values supersede the original estimated spacing/material strengths without changing the vector system or official gradient.


Latest scene-headline correction: all SceneCanvas kinds use the same shared 54px cap height in fixed fit mode, with a 1760×140 reserved header region and balanced wrapping. No per-title shrinking or opening/results size variation. Use shared 240-unit glyph tracking / 1000-unit word gaps and restrained material lighting. Wrapping must avoid accidental one-word lines such as HOW when a balanced phrase split fits; explicit author-provided lines remain available. CanonicalHeadline's generic hero shrink mode remains separate from normal scene typography. See CANONICAL_HEADLINE.md for the current contract.


## On-screen text density (ENGINE, owner update)
Use one primary teaching surface per moment: diagram plus a necessary data panel, or diagram plus one short takeaway. Do not stack subtitle paraphrases, context paragraphs, replay explanations and footer cards over the same idea. Narration carries explanation; screen text identifies actors, essential state and the data currently being discussed. Hide unrevealed panel rows rather than displaying dim paragraphs. Shared MechanismPanel supports `concise` to omit repeated eyebrow/note copy and reveal fields at their cues. Use a brief first-use qualifier where examples require it; do not repeat a long qualification on every scene. Direction replay is a visual convention, not repeated backend execution; explain it in production metadata or a brief first-use introduction when necessary, never a permanent footer sentence. This supersedes earlier requirements for a persistent replay disclaimer. Avoid decorative labels and redundant card rows; retain meaningful protocol values and failure distinctions.


Takeaway presentation: use shared `TakeawayCard` / `RaisedCard` with a readable title, one summary, padding, quiet background and complete border. A decorative dash beside loose text is not a badge or card template. Keep one takeaway visible, select the existing variant by teaching purpose, and keep its complete surface above the progress footer.


Audience chapter labels: `SceneCanvas.scene` is internal metadata only and must not automatically appear in the picture. Use optional `chapterLabel` for a meaningful audience-facing section name. Do not expose CH00/CH01, scene IDs, phase codes, or editorial labels such as Opening Hook. Omit the label when it adds no orientation beyond the headline. Chapter labels name the chapter topic consistently, using short topic phrases rather than numbered workflow steps. Reserve Step 1/2/3 for an explicitly introduced procedure inside a chapter, not chapter navigation. Keep Studio chapter labels and publication chapter names consistent; preserve original input packages and record episode title overrides outside them.


## Headline typography owner override — 2026-12-18
Reserve the special vector gradient CanonicalHeadline style exclusively for the channel name LZX — QUICKFLOW. Audience-facing headlines, opening statements, closing thanks, CTA and intro slogan use shared ReadableHeadline: Arial/Helvetica sans-serif, solid near-white, natural word spacing, no bevel/extrusion/gradient. Standard scene headlines retain a consistent 54px size and wrap within their reserved lane; do not vary size per chapter. This supersedes earlier requirements to apply canonical vector styling to every display heading. CanonicalHeadlineLab remains a typography development reference, not the production headline default.


Annotation restraint (owner correction): SystemBoundary titles default to plain, centered readable text inside the existing boundary; do not nest a miniature decorative title frame inside the enclosing frame. OutcomeBadge defaults to the quiet rounded glass surface with sufficient padding. State text should read as a complete badge, without dotted underlines, micro-tabs or corner ornaments competing with it. Other catalog variants remain opt-in for a meaningful role, not mandatory decoration of every label. qf3 uses the quiet state surface throughout.


Diagram legibility: do not squeeze a wide multi-actor topology into a narrow side column to accommodate a detail panel. Give the overview full content width and move its concise data companion below it (`MechanismStrip`), or author a focused shot of the relevant group. Preserve readable node names and packet identities; fit-to-bounds alone is not proof of readability. Keep summaries above the progress footer, without stacking additional cards.


Do not add a free-floating “Illustrative example” caption or equivalent generic production qualifier to the composition. Keep example provenance in narration/source metadata, or attach a brief qualifier to the relevant object only when it changes interpretation. This supersedes the earlier qf3 standalone Hook qualifier; do not remove meaningful state, input or outcome labels.


Headline punctuation: use one natural phrase without decorative sentence-breaking periods or a trailing full stop. Rewrite fragmented slogans rather than merely deleting punctuation. Preserve meaningful protocol punctuation inside identifiers/values; do not strip dots globally from technical content. This applies to future authored headlines and revisions.


Channel identity owner override: production channel names use `ChannelName`, displaying the exact owner-provided `public/images/channel-name.png` (source E:/Media/QL-Profile/cards/channel-name.png). Preserve the original pixels, alpha and aspect ratio; the component's SVG viewport excludes transparent margins only. No reconstructed font, extra blur, shadow or recoloring. Shared scene chrome, episode closing screen and QuickFlowIntro use this component. This supersedes the earlier vector channel-name requirement; ordinary headlines remain ReadableHeadline.


Corner channel identity uses a 250px width on the 1920×1080 canvas (`x=72` aligned with the scene title, `y=32`, `opacity=0.9`, automatic aspect-ratio height, scaled proportionally for other resolutions) and is vertically aligned with the right-side chapter label. Keep it static and subordinate to the headline, with no glow, shadow, background, border, or decorative effects. Hide corner branding on thumbnails; by default show it after 1.5 seconds from video start, including the opening hook, and retain it through main chapters and epilogue (compositions may hide it on transitions or full-screen hero visuals when it interferes). The opening headline is readable from frame zero without an entrance fade; later chapter headings retain their entrance animation. Omit a separate hook chapter label when the headline already provides orientation; never expose internal editorial labels. Dedicated branding layouts in End Screen, OutroThanks, and QuickFlowIntro remain independently sized.


Tool-definition semantics: present schema as parameter names, types, constraints and requiredness, not empty form slots. Qualify pre-execution status as “Availability not checked” (or the domain equivalent), not a bare Unknown attached to the backend. Identify tool-definition delivery in plain language; internal DEF/CONTEXT abbreviations are not MCP method names. Distinguish tool-specific parameter contracts from protocol-wide requirements.


Headline family refinement: ReadableHeadline uses locally bundled Inter Tight ExtraBold (800), near-white, gentle positive tracking0.01em and the existing consistent54px scene size. Body/annotations retain Arial. Load the original variable font before frame readiness; do not synthesize bold, stretch glyphs, add extrusion or return to gradient headlines. Source: Google Fonts ofl/intertight; SIL OFL license bundled beside the font. ChannelName remains the owner-supplied image. This supersedes the Arial-only headline default.


Headline color refinement: shared ReadableHeadline uses solid soft cyan #78DEEE to distinguish headings from near-white body text. Retain Inter Tight ExtraBold800, stable scene sizing and natural spacing. No gradient, glow or extrusion on headlines; channel artwork remains unchanged. This supersedes the previous near-white headline color.


Active artwork orbit: shared artworkPoseAt adds a slow8-second elliptical orbit and shallow yaw (12px lateral,5px depth,9degree shear,14% depth compression), alongside existing bob, scale and lighting. This creates visible turning of authored flat artwork without an unreadable upside-down/mirrored spin. Apply only after activation, preserve latched state, and keep platforms/ports/names fixed. Attached badges use the same pose mapping. No wall-clock/CSS animation or scene-specific transforms.


Owner correction — full360degree rotation: active artwork completes a vertical-axis turn every12seconds, including front, edge and reversed face, rather than shallow yaw/elliptical orbit. Shared frame-based pose projects the flat artwork through a cosine horizontal scale with a small depth shear. This is a turning2D artwork surface, not newly generated3D geometry. Platforms/ports/names stay fixed; attached annotations remain upright. This supersedes the preceding bounded-yaw/orbit rule.


360degree flat-artwork correction: preserve a visible edge surface at quarter turns. The shared pose exposes turnDepth (22% node width at edge-on) and a minimal3.5% source silhouette; IsoNode draws shared SVG-use depth slices behind episode artwork. Never let an active artwork collapse to a zero-width sheet. This is an SVG extrusion approximation, not a genuine3D model; domain-accurate side/back geometry requires episode-authored3D assets. Platform/labels remain stable.


Owner override — cancel artwork rotation: remove360degree turn, yaw, orbit and extrusion layers. Active icons use a smooth continuous uniform zoom1.00–1.12 over4.8seconds, with existing vertical bob and breathing light. Inactive artwork stays still. Platforms, routes and names remain fixed; badges use the exact uniform-scale pose. This supersedes all earlier rotation/volume instructions.


Active artwork zoom amplitude owner update: use a continuous70%–130% uniform-scale cycle (4.8seconds), smoothly entering from100% on activation. This replaces the previous100%–112% range. Keep no rotation or extrusion, retain bob/light, and keep attached badges on the same pose. Check enlarged artwork against heading, group title and node label clearance.


Owner amplitude correction: active artwork zoom is50%–100%, with a smooth4.8second cosine cycle starting at100%, shrinking to50%, then returning to100%. This replaces70%–130%; no rotation/extrusion. Inactive artwork remains100% and stationary.


Active icon lighting uses the shared cool cyan `visualDefaults.activeArtworkGlow` (`#56CFFF`), independently of actor identity or status accents. Do not use yellow/orange/lime activation halos for ordinary active blocks; `IsoPlatform` and platform activation highlights remain cool cyan (`#56CFFF`) across all actors, while actor objects above the platform use `semanticActorPalette` (including `#FBBF24` amber-gold for Execution / `MCP Server`). Semantic warning/error colors remain reserved for actual warning/error information.


Active artwork zoom owner update:70%–100%,7seconds per complete cycle (210frames at30fps), using smooth cosine motion. Start at100%, reach70% halfway, return to100%; inactive icons remain still. Supersedes the previous50%–100% /4.8second setting.


## Semantic Actor Color System

Permanent engine-level design principles: **Unified Platforms · Semantic Actor Colors · Independent State Effects · Controlled Cinematic Lighting** (*Preserve the platform. Differentiate the actor. Animate the state.*).

- **Unified Platforms:** `IsoPlatform` retains the shared QuickFlow dark navy and blue metallic identity with cool cyan/blue edge lighting (`visualDefaults.platformAccent = #56CFFF`) for all actor categories. Subtle localized accent lighting on a platform is acceptable only when it does not alter the platform's dominant color or interfere with runtime state effects.
- **Semantic Actor Colors (`semanticActorPalette` in `src/style2/tokens.ts`, resolved by `resolveActorCategory` / `resolveActorAccent` in `src/style2/actors.ts`):**
  - `human` (`#E2E8F0` Silver White): Guest, Customer, User, Admin
  - `intelligence` (`#A78BFA` Violet): AI Model, LLM, AI Agent
  - `communication` (`#22D3EE` Cyan): MCP Client, API Gateway, Connector
  - `execution` (`#FBBF24` Amber Gold): MCP Server, Backend Service, Worker
  - `data` (`#60A5FA` Blue): Database, Storage, Booking System
  - `fallback` (`#94A3B8`): unknown or ambiguous actors
- **Independent State Effects & Controlled Lighting:** Actor accents apply selectively to object surfaces, illuminated edges, material highlights, and internal details above the platform—preserving recognizable actor shapes, labels, dark-background contrast, and 3D depth without global tinting or extra visual noise. Runtime states (request cyan, response violet, success green, warning/pending amber, error/rejection red, muted inactive) remain independent via connectors, packets, badges, explicit labels, and localized platform activation/arrival effects.


## Semantic Actor Shape System

Mandatory permanent principle: **Same platform. Semantic color. Functional shape. Meaningful motion. Independent state.** Platform communicates QuickFlow brand, color functional category, structural shape specific responsibility, motion behavior, and independent state effects runtime status.

`src/style2/actors.ts` owns `actorDefinitions` and `resolveSemanticActor`: responsibility resolves category, approved accent, semantic shape family, reusable `SemanticActorArtwork` and idle/receiving/processing/resolved/rejected effect support. `ActorArtwork.tsx` and `actorAssemblies.tsx` provide normalized 200 by 220 editable 2.5D SVG assemblies using shared isometric solids, metallic/glass depth and controlled lighting. These are SVG representations, not true 3D assets.

Existing `IsoNode.actorKey` receives functional metadata or supported aliases; never infer responsibility from display names, coordinates or production IDs. Legacy prefixed identifiers remain compatible. Category/NodeRole alone cannot disambiguate geometry. No chapter JSON or input schema changes, manual shape fields, or extra production stages.

Same responsibilities reuse recognizable families across episodes, with labels distinguishing instances. Different responsibilities must differ in silhouette or structure: text, badge, color, scale, rotation, markings or glow alone are insufficient. Composite actors combine recognizable objects only when needed. Register genuinely new known responsibilities centrally rather than choosing an unrelated asset. Preserve explicit labels, mobile readability, progressive disclosure and one primary teaching surface.

### Functional vocabulary

| Functional responsibility | Required reusable shape |
| --- | --- |
| Human / User / Guest | Human head and shoulder avatar |
| AI Model / LLM | Layered intelligence processor (preserved) |
| AI Agent | Intelligence core with orchestration branches |
| Client | Application screen and stand |
| MCP Client | Tool interface panels (preserved) |
| MCP Server | Tool-serving console and runtime modules (preserved) |
| API Gateway | Open routing gateway |
| Load Balancer | One-to-many traffic branches |
| Backend Service | Service execution chassis |
| Worker | Articulated task-processing arm |
| Database | Stacked cylindrical storage |
| Cache | Upright memory banks |
| Message Queue | Ordered containers on delivery rail |
| Event Bus | Shared trunk with publisher/subscriber branches |
| Object Storage | Organized repository containers |
| Booking System | Room inventory with entrance and room cells |
| Calendar | Bound scheduling grid |
| Payment System | Keypad terminal and transaction card |
| Authentication Service | Credential lock |
| Authorization Service | Permission gate with barrier |
| Webhook | Callback loop and delivery module |
| External API | Service interface and external globe |
| Search Engine | Layered index and search lens |
| Email Service | Dimensional envelope and delivery tray |
| File System / Codebase | Folder hierarchy |
| Monitoring Service | Telemetry console and trace |
| Notification Service | Dimensional notification bell |

### Resolution, fallback and compatibility

Resolve exact functional keys and supported aliases first. Known responsibilities always have registered geometry; extend registry/assets for new known responsibilities. Only genuinely unknown/ambiguous responsibilities use neutral generic geometry. `resolveSemanticActor.diagnostic` and `data-actor-diagnostic` expose unresolved mappings in existing technical checks/DOM; no separate validation pipeline. Category and coarse NodeRole remain backward-compatible color metadata, not specific shape selectors.

Explicit legacy custom artwork without `actorKey` remains source-compatible to preserve approved illustrations and vendor assets; component diagnostics identify it for functional mapping. It is not the authoring path for new actors. `actorKey` selects registered geometry even when custom artwork is present. This overrides prior fresh-per-episode actor geometry rules. Context, vendor assets and layout remain episode-owned.

QF3 preserves model/client/server geometry, replaces robot-like Guest artwork with a human avatar, and replaces Booking/CAL/DB/REPO cube variants with distinct room-inventory, calendar-grid, database-stack and folder-hierarchy assemblies through the shared resolver. Preserve semantic palette, unified IsoPlatform/IsoPlinth geometry/materials/cyan activation, actor footprint, routes, choreography, measured timing, narration, captions, channel branding, backgrounds, typography and end screens. Runtime state remains independent from actor identity. Shapes must communicate function without embedded text or color.

Use existing lightweight deterministic tests for registry coverage, aliases, component/asset availability, diagnostics and composition loading. Owner performs final visual review in Studio. No AI visual QA loop, export or additional production stage.


## Information card layout — owner reference 2026-12-19

Use the shared `TakeawayCard` / `RaisedCard` `icon-row` template for short capability, explanation and takeaway cards: a dedicated left icon column, a cyan bold title, and off-white body text sharing one left alignment in the right column. Center the icon vertically against the whole card, not beside the title only. Use a quiet navy surface, subtle complete border and generous balanced padding; no bright gradient perimeter or decorative top rail. This supersedes the previous bright outlined takeaway treatment. Preserve sentence case and technical identifiers; the reference's uppercase wording is not mandatory. Keep one card per teaching beat and its entire surface above the progress footer. State-specific panels may retain meaningful status accents; ordinary information cards do not use success/warning colors as decoration.

Shared metrics reserve the same icon/text gutter for title and body wrapping and measure the complete resulting height. QF3 uses this shared template for its existing takeaway content, centered at x=440 with width=1040 on the 1920px canvas; these placement values remain episode-specific. Keep existing narration, cues and diagram geometry. The supplied reference guides card presentation only, not sample copy or production instructions.


## Synchronized active artwork rhythm

Mandatory owner update: active block icons and 2.5D/3D artwork in the same scene/diagram move in one shared rhythm. `activeArtworkAt` uses the composition frame/FPS for the common oscillator, not each actor's activation age. Zoom, vertical bob and breathing light share that phase and the same settled amplitude, independent of differing emphasis strength. Existing 7-second 70%-100% zoom and 12px bob remain; no rotation or extrusion. Future 3D actor assets must consume this same frame-based pose clock rather than introduce local oscillators.

`firstAt`/`activeSince` still selects activation and the existing 24-frame smooth entry envelope; it no longer selects oscillation phase. New actors ease into the running group rhythm, then match existing active actors. Inactive and future actors remain stationary. Positive emphasis gates activity; relative emphasis does not change the settled idle-animation amplitude. Request/arrival/processing/state events retain their causal timing and are not synchronized as decoration.

Use one continuous composition clock across related scene changes to avoid resetting latched actors. `IsoNode`, `artworkPoseAt` and `artworkAttachmentAt` share this calculation; attached badges follow exactly, while platforms, routes and names remain fixed. QF3 inherits the change for every active actor and its attached booking-state badge without episode oscillators or timeline changes. This supersedes earlier activation-relative cycle wording, including starting each newly active actor at its own maximum zoom. No wall-clock/CSS animation, new production stage or media export.


### Card-specific icon meaning and balanced alignment — owner correction 2026-12-19

Card icons describe the actual subject of that individual card, not the chapter or neighboring panel. Use shared `TemplateIcon` vocabulary: intelligence for model computation, integration for connected services, evidence for record/provenance inspection, database for storage/backends, application for the host, and the matching calendar, shield, tool, code, chat, clock, link or warning symbol for their concrete meanings. Question marks are reserved for an actual question/unknown explanation, not generic decoration. Store semantic icon selection with episode card content; do not select randomly or infer it from arbitrary display text at runtime. QF3 evidence cards require an explicit typed `icon`; takeaway rendering uses that field rather than the chapter-wide panel icon. These are annotation symbols, independent of actor-object shape families.

Center the entire wrapped title/body stack vertically against the icon using shared measured layout; keep equal outer padding and a shared text left edge. Icon and text must not have separate visual centers. Mark title/body roles explicitly so EngineTypography preserves the cyan bold card title and quiet body color across every wrapped line; never rely on `text:first-of-type` or override the title with global text color. Keep the existing quiet navy face, subtle complete border and footer clearance. Future changes follow AGENTS.md default ENGINE plus active EPISODE scope.


## Real-world Visual Anchor System

Permanent visual language: **Same platform. Semantic color. Functional shape. Familiar examples. Meaningful motion. Independent state.** Owner correction: coverage includes every visible block across every chapter, not three short example windows. Use shared `actorReferenceContext` with the existing scene clock for each actor and boundary; no chapter/scene whitelist. Keep reference rows present with their owner, and inherit its visibility/de-emphasis. Contextual control means hide absent owners or genuinely obstructed/unreadable rows; it must not become blanket suppression during every packet/mechanism scene. This supersedes the earlier introduction-only/first-use-only rules and blanket repetition, mechanism and packet exclusions for the compact actor-reference mode. Focused introduction/comparison modes remain supported for optional explanatory material.

### Shared resolution and semantics

`src/style2/visualAnchors.ts` owns functional/category candidates, `actorReferenceContext`, `resolveVisualAnchors`, row layout and placement. `VisualAnchorRow` is used by both `IsoNode` and `SystemBoundary`, never duplicated in an episode. Existing role aliases and functional keys resolve examples; display names and production IDs never choose a vendor. Application clients require explicit AI-application context; application identity must not silently substitute for a model. Source and relation metadata distinguish application, model family, protocol reference, category illustration and actual/verified usage.

QF3 actor coverage: Guest uses a generic user symbol without a commercial brand; AI Model resolves the illustrative Gemini model-family mark; AI Application/Host resolves Gemini application; MCP Client uses Claude Desktop, Visual Studio Code and Cursor as documented client-capable application examples; MCP Server uses GitHub, Figma and Sentry as documented server-provider examples; Booking System uses Cloudbeds as a PMS category example, never Booking.com/Airbnb marketplace logos. Calendar resolves Google Calendar. Generic Database and Codebase use deliberately generic database/code symbols rather than an unsupported vendor or source-control deployment claim. Generic role symbols are identified as such (`data-anchor-role`), not placeholders or fabricated brand logos. Unknown roles do not invent a symbol or product.

Candidate vocabulary also covers marketplaces, PMS, AI applications/models, calendars, payments, relational/document databases, cache, queues, streaming, storage, clouds, identity, email, search, monitoring, source control, container runtimes/orchestration, automation and notifications. Candidate coverage is not asset availability or verified integration. Preserve `analogy`, `category-example`, `actual-technology`, and `verified-integration`; actual/verified associations require explicit product identity and evidence. No visible qualifier text is rendered beside logo rows. Example relation/provenance remains in metadata and accessibility; generic role symbols make no brand claim. Never imply sponsorship, endorsement or actual vendor architecture.

### Position, density and lifecycle

Rows stay immediately below their owner's label, or a composite boundary's title, centered on its current platform/boundary pose. They follow diagram camera/owner positioning, not the zooming object surface. Prefer three distinct relevant platform marks per role; use one or two when only those are appropriate and approved. Host: ChatGPT/Claude/Gemini application. AI Model: GPT/Claude/Gemini model families. Booking System: Cloudbeds/Guesty/Mews. Calendar: Google Calendar/Proton Calendar. MCP Client and Server each resolve three distinct role-accurate platform examples; Guest and vendor-ambiguous roles retain explicit role symbols. Preserve original pixels/colors/aspect ratios, no glow, recoloring, promotional frames or animated logos. Group containment is not a collision: exclude only the enclosing group surface while retaining its child/route obstacles. Title and object remain primary.

`visualAnchorRowLayout` exposes exact bounds. Shared `visualAnchorDesign` fixes marks at 36px in the composition screen with 12px gaps, compensating for diagram-camera scale. No tiny 12-18px projected marks. The entire row is centered with no qualifier gutter. `DiagramViewport.referenceRowReserve` and matching placement use an 18px upward camera offset to reserve the lower row while retaining camera scale; boundary header space is expanded for the larger row. Primary actor coordinates and routes are preserved. It may reduce the label-to-row gap from 16px to 10px to fit the existing camera edge while retaining a complete row. No primary actor/camera shrink to make logo space. Rows yield to actual actor/label/route collisions and viewport clipping. Include subtitle clearance. `visualAnchorPlacementFor` derives existing-camera space without changing geometry. Smooth fades follow scene/owner visibility; no independent decorative timeline. Related state changes do not recolor product identity.

### Local asset inventory and compatibility

`public/images/brands/sources.json` records identity, authoritative source/reference, aspect ratio, retrieval date, SHA-256 and usage notes. Local assets: unmodified Google Calendar PNG, Gemini family/application SVG with separate application/model metadata, compact Cloudbeds, Guesty and Mews marks, ChatGPT and Claude product/family marks, Proton Calendar SVG, official Model Context Protocol organization PNG from its GitHub organization. All are resolved via local staticFile paths; no playback requests to remote assets/favicon services, AI logo recreation or screenshot logos. Missing/unapproved marks are omitted; explicit generic role symbols remain distinct semantic UI content, not logo substitutes. Check asset bytes/hashes through existing tests.

The input schema, chapter JSON, narration, timing, actors, semantic color/shape, platform design, diagram/route geometry, typography, channel and end screens remain unchanged. Legacy APIs remain source compatible. All existing and future consumers reuse the same node/boundary registry and reference-context API; no per-logo configuration is required in creative packages. QF3 applies it to Guest, Model, Host, Client, Server and backend in every diagram scene; the deliberate full-screen error-comparison shot has no diagram blocks and therefore no actor rows. Verify chapter-wide role/geometry coverage with lightweight deterministic checks and actual Studio DOM/asset loading, without visual QA loops or media export. Owner retains final visual review.


### Boundary containment and MCP platform-role correction

Group bounds must include complete child logo rows via shared `visualAnchorOwnerBounds` before `fitBoundary`, not only artwork and names. QF3 resolves camera-dependent row dimensions before final group framing; deterministic checks require at least 12px projected clearance between a child row and its enclosing border. Header examples remain boundary-owned and separate from child rows. Future agents must not patch one timestamp with a border offset.

The generic MCP protocol mark is not a real-world platform example and must not be the default for both Client and Server. Separate shared registry categories resolve Claude Desktop / Visual Studio Code / Cursor for client-capable applications, and GitHub MCP Server / Figma MCP Server / Sentry MCP Server for server providers. Official role documentation and original local platform assets are recorded in sources.json. These are role examples, not a claim that the simulated hotel backend uses GitHub, Figma or Sentry. The protocol mark remains available only for explicit protocol-level explanations. Keep 36px marks, centered rows and no visible qualifiers.


Information card horizontal balance: the shared icon-row template centers the complete measured icon + text group within the card. Title and body retain one left-aligned text edge, with a fixed icon/text gap. Measure the longest wrapped title/body line; do not pin short content to the left edge of a wide empty surface. Preserve card width/position and typography. QF3 takeaways inherit this shared calculation for all scenes, with no per-title offsets.

Card horizontal measurement uses bundled `card-text-widths.json` Arial regular (500) and bold (700) advances, matching rendered body/title weights. Conservative wrapping stays separate from the centering measurement; do not use its extra width allowance to position the visible group.


## Grouped multi-column data panels — owner-approved layout

Shared `MechanismStrip` uses one quiet navy panel with lightly differentiated field surfaces, not an undifferentiated table or separate freestanding cards. Keep existing technical content and left-to-right order. Remove per-column cyan rules, ornamental icons and extra numbering. Outer padding is 24px, column gap 16px and inner cell padding 16px. Title is cyan #78DEEE, Arial 26px/700; labels are muted #AABDD4, Arial 20px/400; values are #F2F7FF, Arial 24px/600, at most two measured lines. Explicit title/label/value roles override global typography so these distinctions survive rendering. One-line field labels and overflow failures use the existing deterministic checks rather than silently reducing font size.

`mechanismStripMetrics` centralizes wrapping, cell geometry and height checks. Existing MechanismPanelProps remain unchanged. Entire field surfaces, labels and values share the original 14-frame cue reveal; unrevealed slots have no visible surface or text. Keep slots fixed across reveals, with no reflow or early result data. The short icon-row TakeawayCard style and full-size comparison MechanismPanel remain separate and unchanged.

QF3 uses x=80, y=786, width=1760, height=184 for both current and outgoing strip transitions. The bottom stays at 970, and the existing diagram ends at 770, leaving 16px separation. Keep primary diagram/camera geometry, source input JSON, narration, cue timing and progress footer unchanged. Existing tests cover all lesson/cue states and representative discovery, schema, model decision and room-record panels; owner retains visual approval. No composition render/export or automatic visual QA loop.


## Sparse diagram horizontal spacing

Owner update: two- and three-block explanations must not remain clustered in the center with large unused side margins. Shared `spreadSparseNodes` / `sparseDiagramDefaults` in layout.ts expand horizontal center-to-center spacing to a span of 8.5 average node widths, only when the authored span is narrower. This increases connector travel space without stretching artwork or changing node sizes, vertical coordinates, actor order, topology, or causal timing. One-block, four-plus-block, already-wide and genuinely vertical arrangements retain authored placement. The optional maxActors/spanInNodeWidths settings support other consumers without episode imports or hardcoded actor names.

Use the actual visible actors selected from scene purpose, required groups and visible packet/link endpoints; count a Host boundary as an enclosure, not an additional block. Reuse the same selection for layout and framing. Resolve the expanded node poses before regenerating ports, attached routes and packet tracks. All labels, example rows, state badges, group bounds and cameras derive from these same poses. Connected directions keep the original reverse-route symmetry and shared replay phase; an existing move between related scenes interpolates the expanded geometry normally.

QF3 applies the shared expansion automatically in its scene geometry builder, using `visibleActorsForScene` for both geometry and framing. Dense scenes keep their previous positions. Every route and narration cue still uses the existing route/packet helpers and measured timeline. Deterministic tests require sparse visible node spans to use at least 84% of the 1760px diagram lane while preserving node dimensions, packet-port attachment, footer separation and boundary/annotation clearance. Do not create duplicate compositions, change input JSON, pad the timeline or export media for this update.


Grouped-panel alignment owner update: center the MechanismStrip title across the full panel. Within each field surface, center the complete label/value stack horizontally and vertically using actual Arial regular-label and bold-value advances, while retaining a common left edge between its label and value lines. Keep 20px labels, 24px values, existing wrapping/line spacing and cue reveal. A short value such as 402 must not remain pinned to the upper-left corner. This applies through shared mechanismStripMetrics to all QF3 strips and future consumers, with no per-field offsets. Preserve panel/cell bounds, scene geometry, content and timing.


Latest grouped-field alignment correction: each label and each value line independently uses the field midpoint with `text-anchor="middle"`. Keep the complete label/value stack vertically centered, existing typography, wrapping, bounds and cue reveal. This supersedes the preceding shared-left-edge instruction specifically for MechanismStrip field cells; ordinary takeaway icon/text groups retain their existing alignment. QF3 inherits this shared Engine behavior across all grouped panels.


## YouTube-compatible terminal end screen

Place the silent end-screen background after OutroThanks and QuickFlowIntro, at the absolute end of every new production. Use the shared closing policy in config/closing.json and the canonical EPISODE_FORMAT.md order. YouTube end-screen elements may occupy the final 5–20 seconds; the existing 9-second default is valid and requires no duration padding. Keep video/playlist/subscribe placeholders as authored unless the owner separately requests a visual change. Real clickable elements are configured in YouTube Studio, never baked into the composition as functioning links.

Canonical runtime finalization lives in scripts/closing_timeline.py; qf3's generator applies it before writing timeline and caption deliverables, so regeneration cannot restore the obsolete order. Reordering preserves total duration and source audio bytes, updates chapters/segment indices, audioFrom and closing-caption offsets, and leaves creative package JSON unchanged. Preserve the branded pair's internal order. Official YouTube reference: https://support.google.com/youtube/answer/6388789 . No media export, publishing or upload is authorized by this timing correction.


End-screen border correction: use shared `endScreenDefaults` for reserved video/playlist/subscribe surfaces with no visible stroke or dashed perimeter. YouTube overlays are positioned separately in Studio; the background must not suggest pixel-exact overlay borders. Preserve existing fills, labels, layout and terminal timing unless separately requested. QF3 applies this to both rectangular slots and the subscribe circle.


End-screen copy simplification: shared `EndScreen` displays the owner-supplied channel artwork and one short configurable sentence. Default copy in config/closing.json is “Keep exploring with QuickFlow”; optional endScreen.episodeMessages entries override it by production ID, and the component message prop overrides configuration. Do not hardcode an episode title or technical recap into the terminal background. Keep the remainder of the canvas empty for YouTube Studio elements: no painted slot surfaces, placeholder labels or borders. QF3 uses this shared component while preserving its existing terminal 9-second timeline. This supersedes earlier instructions to preserve placeholder fills/text and the old two-line episode-specific header.


Outro duration owner update — 19 December 2026: shared OutroThanks targets about 5 seconds including a short speech tail. Use config/outro.json measured duration for the standalone composition and current episode; shorten narration rather than truncating speech. QF3 uses 154 frames (5.133 seconds), with Intro then the final 9-second EndScreen shifted earlier.


Latest closing owner override — 19 December 2026: substantive conclusion → QuickFlowIntro (10s, shared narrated channel explanation) → OutroThanks (~5s) → final EndScreen (9s). Follow EPISODE_FORMAT.md and config/closing.json. Intro narration starts at frame 12, uses en-US-GuyNeural and measured config/intro-narration.json metadata; assembly effects duck during speech. Preserve all substantive timing and existing visuals. Publish the three closing segments as one Closing chapter. This supersedes earlier Thanks → Intro ordering; applies to shared Engine defaults and QF3 without rebuilding other episodes.


## Channel identity — owner override, 20 December 2026

Production channel names use shared `ChannelName` backed by `CanonicalHeadline`, with the existing canonical glyphs, whole-line gradient, bevel, extrusion and contact shadow. This supersedes the owner-supplied PNG requirement and the earlier prohibition on material effects for the channel wordmark. Preserve the text LZX - QUICKFLOW, existing placement, widths, opening visibility timing and consumer animation. Scene chrome, QuickFlowIntro and EndScreen inherit this one component; any other visible channel wordmark must reuse it. Keep the original PNG asset preserved as historical artwork. The lab's supplied raster is a style reference; the canonical vector is a reconstruction, not a pixel-exact match or verified source font. Ordinary audience headlines remain ReadableHeadline with the existing Inter Tight typography, soft cyan color and consistent sizing.


## Video Roadmap System

Roadmap is a shared opening segment after the complete hook, before the first content chapter. Do not count hook, roadmap, Intro, Thanks or End Screen as content chapters. Do not invent an Architecture chapter, renumber workflow steps as chapters, or display internal IDs. Preserve the actual chapter titles and order from production metadata. Author one short audience-friendly learning outcome per actual chapter and one natural production-specific journey introduction; never put episode copy or a fixed MCP narration in shared code. No Input ZIP schema change or new production stage is required.

`VideoRoadmap`, `navigationAt` and navigation types are exported through `src/style2/index.ts`. `SceneCanvas.navigation` derives the current chapter title and adds the subordinate `CHAPTER X OF N` immediately above it in the top-right lane. The title remains primary and at its existing baseline. No content counter appears in hook, roadmap or closing. The hook may show an audience-facing opening label as specified below. `ChapterProgress.navigation` uses the same sequence: completed segments are quiet cyan, current is bright cyan, upcoming muted blue. Its footer contains no numbers, titles or other text. Both props are optional for older consumers; do not independently rebuild a chapter list in each consumer.

Roadmap uses ChannelName, the readable headline, quiet navy surfaces and frame-based progressive reveals. Show actual titles plus outcomes, not a narrated table of contents. Use up to six entries per page, one column for up to three entries and two columns otherwise, in row-major chapter order. Longer lists paginate without shrinking type. Titles/outcomes must fit at readable sizes; shorten outcomes rather than silently truncate a title. Target roughly 8–15 seconds for ordinary episodes, with measured voice duration, at least five seconds after audio and a reading allowance based on displayed copy; larger chapter counts may extend the interval. Reveal cues follow measured narration, with a stable reading hold after the reveal.

The runtime `navigation` array is derived by `scripts/roadmap_timeline.py` from the existing chapters and production outcomes, not a second hand-maintained title list. `roadmap` records the inserted interval and reveal frames. Runtime ROADMAP segments belong to the hook chapter and do not add a chapter record. `roadmap_delivery.publication_chapters` uses this same navigation sequence, retaining the 00:00 opening and a single Closing publication entry without adding them to the content counter.

Use the existing fixed English narrator and local asset workflow. `scripts/prepare-roadmap.py --episode qfN` generates/verifies only the standalone narration checkpoint; `--assemble` additionally inserts or replaces that production's roadmap and synchronizes existing delivery checkpoints. The production adapter supplies `src/qfN/roadmap.json`: hook identity, production narration/TTS spelling, outcomes keyed by actual chapter ID and translations of new measured caption groups. No chapter titles are duplicated there. Keep original creative packages intact. The shared timeline assembler is idempotent, preserves original scene IDs, audio, local cues and durations, shifts downstream absolute times and captions, and rejects stale narration or incomplete outcomes. Integrate it before final delivery in new production adapters; do not automatically retime untouched episodes.

Translations of unchanged passages must be reused verbatim. Shift their timing, add only the new roadmap translations for the configured delivery languages, refresh Vietnamese Studio review data and update final duration, YouTube chapter/mid-roll timestamps. Keep closing order and terminal End Screen unchanged. Use existing TypeScript, unit tests and lightweight subtitle checks; no separate QA pipeline or automatic visual review/render/export.


## Opening orientation label

`ChapterNavigation.openingLabel?: string` supplies production-authored audience orientation in the existing top-right chapter-title lane before the first content chapter. SceneCanvas shows it from frame zero while this navigation is supplied, without CHAPTER X OF N; the actual content title/counter take over at the first chapter boundary. Empty/missing navigation sequences and frames outside the opening interval do not create an opening label; existing callers that omit the property retain their behavior. Do not hardcode episode wording or expose Hook/CH00/editorial codes in Engine components.

Qf3 supplies The Starting Question through its existing roadmap production configuration for all three opening scenes. VideoRoadmap uses its own headline and does not receive the opening navigation label; closing screens remain independent. Keep the footer unchanged. This supersedes the blanket omission of an audience-facing label in the hook, without changing chapter counts.

For future productions, the opening establishes the situation, problem, stakes and guiding question, with a brief solution tease. Reserve detailed mechanism explanations for the chapters after the roadmap. Qf3's current approved opening is preserved: this correction changes only orientation text, not narration, audio, scene durations/cues, subtitles or publication timestamps. Check header markup and boundaries with existing deterministic tests; final visual review remains with the owner.


## Scene headline editorial rule

Scene headlines should identify the specific concept, mechanism or conclusion being taught, using a concise natural phrase that makes sense before the audience reads the detail panel. Avoid abstract contrast slogans that require the panel to explain their subject. A scene headline describes that scene's teaching point; the chapter label names the broader topic. For example, qf3 CH04.S05 uses THE LIMITS OF TOOL RESULTS within the Grounded Results chapter, replacing EVIDENCE, NOT CERTAINTY.

Commas do not inherently make a headline unprofessional. Retain punctuation when it contributes meaning, including punctuation within technical identifiers and values. Do not ban commas, strip punctuation automatically, or treat punctuation removal as an editorial rewrite. Preserve the existing natural-phrase/no-decorative-period rule and ReadableHeadline typography: Inter Tight 800, solid soft cyan, 54px scene size and fixed-fit reserved lane. Apply this wording guidance to future authored headlines and requested revisions; do not automatically rewrite existing episodes or source packages.


## Channel artwork — latest owner override, 20 December 2026

Production ChannelName uses the exact owner-supplied `public/images/LZX - Quickflow metallic techno lettering.png`, replacing the vector wordmark requirement. Original PNG: 2169x725, SHA-256 `162c95d566ef231f2c7cc8d5d0ef15102c39d1241239d47f5941b5346614e3b4`, identical to the supplied Downloads file. Keep original bytes, alpha, colors and proportional geometry; do not redraw glyphs, recolor, apply extra gradients/shadows/glow or alter the asset. Central artwork dimensions and framing live in channelArtwork in src/style2/tokens.ts; ChannelName uses the SVG viewport `75 250 2020 240` to frame the lettering and its authored effects while leaving the full source file intact. The source contains extremely faint outer alpha specks; do not use those specks to size the visible wordmark. Corner opacity is 1 to retain authored colors; preserve existing visibility timing and consumer entrance animations. Scene chrome, roadmap, QuickFlowIntro and EndScreen inherit the shared component, with their existing widths. Headline typography, narration, scene timing, captions and publishing timestamps remain unchanged. CanonicalHeadlineLab remains a development/reference composition, not the production channel renderer. This supersedes prior PNG/vector channel instructions; owner Studio review remains final and no media export is authorized.


## Canonical Typography v1.0 integration

Follow [the centralized typography contract](CANONICAL_HEADLINE.md). SceneCanvas uses flat v1 display at the shared 40px fixed cap height; OpeningEmphasis and the main OutroThanks headline use metallic. Short anchors may use mono when centrally authored for that role. All material, contours, spacing and layout derive from the supplied package; animation belongs to wrappers. The compatibility facade may fit balanced lines, but no episode may redefine geometry, colors or font defaults. Unsupported labels route whole to the readable system, never partially lose characters.

The owner-approved metallic PNG channel name and existing logo/tagline assets are not replaced by the package specimens. Compact navigation, long chapter lists, EndScreen reading copy, body text, diagrams, code and subtitles retain readable typography and semantic colors. The existing CanonicalHeadlineLab is the sole typography preview. This supersedes earlier generated-display font/color instructions, not preserved brand artwork or editorial headline meaning rules. Keep narration, timings, captions, input contracts and render restrictions unchanged.


Canonical word legibility — owner correction: enforce the shared [optical spacing contract](CANONICAL_HEADLINE.md#word-legibility-and-optical-spacing--owner-correction). Word breaks must stand apart from letter gaps; use outline-aware, bounded kerning within words and explicit wider spaces between words. Keep the 54px scene cap height and wrap whole words when necessary. SVG, fit/centering and the flat TTF share this mechanism. Never fix a scene with arbitrary character offsets, compressed spaces, stretching or episode-specific kerning. Preserve glyph identities, materials, approved channel artwork and readable non-display text.


## Packet-caption clearance and scene-header hierarchy — owner correction

Packet captions must remain attached to their current packet pose and clear every visible connector, including vertical sections and bends. Packet.captionRoutes accepts current visible connector polylines; qf3 supplies its existing framing anchorRoutes for all captioned replay packets. Shared packetCaptionAt uses measured caption bounds and current travel orientation, then selects the nearest safe upward/lateral correction against actual line segments with an 8-unit clearance envelope. Captions stay upright, with no scene-specific screen offsets, hidden text or changes to route/narration timing. Existing callers without captionRoutes retain compatible placement. Keep this mechanism in attachments/Packet, and reserve the returned caption bounds in any new consumer's framing.

Normal canonical scene headlines now use the shared 40px cap-height token, superseding earlier 54px requirements, with fixed fit and word-boundary wrapping. Apply through SceneCanvas and the normal lab examples, preserving diagram positions and all scene content. Keep compact chapter labels/counters in their existing readable navigation font; canonical display is reserved for prominent text. The approved channel PNG stays unchanged. These are Engine defaults inherited by qf3; owner performs final Studio review, without automatic visual QA/render/export.


## Distinct actor identity colors — latest owner override

Within one diagram, every domain actor/block has a different primary object/icon color, including actors sharing the same functional category. Color remains stable through related scenes, activation and reverse seeking. This supersedes the older category-only palette assignment and the restriction reserving all green/orange/neon hues for states. Functional shape/category metadata still carries meaning; color now also distinguishes actor identity. A block's component objects/icons use tints of its one identity color, not unrelated random hues. Approved vendor/product marks retain original colors; containing Host/SystemBoundary frames are not extra actors.

The central actorIdentityPalette includes silver #E2E8F0, violet #A78BFA, cyan #22D3EE, amber #FBBF24, blue #60A5FA, green #34D399, orange #FB923C, neon green #A3E635, pink #F472B6 and indigo #818CF8. Green/orange/neon are ordinary identity accents here, not claims of success/error/activation. Keep platforms navy/blue with cool cyan #56CFFF activation, and runtime request/response/success/error meaning on explicit connectors, packets, badges and labels. Body labels stay readable. Do not recolor approved logos or channel artwork.

Use SceneCanvas.actors or DiagramActorColors with the complete stable roster of {id, actor?, category?}. Declare it outside the component and retain it across a continuity sequence; never allocate from only the currently visible subset or frame order. assignActorColors reserves preferred functional/category colors then fills unused central slots in stable-ID order, with no randomness or global mutable state. MCP Server prefers orange, Booking System green, Cache neon green; other roles retain their existing category preferences unless occupied. Roster IDs must match IsoNode IDs. Duplicate IDs, unknown rendered IDs and palette exhaustion fail explicitly, never silently reuse a color; extend the central palette or split an overly complex diagram. Existing callers without a managed roster keep legacy behavior, but new and revised production diagrams must declare a roster. Legacy resolveActorAccent remains a category fallback, not the uniqueness allocator.

IsoNode forwards the assigned accent to SemanticActorArtwork and all model/client/server assemblies. Shared GlassBox/IsoPanel surfaces derive identity tints while preserving dark metallic depth. Custom color-managed artwork must use the accent render callback or the functional actor registry; static legacy artwork is not blindly recolored. Qf3 uses one five-actor roster for every normal diagram: Guest silver, AI Model violet, MCP Client cyan, MCP Server orange, Booking System green. Backend example variants retain their logical actor color. No source package, narration, route, motion, caption or timeline changes are required. Validate allocation/propagation deterministically; final visual review remains with the owner and no media exports are authorized.


## Chapter progress visibility — latest owner correction

The bottom ChapterProgress must make completed/current/upcoming chapters immediately distinct. Central chapterProgressDesign uses completed active green #39FF88, current bright cyan #6EFAFF on dark teal #15566A with a pale #E7FEFF border/playhead, and upcoming slate #475569. The current segment is 12px high, completed 8px, upcoming 6px on one centerline; shape emphasis supports the color distinction. The active segment fills by actual elapsed chapter fraction and its small marker follows that fraction. Completed segments are fully filled. No blinking, looping glow or additional numbers/titles/legend around the footer.

All state derives from the existing authoritative navigation chapter starts/ends and current frame, including seeks and boundaries. Hook/roadmap leave all content segments upcoming; the content counter/title at top right remains unchanged. Preserve footer lane, diagram/card clearances, narration and timeline. Existing callers without navigation retain compatible chapter-time calculation. This supersedes the previous quiet-cyan/bright-cyan-only distinction. Engine and qf3 inherit the same shared implementation; owner reviews visuals in Studio, without automatic media exports or visual QA.


Uniform scene-headline owner correction: [all normal scene headers](CANONICAL_HEADLINE.md#uniform-scene-headlines--technical-symbol-coverage) use the same canonical flat renderer, central gradient and 40px fixed cap height. SceneCanvas must fail explicitly on unsupported display characters instead of silently changing an individual title to Inter Tight/cyan. Add needed technical glyphs centrally and rebuild the shared font; current coverage includes _ , → ≠. Preserve identifiers, mathematical/protocol punctuation and scene wording. Compact top-right chapter navigation stays in its one readable font/style/size, separate from display headlines. No per-scene font/color/size overrides, caption/timeline changes or automatic visual QA.


Chapter navigation color — latest owner update: top-right audience chapter titles (and the opening orientation label using the same surface) use shared chapterNavigationDesign.titleColor neon green #A3E635. CHAPTER X OF N stays subordinate in #91A7BE. Preserve the existing readable Arial style, 24px title/16px counter, alignment and placement; no glow or canonical-display substitution. EngineTypography must honor these tokens instead of overriding chapter labels with generic gray. All current/future shared SceneCanvas consumers, including qf3, inherit this rule; scene headlines, diagrams, audio, timing and subtitles are unchanged.


Chapter navigation color clarification — latest owner correction: the complete top-right chapter navigation combo (chapter title AND CHAPTER X OF N) uses the same solid cyan #22D3EE, matching the cyan endpoint of the canonical display palette. This replaces the preceding neon-green title/muted-counter choice. Both values come from chapterNavigationDesign; preserve readable fonts, existing sizes/placement and CSS protection from generic gray overrides. Applies to Engine/qf3 and the opening orientation label on the same surface. Channel artwork and scene headlines are unchanged.


Scene headline brevity: follow [the concise canonical headline contract](CANONICAL_HEADLINE.md#concise-canonical-scene-headlines--owner-approved-editorial-update). Keep uppercase canonical display with one concrete phrase, usually 2–6 words; rewrite long/incomplete wording editorially instead of shrinking titles or forcing sentence case. Preserve meaningful contrasts, protocol/state identifiers, scene content and narration/timing. Detailed explanation and example values belong to the existing narration/panels. This refines authoring guidance without adding a runtime word-count rule or changing chapter navigation.


## Concise comparison cards — owner UI update, 20 December 2026

Shared `MechanismPanel` with `template="status"` and `concise` uses a quiet navy gradient surface, complete rounded border, dedicated header with a semantic icon and accent-colored title, and individual inset field surfaces. Muted readable labels and larger off-white values share one left edge. `statusPanelDesign` centralizes materials and typography colors; `statusPanelMetrics` measures title/field wrapping, balances the available body height and rejects overflow. Do not add episode-specific card renderers or decorative accent rails for this concise status treatment. The existing full-detail templates remain compatible.

Reveal each entire field surface at its original narration cue, retaining fixed cell positions, the existing 14-frame reveal and original domain values. QF3's Booked versus Unknown comparison and its outgoing transition consume this shared treatment, using result/warning icons while retaining the two existing outcome accents. This presentation change does not rewrite narration, data, scene length or comparison semantics. ChapterProgress uses the brighter central green/cyan tokens specified above; retain its measured fill, current playhead and completed/current/upcoming shape hierarchy, without extra footer text.


## Channel underline — owner correction, 20 December 2026

Corner channel branding uses shared `ChannelName variant="underlined"`: the exact approved PNG with an open, thin brand-gradient underline 3px below its existing viewport. Central `channelUnderlineDesign` supplies the 1.75px stroke, brand colors, gap and proportional scaling relative to the 250px corner wordmark. There is no background plate, enclosure, border around the lettering or extra logo filter. Keep original PNG bytes, colors, alpha, crop, aspect ratio, placement and width. This replaces the rejected nameplate/border treatment completely.

The underline draws smoothly left to right over 0.6 seconds after a 0.05-second delay from the existing 1.5-second visibility threshold. A small silver-white highlight then glides along the line over 1.05 seconds, starting 0.55 seconds after that threshold. Both are one-shot, global-frame effects from `channelUnderlineAt` / StageTiming, independent of scene origin or mounting. Afterwards the underline stays still; later scenes, roadmap and chapters do not restart it. Seeking into the opening restores the correct state. No CSS/wall-clock animation, looping, added audio or narration/timing/subtitle changes.

Shared SceneCanvas (including roadmap) automatically uses the underline; shared EndScreen uses a static underline. QuickFlowIntro's large hero wordmark keeps plain ChannelName and its original entrance. Plain remains the compatible default; the deprecated nameplate variant aliases the underline without retaining any enclosing surface. Existing/future consumers use this single component, never an episode duplicate. QF3 inherits the shared change without episode source edits. Owner retains final Studio visual approval; no media export is authorized.
