# QuickFlow Episode Format

Canonical editorial standard for every official LZX – QUICKFLOW long-form episode, shared by AG (Antigravity) and CX (CodeX). Existing Studio pilots, prototypes, labs and short tests are exempt; preserve existing compositions and episode files.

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

## Conditional segment: Build It With AI

Include this as the final segment of Takeaways when the episode provides a concrete, actionable implementation. It is not a seventh chapter role. For architecture-only episodes with no clear implementation task, end Takeaways after the recap and principle.

Provide one complete, standalone English prompt the viewer can copy into their own AI coding agent. The finished prompt must:

- State the desired outcome and the mechanism explained in the episode.
- Ask the agent to inspect the relevant workflow and existing conventions before editing.
- Define the scope and relevant constraints while allowing adaptation to the viewer's codebase.
- Include a concrete acceptance criterion and a relevant test or verification step.

On screen, show the implementation goal and a short instruction such as “Copy the full prompt from the description.” Put the full prompt in the episode's YouTube description draft. It must be self-contained, require no access to the video or internal engine files, and align with what the episode actually teaches. Replace every placeholder before handoff.

## From outline to publication handoff

1. Create a Chapter Outline with audience-facing titles, one objective per chapter and estimated timing.
2. Expand it into a Script with narration, visual direction, on-screen text and scene cues. Preserve the six chapter roles while allowing multiple scenes per chapter.
3. Plan substantive content at outline stage to satisfy the existing [production duration policy](VISUAL_DNA.md#production-readiness-checklist): at least 10:00 for official long-form episodes, with longer runtime when needed. Do not pad. Studio-only pilots, prototypes and short tests remain exempt.
4. Prepare YouTube Chapters from actual chapter start times in the final active composition timeline, not outline estimates. Use audience-facing titles and preserve role order. Record frame starts and FPS so timestamps can be traced to the timeline.
5. Keep one active composition with its stable ID. Follow shared visual, voice, ownership and readiness rules. These documents authorize no render, export or publication.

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

For Takeaways, explicitly script the answer to the Hook question, short visual recap and final principle. If Build It With AI applies, add its implementation goal and copy instruction as the last segment, and complete the standalone prompt in the description draft.

## Reusable publication-handoff template

Episode title: [final audience-facing title]  
Active composition ID / integration owner: [assigned official ID / owner]  
Final timeline: [actual frame count] / [FPS] = [seconds]  
English SRT delivery: [exact path to the verified standalone .en.srt file for owner upload]  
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
