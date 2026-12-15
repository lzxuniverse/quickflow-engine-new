# QC team workflow and prompt templates

Canonical ENGINE workflow for AG (Antigravity) and CX (CodeX). The QC team consists of **CG (ChatGPT chatbot) and GE (Gemini chatbot)**, acting as independent testers in live Remotion Studio. Either may review; both are not required for every request. Production agents implement authorized fixes; the owner retains final approval.

## Trigger and context assembly

When the owner asks to “share a QC prompt”, “send the QC team a prompt” or an equivalent request, supply one complete copyable tester prompt using Template A. Do this automatically without asking the owner to repeat context available in the authorized repository. Preparing a prompt does not authorize running QC, changing an episode, rendering, uploading or messaging another service.

Read the assigned active composition and its direct handoff dependencies. Fill the prompt from current registry, specs, script, measured timeline, audio configuration, SRT delivery and relevant canonical rules. Do not reuse stale episode durations, chapter starts, caption-overlay instructions or prototype targets from an earlier prompt.

Include:
- Active composition ID, Studio URL, shared working directory (`E:\Media\quickflow-engine-new`), video/task branch, current agent and revision/commit if available; say unknown if not available.
- Actual width, height, FPS, frame count and duration; explain Studio MM:SS.frames versus decimal seconds.
- Channel audience, Style 2 visual/motion conventions, fixed narrator, separate SRT/clean-picture rule, one-active-composition and NEVER AUTO RENDER requirements. Link canonical files when accessible and embed enough context for browser-only testers.
- Episode title, premise, viewer question, learning objectives, final chapter starts, stable packet/actor identities, expected state changes, mechanism boundaries and source notes. Keep episode-specific facts in the generated prompt, not in this reusable workflow.
- Actual script/handoff/SRT paths, representative cue timestamps and known issues or unverified checks. These anchors do not substitute for full viewing when full-video review is requested.
- Requested review scope: full episode or specified scenes/ranges. Preserve an explicit narrower owner scope.

QC may play/pause, unmute, zoom and scrub the requested composition. Use 1× playback for pacing and speech synchronization judgments. Check small-preview readability, then enlarge for detail. Inspect brief intervals around suspected faults in both scrub directions. Do not capture/export frames or press Render. Optional read-only source/SRT access is limited to the authorized workspace. Browser-only access is sufficient for picture review; missing audio/SRT/source access must be reported honestly.

## Review and evidence rules

- CX/AG owns construction-time [scoped audio-visual synchronization](VISUAL_DNA.md#audio-visual-synchronization-check). CG/GE are browser-extension reviewers: timeline control or clicking Unmute does not prove audio access. State whether actual audio can be consumed or only picture, clocks and timing records are accessible. Include the production synchronization status/evidence in the tester context when available; never substitute browser QC for the integration owner's check. Missing QC audio access is a review limit, not a reason to transfer production verification to the owner.

- For a full review, watch the entire requested video, then confirm suspected faults locally. Report actual watched ranges and unreviewed gaps if interrupted or limited. Never claim full coverage from sample frames alone.
- Check clarity and technical meaning; readable labels, clipping and collisions; connector/port attachment, direction and contrast; packet identity, continuity and receiver decisions; local reaction/focus timing; transitions, pacing and holds; narration intelligibility and synchronization.
- Check the clean picture without narration subtitles while preserving intentional graphic text. If accessible, inspect the separate SRT near beginning/middle/end for text coverage, technical terms and timing.
- Distinguish audible listening from audio signal/DOM checks, direct observations from inferred causes, and confirmed defects from optional improvements. Do not claim actions the tools could not perform.
- Give each confirmed defect an ID, severity, exact timestamp/range (and frame if possible), reproduction steps, observed versus expected behavior, viewer impact, evidence, smallest proposed fix and acceptance/recheck criterion.
- P0: major technical falsehood or a blocking viewing/audio failure. P1: materially broken flow, missing information, major collision or clear synchronization failure. P2: a readability, placement or pacing defect with limited impact. List subjective polish ideas separately as optional improvements, not mandatory defects.
- Consolidate repeated manifestations of one cause. Classify episode-specific issues EPISODE. Use ENGINE candidate until a shared default/dependency has actually been inspected; one bad scene alone does not establish an engine defect.
- Two reviewers may disagree. Retain reviewer identity and conflicting evidence; do not turn a majority opinion into proof. The owner/integration owner resolves the discrepancy.
- Stop after the requested pass and local confirmation. No automatic review-fix-repeat loop, production source edits, new composition, render, upload or publication. QC results are recommendations, not owner approval.

## Required QC output

After review, QC returns **exactly two sections, with no introduction, separate report, conclusion or follow-up offer**:

1. **Danh sách cần fix/improve** — a concise Vietnamese list of confirmed fixes and optional improvements, clearly distinguished. Include issue IDs, priority, timestamps and viewer impact. If there is nothing to fix or improve, say so. Do not present unverified suspicions as required work.
2. **Prompt gửi CodeX/Antigravity implement** — one standalone, copyable code block using Template B. Include the full evidence, review coverage/access limits, unverified suspicions and production instructions inside this prompt, not as additional response sections. It must contain all context needed by CX (CodeX) or AG (Antigravity) to act without access to the QC chat.

Write both sections in Vietnamese, preserving exact English copy when reporting text defects. Template B's internal headings are inside section 2's code block; they do not create additional response sections. Put any accurate render-status statement inside that block.

Do not auto-send or execute the fix prompt. The owner can forward it with the requested fix scope. If no confirmed defects exist, say so; never invent work. Preserve remaining review limits and optional suggestions.

## Template A — tester prompt to fill before sharing

~~~text
You are a member of the LZX – QUICKFLOW QC team (CG (ChatGPT chatbot)/GE (Gemini chatbot)), independently testing the video below in live Remotion Studio. Inspect and report; do not edit production source.

TARGET AND ACCESS
[Shared working directory, video/task branch, active composition ID, Studio URL, current agent, revision or unknown, exact resolution/FPS/frame count/duration.]
[Requested scope: full video or explicit ranges.]
Studio timecode is MM:SS.frames at [actual FPS], not decimal seconds.
Report browser, direct-audio, SRT and source access honestly. Do not stop picture review solely because source/SRT access is unavailable.

ENGINE CONTEXT
[Filled channel audience, Style 2 palette/materials, traceable packet paths and local node reactions, deterministic frame-based state, fixed voice from shared config, separate English SRT and clean default picture, intentional graphic text, one active composition.]
[Canonical rule paths and enough embedded details for browser-only use.]

EPISODE CONTEXT
[Title, concrete problem, Hook question, actors/identities, learning objectives, mechanism and expected outcomes, important technical boundaries, illustrative versus real protocol distinctions.]
[Final chapter starts and relevant cue anchors, derived from current timeline.]
[Script, handoff, SRT and source-note paths; known issues and unverified checks.]

REVIEW
Use the player controls directly. Use 1× playback for pacing/sync assessment. For full-video scope, watch from start to finish; anchors alone do not establish coverage. Confirm suspected problems with short local scrubs and small/large preview as needed.
Check content accuracy, visual hierarchy, label/node/route collisions, packet continuity, decision-before-movement order, port reactions, focus, transitions, narration and sync. Check the absence of burned-in narration captions while keeping graphic text. Check SRT if accessible.
Record exact timestamps, reproduction steps, observed/expected behavior and viewer impact. Do not infer a shared-engine cause without evidence. Separate confirmed defects, unverified suspicions and optional polish.

RETURN EXACTLY TWO SECTIONS AFTER REVIEW
No introduction, separate QC report, conclusion, follow-up offer or third section. Use these two headings:

1. Danh sách cần fix/improve
Write a concise Vietnamese list. For each item include ID, confirmed fix or optional improvement, priority, timestamp and viewer impact. Distinguish optional suggestions from required fixes. If there are no items, say so; do not invent work. Keep unverified suspicions inside the implementation prompt rather than listing them as required fixes.

2. Prompt gửi CodeX/Antigravity implement
Show exactly one copyable code block containing the complete standalone Template B, written in Vietnamese while preserving exact English copy. Inside this block include:
- Target, reviewer/revision, actual watched ranges, audio/SRT/source access and unreviewed limits.
- A prioritized issue table matching section 1's IDs: ID | P0/P1/P2 | timestamp/frame range | reproduction | observed vs expected | viewer impact | proposed minimum fix | scope/evidence | acceptance and recheck range.
- Optional improvements separately, with reasons and no implied authorization.
- Unverified suspicions separately, with the evidence needed to resolve them.
- Standalone production instructions using the supplied Template B. If no confirmed fixes exist, state that clearly and do not instruct production to invent changes.
[Embed Template B below in full, filled with known target/context; ask QC to fill findings. Do not merely link it if the tester cannot read local files.]

NEVER AUTO RENDER. Do not press Render, export media, edit source, create duplicate compositions, upload or publish. Do not execute or auto-send your fix prompt. Put RENDER EXECUTED: NO at the end inside section 2's code block only if accurate; add nothing after the block.
~~~

## Template B — QC's returned production prompt

~~~text
LZX – QUICKFLOW | QC findings and requested production fixes

TARGET
[Shared working directory, video/task branch, active composition ID/URL, episode title, actual specs/duration, revision if known and current agent.]
[Concise engine/episode facts needed to understand and preserve the intended behavior.]

REVIEW COVERAGE AND LIMITS
[Reviewer: CG (ChatGPT chatbot) or GE (Gemini chatbot); actual watched ranges; playback speed; direct listening versus signal-only checks; SRT/source access; unreviewed ranges; known review limitations.]

CONFIRMED DEFECTS
[Prioritized issue table with IDs, severity, exact timecode/frame ranges, reproduction steps, observed vs expected behavior, viewer impact, evidence, smallest proposed fix, scope and acceptance/recheck criteria.]
[Say explicitly if there are no confirmed defects.]

OPTIONAL IMPROVEMENTS — NOT AUTOMATIC FIX REQUIREMENTS
[ID, time range, observation, proposed improvement, reason/trade-off; or none.]

NEEDS VERIFICATION — NOT A CONFIRMED DEFECT
[Specific suspicion, access/evidence missing and next check; or none.]

PRODUCTION INSTRUCTIONS WHEN THE OWNER ASSIGNS THIS PROMPT
Read AGENTS.md and applicable canonical rules in the shared working directory on the assigned video/task branch. Confirm the active composition, verify no other agent is actively editing the checkout, and check whether the source still matches the reviewed revision. Inspect only the relevant scenes/direct dependencies first. If code changed, reproduce the finding before applying a stale recommendation.
Fix the confirmed items assigned by the owner, starting with P0/P1. Treat proposed fixes as hypotheses; choose the smallest correct implementation. Do not silently expand optional suggestions into a redesign.
Update the existing composition in place. Preserve unrelated work, identity, duration, narration, layout, intentional graphic text and separate SRT unless the assigned defect requires a scoped change. If narration/timing changes, update measured cues and SRT accordingly.
Classify changes using the canonical ENGINE/EPISODE/AGENT rules in AGENTS.md. Verify ENGINE candidates before changing shared behavior, keep shared code free of episode imports, and keep dependent engine and episode changes together on the working branch when they must ship together. In the handoff, state which shared behavior changed, which settings are specific to the episode, and what remains to be done. Approved engine changes go into main through the normal review workflow; an episode handoff does not authorize merging or pushing to main. Do not alter AGENT settings unless explicitly assigned.
Run proportional existing non-exporting checks and inspect only affected Studio ranges. Report what changed, verification actually performed, remaining blockers and timestamps for owner/QC recheck. Do not initiate another QC loop automatically.

NEVER AUTO RENDER. Do not render/export video, audio, stills or frames, create another composition, upload or publish. A QC report alone does not authorize production edits; act only when the owner assigns the fixes. End with RENDER EXECUTED: NO if accurate.
~~~
