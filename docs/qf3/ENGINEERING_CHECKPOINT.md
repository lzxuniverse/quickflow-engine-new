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
