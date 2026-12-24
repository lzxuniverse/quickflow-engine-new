# QuickFlow Episode Format

Canonical editorial standard for every official LZX – QUICKFLOW long-form episode, shared by AG (Antigravity) and CX (CodeX). Existing Studio pilots, prototypes, labs and short tests are exempt; preserve existing compositions and episode files.

## Production phases P01-P06

This is the canonical ENGINE definition of the six production phases for CX (CodeX) and AG (Antigravity). Phase codes describe the work used to make a video; the six chapter roles below describe the viewer-facing story. They are different sequences, not a one-to-one mapping.

| Phase | Canonical name | Purpose and completion evidence |
| --- | --- | --- |
| P01 | Research & Topic Definition — Nghiên cứu và xác định chủ đề | Define the audience, concrete problem, viewer question, learning objectives and scope. Gather authoritative sources and distinguish verified facts from illustrative examples. Output: topic brief and source notes. |
| P02 | Chapter Outline & Script — Dàn ý chương và kịch bản | Develop the six chapter roles, complete English narration and exact intended graphic copy. Check content against the topic and sources; plan substantive runtime and the mandatory Build It With AI chapter. Output: Chapter Outline and Script. |
| P03 | Storyboard & Creative Handoff — Storyboard và bàn giao sáng tạo | Specify scene layouts, actors/packet identities, routes, mechanism states, visual direction and speech-linked event anchors. Identify required assets and preserve the thumbnail prompt without generating a thumbnail. Output: implementable creative package with estimated timing and source references; estimates are not measured audio timings. |
| P04 | Audio & Timeline — Voiceover và timeline | Validate/reuse the creative package, generate narration only when authorized, verify final source audio and word timings, and construct measured scene/audio windows. Use the fixed narrator, prepare timed English cues and Vietnamese Studio review text during production, and deliver the configured multilingual SRT package under the canonical caption policy. Output: verified audio assets, measured timeline/cues and SRT; final timing replaces estimates. |
| P05 | Remotion Motion Graphics & Audio-Visual Synchronization — Hình ảnh, animation và đồng bộ hình–tiếng | Implement the existing active composition using shared Style 2 components. Build readable diagrams, deterministic motion and correct causal order; run proportional non-exporting technical checks. Derive cues from measured audio and verify affected behavior under the [scoped synchronization rules](VISUAL_DNA.md#audio-visual-synchronization-check). Output: implemented composition and concise actual checks; no separate automatic QA/audit pass. |
| P06 | Delivery — Hoàn thiện và bàn giao | Apply the canonical readiness checklist, confirm content matches the topic, and review the actual scoped P05 checks and known issues. Deliver the project, separate SRT, final chapter timestamps, description and all three implementation prompts, and handoff with checks, limits and remaining blockers. Output: a render-ready project only when all required checks pass; no automatic render, export, upload or publication. |

CEO + GE own content strategy, market intelligence and topic/domain selection, with CEO deciding. CG owns authoritative technical research and the complete P01–P03 creative package for the approved Production ID, Topic and Domain. GE/CG provide independent QC when assigned. CX/AG implement the supplied creative direction and own P04-P06 on the video's branch in the single shared working directory (`E:\Media\quickflow-engine-new`), taking turns when handed off (only one agent editing the checkout at a time) under [AGENTS.md](../AGENTS.md). Every video stands alone; a series groups technology or knowledge without requiring shared domains, scenarios, actors or implementation projects. The phase table does not authorize launching extra agents, an automatic QC pass, or merging/pushing to `main`. Keep one active composition per video; the owner retains final visual approval.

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
| 6. Takeaways | Return to the Hook question. Visually recap the problem, mechanism and outcome; close with one memorable, applicable principle. Follow this recap with the mandatory standalone Build It With AI chapter. |

## Shared exploration voice — owner direction, 21 December 2026

QuickFlow tells a story with the audience as fellow explorers. The narrator follows a concrete question, traces evidence and discovers how the workflow fits together alongside the viewer. Guide attention and explain cause and effect in plain language; avoid an instructor-to-student stance, classroom framing, quizzes or language that talks down to the audience. Understanding is the outcome, rather than a teacher/student relationship.

Prefer inclusive we, our and let's when narrator and audience inspect the same example: "Let's follow one request" or "Now we can see where the result comes from." Use these naturally, not in every sentence. Keep you/your when genuinely addressing the viewer's own situation, choice or implementation; never mechanically replace pronouns in quotations, code, actor labels or technical actions. Clients, servers, users and other actors retain their precise responsibilities; inclusive narration does not imply that the audience performs an actor's operation. State established facts clearly without manufactured uncertainty, suspense or claims of personal experience.

The shared roadmap title is **OUR JOURNEY**, supplied once by VideoRoadmap and inherited by the current and future productions. Use production-specific inclusive journey narration without reading the chapter list aloud. Apply this voice to future outlines, scripts, transitions, on-screen orientation and implementation invitations, within the existing chapter structure and P01-P06 workflow. Preserve accurate learning objectives and necessary technical language; this is an editorial posture, not a word ban or a tutorial format. Retain approved narration/audio and old videos unless an owner-requested rewrite needs changes. QF3's existing "Let's follow the journey..." roadmap introduction already fits this direction; its title update requires no audio or timeline regeneration.

## Mandatory chapter: Build It With AI

Latest owner rule, 21 December 2026: **every official video includes a standalone audience-facing Build It With AI chapter**, after the substantive recap and before QuickFlowIntro → OutroThanks → End Screen. The six storytelling roles remain; this additional application chapter is mandatory, appears in OUR JOURNEY/navigation/progress/publication chapters, and is never hidden inside a takeaway or skipped as NOT APPLICABLE. Older approved videos are not migrated automatically.

QuickFlow first helps a global audience understand a topic's workflow quickly. It then gives viewers a complete brief for an AI coding agent to implement it, without requiring a coding tutorial. Conceptual, architecture and historical topics still supply a concrete, faithful application: the explained system, a bounded demo, simulation or verification tool for its mechanism. Do not invent a claim that an entire historical/production system can be reproduced from a short example.

Provide **exactly three complete, standalone English prompts for three distinct programming languages**. Choose widely used, topic-appropriate languages with maintained tooling; verify current official SDK/framework documentation. Shared defaults are TypeScript / Node.js, Python and Go in config/implementation.json, not a permanent claim that they are the world's top three. Adapt the selected trio to the actual topic when needed; the number stays three. Each variant states its language/tooling and has the same episode-aligned outcome, contract, constraints and acceptance tests.

Every prompt must state the desired outcome and explained mechanism; tell the agent to inspect the repository's conventions, dependencies and tests first; define inputs, observable outputs and scope; preserve relevant existing behavior; include a meaningful failure case, verification and a request to implement, run tests and report changes/results/limitations. It must work without this video, engine files, placeholder values or private resources. Use the current package's illustrative values consistently under [example data ownership](EXAMPLE_DATA.md), without requiring another video's domain, scenario or implementation. No promise that agent automation removes the need to verify its output.

Use the shared ImplementationChapter and CompletePrompt: one full-width AI agent composer containing the **entire** active-language prompt, with equal-width language tabs. Show the three variants once in order using measured page ownership, not an endless loop. Use central `completePromptDesign` typography (32px body, 44px line-height at 1080p, no clipping or shrinking), and a stable pause/screenshot opportunity. Narration briefly invites viewers to choose their stack; do not read every word of all prompts or add a code tutorial. Shared timing defaults give each page at least eight seconds and three seconds after its measured narration. Reuse the fixed narrator, chapter transitions and existing delivery pipeline.

**Prompt access and narration:** On-screen video text cannot be copied directly. For future productions, invite viewers to copy the full prompt from the video description into their AI coding agent; pausing and sharing a screenshot is an optional alternative. Suggested narration: “Choose your language, then copy the full prompt from the video description into your AI coding agent. You can also pause here and share a screenshot.” Use a linked document instead only when a real, owner-approved copy-ready URL is included in the description; adapt the narration to the actual available location. Never say “pause to copy” as though the video itself provides selectable text. Keep all three publication prompts complete and identical to those on screen; do not read them aloud. This guidance applies to future production, not an automatic narration/timing retrofit of published episodes.

The description includes the same three complete prompts; the standalone implementation-prompt file is required too. Keep the actual YouTube description within 5000 characters by shortening surrounding copy, not truncating prompts or inventing public download links. Original prompt content has one episode source consumed by display and publication. Preserve schemaVersion/rulesVersion 1.0 and existing scene kinds; the legacy applicability field remains for compatibility, but new/revised packages must use APPLICABLE. A missing chapter, fewer/more than three variants, missing handoff, mismatched display/publication or unreadable card is an integration failure, never permission to silently omit the chapter.

This rule is part of existing P01–P06. It supersedes all conditional/optional implementation-prompt guidance. Do not add a production phase, input-package schema, duplicate composition, automatic visual QA loop, render, publish or Git operation.

## Comparing protocols and integration designs

When comparing an API with a protocol or adapter layer, identify their responsibilities and show whether they compose in the same path. Distinguish a model proposing a tool operation from the application authorizing and executing it. Scope discovery to the configured connection unless broader discovery is actually implemented. State which protocol capabilities the episode covers without presenting that subset as the whole protocol.

Treat integration-count arithmetic as an illustrative implementation model with explicit compatibility and reuse assumptions; never equate it with runtime client instances, deployed servers, network connections or guaranteed savings. Explain the stable contract that makes reuse possible and include application support, permissions and operating ownership in adoption decisions. Conclusions must allow the simpler existing integration to remain sufficient. Apply these safeguards through the existing research, script and claim-ledger workflow; no extra production stage or older-episode migration.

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
Build It With AI: [required standalone chapter; concrete implementation goal and three language variants]

| Chapter role | Audience-facing title | One objective | Estimated start / duration | Substantive example or evidence |
| --- | --- | --- | --- | --- |
| Hook | [title] | [objective] | [estimate] | [problem, stakes and teased result] |
| The Real-World Setup | [title] | [objective] | [estimate] | [actors and required components] |
| Follow the Flow | [title] | [objective] | [estimate] | [tracked message and state changes] |
| Under the Hood | [title] | [objective] | [estimate] | [checks, decisions and mechanism] |
| When Things Go Wrong | [title] | [objective] | [estimate] | [specific failure or trade-off] |
| Takeaways | [title] | [objective] | [estimate] | [answer, visual recap and principle; followed by required implementation chapter] |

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

For Takeaways, explicitly script the answer to the Hook question, short visual recap and final principle. Always follow Takeaways with the standalone Build It With AI chapter. Show all three complete language prompts with stable pause/screenshot opportunities, and include the identical prompts in the description draft.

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

Build It With AI: [required chapter; include all three completed language-specific prompts shown on screen.]

Implementation goal: [same concrete goal shown on screen]

Repeat the following standalone English prompt structure for each of exactly three programming languages:

> Implement [desired outcome] using [the mechanism explained in the episode]. Before editing, inspect the relevant [workflow] and the codebase's existing conventions, dependencies and tests. Adapt the solution to that codebase. Limit changes to [scope]; preserve [relevant behavior] and respect [specific constraints]. The implementation must [concrete acceptance criterion describing observable behavior]. Verify it with [relevant test or verification procedure, including the important failure case]. Report the changes, verification performed and any blocker.

Replace the bracketed fields with complete episode-specific instructions. The final prompt must stand on its own and match the implementation goal and mechanism taught on screen.


## Opening story pacing — owner update, 17 December 2026

For new or explicitly revised official openings, provide at least 30 seconds of substantive, measured story: establish a concrete problem and stakes, show the missing capability or solution direction, then pose the mechanism question that the episode will answer. Do not compress the hook into a few fast generic diagram cuts or extend it with empty holds. Maintain the episode's technical meaning and distinguish illustrative story data from verified real-world results. qf3's revised hook follows confident-but-unverified answer → authorized real tool access → MCP discovery/call/result, measured at 51.233s. Older unrevised episodes are not automatically rebuilt.


## Video roadmap and audience navigation

After the Hook and before the first content chapter, include the shared [Video Roadmap System](VISUAL_DNA.md#video-roadmap-system), headed OUR JOURNEY. It is opening orientation, not another editorial role or content chapter. Use the real chapter sequence, topic titles and concise outcomes without reading the list aloud. Author a short natural inclusive journey introduction. Follow the canonical measured-audio-plus-3-second hold policy; viewers can skim or pause. Approximately 8–15 seconds is guidance for the whole segment, not a minimum that adds silence. Show the entire actual chapter sequence in one stable scene, using the shared adaptive grid with equal-size cards and a centered incomplete final row when needed. Emphasize entries without hiding others; never paginate, scroll, shrink text or extend the post-audio hold. If readable copy cannot fit, shorten/consolidate it before delivery. Keep Hook story timing intact and synchronize downstream timing when the roadmap duration changes.

Use the same chapter sequence for the roadmap, primary top-right chapter title, subordinate CHAPTER X OF N, minimal footer and publication timestamps. Hook and closing remain useful YouTube entries but are excluded from content counts. Future Chapter Outlines should provide the learning outcomes and roadmap narration as normal editorial context, without changing the Input Package schema. Existing approved episodes are retimed only when integrated within an authorized task.


Opening orientation — 20 December 2026: supply a short audience-facing opening label through the shared [opening orientation API](VISUAL_DNA.md#opening-orientation-label), with no chapter counter. Qf3 uses The Starting Question. For future scripts, focus the opening on a concrete situation, problem, stakes and the question to be answered; tease the solution briefly and reserve detailed mechanisms for content chapters after the roadmap. Do not label this part Hook or expose production codes. This instruction preserves qf3’s current approved content and timing.
