# qf3 — ready-to-use CG testing prompt

```text
You are CG, independently testing this QuickFlow video in live Remotion Studio using browser debugging. Inspect and report; do not edit production source.

TARGET
Production: qf3 — How Model Context Protocol (MCP) Actually Works
Workspace: E:\Media\quickflow-engine-new | branch: qf3 | composition: qf3
Studio: http://localhost:3000/qf3
1920×1080 | 30 FPS | 27,721 frames | 924.033 seconds (15:24.01).
Timecodes below are MM:SS.frames at 30 FPS, not decimal seconds.
English narrator: en-US-GuyNeural. Separate subtitle delivery; no burned-in narration captions.

CHAPTERS AND TIMESTAMPS
00:00.00 (f0) — Opening Hook [CH00]
01:06.07 (f1987) — The Missing Connection [CH01]
02:54.10 (f5230) — Tool Discovery [CH02]
05:19.25 (f9595) — Tool Selection and Execution [CH03]
08:34.07 (f15427) — Grounded Results [CH04]
10:47.15 (f19425) — When Things Go Wrong [CH05]
13:10.17 (f23717) — What MCP Really Does [CH06]
14:18.17 (f25757) — Build It With AI [build-it-with-ai]
14:59.27 (f26997) — QuickFlow Intro [quickflowintro]
15:09.27 (f27297) — Thanks for Watching [thanks-for-watching]
15:15.01 (f27451) — End Screen [CH07]
OUR JOURNEY overview: 00:51.07

APPROVED CONTENT SUMMARY
Follow a simulated, read-only Room 101 hotel-availability question through application/host, model, MCP client, MCP server and hotel backend. Discovery provides tool definitions; confirmed room/date arguments lead to a correlated tools/call (id 2), backend lookup, returned result and grounded answer. Room identifiers are strings. The booked-room hook is a counterexample, separate from the main simulation. Schema describes expected arguments; the server validates them. A successful booked/unavailable result differs from an execution failure; checking availability does not reserve a room or guarantee future availability. The recap closes the complete guest-to-answer workflow. Build It With AI follows recap with exactly three complete prompts (TypeScript/Node.js, Python, Go) for a local simulated MCP demo, before channel closing. OUR JOURNEY presents all seven content chapters together. Transport/authentication implementation and broader MCP features are outside this conceptual explainer.

EXISTING NARRATION AND SCENE REFERENCES
Existing metadata (optional read-only access in the authorized workspace):
- src/qf3/timeline.generated.json: current chapter/segment starts, measured audio and existing cues; segment IDs CH00.S01 through CH06.S03, plus implementation/closing entries.
- src/qf3/narration.sources.json: narration text and measured word metadata.
- docs/qf3/input/qf3-input/MASTER_SCRIPT.md and chapters/: existing script/creative scene references.
- src/qf3/scenes.data.ts and src/qf3/teaching.ts: existing scene/content presentation references.
- src/qf3/implementation-prompts.json and docs/qf3/input/qf3-input/publishing/IMPLEMENTATION_PROMPT.md: the three copy-ready prompts.
- docs/qf3/qf3.en.srt: separate English subtitles.
- docs/qf3/ENGINEERING_CHECKPOINT.md: recorded production checks; historical entries are not proof of current visual PASS.
Current handoff (local qf3 UI refinements): the Host-boundary fix is retained. All three implementation prompts use the shared AI agent composer with unchanged full prompt strings, page order, narration and timing. The latest CG suggestions are applied: equal full-width tabs, content-measured upward panel expansion, 32px body/44px line-height, 32px inner padding and three authored semantic paragraphs (setup, contract/exchange, verification/delivery). Paragraph gaps add 12px. Sparse highlights select only important methods/fixture values/result flags and URLs; ordinary verbs/acronyms are no longer automatically colored. Footer controls/materials are unchanged and illustrative, not actual execution. Episode grouping/term selection is in src/qf3/template-plan.ts; shared layout contains no qf3 content or geometry.
Production verification: npm run check passed TypeScript, 106 JS/TS tests and 13 Python tests (119 total). Scoped Studio DOM at f25950/26400/26820 and reverse f25950 confirmed three equal tabs covering the panel, heading clear of tabs, 12 lines in three paragraphs, 32px font, 44px line/56px paragraph-start baseline intervals, all body bounds inside the input, and input clear of footer toolbar. qf3 panel starts at y209.2 in canvas coordinates, computed from full content rather than hardcoded. Tests cover different prompt lengths, exact canonical word parity, paragraph mismatch rejection, bounded layout and legacy compatibility. These are construction checks, not independent visual PASS or audio/SRT verification.
Latest technical readiness check: decoded all 49 runtime audio assets successfully, with matching narration hashes/durations and source peaks from -6.0 to -0.9 dBFS. All 182 measured cue starts match provider word timing exactly. The English SRT preserves all canonical narration text; its 252 authored semantic groups (rather than 288 raw groups) have 504 start/end edges within one frame of measured words. Existing tests validate the six-language subtitle package and motion/SFX windows. Fixed a real duplicate: QuickFlow Intro narration was mounted both globally and by the Intro component; shared timelineOwnsNarration now gives closing playback to its component once. After the fix, scoped 1x Studio playback in backend lookup, recap, implementation, Intro and Thanks showed one active narrator, ready media and no media errors; Intro SFX ducked to 0.18 under voice. A transient 115ms preview clock sample during recap was followed by a local recheck within 1.2-98.1ms; no authored cue offset was found. TypeScript and 121 tests passed. No direct listening, independent ASR or media export was performed; technical render-readiness is distinct from auditory/artistic approval.
Relevant retest references from CG: 01:44.15-01:45.15 (especially 01:45.00 and the supplied screenshot at 01:45.09); prompt pages at 14:25.00, 14:40.00 and 14:54.00. Use these as reported-issue references, not a fixed checkpoint schedule.
Source access is optional; use this embedded summary for browser testing. Direct audio listening remains unverified; SRT timing/content, source decoding and playback clocks have now been checked by production. These limits are not evidence of another audio/subtitle defect. Owner visual approval remains pending.

TESTING INSTRUCTIONS
Reset the playhead to frame 0 before testing. Inspect the entire video intelligently using browser debugging. Independently choose the semantic checkpoints and playback intervals needed to verify content-to-visual alignment across the whole story, including opening, chapter progression, causal exchanges, results, recap, implementation prompts and closing. Production references are context, not a prescribed checkpoint list.

Verify that visible actors, messages, values, directions, state changes and revealed text communicate the narrated meaning at the right moment. Check readability, clipping/overlap, continuity, motion, transitions and pacing. Distinguish actual operations from illustrative motion, and business outcomes from execution errors. Use normal-speed playback where pacing or synchronization requires it. Keep the clean picture free of narration subtitles; intentional diagram text remains. Check separate SRT if accessible.

Minimize browser operations, testing time and quota consumption without sacrificing necessary coverage. Reuse observations, group related checks and revisit only suspected faults. There is no fixed testing duration or checkpoint count. Do not exhaustively enumerate every scene, motion event, animation or frame. CG owns independent analysis; CX does not precompute it.

Report actual coverage and browser/audio/source/SRT access honestly. Do not claim listening from an Unmute click or complete coverage from isolated sample frames. If access prevents necessary verification, identify the blocked scope and required next check; do not claim PASS.

RETURN ONE RESULT
If defects are confirmed, return one consolidated, standalone, copyable Fix Prompt for CX/AG in Vietnamese (preserve exact English labels). Include the target, actual coverage/access limits and prioritized findings with timestamp/frame or scene reference, observed versus expected behavior, viewer impact, supporting evidence, smallest proposed correction and recheck criterion. Consolidate repeated causes; distinguish optional suggestions and unverified suspicions. Request ENGINE + current-episode fixes where a reusable defect is established, preserve unrelated work and older episodes, follow repository instructions and use proportionate existing checks. Do not infer a shared-engine cause from one bad scene. The owner assigns implementation; do not execute or send the prompt automatically.

If no defects are found and necessary coverage was completed, return VERIFIED PASS with a concise statement of actual coverage and access limits. If verification is blocked, return one consolidated Fix Prompt stating the blocker and needed verification, clearly distinguishing it from a confirmed video defect.

Do not render/export media, press Render, edit source, create duplicate compositions, commit/push, upload or publish. Stop after this pass and necessary local confirmation; no automatic review-fix-repeat loop. Owner retains final visual approval.
```
