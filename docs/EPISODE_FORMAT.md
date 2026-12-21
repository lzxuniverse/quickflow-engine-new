# QuickFlow Episode Format

Canonical editorial standard for every official LZX – QUICKFLOW long-form episode, shared by AG (Antigravity) and CX (CodeX). Existing Studio pilots, prototypes, labs and short tests are exempt; preserve existing compositions and episode files.

## Production phases P01-P06

This is the canonical ENGINE definition of the six production phases for CX (CodeX) and AG (Antigravity). Phase codes describe the work used to make a video; the six chapter roles below describe the viewer-facing story. They are different sequences, not a one-to-one mapping.

| Phase | Canonical name | Purpose and completion evidence |
| --- | --- | --- |
| P01 | Research & Topic Definition — Nghiên cứu và xác định chủ đề | Define the audience, concrete problem, viewer question, learning objectives and scope. Gather authoritative sources and distinguish verified facts from illustrative examples. Output: topic brief and source notes. |
| P02 | Chapter Outline & Script — Dàn ý chương và kịch bản | Develop the six chapter roles, complete English narration and exact intended graphic copy. Check content against the topic and sources; plan substantive runtime and the conditional Build It With AI segment. Output: Chapter Outline and Script. |
| P03 | Storyboard & Creative Handoff — Storyboard và bàn giao sáng tạo | Specify scene layouts, actors/packet identities, routes, mechanism states, visual direction and speech-linked event anchors. Identify required assets and preserve the thumbnail prompt without generating a thumbnail. Output: implementable creative package with estimated timing and source references; estimates are not measured audio timings. |
| P04 | Audio & Timeline — Voiceover và timeline | Validate/reuse the creative package, generate narration only when authorized, verify final source audio and word timings, and construct measured scene/audio windows. Use the fixed narrator, prepare timed English cues and Vietnamese Studio review text during production, and deliver the configured multilingual SRT package under the canonical caption policy. Output: verified audio assets, measured timeline/cues and SRT; final timing replaces estimates. |
| P05 | Remotion Motion Graphics & Audio-Visual Synchronization — Hình ảnh, animation và đồng bộ hình–tiếng | Implement the existing active composition using shared Style 2 components. Build readable diagrams, deterministic motion and correct causal order; run proportional non-exporting technical checks. Derive cues from measured audio and verify affected behavior under the [scoped synchronization rules](VISUAL_DNA.md#audio-visual-synchronization-check). Output: implemented composition and concise actual checks; no separate automatic QA/audit pass. |
| P06 | Delivery — Hoàn thiện và bàn giao | Apply the canonical readiness checklist, confirm content matches the topic, and review the actual scoped P05 checks and known issues. Deliver the project, separate SRT, final chapter timestamps, description/implementation prompt when applicable, and handoff with checks, limits and remaining blockers. Output: a render-ready project only when all required checks pass; no automatic render, export, upload or publication. |

GE/CG provide research and independent QC handoffs according to the task assignment. CX/AG integrate compatible creative inputs and own P04-P06 on the video's branch in the single shared working directory (`E:\Media\quickflow-engine-new`), taking turns when handed off (only one agent editing the checkout at a time) under [AGENTS.md](../AGENTS.md). The phase table does not authorize launching extra agents, an automatic QC pass, or merging/pushing to `main`. Keep one active composition per video; the owner retains final visual approval.

For an authorized build, progress through the required production work without waiting for a separate request for each routine phase or check. Revisions return to the affected phase and update downstream dependencies; unchanged verified work can be reused. Do not restart research or regenerate audio for a local label fix. Follow the canonical synchronization recheck policy after audio/timing/choreography changes. Phase completion records must state what was actually verified, not infer completion from the presence of files.

## Six chapter roles, in order

Keep these internal roles and their order. Adapt audience-facing titles and pacing to the topic. A chapter may contain multiple scenes; there are no fixed chapter lengths.

| Role | Objective and treatment |
| --- | --- |
| 1. Hook | Show a concrete problem and why it matters. Briefly reveal the solution or its outcome, then leave a clear question about how it works. Save the detailed explanation for Under the Hood. |
| 2. The Real-World Setup | Introduce the situation, actors and only the system components needed to understand the flow. Use plain English first; introduce technical terms when they help. |
| 3. Follow the Flow | Follow one recognizable request, event or transaction. Show its starting point, path and each important state change. Keep its identity traceable. |
| 4. Under the Hood | Explain the mechanism behind the result teased in the Hook. Show what the system checks, decides and does; make cause and effect visible through diagrams and motion. |
| 5. When Things Go Wrong | Show one meaningful failure, edge case or trade-off specific to the episode that explains the mechanism's limits. |
| 6. Takeaways | Return to the Hook question. Visually recap the problem, mechanism and outcome; close with one memorable, applicable principle. When implementation is actionable, finish this chapter with Build It With AI. |

## Shared exploration voice — owner direction, 21 December 2026

QuickFlow tells a story with the audience as fellow explorers. The narrator follows a concrete question, traces evidence and discovers how the workflow fits together alongside the viewer. Guide attention and explain cause and effect in plain language; avoid an instructor-to-student stance, classroom framing, quizzes or language that talks down to the audience. Understanding is the outcome, rather than a teacher/student relationship.

Prefer inclusive we, our and let's when narrator and audience inspect the same example: "Let's follow one request" or "Now we can see where the result comes from." Use these naturally, not in every sentence. Keep you/your when genuinely addressing the viewer's own situation, choice or implementation; never mechanically replace pronouns in quotations, code, actor labels or technical actions. Clients, servers, users and other actors retain their precise responsibilities; inclusive narration does not imply that the audience performs an actor's operation. State established facts clearly without manufactured uncertainty, suspense or claims of personal experience.

The shared roadmap title is **OUR JOURNEY**, supplied once by VideoRoadmap and inherited by the current and future productions. Use production-specific inclusive journey narration without reading the chapter list aloud. Apply this voice to future outlines, scripts, transitions, on-screen orientation and implementation invitations, within the existing chapter structure and P01-P06 workflow. Preserve accurate learning objectives and necessary technical language; this is an editorial posture, not a word ban or a tutorial format. Retain approved narration/audio and old videos unless an owner-requested rewrite needs changes. QF3's existing "Let's follow the journey..." roadmap introduction already fits this direction; its title update requires no audio or timeline regeneration.

## Conditional segment: Build It With AI

Include this as the final segment of Takeaways when the episode provides a concrete, actionable implementation. It is not a seventh chapter role. For architecture-only episodes with no clear implementation task, end Takeaways after the recap and principle.

Provide one complete, standalone English prompt the viewer can copy into their own AI coding agent. The finished prompt must:

- State the desired outcome and the mechanism explained in the episode.
- Ask the agent to inspect the relevant workflow and existing conventions before editing.
- Define the scope and relevant constraints while allowing adaptation to the viewer's codebase.
- Include a concrete acceptance criterion and a relevant test or verification step.

On screen, show each complete standalone implementation prompt inside **one single full-width card** (`CompletePrompt` with `variants`) rather than splitting one prompt across multiple cards, so viewers can pause or screenshot the whole prompt cleanly. Provide **3–5 variants for popular programming languages** (for example `TypeScript / Node.js`, `Python`, `Go`, `Java / Spring`, `Rust` via `HOT_PROMPT_LANGUAGES`) so global audiences can apply the pattern in their own stack. The description contains the same complete prompts as an optional copyable version; do not require visiting the description to obtain a prompt. Keep readable text (at least 20–22px at 1080p) without clipping. Every prompt must be self-contained, require no access to the video or internal engine files, and align with what the episode actually teaches. Replace every placeholder before handoff.

## Required closing order: `quickflowintro` → `thanks-for-watching` → End Screen

After the substantive conclusion, use the shared closing policy in `config/closing.json`. Keep the three internal segments and existing IDs:

1. **QuickFlowIntro (10 seconds):** retain its existing animation and channel artwork. At 0.4 seconds, play the fixed GuyNeural narration “QuickFlow makes technology easier to understand through visual workflows.” Metadata, measured words and audio live in `config/intro-narration.json`, generated by `scripts/generate-intro-narration.py`. Duck assembly effects during speech and restore afterward. Do not repeat the episode conclusion.
2. **OutroThanks (about 5 seconds):** use the shared component and measured `config/outro.json` duration. Its short thanks/subscription narration leads directly into the end screen.
3. **End Screen (final 9 seconds by default):** silent terminal background, with nothing following it. Clickable elements are configured separately in YouTube Studio. Preserve authored durations inside the supported final 5–20-second window.

Publish these three internal segments as one audience chapter named **Closing**, starting at QuickFlowIntro. Runtime normalization preserves substantive timing, total duration and input IDs; update closing captions, chapter indices and publication timestamps. Existing video rebuilds require owner authorization; apply the shared policy to new productions and the requested current video. This supersedes earlier Thanks → Intro ordering. No media exports are authorized.

## From outline to publication handoff

1. Create a Chapter Outline with audience-facing titles, one objective per chapter and estimated timing.
2. Expand it into a Script with narration, visual direction, on-screen text and scene cues. Preserve the six chapter roles while allowing multiple scenes per chapter.
3. Plan substantive content at outline stage to satisfy the existing [production duration policy](VISUAL_DNA.md#production-readiness-checklist): at least 10:00 for official long-form episodes, with longer runtime when needed. Do not pad. Studio-only pilots, prototypes and short tests remain exempt.
4. Prepare YouTube Chapters from actual chapter start times in the final active composition timeline, not outline estimates. Use audience-facing titles and preserve role order. Record frame starts and FPS so timestamps can be traced to the timeline.
5. Keep one active composition with its stable ID. Follow shared visual, voice, ownership and readiness rules. These documents authorize no render, export or publication.
6. Integrate [scoped synchronization verification](VISUAL_DNA.md#audio-visual-synchronization-check) into P04/P05 construction and revisions. Handoff records actual checks and known issues; P06 does not trigger a new full-video audit or require a separate QA report.

Official IDs in every template follow the [canonical composition naming rule](VISUAL_DNA.md#official-composition-naming).

## Reusable Chapter Outline template

Episode title: [working title]  
Active composition ID: [assigned official ID; follow the canonical naming rule]  
Deliverable owner / integration owner: [assignments]  
Hook question: [specific question answered in Takeaways]  
Tracked request, event or transaction: [recognizable identity]  
Target runtime: [estimated total; check canonical duration policy]  
Build It With AI: [include or omit, with topic-specific reason]

| Chapter role | Audience-facing title | One objective | Estimated start / duration | Substantive example or evidence |
| --- | --- | --- | --- | --- |
| Hook | [title] | [objective] | [estimate] | [problem, stakes and teased result] |
| The Real-World Setup | [title] | [objective] | [estimate] | [actors and required components] |
| Follow the Flow | [title] | [objective] | [estimate] | [tracked message and state changes] |
| Under the Hood | [title] | [objective] | [estimate] | [checks, decisions and mechanism] |
| When Things Go Wrong | [title] | [objective] | [estimate] | [specific failure or trade-off] |
| Takeaways | [title] | [objective] | [estimate] | [answer, visual recap, principle; conditional implementation segment] |

## Reusable Script template

Episode / active composition ID: [same ID as outline]  
Outline reference: [episode's completed outline]  
Shared English narrator: [use shared audio configuration; no alternate voice]  
Timing status: [estimated during scripting; measured after narration integration]

Repeat this scene record as needed within each of the six chapters:

On-screen text means intentional graphic content, not a narration subtitle overlay. Deliver narration captions separately under the [canonical SRT policy](VISUAL_DNA.md#separate-english-caption-delivery).

| Chapter role / audience title | Scene ID | Estimated time window | English narration | Visual direction | On-screen text | Scene and speech cues |
| --- | --- | --- | --- | --- | --- | --- |
| [role / title] | [scene ID] | [start–end estimate] | [full spoken text] | [actors, visible route, mechanism and reaction] | [exact text] | [spoken trigger, state change, transition; measured frame once available] |

For Takeaways, explicitly script the answer to the Hook question, short visual recap and final principle. If Build It With AI applies, add its complete on-screen standalone prompt as the last segment, allow a stable pause/screenshot opportunity, and include the same prompt in the description draft.

## Reusable publication-handoff template

Audio–visual synchronization: [briefly state timing source, affected cues/ranges checked, reused valid results and any known mismatch/limit; link existing evidence if available. Do not launch an audit or create a new dossier just to fill this field].

Vietnamese Studio preview: [shared reviewer panel mounted, default CC on / vi / 1x from config/captions.json; episode review data path, source freshness and any untranslated production ranges; never burned into the video].

Episode title: [final audience-facing title]  
Active composition ID / integration owner: [assigned official ID / owner]  
Final timeline: [actual frame count] / [FPS] = [seconds]  
English SRT delivery: [exact path to the verified standalone .en.srt file for owner upload]  
Multilingual SRT delivery: [paths for every language in config/captions.json; reused/updated translation status and any missing/stale file; follow the canonical multilingual policy, with one lightweight structure/timestamp check and no video QA]
Caption verification: [full narration coverage, phrase breaks, ordered non-overlapping final timings, beginning/middle/end spot checks; clean default Studio picture]  
Readiness: [canonical duration check and relevant verification actually performed]  
Blockers or unverified items: [specific items, or none]

### YouTube Chapters

Fill from final timeline data. Estimates must not remain in a publication-ready handoff.

| Internal chapter role | Actual start frame | FPS | Actual start timestamp | Audience-facing title |
| --- | --- | --- | --- | --- |
| Hook | [frame] | [fps] | [MM:SS or HH:MM:SS] | [title] |
| The Real-World Setup | [frame] | [fps] | [timestamp] | [title] |
| Follow the Flow | [frame] | [fps] | [timestamp] | [title] |
| Under the Hood | [frame] | [fps] | [timestamp] | [title] |
| When Things Go Wrong | [frame] | [fps] | [timestamp] | [title] |
| Takeaways | [frame] | [fps] | [timestamp] | [title] |

Description-ready chapters: [paste timestamp + audience title lines derived from this table].

### YouTube description draft

[Episode summary aligned with what the final video teaches.]  
[Final YouTube Chapters.]  
[Relevant references used by this episode.]

Build It With AI: [include the completed prompt below only when the conditional segment applies; otherwise remove this block and record the omission reason in the handoff.]

Implementation goal: [same concrete goal shown on screen]

Full standalone English prompt to complete:

> Implement [desired outcome] using [the mechanism explained in the episode]. Before editing, inspect the relevant [workflow] and the codebase's existing conventions, dependencies and tests. Adapt the solution to that codebase. Limit changes to [scope]; preserve [relevant behavior] and respect [specific constraints]. The implementation must [concrete acceptance criterion describing observable behavior]. Verify it with [relevant test or verification procedure, including the important failure case]. Report the changes, verification performed and any blocker.

Replace the bracketed fields with complete episode-specific instructions. The final prompt must stand on its own and match the implementation goal and mechanism taught on screen.


## Opening story pacing — owner update, 17 December 2026

For new or explicitly revised official openings, provide at least 30 seconds of substantive, measured story: establish a concrete problem and stakes, show the missing capability or solution direction, then pose the mechanism question that the episode will answer. Do not compress the hook into a few fast generic diagram cuts or extend it with empty holds. Maintain the episode's technical meaning and distinguish illustrative story data from verified real-world results. qf3's revised hook follows confident-but-unverified answer → authorized real tool access → MCP discovery/call/result, measured at 51.233s. Older unrevised episodes are not automatically rebuilt.


## Video roadmap and audience navigation

After the Hook and before the first content chapter, include the shared [Video Roadmap System](VISUAL_DNA.md#video-roadmap-system), headed OUR JOURNEY. It is opening orientation, not another editorial role or content chapter. Use the real chapter sequence, topic titles and concise outcomes without reading the list aloud. Author a short natural inclusive journey introduction. Follow the canonical measured-audio-plus-3-second hold policy; viewers can skim or pause. Approximately 8–15 seconds is guidance for the whole segment, not a minimum that adds silence. Longer lists reveal/page during narration without extending the post-audio hold. Keep Hook story timing intact and synchronize downstream timing when the roadmap duration changes.

Use the same chapter sequence for the roadmap, primary top-right chapter title, subordinate CHAPTER X OF N, minimal footer and publication timestamps. Hook and closing remain useful YouTube entries but are excluded from content counts. Future Chapter Outlines should provide the learning outcomes and roadmap narration as normal editorial context, without changing the Input Package schema. Existing approved episodes are retimed only when integrated within an authorized task.


Opening orientation — 20 December 2026: supply a short audience-facing opening label through the shared [opening orientation API](VISUAL_DNA.md#opening-orientation-label), with no chapter counter. Qf3 uses The Starting Question. For future scripts, focus the opening on a concrete situation, problem, stakes and the question to be answered; tease the solution briefly and reserve detailed mechanisms for content chapters after the roadmap. Do not label this part Hook or expose production codes. This instruction preserves qf3’s current approved content and timing.
