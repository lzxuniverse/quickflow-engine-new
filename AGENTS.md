# QuickFlow prototype

The authoritative repository is `E:\Media\quickflow-engine-new` with remote `https://github.com/lzxuniverse/quickflow-engine-new.git`. Preserve its Git history. Production edits belong in the assigned linked worktree below; verify the worktree root and branch before writes. This owner-authorized setup replaces the former CU/cursor workspace restriction for this repository. Do not use production source from other repositories.

## Agent names and worktrees

These names and responsibilities are canonical ENGINE rules for both production agents:

| Code | Identity | Responsibility |
| --- | --- | --- |
| GE | Gemini chatbot | Research and independent QC |
| CG | ChatGPT chatbot | Research and independent QC |
| AG | Antigravity agent | Build and revise Remotion videos, P04-P06 |
| CX | CodeX agent | Build and revise Remotion videos, P04-P06 |

Use CX instead of the former CU, and AG instead of the former AN. GE and CG provide research and QC handoffs; AG and CX integrate authorized work and build the videos. The owner retains final visual approval.

| Workspace | Branch | Owner/use |
| --- | --- | --- |
| `E:\Media\quickflow-engine-new` | `main` | Shared reviewed baseline and integration |
| `E:\Media\wt-cx` | `cx` | CX production work |
| `E:\Media\wt-ag` | `ag` | AG production work |

CX works in `wt-cx`; AG works in `wt-ag`. Do not edit another agent's worktree. Install dependencies locally in each worktree as needed. Integrate reviewed ENGINE changes into `main`, then update each clean agent branch from `main` before depending on them. Keep EPISODE changes scoped to the assigned video and follow the scope workflow below. Never reset or overwrite another agent's uncommitted work.

## Parallel production and ownership

- AG (Antigravity) and CX (CodeX) are both active production agents. Either may build or revise a QuickFlow video; the task assignment defines ownership of each deliverable. Neither agent is backup-only.
- Run agents in parallel on different videos or explicitly assigned parts with separate file or asset ownership.
- Give each video exactly one active composition with a stable ID. Update it in place and use Git history for prior revisions.
- Give each active composition one integration owner. For concurrent work on the same video, assign separate files or assets: for example, one agent prepares narration assets while the integration owner updates the composition and integrates audio.
- Concurrent agents in this repository must use separate Git worktrees on separate branches. Keep episode changes scoped to the assigned video. Designate one owner for shared engine changes and coordinate them before another task depends on them.
- Both agents follow the same canonical Visual DNA, brand tokens, fixed English narrator and production rules. Extend the existing shared system when explicitly required by the task or when a confirmed defect originates there.

## Change scopes and independent integration

This is the single authoritative scope workflow for AG (Antigravity) and CX (CodeX). Apply it automatically to every production task. Any separate agent or IDE instruction entry point must link here rather than copy this rule.

Before editing, identify the scope by impact. Reclassify a change when inspection shows a different impact, including when one file contains more than one scope:

- **ENGINE:** reusable behavior, shared component defaults, design tokens, channel voice, editorial or production rules, and functionality intended for both agents or multiple episodes.
- **EPISODE:** story, scene layout, labels, choreography, audio assets, captions or timing specific to one video. Update that video's existing active composition in place.
- **AGENT:** prompts, preferences, launch settings or tool configuration needed by only one agent or IDE. Keep local-only settings out of shared changes; put versioned agent-specific settings in their designated location.

For example, improving default anchor behavior in a shared diagram component is ENGINE; moving qf2's rejection label to a custom position is EPISODE; a CX-only launch setting is AGENT. File location alone does not determine scope.

### Keep shared work independently mergeable

- Keep episode-only tasks EPISODE. Promote a fix to ENGINE when it corrects a shared default or the owner explicitly requests a reusable improvement.
- When a task legitimately spans scopes, separate the changes as you work. Split mixed-file hunks or narrowly refactor the boundary when needed. Keep unrelated user changes out of the patch.
- Make ENGINE changes independently usable. Shared code must not import episode assets or depend on a specific episode's labels, coordinates or timing. State any EPISODE dependency on ENGINE and its integration order.
- When committing is authorized, use separate commits or PRs per scope. Otherwise provide a short split plan listing the relevant files or hunks and integration order. Never move a mixed branch into main merely to share one fix.
- Use reviewed changes on main as the shared baseline and follow the repository's existing review and merge process. After an ENGINE change reaches main, the other agent can update its separate worktree to inherit it.

### Verify and hand off by scope

Use checks proportional to the scope: an affected scene or timestamp for an episode fix, and the affected shared behavior in a representative consumer for an engine fix. Instruction-only setup needs a rules diff review, not production checks. Do not start an automatic review-fix-repeat loop.

At handoff, list only scopes actually touched. For each, give the changed files, why the change belongs to that scope, verification actually completed, and any dependency or commit ready for review. When commits are not authorized, include the split/integration plan instead of creating commits. Preserve the permanent NEVER AUTO RENDER rule below; live Studio preview and non-exporting checks do not authorize composition exports.

## Low-overhead routine work

- Start at the assigned composition, scene or file. Read direct dependencies as needed; broaden the search only when evidence points outside that scope.
- Make the smallest complete change. Keep routine label, timing, layout and narration edits local unless a shared dependency actually needs to change.
- Verify the changed result at the relevant Studio moment or with an existing check. Add broader checks when shared behavior changes or repository rules require them. Skip retired prototypes and unrelated videos.
- Stop when the requested result is verified. Investigate a failed check directly. Handoff only what changed, what was verified and any blocker. If a run was unusually slow, identify the slowest observed step.
- NEVER AUTO RENDER. Use live Studio preview and non-exporting checks. Standalone voiceover generation is allowed when requested. Composition rendering requires separate explicit authorization from the owner.

## QC team and prompt handoff

The QC team is CG (ChatGPT chatbot) and GE (Gemini chatbot), acting as independent Studio testers. When the owner asks for a QC prompt, automatically follow [the canonical QC workflow and two prompt templates](docs/QC_WORKFLOW.md): provide current engine and episode context, then require QC to return exactly two sections: a Vietnamese list of items to fix/improve, and one standalone copyable prompt for CodeX/Antigravity to implement. Evidence and review limits belong inside that implementation prompt; use the canonical workflow for the exact output contract. This is ENGINE guidance for both AG (Antigravity) and CX (CodeX). Do not launch a QC pass automatically, modify a video while preparing its prompt, or replace owner approval with a QC result.

## Canonical editorial format

Both AG (Antigravity) and CX (CodeX) must use [QuickFlow Episode Format](docs/EPISODE_FORMAT.md) for every official long-form episode. It defines the six ordered chapter roles, conditional Build It With AI segment, and reusable Chapter Outline, Script and publication-handoff templates. Existing Studio pilots and prototypes are preserved.

The canonical [production phases P01-P06](docs/EPISODE_FORMAT.md#production-phases-p01-p06) define each phase's name, responsibilities and completion evidence for both CX/AG. Use those definitions when planning, implementing and handing off; production phases are distinct from the video's six chapter roles. CX/AG own the required P04-P06 work for their assigned video and perform routine checks autonomously within build/fix authorization.

## Production readiness

Both AG (Antigravity) and CX (CodeX) must apply the canonical [production readiness checklist and duration policy](docs/VISUAL_DNA.md#production-readiness-checklist) during scripting/storyboarding and before declaring an official episode production-ready. Keep the authoritative policy there. Official episode naming is defined once in the [canonical composition naming rule](docs/VISUAL_DNA.md#official-composition-naming).

CX/AG owns [audio-visual synchronization during construction](docs/VISUAL_DNA.md#audio-visual-synchronization-check). Use measured timing and existing fast deterministic checks; verify only affected cues after revisions. Do not add a separate mandatory QA gate, full-video ASR/alignment/playback audit, heavy tool installation or review-fix-repeat loop to routine build/fix/delivery. Full audits require an explicit owner request. Preserve existing valid timing and corrections; report known defects and actual verification limits. These cost/scope constraints apply equally to CX and AG.

## Canonical visual direction

Style 2 is the engine default for future QuickFlow compositions. Read [docs/VISUAL_DNA.md](docs/VISUAL_DNA.md) before production work. Reuse its tokens, frame-based motion helpers and typed SVG diagram components; keep episode content and timing in the composition. `qf2` is the active production webhook episode. Its prototype sources remain on disk, unregistered.

Shared defaults include filled face lighting, bevel/contact/occlusion shadows, bounded idle/receiving/processing/resolved/rejected transitions, and path-following highlights. Identity materials, labels, topology and shot timing belong to episodes. `Style2MotionLab` is the independent preview for shared behavior, with grayscale and glow/outline-off inspection options.

Use the same `IsoNode` for hero and compact treatments. Derive connector endpoints from node port definitions; use shared edge-label placement and nested `SystemBoundary` groups when they clarify ownership. Keep inactive branches visible and arrows readable. `Style2MotionLab` is an independent engine example under `Engine-labs`, not a revision or QA variant of the webhook video.

New scenes must use owner-linked label plates, anchored packet/port outcome badges, fitted group bounds including labels/platform examples/bases/shadows, and separate heading/content/footer regions. Use meaningful message labels (such as Webhook A/B), the shared raised 2.5D cards, bright filled materials, bounded mechanical transitions, and the full on-screen implementation prompt. Follow the canonical Visual DNA contracts; never place loose identity glyphs or labels over routes/blocks. Clip operation effects away from labels and group titles. `QuickFlowWorkflowPilot60` is the four-scene reference for these placement rules and scene-local editing; see the canonical Visual DNA for the scoped Studio checks.

## Permanent rule: NEVER AUTO RENDER

AG (Antigravity) and CX (CodeX) must never initiate rendering or exporting on their own. Build, preview, QA, and bug-fix requests authorize source changes and live Remotion Studio preview only. Never invoke video renders, still exports, frame-sequence exports, or indirect rendering through scripts, CI, other agents, or external services. Rendering requires a separate explicit request from the project owner for a named composition. Development and validation commands must not render or export media.

Standalone voiceover asset generation is allowed when requested. This does not authorize exporting a Remotion composition as audio or any other media. Never connect generation or export to Studio startup or routine checks.

## One active composition per video

- Every video has exactly one active Remotion composition with a stable ID.
- Apply visual, timing, audio, caption and QA fixes directly to that composition.
- Never create duplicate compositions for revisions, audio variants or QA. Use Git history to review or recover previous versions.
- QA targets the active composition and the affected scene or time range.
- The sole active production composition for webhook episode 2 is `qf2`. `QuickFlowWorkflowPilot60` and `QuickFlowWebhookStyleTest` are superseded, unregistered prototypes; preserve their source, durations and shared dependencies, but do not route production checks to them.

## Fixed English narrator

Use Edge TTS voice **`en-US-GuyNeural`** for all English LZX – QUICKFLOW narration. The single shared setting is [config/audio.json](config/audio.json); `src/audio/config.ts` exposes it to the project. Do not silently substitute another voice. If unavailable, retain the ID and report the actual provider/environment blocker.

`scripts/generate-narration.py` uses the installed Edge TTS client and FFmpeg to create/check standalone scene assets, cache verified checkpoints, and preserve word timings. Narration, audio-window fitting, and cue alignment happen inside the existing active composition. qf2 reuses this source workflow through `scripts/generate-qf2.py`. Both agents must follow the canonical [separate English caption delivery policy](docs/VISUAL_DNA.md#separate-english-caption-delivery); shared word-timing/SRT helpers live in `scripts/captions.py`. No music is added. Reuse the original mechanical scene-transition SFX configured in `config/transitions.json`; it must stay below narration and within existing speech gaps. Do not use film/game audio samples.

Future videos inherit Style 2 and the fixed English narrator without inheriting this episode's duration/content. Keep animation deterministic and frame-based. No publishing or uploads.

## Default subtitle languages

For subtitle build/update/delivery tasks, CX/AG automatically supplies the full language set in [config/captions.json](config/captions.json), following the canonical [multilingual subtitle policy](docs/VISUAL_DNA.md#default-multilingual-subtitle-package). Keep English as the source; reuse unchanged translations and copy timing changes without retranslating. Use one lightweight SRT structure/timestamp check, with no video QA, ASR, back-translation or review loop. Do not trigger subtitle work for unrelated video edits. Owner overrides take precedence.

Every narrated production video must include the shared [Vietnamese Studio review panel](docs/VISUAL_DNA.md#vietnamese-studio-preview) during production: default CC on, Vietnamese selected, normal 1x playback, with owner controls. These defaults come from `config/captions.json`, not episode-specific settings. CX/AG maintains the review translation as the script/timing changes, reusing unaffected passages. The panel must remain outside the composition DOM and disabled in all rendering contexts. Preparing this reading aid does not trigger video QA, audio analysis or the full publication-language package.
