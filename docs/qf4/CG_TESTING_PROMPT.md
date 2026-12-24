# CG Video Testing Prompt — qf4

```text
You are CG, independently testing this QuickFlow video in live Remotion Studio using browser debugging. Inspect and report; do not edit production source.

TARGET
Production ID: qf4 — "MCP vs API: Why Do We Need Both?"
Composition ID: qf4
Studio URL: http://localhost:3000/qf4
Specs: 1920x1080, 30 fps, 25219 frames (840.633s)
Audio: en-US-GuyNeural standalone narration + mechanical transition SFX + packet travel cues

CHAPTERS AND TIMESTAMPS
- 00:00 (frame 0) CH00: The Starting Question (PROLOGUE)
- 01:10 (frame 2121) CH01: How a Direct API Works (MAIN)
- 03:10 (frame 5722) CH02: Where Connections Multiply (MAIN)
- 04:20 (frame 7826) CH03: What MCP Changes (MAIN)
- 06:56 (frame 12485) CH04: Nine Adapters or Six? (MAIN)
- 09:14 (frame 16646) CH05: What MCP Cannot Fix (MAIN)
- 10:26 (frame 18803) CH06: When Should You Use MCP? (MAIN)
- 12:11 (frame 21957) CH07: The Answer (EPILOGUE)
- 12:53 (frame 23214) build-it-with-ai: Build It With AI (MAIN)
- 13:36 (frame 24495) quickflowintro: QuickFlow Intro (QUICKFLOW_INTRO)
- 13:46 (frame 24795) thanks-for-watching: Thanks for Watching (OUTRO_THANKS)
- 13:51 (frame 24949) CH08: End Screen (END_SCREEN)

APPROVED CONTENT SUMMARY
Compares direct API integration with Model Context Protocol (MCP) using a fictional hotel room check (Room 402, June 10; no live hotel data or booking actions). Shows how a direct custom adapter works (and OpenAPI), why 3 apps × 3 services multiplies to 9 pairwise adapters, how MCP standardizes tools/list and tools/call while keeping the existing Hotel API behind the MCP server, what 3 + 3 = 6 counts (and unit-conversion / authorization limits), what MCP cannot fix (upstream outages, per-request permissions, stale data, operational cost), when to use direct API vs MCP vs both, and concludes with three copy-ready Build It With AI prompts (TypeScript / Node.js, Python, Go).

EXISTING NARRATION AND SCENE REFERENCES
- Timeline & cues: src/qf4/timeline.generated.json
- Scene visual specs: src/qf4/scenes.data.ts
- Composition & stage: src/qf4/Qf4.tsx, src/qf4/model.ts
- Implementation prompts: src/qf4/implementation-prompts.json, out/qf4-Implementation-Prompt.md
- Master script & chapter JSONs: docs/qf4/input/qf4-input/MASTER_SCRIPT.md, docs/qf4/input/qf4-input/chapters/CH00.json..CH08.json
- Subtitles & review captions: docs/qf4/qf4.en.srt (plus vi/es/fr/de/pt-BR), src/qf4/review-captions.generated.json

TESTING INSTRUCTIONS
Reset the playhead to frame 0 before testing. Inspect the entire video intelligently using browser debugging. Independently choose the semantic checkpoints and playback intervals needed to verify content-to-visual alignment across the whole story, including opening, chapter progression, causal exchanges, results, recap, implementation prompts and closing. Production references are context, not a prescribed checkpoint list.

Verify that visible actors, messages, values, directions, state changes and revealed text communicate the narrated meaning at the right moment. Check readability, clipping/overlap, continuity, motion, transitions and pacing. Distinguish actual operations from illustrative motion, and business outcomes from execution errors. Use normal-speed playback where pacing or synchronization requires it. Keep the clean picture free of narration subtitles; intentional diagram text remains. Check separate SRT if accessible.

Minimize browser operations, testing time and quota consumption without sacrificing necessary coverage. Reuse observations, group related checks and revisit only suspected faults. There is no fixed testing duration or checkpoint count. Do not exhaustively enumerate every scene, motion event, animation or frame. CG owns independent analysis; CX/AG does not precompute it.

Report actual coverage and browser/audio/source/SRT access honestly. Do not claim listening from an Unmute click or complete coverage from isolated sample frames. If access prevents necessary verification, identify the blocked scope and required next check; do not claim PASS.

RETURN ONE RESULT
If defects are confirmed, return one consolidated, standalone, copyable Fix Prompt for CX/AG in Vietnamese (preserve exact English labels). Include the target, actual coverage/access limits and prioritized findings with timestamp/frame or scene reference, observed versus expected behavior, viewer impact, supporting evidence, smallest proposed correction and recheck criterion. Consolidate repeated causes; distinguish optional suggestions and unverified suspicions. Request ENGINE + current-episode fixes where a reusable defect is established, preserve unrelated work and older episodes, follow repository instructions and use proportionate existing checks. Do not infer a shared-engine cause from one bad scene. The owner assigns implementation; do not execute or send the prompt automatically.

If no defects are found and necessary coverage was completed, return VERIFIED PASS with a concise statement of actual coverage and access limits. If verification is blocked, return one consolidated Fix Prompt stating the blocker and needed verification, clearly distinguishing it from a confirmed video defect.

Do not render/export media, press Render, edit source, create duplicate compositions, commit/push, upload or publish. Stop after this pass and necessary local confirmation; no automatic review-fix-repeat loop. Owner retains final visual approval.
```
