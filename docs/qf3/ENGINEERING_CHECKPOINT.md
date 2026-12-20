# qf3 owner revision — 17 December 2026

Workspace: `E:\Media\quickflow-engine-new`; branch `qf3`; one active composition `qf3`.

ENGINE: all diagram details start inactive, latch from measured chapter events and reset at the next chapter. Shared `latchedIdsAt` / `replayProgressAt` are deterministic on seeks. Direction replays preserve first-flight arrival timing and never repeat backend work or audio. Shared label baseline gap is 72px. Existing camera fitting, side anchors, readable body typography and footer safety remain.

EPISODE: the three-sentence opening is replaced by an illustrative hotel problem, real-tool solution direction and MCP mechanism question. Hook: **51.233s / 1,537 frames**. Regenerated only CH00.S01/S02/S03 with `en-US-GuyNeural`; remaining narration reused verified caches. Updated staged CH00, MASTER_SCRIPT, metadata and publishing timestamps; original Input ZIP preserved. Content distinguishes standardized tool discovery/call/result from application authorization and backend data access.

Timeline: **26,193 frames / 30fps = 873.100s**, including existing 9s end screen, OutroThanks and QuickFlowIntro. Subtitle languages: en, vi, es, fr, de, pt-BR; each 241 cues. Reused unchanged translations, translated only 14 opening cues, copied updated timing and refreshed Vietnamese Studio review data.

Verification completed: TypeScript and 26 tests passed; all six SRT files checked once for UTF-8, sequential IDs, text, identical timing, order and timeline bounds. Browser checked chapter start (zero active actors/replays), the 10s problem, 25s solution, 45s promise and 51.233s chapter reset. Playback continued beyond one packet cycle; no page errors. Narration durations and word cues measured by the existing generation workflow. No full-video playback, composition export, publishing or upload. Owner visual review remains; no new independent editorial/visual QA PASS is claimed.

Content references consulted: [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture), [MCP tools](https://modelcontextprotocol.io/docs/concepts/tools).


## Browser-debugged route/continuity follow-up

Fixed a confirmed reverse-message defect: the old marker showed a literal right-arrow while x decreased. Packet chevrons now use the route tangent. Removed pseudo-turns from the main backbone, rounded meaningful branches with a single shared sampled path, and made reverse routes exact reversals. Replay uses 120-frame travel, endpoint fades and an 18-frame hidden reposition gap. Same-direction cues no longer reset its phase. One-shot receive/travel windows were updated to the selected first flight; narration and subtitle timing did not change.

Related scenes now interpolate actor positions and attached geometry/camera for 48 frames, with actor/line visibility coupled. No wipe or mechanical chapter stinger is triggered by a normal intra-chapter scene change. Actor labels stay stable. Chapter-opening context connects discovery, authorization/call, result, failure cases and the epilogue to the same example.

Verification: TypeScript and 28 tests passed. Browser frame 300→301 showed leftward x with a 180-degree chevron; a sampled packet was within 0.001 source unit of its visible path. Frames 472 and 473 had identical Model/camera poses; frame 474 began the continuous move with no transition panel. Studio playback crossed frames 450→551 without page errors. Checks are scoped to these affected mechanics and representative moments, not a full-video or independent visual-quality audit. No composition export.


## Transition and smoothness review in Studio

Reviewed all 39 timeline boundaries in the browser: 30 intra-chapter boundaries had no overlay or immediate camera/common-actor pose jump; all 9 chapter/closing boundaries had their transition. Played representative packet-loop, intra-chapter camera, chapter-reset, failure-flow, OutroThanks-entry and QuickFlowIntro-entry windows; additionally followed Intro to local frame 277 where logo and text are settled. No page errors. This is boundary coverage plus representative playback, not a full 14-minute continuous playback or export.

Found and repaired a one-frame emphasis jump (node opacity 0.38 → 1). Added a 12-frame eased activation ramp shared by block glow/opacity, lines, badges and cards, preserving chapter-long activation. Browser samples now show 0.38 at activation, then 0.477 / 0.69 / 0.903 and 1, remaining at 1 afterward.

Reduced repeated SVG/JSX work using stable appearance context, memoized artwork/platforms/font resources/scene chrome/audio trees, and cached settled scene geometry/framing. A final lightweight sample in Edge at 1600×1050 observed 146 distinct frame updates over 4.982s (timeline frames 260–410), about 29 updates/s. It still observed an occasional two-frame step; this is not a guarantee of uninterrupted 30fps on every machine. Source motion remains deterministic.

Final verification: TypeScript and 29 tests passed; rules/code diff whitespace check passed. Narration, caption timing, episode duration and one-active-composition rule unchanged. No rendering, exporting or publishing.


## 2026-12-18: arrow-free data traffic and active artwork
- ENGINE: Connector defaults to no arrowhead; Packet is an editable glass data prism. Active artwork uses a deterministic, smooth-onset 4.8s float/light cycle (3.5px / 0.45-degree limits), with fixed platforms, labels and ports.
- EPISODE: qf3 explicitly disables connection arrows and supplies each actor's first chapter activation frame, preserving effect phase through related scene changes. Narration and timing unchanged.
- Verification: `npm run check` passed TypeScript and 30 tests; `git diff --check` passed. Live Studio at f1050 (00:35) had zero arrow markers and two glass packet instances. Playback advanced to f1125 with changing artwork poses and no page errors. Browser screenshot inspected at f1050. No composition export/render performed. Owner visual approval remains pending.


## 2026-12-18: readable headlines and stronger active artwork
- ENGINE/current qf3: scene headlines use Arial Bold with the brand gradient, no angular display face, bevel or stroke. Active artwork now floats up/down 12px, rotates up to 2 degrees, scales 1–1.055 and breathes stronger light. Base/ports/labels stay fixed.
- Verified live Studio f1050: computed headline font Arial, weight 700, filter/stroke none; screenshot inspected. Played f1050–1194 (one 4.8s cycle), no browser errors. TypeScript and all 30 tests passed. No media export.


## 2026-12-18: label/badge anchoring correction
- Shared node names use the platform center, removing the legacy +8px horizontal offset; below-node baseline gap reduced from 72px to 50px. Packet badges have an 8px gap below the prism and vertically centered text. Packet clearance height is now 72px.
- qf3 MCP protocol label stays route-owned, 56px above its connection, separate from moving message IDs.
- Verification: Studio f1050 DOM anchors and screenshot inspected; TypeScript and all 31 tests passed. No media export.


## 2026-12-18: corrected detached MCP caption
The prior spacing fix did not address ownership: MCP stayed at the route midpoint while its packet moved. Shared Packet now supports a caption in the same translated group; qf3 supplies MCP for client/server packets and removes the standalone route label. Verified live Studio f1050 and f1077: caption/icon and badge/icon horizontal center deltas were under 0.001 screen pixels while packet position changed. Screenshot inspected; TypeScript and all 32 tests passed. No media export.


## 2026-12-18: engine-wide annotation ownership, whole qf3 timeline
- ENGINE: added shared `artworkPoseAt` / `artworkAttachmentAt`; IsoNode uses the exact same pose transform as artwork-linked annotations. NodeLabel honors explicit anchors. Packet/node/badge expose attachment ownership metadata. Canonical AGENTS and Visual DNA now require semantic ownership and current-frame anchors for future videos.
- EPISODE: all booking status variants follow artwork motion, with upright text and visibility tied to Booking. Guest prompt text and plate share the node center. Host gate remains boundary-owned; unknown-link label follows route geometry; all MCP captions stay within packet groups. Framing reserves status motion envelope.
- Verification: live Studio sought one representative point in each of all 40 segments, including closings; no page errors. DOM measurements across diagram scenes: maximum node-name/platform center difference below 0.00001 screen px, packet caption/icon bounding-box center difference below 0.20px (font raster/metric rounding). Screenshots inspected for CH01.S02 and CH06.S02. This was sampled inspection across the whole timeline, not continuous full-video playback. New deterministic coverage samples every diagram scene at introduction/move/settled/end frames and cue starts. `npm run check`: TypeScript plus 34 tests passed; `git diff --check` passed. No media rendered/exported. Working directory E:/Media/quickflow-engine-new, branch qf3. Changes remain uncommitted.


2026-12-18 group-title correction: shared SystemBoundary title now centers on current boundary x + width/2. Studio f1050 title and boundary center both x=1651, computed text-anchor middle; screenshot inspected. TypeScript +35 tests pass. No export.


2026-12-18 latest text reference: shared flat display typography and rebuilt QuickFlow Block font/width metrics applied to qf3 headlines and closing display text. No bevel/outline/depth filter; body/labels stay Arial. Studio f1050 screenshot inspected: computed font QuickFlow Block, stroke/filter none, headline width 1589px within the 1760px region. Font asset generation only, no composition export. TypeScript and 35 tests passed.


2026-12-18 headline/channel reference correction: new QuickFlow Reference font replaces the prior custom block approximation, with triangular A, tall O counters, distinct D and wider M/W. Scene brand names now share its gradient/font; end-screen headline also opts into shared typography. Inspected actual Studio CH05.S02 INVALID DATE RANGE (f19818), CH00.S03, intro channel at local f200; checked outro computed typography. Headline and channel computed QuickFlow Reference with stroke none. CH00.S03 headline bbox width 1705.53px fits 1760px region. New font is reference-directed, not verified source-font identity. TypeScript +35 tests pass. No composition render/export. Prior Bungee/Russo comparisons were browser-only temporary font specimens and were not installed in the project.


2026-12-18 after 09:04 owner readability correction: shared headline/channel/closing text switched to Arial Bold 700, off-white, without custom glyphs or gradient. Removed custom font loading/render barrier and corrected headline wrapping to Arial metrics. Live Studio checked all five supplied scenes at f2020, f4238, f10735, f17795, f23356: computed Arial/Helvetica sans-serif and #F5F8FC; headline widths 976–1212px within 1760px region. All five browser screenshots inspected at Fit preview; no page errors. TypeScript and 35 tests passed. No media export. Working directory E:/Media/quickflow-engine-new, branch qf3; uncommitted.


## 2026-12-18: clearer causal mechanism and synchronized visual teaching

Workspace E:/Media/quickflow-engine-new; branch qf3. Existing uncommitted handoff changes preserved.

ENGINE: reusable MechanismPanel supplies measured wrapping, explicit fields, cue-driven 14-frame value reveals and overflow checks. Permanent Visual DNA / AGENTS rules require meaningful message contents, stable transaction identity, explicit simulation/branch scope, visibly illustrative direction loops and cue-gated results across panels/badges/footer.

EPISODE: src/qf3/teaching.ts supplies content-specific definitions/slots/arguments/results. Current composition uses focused diagram plus semantic panel, explicit two-way date confirmation, neutral backend QRY, a two-night record view, and a full-width Booked versus Unknown comparison with 24-frame diagram crossfade. Generic emphasis no longer replaces meaningful message IDs or flips an exchange without an authored reply. Labels distinguish the booked-room hook counterexample from the separate main simulated stay. Corrected schema/read-only language and long badge framing. Existing chapter JSON visual handoffs updated using their current layout/initialState/preferredComponents fields. No narration, timing, caption or audio regeneration needed/performed.

Verification: npm run check passed TypeScript and all 36 tests. Added coverage for every semantic scene/cue panel fit, first/last/cue poses, date question/confirmation direction, persistent tools/list id 1 and FREE data delayed to the actual cue. Studio sampled all 37 narrated diagram scenes after implementation without page or console errors; screenshots inspected for definition, date confirmation, query, result and explicit failure comparison. Browser playback crossed the date-confirmation cue. Final DOM checks at CH03.S07 local f550/f650 confirmed Checking records / hidden FREE before the cue, and both FREE values plus matching footer/status afterwards. Scoped browser playback checked entering/leaving the new comparison. Full uninterrupted playback and subjective voice listening were not performed. No composition render/export. Changes remain uncommitted.


## 2026-12-18: reference-directed badge/card template families

Workspace E:/Media/quickflow-engine-new, branch qf3. Earlier pending changes preserved; no commit/push or composition export.

ENGINE: templates.tsx adds six bounded SVG BadgeFrame variants (glass/bracket/tab/signal/tag/stack), shared small semantic TemplateIcon glyphs and a typed catalog. Packet identity, OutcomeBadge and SystemBoundary title accept template choices without changing owner anchors. RaisedCard adds glass/icon-row/step/status, with measured title space for icons or ordinals; ordinal templates suppress duplicated numeric title prefixes. MechanismPanel adds fields/steps/icon-list/terminal/status while preserving value cue timing and overflow checks. Reference sheets are preserved in docs/references; docs/TEMPLATE_CATALOG.md documents all implemented families, selection guidance, API examples and restrictions on invented chart/percentage data. AGENTS and Visual DNA link this canonical catalog.

EPISODE: src/qf3/template-plan.ts chooses by scene purpose: tool definitions and capabilities, date/validation steps, protocol excerpts, hotel records, status/error comparison and the ordered closing summary. No random or per-frame template switching. Domain node artwork, narrator, captions and duration unchanged. Plain node names and readable typography remain intact.

Verification: npm run check passed TypeScript and all 38 tests. Coverage renders the selected panel variant at every qf3 semantic cue, checks all footer bounds with the selected card variant, and checks badge/card content retention plus variant diversity. Live Studio inspected CH00.S01, CH01.S02, CH02.S02/S04, CH03.S02/S04/S07, CH04.S02, CH05.S05 and CH06.S01; DOM confirmed every selected family; no page/console errors. Screenshots inspected for all five panel families and four card families. This was scoped template inspection, not uninterrupted full playback. git diff --check passed. Owner visual approval remains pending.


## 2026-12-18: CanonicalHeadline reusable vector type system

Workspace E:/Media/quickflow-engine-new, branch qf3; pending changes preserved, no commit/push.

ENGINE: src/style2/canonical separates local normalized glyph geometry/provenance, official gradient/material proportions, deterministic measurement/line fit, layered SVG rendering and optional bounded frame-driven entrance. Supports English A–Z, 0–9 and required punctuation plus current production symbols; unsupported characters throw explicit code-point errors. Whole-line gradient uses a clipped rectangle in userSpaceOnUse; direct clip geometry and explicit clipRule preserve counters in Chromium. Masks derive bevel bands from the same outlines. IDs are unique per instance/line. Shadow/depth/descenders are fitted; 1080p/4K layout scales uniformly. No font fallback, runtime network, raster-per-phrase generation or media export.

Integrated in SceneCanvas headline/channel, OpeningEmphasis, OutroThanks and QuickFlowIntro; removed their duplicate text face/depth recipes. EngineTypography now handles body/annotation text only. qf3 manual end-screen headline/channel uses the same component; simulation-context baseline adjusted within its reserved heading region. qf3 content, timeline, narrator and subtitles unchanged.

Deliverables: public exports in src/style2/index.ts, docs/CANONICAL_HEADLINE.md with API/examples, provenance, candidate comparison and remaining differences; AGENTS/Visual DNA point to this authority. CanonicalHeadlineLab under Engine-labs provides all five requested examples and a reference-versus-vector page. The tracked public/images/canonical-thumbnail.jpg remains the reference asset.

Verification: npm run check passed TypeScript and 41 tests. New tests cover required/current glyphs, unsupported code points, all qf3 title fits (cap >=40 in its region), deterministic metrics, one/two-line wrapping, explicit fit, 2x/4K measurement, resource ID uniqueness/resolution, full-line gradients, direct even-odd clipping, local reference existence, repeatable SSR and static resting animation equivalence. Browser compared Orbitron, Russo One and Black Ops One specimens (comparison only, no new font assets in engine). Studio inspected all five CanonicalHeadlineLab pages and qf3 CH00.S03, CH05.S02, CH07.S01, OutroThanks and QuickFlowIntro; no page errors. Final screenshots inspected reference/vector comparison, scene headline/channel and both closings, with open counters and shared gradient/material. No uninterrupted video audit, composition render or 4K media export was performed.

Limitations: no exact source font established; reference glyphs are manually reconstructed, others extrapolated. Some counter/leg/junction spacing and simplified reflections differ; second-line natural width is intentionally not stretched to mimic raster variability. Official brand gradient is retained rather than falsely claiming exact source colors. Owner visual approval remains pending.


## 2026-12-18: canonical headline spacing and counter repair
Workspace E:/Media/quickflow-engine-new, branch qf3. Shared CanonicalHeadline now uses tracking 180 / word space 700, lighter bevel/extrusion, opened A/P/R counters and E slots. All polygon contours are normalized to consistent winding: this fixed the observed filled A aperture in Chromium composite masks/clips, which was not caught by geometric point-in-fill checks alone. qf3 heading now reads INPUT SCHEMA while exact API identifiers remain unchanged in body content; working chapter display text updated.

Verification: TypeScript and all 42 tests passed. New regression checks require minimum glyph clearance after extrusion (128 normalized units), word separation and consistent contour winding. Browser Studio checked all seven supplied headline scenes at 1600x1050 Fit; screenshots inspected for Model Context Protocol, Confirm the Dates, Answer with Evidence and the enlarged DATABASE/REPLICATION counter example. Final seven-scene pass reported zero page errors. No audio/timing/caption change or media export. Uncommitted.


## 2026-12-18: uniform headline cap height, balanced phrases and readable spacing
E:/Media/quickflow-engine-new, branch qf3. Fixed the fit algorithm's equal-scale tie, which selected the first legal split and orphaned HOW. Added `fit: fixed` to CanonicalHeadline: no per-title shrinking, with explicit failure if copy cannot fit. SceneCanvas now uses a shared 54px cap height for every kind, centered in its reserved 1760x140 heading region; qf3 end-screen headline also uses 54. Subtitle position adjusted for the two-line region. Tracking 240 / word space 1000, with reduced surface glare. Reconstructed Q counter/tail and W diagonals for clearer distinction.

Verification: npm run check passed TypeScript and 43 tests. Every current qf3 scene is asserted to keep exactly cap height 54 and fit its region; tests cover balanced HOW DOES A REAL / RESULT REACH AI?, fixed-size overflow rejection and glyph clearance. Actual browser Studio checked all six owner-supplied scenes: each reported cap 54, no page errors, and the opening question used the balanced two-line split. Screenshots inspected for opening question, REQUEST ID and BOOKED/UNKNOWN. Existing audio, timing, captions and diagram choreography unchanged. No composition export. Uncommitted.


### Text-density correction — 2026-12-18
ENGINE: documented one primary teaching surface, removed mandatory persistent replay disclaimer, added concise MechanismPanel mode (no repeated eyebrow/note; cue-revealed rows).
EPISODE: qf3 no longer mounts subtitle paraphrases, verbose simulation/context strings, direction-loop footer or two-card evidence strips. Scenes without a detail panel use one cue-selected short takeaway. Hook retains a brief illustrative-example qualifier. Narration, audio, timings and captions unchanged; chapter handoff metadata records the presentation rule.
Verification: npm run check passed TypeScript and 43 tests. Live Studio browser inspected frame150 (Hook: no evidence strip/panel) and frame5080 (discovery: one panel, no evidence strip), screenshots inspected at actual Studio fit. No composition exports. Owner retains visual approval; this was a scoped check, not full-timeline playback.


### Readable headline owner override — 2026-12-18
ENGINE: reusable ReadableHeadline replaces production vector display headings with plain Arial/Helvetica, near-white, natural spacing; CanonicalHeadline remains for channel names only. Shared opening, thanks, CTA and intro slogan updated. EPISODE: qf3 normal scenes and end-screen use the readable heading; normal scene size remains 54px. Browser Studio inspected Hook frame150 and discovery5080 plus OutroThanks/QuickFlowIntro at150 local frames; no exports. TypeScript and43 tests passed before final text-color selector correction. Audio/timing unchanged.


### Annotation material correction — 2026-12-18
ENGINE: SystemBoundary defaults to a plain centered title; OutcomeBadge defaults to rounded glass. EPISODE: all qf3 booking status annotations explicitly use the quiet glass surface. Removed nested tab-title framing and signal dots/dotted underline from these roles. Checks: TypeScript and43 tests passed; live Studio inspected frames150,14150 and14649 (available:true), screenshots inspected. No exports; no claim of whole-timeline visual approval.


### Diagram width correction — 2026-12-18
ENGINE: added bounded horizontal MechanismStrip and rule against squeezing wide diagrams beside panels. EPISODE: qf3 detail data moved below full-width diagram; sequential actor spacing reduced from720 to520 while port-derived routes stay coherent. CH06.S01 camera scale now0.702 versus prior narrow-column approximately0.306. Browser inspected CH06.S01 and CH03.S08, with final CH06.S01 screenshot after spacing change. TypeScript and43 tests passed, including strip field fit across scene/cue states. No exports.


## Terminal end screen — owner correction 2026-12-19

Closing order: Thanks 14:03.533–14:14.100, QuickFlow Intro 14:14.100–14:24.100, End Screen 14:24.100–14:33.100. End screen is the final 270 frames (25923–26192 inclusive) at 30fps, fully inside YouTube's final 20 seconds and 9 seconds long. Total remains 26193 frames. Preserved all substantive scene timing, chapter/scene IDs, narration/SFX assets and translated text. Shifted only closing audio/caption positions; synchronized six-language SRT timestamps, English delivery, Vietnamese Studio review and publishing chapter timestamps. Generator now uses the shared closing finalizer. YouTube Studio end-screen elements remain owner-configured; no render/export/upload performed.


Latest owner revision: OutroThanks shortened to 154 frames / 5.133s with newly generated GuyNeural speech (4.632s), no truncated narration. Thanks starts 25306; Intro starts 25460; final EndScreen starts 25760 and ends 26030 exclusive. Total 867.667s. Six subtitle languages now have 239 cues; only the final outro cues were replaced. Earlier duration records above are historical.


Latest closing implementation: shared policy now Intro → Thanks → EndScreen. Intro frames 25306–25605; Thanks 25606–25759; terminal EndScreen 25760–26029. Total stays 26030 frames (867.667s). Intro narration is 4.968s, GuyNeural, starts 12 frames into Intro. Existing assembly sound ducks to 0.18 during speech, with 6-frame attack and 9-frame recovery. Six subtitle languages and Vietnamese review now have 240 cues; substantive scenes/captions untouched. Publishing chapters group all closings as Closing at 14:03. TypeScript and 57 tests passed; no media export or visual QA performed.


## Video Roadmap System — 20 December 2026

Workspace `E:\Media\quickflow-engine-new`, branch `qf3`. ENGINE: shared roadmap timeline assembly/delivery helpers, VideoRoadmap, optional SceneCanvas/ChapterProgress navigation, CHAPTER X OF N above the existing title, minimal three-state footer; legacy callers remain compatible. EPISODE: actual six CH01–CH06 titles/outcomes, production-specific GuyNeural narration and one ROADMAP segment appended to CH00, with no extra content chapter or composition.

Roadmap interval: frames 1537–1904 inclusive (00:51.233–01:03.500), 368 frames / 12.267 seconds. Standalone narration: 6.864 seconds at +0%, starts 12 frames into the interval. Original hook remains 1537 frames. Every original downstream scene/audio/caption/activation shifts by 368 frames; local durations/cues, original audio hashes and closing order remain unchanged. Total: 26398 frames / 879.933 seconds. Six content chapters; ten original internal chapter records; 41 segments including roadmap. All six SRT languages and Vietnamese Studio reading aid reuse existing text and add two new cues, for 242 cues per language. Publishing package has final chapter and mid-roll timestamps, grouping the closing segments as Closing.

Validation: existing TypeScript/tests include shared navigation/roadmap behavior, single and paged lists, subtitle structures/hashes and audio integrity. Python timeline tests cover idempotence, preserved content offsets, actual chapter counts and stale narration rejection. No composition render/export, browser visual QA or owner visual approval claimed. Owner reviews the roadmap and header in Remotion Studio.

Completed checks: TypeScript, 60 existing/extended TypeScript tests and 3 Python timeline tests passed. Compared against the pre-roadmap Git timeline: all 40 original segments preserve IDs/assets/hashes/local timing, all downstream offsets are exactly +368 frames, and all 240 existing subtitle texts are unchanged in each of the six languages. A repeated production assembly left timeline, narration, activation, subtitles, Studio review and publishing checkpoints byte-for-byte unchanged.


## Opening orientation label — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: optional ChapterNavigation.openingLabel appears in the existing top-right title lane before the first content chapter, without a counter; omitted properties keep existing behavior. EPISODE: The Starting Question is supplied through qf3 roadmap configuration for the opening. Roadmap retains its own heading; Chapter 1 resumes the numbered content navigation. Future opening authoring guidance now focuses on situation/stakes/question and saves detailed mechanisms for content chapters. Current approved qf3 narration/content remain intact.

Verification: TypeScript, 61 TypeScript tests and 3 Python tests passed, including frame zero, 00:21/35/43/49, hook end, roadmap, first content boundary and closing/negative-frame exclusions. Protected file hashes confirm no changes to audio, timeline, activation cues, six-language subtitles, Vietnamese review or publishing artifacts. No regeneration, composition export or visual QA performed; owner Studio review remains pending.


## Owner-supplied channel artwork — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: ChannelName now displays the exact supplied metallic techno PNG, shared by scene chrome, Roadmap, Intro and EndScreen. Original source bytes/alpha/colors preserved; shared viewport frames the lettering, full opacity retains the authored colors, and Intro bottom anchoring reserves slogan clearance with the new aspect ratio. EPISODE: qf3 inherits the shared artwork in place, with no duplicate composition or changes to narration, cues, captions or timeline. Source and repository PNG hashes match (162c95d566ef231f2c7cc8d5d0ef15102c39d1241239d47f5941b5346614e3b4). TypeScript, 61 TypeScript tests and 3 Python tests passed. No media exports or visual QA; owner Studio review pending.
