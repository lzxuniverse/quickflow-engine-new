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


## Canonical Typography v1.0 integration — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: integrated the supplied QuickFlow-Canonical-Typography-v1.0.zip into the existing src/style2/canonical module. The supplied glyph master, renderer, declarations and TTF match original package bytes. CanonicalTypography is an inline SVG adapter with unique resources; legacy CanonicalHeadline delegates to it with shared safe-zone fitting and explicit whole-label readable fallback. Old independent geometry/material rendering was replaced. SceneCanvas (qf2/qf3/roadmap/defaults), OpeningEmphasis, OutroThanks and the existing motion/typography labs consume the centralized system. Body/labels/code/subtitles and compact navigation remain readable. Approved channel PNG, logo and tagline assets/components remain unchanged; generated specimens are not production replacements.

EPISODE: qf3 inherits the shared display integration in place; no new composition, episode overrides, content, timing, audio or caption changes. Agent instructions and canonical Visual DNA/creative/engineering documentation now reference the one v1.0 authority. The original ZIP and supplied references remain local.

Verification completed: TypeScript and 66 JavaScript/TypeScript tests (including four supplied package tests), plus 3 Python tests passed. Existing Remotion entry point successfully compiled to a JS bundle at out/canonical-typography-bundle without exporting media. Package byte equality, 44-character TTF cmap, geometry/material bounds, multi-instance SVG IDs, deterministic wrapper animation, whole-label fallback and current qf2/qf3 headline fit were checked. Git comparison confirms unchanged protected brand assets, readable typography implementation, episode source, audio, timelines and SRT. Final owner visual review in the existing CanonicalHeadlineLab/Studio remains pending. No automatic visual QA or composition render/export was performed. The initial bundle output was preserved separately under ignored out/.


## Canonical word-spacing correction — owner feedback, 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: spacing.mjs now provides bounded exterior-ink kerning within alphanumeric words, with an 8-unit minimum clearance, 72-unit real word gap, 40-unit spaced-hyphen gap and 35-unit maximum tightening. Repeated spaces normalize; kerning does not cross word breaks. Letter contours and metallic/flat/mono materials remain unchanged. The L–T advance in RESULTS is now 54 units versus the original 84; all treatments use identical shaped geometry. The flat font is regenerated from the shared shaper with matching metrics/387 OpenType GPOS adjustments, without a second kerning implementation. EPISODE: qf3 and every other shared display consumer inherit this Engine correction; no title-specific character offsets, copy changes, timeline/audio/caption changes or artwork replacement.

Verification: TypeScript, 68 JS/TS tests plus 3 Python tests passed. Regression tests cover sentence word boundaries, LTS, all alphanumeric pairs/triples for minimum scanline clearance and equal geometry across treatments. Original supplied SVG/TTF contours verified unchanged; all TTF alphanumeric pair values and space metrics match the shared shaper. Existing qf2/qf3 headline fit tests passed. Remotion entry point compiled to out/canonical-typography-spacing-bundle (JS only). No visual QA or composition media export performed; owner visual review remains pending. The earlier package-byte identity note is historical: the original ZIP/glyph master remains intact, while spacing and the derived TTF are intentionally refined by this owner correction.


## Packet-caption clearance and scene-title size — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: normal canonical scene-title cap height reduced from 54 to 40 via shared sceneDesign tokens, inherited by SceneCanvas and the normal lab title examples. Compact top-right chapter labels/counters retain readable navigation typography; approved channel artwork remains unchanged. Shared packetCaptionAt derives caption pose from current packet position/heading and visible route geometry, then chooses the nearest collision-free upward/lateral correction with measured text bounds and 8-unit connector clearance. No text hiding, route changes or per-scene character offsets.

EPISODE: qf3 captioned replay packets now supply current framing anchorRoutes to Packet.captionRoutes; all current scenes inherit the shared mechanism. Verification: TypeScript, 70 JS/TS tests and 3 Python tests passed; Remotion JS bundle compiled to out/packet-caption-header-bundle without media export. Connector-bend/reverse/crossing tests and CH04.S05 continuity poses passed. A separate 202-position check of RECORD on the actual forward/return routes found no caption bounds outside current camera framing; the nearest-safe resolver kept the vertical offset at its default -35 in that sample. Audio, timeline, activation cues, SRT and approved channel source remain unchanged. No automated visual QA or composition export performed; owner reviews visual hierarchy/placement in Studio.


## Distinct actor identity palette — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: central ten-color palette adds green #34D399, orange #FB923C and neon green #A3E635 (plus pink/indigo). SceneCanvas.actors/DiagramActorColors allocate distinct object accents from a complete stable roster; same-role actors receive different colors. Sorted-ID assignment is independent of input order, active state and visible subset. Missing/duplicate IDs and exhausted palette fail explicitly. Assigned colors propagate through IsoNode, semantic artwork, special model/client/server assemblies and shaded GlassBox/IsoPanel surfaces; custom managed artwork consumes an accent callback. Platform cyan/navy, status semantics and approved vendor marks are separate.

EPISODE: qf3 uses one five-actor roster throughout. Guest silver #E2E8F0; AI Model violet #A78BFA; MCP Client cyan #22D3EE; MCP Server orange #FB923C; Booking System green #34D399. Diagram subsets and backend example variants retain these identity colors. Removed redundant category-only accent props from qf3. No narration, timing, route, caption or composition identity changes.

Verification: TypeScript, 73 JS/TS tests and 3 Python tests passed; Remotion JS entry bundle compiled to out/distinct-actor-colors-bundle without exporting media. Tests cover uniqueness for repeated roles, palette capacity/duplicate rejection, input-order stability, visible-subset stability, actual assembly color propagation/platform separation and all qf3 scene actor rosters. Protected audio/timeline/cue/SRT/channel/platform files remain unchanged. No automated visual QA; owner performs final Studio visual review. Documentation/agent rules now enforce unique identity accents over the older category-only restriction.


## Chapter progress visibility — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: ChapterProgress now uses central chapterProgressDesign with completed green, bright cyan current fill, pale current outline/playhead and slate upcoming segments. Current/completed/upcoming heights are 12/8/6px on one baseline. Active fill/playhead derive from actual chapter-time fraction; seeks, chapter boundaries and before/after content states are deterministic. Footer remains text-free. EPISODE: qf3 inherits the shared change from its existing authoritative six-chapter navigation, with no timing/content/audio/caption changes.

Verification: TypeScript, 74 JS/TS tests and 3 Python tests passed; existing Remotion entry bundled successfully at out/chapter-progress-bundle (JS only). Checks cover four completed/one current/one upcoming at chapter 5 midpoint, partial fill width, start/end transitions, reverse seeks and legacy-call compatibility. Protected narration/timeline/activation/SRT remain unchanged. No automatic visual QA or media export; owner Studio review pending.


## Uniform canonical scene headings — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. Root cause: unsupported technical characters triggered whole-label Inter Tight/cyan fallback for individual scene headings, while supported headings used canonical flat/gradient. ENGINE: added underscore, comma, right arrow and not-equal to the central contour/font generator (48 glyphs; TTF Version 1.002); regenerated the shared SVG glyph master and TTF, preserving existing contours and the optical spacing rules. SceneCanvas now selects strict glyph handling so a future missing symbol cannot silently change a scene header's font/color/size. Every current qf2/qf3 scene headline has complete coverage and uses canonical flat, the central gradient and the 40px fixed cap height. Compact chapter title/counter remains in the separate shared readable navigation style.

EPISODE: qf3 technical headings such as DEFINITION ≠ RESULT and CHECK ≠ RESERVATION inherit the Engine correction without copy changes or episode typography overrides. Verification: TypeScript, 75 JS/TS tests plus 3 Python tests passed; current headline coverage/fit, explicit unsupported-header failure, representative technical-title style consistency and TTF cmap checks passed. Remotion JS bundle compiled at out/uniform-scene-headlines-bundle. Protected scene copy, channel artwork, audio, timeline and SRT unchanged. No automatic visual QA or media export; final owner Studio review pending.


## Neon chapter-navigation title — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: central chapterNavigationDesign sets audience chapter labels to neon green #A3E635, with subordinate counter #91A7BE. SceneCanvas and EngineTypography consume the same tokens; generic gray heading CSS now excludes these labels/counters. EPISODE: qf3 inherits the new title color, including its opening orientation label. Readable fonts, 24px/16px sizing, position, scene typography, audio/timeline and subtitles remain unchanged. TypeScript and 76 JS/TS plus 3 Python tests passed, including style/attribute consistency and existing navigation behavior. No visual QA or media export; owner Studio review pending.


## Concise canonical title copy — owner-approved update

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: authoring guidance now requires one concrete uppercase teaching phrase, usually 2–6 words, with meaningful technical identifiers/contrasts preserved; this is editorial guidance, not runtime truncation or a hard word-count limit. Central canonical flat/40px/spacing policy remains unchanged. EPISODE: updated exactly ten scene heading fields in place, including AN UNVERIFIED ANSWER, REAL DATA THROUGH TOOLS, FROM TOOL RESULT TO AI, MCP AND BACKEND CONNECTIONS, THE TOOL WORKFLOW, TOOL SELECTION, REQUEST CORRELATION, RESPONSE CORRELATION, ONE PATTERN ACROSS TOOLS and MCP AND MODEL RESPONSIBILITIES. Existing example IDs/values and explanations remain in their panels/narration.

Verification: TypeScript, 76 JS/TS tests plus 3 Python tests passed, including complete glyph coverage and fixed-size fit for every current qf3 heading. Diff review confirms only ten heading values changed in scene data; chapter names, other scene fields, source creative packages, audio, activation/timeline and multilingual SRT remain unchanged. No media exports or visual QA performed; owner Studio review pending.


## Comparison-card UI and brighter chapter progress — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: MechanismPanel concise/status now has a dedicated semantic-icon header with an accent title, quiet navy layered surface and complete border, plus three individually padded data cells for the actual QF3 comparison. Shared statusPanelDesign/statusPanelMetrics centralize materials, wrapping, vertical balancing and overflow rejection; typography CSS protects the title/label/value hierarchy. Entire field cells retain their original 14-frame cue reveals and fixed positions. Full-detail panel variants retain their existing API/behavior. ChapterProgress colors are now active green #39FF88 (completed), bright cyan #6EFAFF (current), teal #15566A (active track), pale #E7FEFF (outline/playhead), and slate #475569 (upcoming). Existing chapter-fraction fill and 8/12/6px state heights remain unchanged.

EPISODE: qf3's CH05.S05 Booked/Unknown comparison and outgoing transition use the same shared card renderer with result/warning header icons. Original outcome copy, cyan/orange accents, field data, scene dimensions and cue timings remain unchanged. Its existing six-chapter footer inherits the brighter palette. Narration, audio, timeline, subtitles and approved channel artwork were not changed by this task.

Verification: npm run check passed TypeScript, 78 JS/TS tests and 3 Python tests. Added deterministic coverage for actual comparison-card bounds/padding, all original field values/cues, hidden/revealed field surfaces, overflow rejection and protected text colors. Progress checks confirm higher luminance than the previous green/cyan tokens and greater than 4:1 luminance contrast against upcoming segments, alongside the existing chapter-boundary/seek/partial-fill checks. The existing Remotion entry point compiled successfully to out/status-cards-bright-progress-bundle (JavaScript only). git diff --check passed. No composition rendering/export or automatic visual QA was performed; owner Studio visual review remains pending. Existing unrelated and earlier uncommitted work is preserved.


## Focused snapshot-versus-reservation scene — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: clarified the existing adaptive-topology contract in Visual DNA and AGENTS: omit unexplained isolated participants in focused explanatory beats; preserve intentionally explained disconnection; never invent a connector or execution for visual completeness. Existing actor-selection-driven layout/framing/port APIs need no implementation change.

EPISODE: CH04.S06 CHECK ≠ RESERVATION now selects MCP Server and Booking System instead of Guest plus the backend. Existing shared sparse layout and framing automatically redistribute/reframe the selected pair and preserve its backend conduit. The evidence panel already states available:true / Free when queried / A later booking can change this; its copy, cues, Can change badge and original response context remain unchanged. No Guest-to-backend booking route was introduced. Narration/audio, scene timing, subtitles and other scene actor selections are unchanged.

Verification: npm run check passed TypeScript, 78 JS/TS tests and 3 Python tests, including existing sparse-diagram coverage, cue attachment/continuity and protected narration assets. Scoped live Studio DOM checks at f18875, f19075 and f19260 (CH04.S06) confirmed exactly MCP Server and Booking System, one server-booking conduit, and the original evidence fields; Guest is absent. This was a scoped browser DOM check, not subjective visual/audio approval or an automated visual QA loop. git diff --check and protected teaching/timeline/activation/narration/SRT diffs passed. No rendering/export. Owner retains final visual review in the active qf3 composition.


## Channel nameplate and one-shot border sheen — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: ChannelName now supports a shared nameplate presentation around the exact approved PNG: navy face, subtle silver rounded border, proportional padding and a silver-white border-only sheen. channelNameplateDesign centralizes dimensions/materials. channelNameplateSweepAt derives one 1.15-second pass after a 0.15-second delay from the existing 1.5-second visibility threshold, using global StageTiming frame/FPS and ignoring scene entrance origin. There is no wall-clock/CSS animation, looping, logo filter or new audio. Shared SceneCanvas (including roadmap) uses the plate; shared EndScreen uses it statically. Plain remains compatible for direct/hero use, including the existing Intro wordmark entrance. Updated existing Visual DNA, typography authority and agent instructions.

EPISODE: qf3 inherits the plate and opening sheen through shared consumers, with no episode source edits in this task. The existing headline, channel image/crop/position/width, narration/audio, captions, chapter times and diagram behavior are preserved. Earlier uncommitted episode revisions remain intact.

Verification: npm run check passed TypeScript, 79 JS/TS tests and 3 Python tests. New coverage checks FPS independence, scene-remount non-repetition, deterministic seeking, unchanged inner image markup, static/plain compatibility, title-lane clearance, proportional bounds and unique/resolved SVG gradient IDs. Existing approved-image SHA-256 verification passed. Remotion entry point compiled to out/channel-nameplate-bundle (JS only). Scoped live Studio DOM checks at f44/f45/f67/f90/f19260 and reverse seek to f67 confirmed opening visibility, active then absent sheen, static later nameplate, unchanged source/filter:none and separation from the title lane. Final owner visual approval remains pending; no screenshots, automated visual QA loop or media rendering/export were performed. git diff --check and protected asset/audio/timeline/caption diffs passed; existing episode source diffs predate this task.


## Open animated channel underline replaces nameplate — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: removed the enclosing nameplate/background/border implementation and tokens after owner correction. ChannelName underlined now renders the original PNG with a 1.75px brand-gradient underline 3px below the existing artwork viewport; dimensions scale with wordmark width. Shared channelUnderlineAt uses the global StageTiming frame/FPS for a smooth 0.6-second left-to-right reveal beginning at 1.55 seconds and one 1.05-second highlight glide beginning at 2.05 seconds. The line then stays static and does not restart on scene/chapter remount. The deprecated nameplate prop value maps to this same open underline for source compatibility; there is no remaining plate renderer. SceneCanvas/roadmap and EndScreen use the centralized underline; the Intro hero stays plain. Updated the existing Visual DNA, typography authority and agent instruction sections, replacing the rejected recommendation.

EPISODE: qf3 inherits the change through its shared consumers. No episode source, logo image/crop/position/width, headline, narration/audio, timing or subtitle edits were made by this task. Earlier uncommitted changes remain intact.

Verification: npm run check passed TypeScript, 79 JS/TS tests and 3 Python tests after correcting a test-only exact floating-point comparison to an epsilon check. Coverage includes frame/FPS consistency, smooth partial draw, one-shot timing/remount behavior, reverse seeks, no enclosing rect/filter, original image markup, legacy/plain variants, gap/title clearance, proportional scaling and unique gradient IDs. Existing PNG SHA-256 check passes. Remotion JS bundle compiled to out/channel-underline-bundle with no media export. Scoped live Studio DOM checks at f45/f56/f77/f100/f19260 and reverse seek f56 confirmed zero enclosing rects, partial then full underline, one traveling highlight, no later replay, image filter:none and separation from the headline. Owner retains final visual approval; no screenshots, automatic visual QA loop or composition export were performed.


## Engine reuse audit and completion — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3; audit started from clean commit a48c0e0. Reviewed current QF3 consumers, shared Style 2 exports/components, episode adapters, roadmap/closing/caption scripts and current production instructions. No production source from other repositories was used.

| Recurring QF3 concern | Shared reuse status |
| --- | --- |
| Canonical glyphs, optical spacing, strict fixed-size scene titles | Central canonical master/renderer and SceneCanvas; existing coverage/fit regressions |
| Original channel PNG and open animated underline | Central ChannelName/tokens/global frame clock; image integrity and one-shot timing coverage |
| Chapter topics/counter, roadmap and bright footer progress | Shared navigation/VideoRoadmap/ChapterProgress and reusable roadmap timeline/delivery scripts; episode supplies actual ordered metadata/narration |
| Distinct actor colors, functional shapes, references and synchronized artwork | Shared roster allocator, registry, artwork/motion and reference helpers; episode supplies functional actors and truthful topology |
| Port-derived routes, caption clearance, attachments, sparse spacing and framing | Shared routing/layout/attachment/camera helpers; topic-specific scene geometry remains an adapter |
| Grouped strips, takeaway cards and large comparisons | Shared MechanismStrip/MechanismPanel/TakeawayCard and metrics; newly exposed through the normal public entry |
| Chapter latching and replay coalescing | Promoted the remaining QF3-local state algorithm into shared chapterActivityAt; QF3 now delegates and retains its original chapter/cue adapter |
| Voice, cue timing, caption sidecars, roadmap insertion and terminal closing | Existing shared configuration/helpers preserved; accepted episode script, timings, translations and outputs remain episode data |

ENGINE changes: completed the public API for MechanismStrip/panel metrics and central navigation/progress/status/underline tokens; extracted generic chapter activity/coalescing without episode labels/imports; corrected the existing QuickFlowDefaults example to use a complete color roster, distinct functional shapes, platform-side ports and concise shared canonical titles. Removed obsolete conflicting typography/channel/rotation/navigation-color rules from AGENTS/Visual DNA, clarified strict scene-header handling in creative/engineering guidance, reconciled card/navigation references and added a concise reuse map inside the existing Engineering Playbook. No new stage, input schema, dependency, generator framework or QA pipeline.

EPISODE changes: QF3 imports panels through the public engine API and delegates chapter-state calculation. Its story, actor/scene selection, authored geometry, panel copy, source inputs, measured narration/audio, timeline/activation JSON, subtitles and approved channel artwork are unchanged by this audit. Keep topic-dependent hook writing, learning outcomes, semantic field values and actor visibility decisions local; they cannot be honestly replaced by generic runtime guesses.

Verification: npm run check passed TypeScript, 81 JS/TS tests and 3 Python tests. Added generic non-QF3 coverage for earliest activation, same-direction non-restart, real response switching, independent conduits, chapter reset, reverse seeks and immutable source events; public API/default-example coverage confirms unique colors/functional shapes/canonical flat header/underline. Existing QF3 cue/continuity/attachment/navigation tests pass. Shared production dependency scan found zero imports from episode folders. The existing Remotion entry point bundled successfully at out/engine-reuse-audit-bundle (JavaScript only). Scoped live Studio DOM checks at f77/f19260 confirmed expected actors, canonical headers, opening-only underline sheen and chapter navigation. Protected source/audio/timeline/caption/artwork diffs and git diff --check passed. No screenshots, media exports or automated full-video visual QA. Final content/topology visual approval stays with the owner.

Release boundary: local main is 22 commits behind this branch (main 3de5ac3, branch HEAD a48c0e0), in addition to this uncommitted audit patch. Reviewed engine changes must enter main through the normal integration workflow before a future video branched from main can inherit them. No merge, commit, push or publish was performed. AGENTS now explicitly requires recording the inherited engine commit in the existing next-episode checkpoint. Shared reuse/regressions reduce repeated technical fixes; they do not certify unreviewed future scripts or layouts.


## Owner-authorized Git synchronization — 20 December 2026

Owner explicitly authorized committing, fetching, pulling, rebasing/merging and pushing the engine integration needed for existing/future videos. A fresh fetch resolves the audit's earlier local-only release observation: origin/main d7176a0 already contains a48c0e0 via PR #11; the local main pointer was stale. The fetched main and QF3 source trees are identical before this audit patch, so the remaining code integration is the reusable-engine audit itself.

Authorized release scope is main plus active production branches qf3/qf2. Preserve the published merge history; rebase only the new unpublished audit commit onto fetched main, then fast-forward the production branches where ancestry permits. Historical agent branches/worktree references and the unrelated dev branch are not production bases and remain untouched. No GitHub Actions/workflow files exist in the fetched release tree; no media rendering/export or publishing command is part of synchronization. Existing root/engineering instructions now distinguish explicit Git authorization from a routine episode handoff, and require future productions to start from updated main and record their inherited engine commit.

The audit has already passed TypeScript, 81 JS/TS plus 3 Python tests and a non-exporting Remotion JS bundle. Recheck the integrated tree and verify actual remote branch heads after push; report those final Git results in the handoff rather than treating this pre-integration checkpoint as proof of a completed push.

Integration follow-up: the first actual Windows branch checkout exposed a real asset-integrity defect: core.autocrlf=true converted three approved vendor SVGs to CRLF while registry hashes describe the original LF bytes. Added repository `.gitattributes` with public/**/*.svg -text, restored the exact tracked blobs (no artwork or expected hash changes), and extended the existing integrity check to exercise Git's Windows checkout filter for each unique registered SVG. The shared fix protects future clones/checkouts without changing global Git configuration or weakening provenance checks.


## Exact Lime / Cyan chapter progress colors — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: chapterProgressDesign now uses owner-specified Lime #00FF00 for completed chapters and Cyan/Aqua #00FFFF for the current chapter fill. Preserve existing dark track, pale outline/playhead, upcoming slate #475569, state heights and elapsed-chapter fraction. Updated current Visual DNA/agent color references. EPISODE: active qf3 inherits these tokens through shared ChapterProgress, with no local override, scene/source/audio/timeline/caption changes. Older video sources/branches are not updated.

Verification: TypeScript, 81 JS/TS and 3 Python tests passed via the existing npm run check. Scoped live Studio DOM at qf3 f20000 confirmed four completed Lime segments, one current Cyan partial segment and one slate upcoming segment, with computed RGB (0,255,0)/(0,255,255) and opacity 1. git diff --check passed. No new tests, rendering/export, screenshot inspection or visual QA loop; owner retains final visual review.


## Continuous brand-gradient chapter progress — 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: ChapterProgress now paints completed segments and current elapsed fill with one horizontal userSpaceOnUse gradient spanning the entire segmented bar, including gaps. chapterProgressDesign.activeGradient directly references the canonical typography gradient: #D946EF / #7563FF / #22D3EE at 0/50/100%. Coordinates derive only from the full bar bounds, not completed count or elapsed fill. Upcoming uses #263B51; existing track and border/playhead colors remain. Solid completed/current token names remain compatible endpoint aliases, not separate active palettes.

Color-only scope: no changes to segment count, width/height, spacing, radii, margins, footer position, state tracking, elapsed-fraction calculation, visibility, animation, roadmap/navigation metadata, chapter title/counter or other visual systems. Added only the SVG paint resource and fill references. Updated the existing footer regression for exact shared stops, frame-stable full-bar coordinates, unique resource IDs, unchanged geometry/state/partial fill, legacy-call compatibility and no extra effects/text. Reconciled obsolete solid progress-color descriptions in AGENTS and Visual DNA, including the roadmap paragraph. No new component, schema, stage or QA pipeline.

EPISODE: active qf3 inherits the shared paint with no episode-specific styling or source/timing/audio/caption changes. Scoped deterministic Studio DOM checks at f7000 and f20000 confirmed the same gradient coordinates x622..1298 / y1031 and exact 0/50/100 stops, shared paint across all completed/current filled segments, muted upcoming and unchanged 96px segments / 20px gaps / 8,12,6px heights / 4,6,3px radii. This is integration evidence, not subjective visual approval. Older episode source/branches remain untouched.

Verification: npm run check passed TypeScript, 81 JS/TS tests and 3 Python tests. The existing Remotion entry point compiled to out/chapter-brand-gradient-bundle (JavaScript only). git diff --check and protected episode/assets/audio/config diffs passed. No media rendering/export, screenshots or AI visual QA loop. Owner performs final visual review in Studio.


## Full brand range across elapsed progress — owner correction, 20 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: ChapterProgress now fits its one shared canonical Magenta/Violet/Cyan gradient to the elapsed painted span, from the first segment's left edge to the rightmost visible completed/current fill edge. This explicitly supersedes the preceding fixed-full-bar mapping that hid Cyan in future segments. The unchanged segment state/fraction/geometry calculation is evaluated once and reused by both painting and geometry. At chapter boundaries with zero new fill, the gradient ends on the last completed segment, not inside the empty gap; before progress a tiny unused resource span avoids a degenerate gradient without inventing fill. Full completion still covers the full bar. All segments keep one shared paint; no per-segment reset.

EPISODE: qf3 inherits the shared change. No local styling, chapter count, width/height/gaps/radii/position, current marker/outline, elapsed-fraction calculation, visibility, narration, audio, roadmap metadata, subtitles or actor/diagram colors changed. Upcoming remains #263B51. Updated existing AGENTS/Visual DNA policy to replace the superseded coordinate requirement. Older episode code and branches remain untouched.

Verification: TypeScript, 81 JS/TS tests plus 3 Python tests and the non-exporting Remotion JS bundle passed. Existing footer regression now covers early first-chapter progress, each representative chapter boundary, half-filled later chapters, empty/full states, all three central stops, unchanged geometry, shared SVG resources, reverse seeks and legacy calls. Scoped live qf3 DOM checks at f3526/f9513/f17343 confirmed gradient end equals painted end (669.9851988899168 / 834 / 1018) with exact 0/50/100% brand stops, including the original chapter-4 complaint position. No screenshots, AI visual QA loop or media export; owner retains final visual approval. git diff --check and protected episode/assets/audio/config diffs passed.


## Balanced journey-card text — 21 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: shared VideoRoadmap now uses public roadmapCardMetrics to center the complete readable title/outcome stack vertically in each existing card. The ordinal has a separate centered column and vertically aligns with the full copy stack; title/outcome retain the same shared left reading gutter. Existing Arial font boxes, actual advance checks, unchanged 32/26/24px sizes, 38/32px line spacing and a 14px visual title/body gap support one/two-line content without shrinking or clipping. The previous top-pinned title baseline left 13px above / 76px below the actual QF3 text; new measured padding is 49px above and below.

EPISODE: all six qf3 journey cards inherit the shared metric. Card positions/dimensions, two-column row-major order, labels/outcomes, page logic, reveal cues, narrator/audio/timeline, navigation/progress and subtitles are unchanged. No episode-specific coordinate/style override or older episode update. Updated existing Visual DNA/agent guidance and the normal engine export; no new component, schema, phase or QA pipeline.

Verification: npm run check passed TypeScript, 82 JS/TS tests and 3 Python tests. Added meaningful short/wrapped-copy, safe padding/gutter, ordinal centering and overflow coverage; actual six-chapter QF3 metadata passes the same shared metrics. Remotion entry compiled to out/roadmap-card-balance-bundle (JavaScript only). Scoped live Studio DOM at qf3 f1860 confirmed all six 850x178 cards keep their original positions, all title/outcome stacks have equal 49px vertical padding, ordinal center is y89, both text roles share x78, and reveal opacity remains 1 at the approved reading hold. No screenshots or automatic visual QA loop; owner retains final Studio review. No media export. git diff --check and protected episode/audio/timeline/caption/assets/config diffs passed. The cold check/bundle commands yielded ongoing sessions; the slowest individual printed test was the existing qf2 source-asset/hash check at about 1.04 seconds.

## Narration-led semantic card reveals — 21 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: shared textTiming owns complete-title/body fades, measured spoken-phrase lookup and chronological single-card selection. RaisedCard/TakeawayCard, EvidenceLayout and ResultCard/TakeawayLayout accept optional CardTextTiming; untimed callers remain compatible. MechanismPanel/MechanismStrip hide complete future fields and fade their label/value group once; optional titleAt supports a newly introduced heading. Final wrapped geometry remains reserved throughout. Updated Visual DNA, template catalog, engineering playbook and AGENTS instructions; no typewriter, per-episode renderer, package schema, production stage or QA pipeline.

EPISODE: qf3's presentation adapter resolves existing cue indices and measured narration words, including the existing audio offset. Nineteen rendered takeaways now each receive a readable window; selection follows speech order and no longer skips the first card when multiple source cards share cue zero. Tool arguments, validation, result limits, error cases and recap fields appear at their explanatory cues. Related established payloads remain available as context. Booked and Unknown comparison panels enter when each alternative is introduced and remain for comparison. Outgoing panel transitions use the previous segment's actual timing. Original copy, package, narration assets, audio, captions, scene lengths, roadmap, navigation and publication timestamps remain unchanged. Older episode sources/branches were not updated.

Verification: npm run check passed TypeScript, 86 JS/TS tests and 3 Python tests. Coverage includes measured phrase normalization/occurrence/missing-phrase errors, reverse seeks, complete-text geometry stability, hidden future fields without double opacity, every rendered takeaway window and semantic timing regressions. The existing entry point bundled to out/semantic-text-cues-bundle (JavaScript only). Scoped live Studio DOM confirmed title-before-summary at f100/f150; sequential question/missing-values/next-action at f19672/f19732/f19932; Discover/Call/Result at f23884/f23954/f24024; and left-before-right comparison at f22316/f22436. These are deterministic integration checks, not final visual approval. git diff --check and protected asset/config/source-package/audio/timeline/caption diffs passed. No media export, screenshots or visual QA loop; owner retains final Studio review.

## Separated roadmap ordinal and copy — owner reference, 21 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: existing VideoRoadmap now gives each chapter number a dedicated left lane, a thin vertical divider and a 20px gap before the common title/outcome edge. The ordinal uses 48px bold Arial and the existing canonical Magenta/Violet/Cyan gradient. Titles retain readable 32px bold off-white; outcomes retain 26px regular text with a quieter muted color. Shared roadmapCardDesign owns role colors, while roadmapCardMetrics reserves the wider number/divider lane and preserves vertical balance and wrapping. EngineTypography explicitly protects the three semantic text roles from its generic body-fill rule, which previously flattened the intended color hierarchy. Exported the same shared token through the existing engine entry point and updated authoritative Visual DNA, AGENTS and template guidance. No new component, typography system or episode override.

EPISODE: qf3 inherits this shared treatment for all six actual roadmap chapters. Its source metadata/copy, card/grid dimensions, chapter order, reveal frames, narration, audio, subtitles, timeline and navigation remain unchanged. Older episode sources/branches were not updated.

Verification: npm run check passed TypeScript, 86 JS/TS tests and 3 Python tests. Existing roadmap regressions now check divider coverage, actual brand-token reuse, CSS role protection, padded number/divider/copy separation and short/wrapped-copy fit. The entry point bundled to out/roadmap-number-lane-bundle (JavaScript only). Scoped Studio DOM at qf3 f1860 confirmed six 48px number labels with the same gradient resource and exact #D946EF/#7563FF/#22D3EE stops; numbers occupy x27.30..80.70, divider x100/y41..137, title/outcome share x120, and computed colors are #F2F7FF/#A2B3C7 with original 32/26px sizes and opacity 1. Protected episode/package/assets/config diffs and git diff --check passed. No media export, screenshots or visual QA loop; owner retains final Studio review.

## Readable packet speed and two-block spacing — 21 December 2026

Workspace E:/Media/quickflow-engine-new, branch qf3. ENGINE: createPacketReplay / packetMotionDesign now provide deterministic projected-distance motion at 110 composition pixels/second, with a two-second minimum travel window, existing 0.6-second hidden reposition gap and one-third-second endpoint fades. The same diagramViewAt camera calculation is consumed by drawing and timing. A memoized frame schedule accumulates phase through route/camera morphs and restores it on reverse seeks; geometry changes do not apply a fresh duration modulo. Arrival data drives receive effects and the first-flight audio window. A narrated direction change interrupts the old flight without inventing a completed arrival. Fixed-duration helpers remain available to untouched legacy consumers; future/current production uses the shared distance-aware API.

Shared spreadSparseNodes now shortens exactly-two-block horizontal inward-port gaps to 2/3 of their former expanded spacing, moving nodes around the same center. Three-block spacing remains unchanged; vertical/dense topology and node dimensions remain intact. Routes, packets, annotations, references and fitted boundaries use the same node geometry. Updated Visual DNA, AGENTS, engineering workflow table and normal engine exports; no new production stage, input fields or episode-local speed algorithm.

EPISODE: qf3 uses a presentation adapter for its actual chapter/flow interruption windows and existing scene geometry. It caches stable poses and the 48-frame layout transitions, samples the shared camera, and delegates all travel/phase math to the engine. Removed the production's fixed 120-frame replay and separate receive-clock assumptions. Port/platform receive effects now consume the rendered flight's arrival. Existing first-flight SFX windows end at arrival, interruption or the existing scene limit; coalesced continuing markers no longer schedule duplicate sounds (25 retained starts versus 33 former source-card starts). Source audio files, narration, scene lengths, cue metadata, subtitles, roadmap and publication timestamps are unchanged. Old episode sources/branches remain untouched.

Verification: npm run check passed TypeScript, 88 JS/TS tests and 3 Python tests; the added interrupted-flight assertion also passed its targeted shared regression. Checks cover projected speed across lengths/scales/FPS, short-route reading time, route-morph phase continuity, reverse seeks, real/interrupted arrivals, two-block gap ratio, preserved node sizes and bounded one-shot audio windows. The entry point bundled to out/readable-packet-motion-bundle (JavaScript only). Scoped Studio DOM at qf3 f6450/6451 and f6900/6901 measured 110 px/s on both affected routes, replacing the previous approximately 289/107 px/s discrepancy. At f6336 the Client had no receive flash; f6337 introduced the arrival and inward/platform flash together. Protected assets/config/old-episode/package/narration/timeline/caption diffs and git diff --check passed. No screenshots, media export or visual QA loop; owner retains final Studio review.
