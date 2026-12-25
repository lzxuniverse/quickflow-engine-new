# QuickFlow prototype

**Current brand display typography authority:** [QuickFlow Canonical Typography v1.0](docs/CANONICAL_HEADLINE.md) is the engine-wide SSoT. Use the supplied shared polygon master, tokens and renderer through the existing Style 2 API for applicable display headlines. This supersedes earlier generated-display font/material instructions below. Preserve approved static channel/logo/tagline artwork and readable subtitles/body/diagram/code typography. Never create episode-specific glyphs, font copies, materials or independent display implementations; normal SceneCanvas headers use strict glyph coverage; whole-label readable fallback remains available only for other explicit display roles.

The authoritative repository and single shared working directory for routine production is `E:\Media\quickflow-engine-new` with remote `https://github.com/lzxuniverse/quickflow-engine-new.git`. Preserve its Git history. `main` is the source of truth for the approved engine and Visual DNA. Verify the working directory (`E:\Media\quickflow-engine-new`) and active video/task branch before writes. This shared-directory workflow replaces the former separate AG/CX worktrees and permanent agent branches. Do not use production source from other repositories.

## Agent roles and shared working directory

These names and responsibilities are canonical ENGINE rules for both production agents:

| Code | Identity | Responsibility |
| --- | --- | --- |
| GE | Gemini chatbot | Content strategy and market intelligence with CEO; independent QC when assigned |
| CG | ChatGPT chatbot | Creative Intelligence: authoritative technical research and INPUT.zip, P01–P03; independent QC when assigned |
| AG | Antigravity | Build and revise Remotion videos, P04-P06 |
| CX | CodeX (extension in Cursor) | Build and revise Remotion videos, P04-P06 |

Use CX instead of the former CU, and AG instead of the former AN. CEO makes the final topic/domain decision with market intelligence from GE. CG provides the approved creative package; AG and CX implement P04–P06 without independently redefining its topic, domain, scenario or editorial direction. GE/CG provide independent QC when assigned. The owner retains final visual approval.

Owner override: this shared-workspace rule supersedes older QuickFlow instructions that assign CU/CX exclusively to `E:\Media\quickflow-engine-cursor\` or assign AG/AN a separate production workspace. Both AG and CX work only in `E:\Media\quickflow-engine-new`; do not switch to a former workspace or treat those superseded assignments as a blocker. This override applies only to QuickFlow workspace assignments and agent names; all other production requirements remain in force.

| Directory | Branch | Purpose |
| --- | --- | --- |
| `E:\Media\quickflow-engine-new` | `main` | Source of truth for the approved engine and Visual DNA |
| `E:\Media\quickflow-engine-new` | `<video-or-task>` | Shared working checkout for active video or task work |

- QuickFlow uses one shared working directory (`E:\Media\quickflow-engine-new`) for routine production. Do not require separate AG/CX worktrees or permanent branches assigned to agents (`ag`, `cx`, `codex`).
- A working branch belongs to a video or task. Read the current branch/task to identify the active episode; do not infer it from an older example ID.
- AG and CX may hand off a video to each other. The incoming agent opens `E:\Media\quickflow-engine-new` and continues on the same branch after confirming the outgoing agent has stopped editing. Only one agent edits that checkout at a time; never force checkout, reset, or discard uncommitted handoff changes.

## Production ownership and handoffs

- AG (Antigravity) and CX (CodeX) are both active production agents. Either may build, revise, or take over a QuickFlow video on its working branch; neither agent is backup-only.
- The Current Engineering Owner is the assigned AG/CX agent continuing that video. This owner carries P04–P06 through refinement, technical self-validation and final handoff, including automatic delivery of the video-specific CG Testing Prompt. No separate CEO request is required; this does not authorize running CG testing or Git operations.
- Routine work runs sequentially in the shared checkout (`E:\Media\quickflow-engine-new`) on the assigned video or task branch, with AG and CX taking turns as assigned.
- AG and CX support each other on the same video, continuing the existing composition and preserving each other's completed and uncommitted work. Share handoff context through this repository; do not create separate agent workspaces or duplicate video implementations.
- Give each video exactly one active composition with a stable ID. Update it in place and use Git history for prior revisions.
- Both agents follow the same canonical Visual DNA, brand tokens, fixed English narrator and production rules. Extend the shared system when required by the task or when a confirmed defect originates there.

## Change scopes, episode handoffs, and main integration

This is the single authoritative scope and handoff workflow for AG (Antigravity) and CX (CodeX). Apply it automatically to every production task. Any separate agent or IDE instruction entry point must link here rather than copy this rule.

Identify the impact of changes across three scopes:

- **ENGINE:** reusable behavior, shared component defaults, design tokens, channel voice, editorial or production rules, and functionality intended for both agents or multiple episodes.
- **EPISODE:** story, scene layout, labels, choreography, audio assets, captions or timing specific to one video. Update that video's existing active composition in place.
- **AGENT:** prompts, preferences, launch settings or tool configuration needed by only one agent or IDE. Keep local-only settings out of shared changes; put versioned agent-specific settings in their designated location.

For example, improving default anchor behavior in a shared diagram component is ENGINE; moving qf2's rejection label to a custom position is EPISODE; a CX-only launch setting is AGENT. File location alone does not determine scope.

### Mandatory revision scope — latest owner rule

- Every owner request to update, fix, improve, adjust, refine, optimize or otherwise revise QuickFlow (including equivalent Vietnamese requests) MUST cover **ENGINE for future videos + the CURRENT EPISODE**. Apply both without asking the owner to repeat this scope. Capture the reusable behavior/default/authoring safeguard centrally and apply it to the current composition; keep exact story text, values and cues in the episode.
- Identify the current video from explicit owner instructions or unambiguous active-task/handoff context. If it is unclear, **ask the owner to confirm the video before editing episode files**. Do not guess from a historical example, registered composition list or stale branch note; do not declare an engine-only patch a completed combined revision.
- **Older videos are out of scope.** Do not edit their episode source/assets, regenerate narration/captions/deliverables, retime, rebuild, export or start a migration/QA pass for them merely because the engine changed. Keep shared APIs compatible; do not fork the engine or hardcode an old episode into it.
- Engine/current-episode revision scope does not authorize Git integration. Follow the [strict owner-request rule](#strict-git-authorization--latest-owner-rule) before committing or pushing. When explicitly requested, integration covers only the named branches; do not advance, rebase or push older video branches merely to propagate engine updates. Future videos inherit approved engine changes after the owner requests their integration into main.
- This rule governs lower-level or historical notes saying "all videos" or "all existing consumers": those describe shared capability coverage, not permission to revise old episodes. A later explicit owner instruction targeting another video determines that task's current episode.
- Instruction/configuration-only tasks update the authoritative instructions/docs; do not start production or alter video media just to satisfy combined scope. Keep the existing lightweight verification and NEVER AUTO RENDER rules. Handoffs identify the ENGINE change, current video ID and actual verification.

### Strict Git authorization — latest owner rule

- **NEVER commit or push unless the owner explicitly requests that operation for the current task.** Requests to update, fix, improve, build, validate, finish, hand off, or apply changes at engine/current-video scope authorize local implementation and checks only. They do not authorize committing, pushing or automatically integrating branches into main.
- **Commit and push are separate permissions.** A request to commit does not authorize pushing; a request to push does not silently authorize creating a new commit. Respect the requested changes, branches and destination. Do not infer either operation from a general request to synchronize the engine or prepare future videos.
- This latest owner instruction **revokes previous standing/broad permission to automatically commit, merge/synchronize and push after routine work**. Historical permission or an earlier completed task is not authorization for a new task. Once the owner explicitly requests specific Git operations, complete that bounded request without repeatedly asking for the same permission.
- Do not bypass this rule through scripts, Git hooks, IDE automation, CI, external services or delegated agents. AG and CX follow the same rule for every QuickFlow task, including instruction-only updates.
- Complete authorized local changes and proportionate checks, leave them uncommitted, and report their local status. Do not automatically stage changes or repeatedly solicit commit/push approval at the end of routine work; wait for the owner's explicit request. Preserve existing commits, published history and unrelated work.

### Engine inheritance for the next production

Use the [existing engineering reuse map](docs/ENGINEERING_PLAYBOOK.md#reuse-approved-engine-behavior) and public `src/style2/index.ts` API. **Shift-left quality: Fix once. Prevent recurrence. Reuse everywhere applicable.** Every new episode composition and test suite MUST consume `diagramViewportDefaults`, `expandDiagramColumns`, `resolveSceneLinks`, and `assertDiagramClearance` (including `SystemBoundary` bounds via `visualAnchorHeaderMetrics`) from `src/style2/index.ts`.

- For every confirmed defect, the Current Engineering Owner identifies whether the root cause is episode-specific or reusable at ENGINE level before choosing the fix. Do not wait for the same systemic defect to recur.
- Correct reusable causes in the appropriate existing shared component, utility, configuration or production mechanism; the current episode must consume that same implementation. Where technically practical, prevent recurrence with existing types, assertions, validators or a small representative regression in the existing tests. Prefer preventing invalid states or rejecting invalid input over relying on repeated human review.
- Verify the normal production path actually uses the corrected behavior/default. An unused helper or a fix present only in episode code is not Engine inheritance. Preserve compatibility and follow the base-commit/Git rules below; do not claim an unintegrated video-branch change is available on main.
- Keep episode-specific defects and creative choices in their episode adapters. Topic copy, actor/route rosters, authored topology, narration and cue selection are not global defaults. ENGINE review does not require an artificial shared-code change for a purely local defect. Do not clone qf3 or its topic assets into future productions.
- Apply lightweight affected-scope technical checks during P04/P05 construction and refinement, while the relevant component/cue is being integrated; P06 completes delivery checks rather than postponing all validation until CG. Recheck changed or failed dependencies only. Prefer architectural prevention and deterministic validation over growing production prompts with repeated natural-language reminders.
- Preserve the responsibility split: AG builds the assigned video; the Current Engineering Owner refines, technically validates and fixes implementation; CG independently reviews the actual video in Remotion Studio; CEO retains final approval. Existing AG/CX production and handoff permissions remain unchanged. Technical checks complement visual and semantic review, never replace it or constitute a visual PASS.

Use the existing workflow and test infrastructure only: no extra production stage, QA subsystem, redundant guide, new dependency or exhaustive review-fix-repeat loop. Keep verification proportional to the confirmed defect and reuse valid evidence to reduce future context, testing time and quota.

Before starting a new production, verify that its base commit includes the reviewed shared engine changes. Changes present only on a video branch do not automatically exist on main or another checkout. Record the inherited engine commit in the existing episode checkpoint. Follow the [strict Git authorization rule](#strict-git-authorization--latest-owner-rule): integration or handoff wording does not implicitly authorize a commit or push. Perform branch integration only within the owner's explicit request; prefer fast-forwards and preserve published history and other agents' work. Start future video/task branches from the latest remote `main` base (always run `git fetch origin main` and branch from `origin/main`), not legacy agent branches. Do not add a stage, package schema, QA pipeline or visual review loop. Existing lightweight checks plus affected-scope verification remain sufficient.

### Combined engine and episode work on a video branch

- An episode task may change both shared engine code and episode code on the active video branch. Keep shared engine code free of episode imports or hardcoded episode labels, coordinates or timing, while keeping dependent engine and episode changes together when they must ship together.
- Keep unrelated local settings or untracked scratch files out of the patch.
- `main` is the source of truth for the approved engine and Visual DNA. Approved engine changes go into `main` through the normal review workflow. An episode handoff by itself does not authorize merging or pushing to `main`.

### Verify and hand off clearly

Use checks proportional to the changes: an affected scene or timestamp for an episode fix, and the affected shared behavior in a representative consumer for an engine change. Instruction-only updates need a rules diff review, not production checks. Do not start an automatic review-fix-repeat loop.

In every handoff, clearly state:
1. Active directory and branch,
2. Which shared engine behavior changed (`ENGINE`),
3. Which settings, layout, assets or timing are specific to the episode (`EPISODE`),
4. Verification actually completed, and what remains to be done or reviewed.

Preserve the permanent NEVER AUTO RENDER rule below; live Studio preview and non-exporting checks do not authorize composition exports.

## Low-overhead routine work

- Start at the assigned composition, scene or file. Read direct dependencies as needed; broaden the search only when evidence points outside that scope.
- Make the smallest complete change. Keep routine label, timing, layout and narration edits local unless a shared dependency actually needs to change.
- Verify the changed result at the relevant Studio moment or with an existing check. Add broader checks when shared behavior changes or repository rules require them. Skip retired prototypes and unrelated videos.
- **Owner check/review requests (ENGINE):** Whenever the owner asks to **check** or **review** a video (e.g., `check qf4`, `kiểm tra qf5`, or a specific scene/section), AG and CX must: (1) run `npm run check` first to verify typecheck, clearance, links, audio narration text (no duplicate sentences/phrases), all `.srt` subtitle files (equal cue counts and no duplicate/shifted cues across every language), and tests; (2) **inspect the live composition in Remotion Studio** (`http://localhost:3000/<id>`, starting `npm run dev` if not running) using **headless Playwright** (`playwright-core` with `executablePath` pointing to installed Chrome/Chromium so the owner's personal Chrome is never interrupted) with fast seeks to **1 representative frame per distinct layout/chapter + changed/suspected spots + Build It With AI + End Screen** (complete in ~15–60 seconds; never play through the entire video or check every frame sequentially unless explicitly requested) — checking actual rendered screenshots, layout, readability, overlaps, clipping, console errors, and caption panel behavior. Never replace owner visual approval, and never export/render media (**NEVER AUTO RENDER**).
- **Show metadata requests (ENGINE):** Whenever the owner asks to **show metadata** (or share YouTube upload metadata for `<id>`), AG and CX must output the primary YouTube package (Title, Description with measured chapter timestamps, Keywords, Mid-roll candidates) **AND** under the Subtitles section MUST list **every configured language** (`en`, `vi`, `es`, `fr`, `de`, `pt-BR`, etc. from `config/captions.json` and `docs/<id>/youtube-translations.json`), giving **each language its own separate copy-ready `Title`, copy-ready `Description`, and clickable `.srt` file link (`docs/<id>/<id>.<lang>.srt`)** for direct YouTube upload.
- **New video branch requests (ENGINE):** Whenever the owner asks to create a branch for a new video (e.g., `tạo branch qf5 để làm video tiếp theo`), AG and CX must automatically run `git fetch origin main` first and create/checkout the new branch directly from the latest `origin/main` (`git checkout -b <branch> origin/main`), without committing or pushing unless explicitly requested.
- **Mandatory update scope:** Follow [the latest owner rule](#mandatory-revision-scope--latest-owner-rule): ENGINE for future videos + CURRENT EPISODE; confirm the current video if unclear; do not update older videos or their branches.
- Stop when the requested result is verified. Investigate a failed check directly. Handoff only what changed, what was verified and any blocker. If a run was unusually slow, identify the slowest observed step.
- NEVER AUTO RENDER. Use live Studio preview and non-exporting checks. Standalone voiceover generation is allowed when requested. Composition rendering requires separate explicit authorization from the owner.

## QC team and prompt handoff

The QC team is CG (ChatGPT chatbot) and GE (Gemini chatbot), acting as independent Studio testers. The Current Engineering Owner must populate and deliver the single reusable [CG Video Testing Prompt Template](docs/QC_WORKFLOW.md) as a mandatory final production deliverable after video refinement and technical self-validation, without a separate CEO request; also supply it on explicit request. Populate it directly from existing production metadata; do not precompute CG's analysis or build checkpoint/scene-mapping/QA infrastructure. CG resets to frame 0, independently selects necessary semantic checkpoints and inspects the entire video efficiently, returning one consolidated Fix Prompt or a verified PASS with honest coverage/access limits. Do not impose fixed testing durations or checkpoint counts, launch testing automatically, modify video media while preparing the prompt, or replace owner approval with a testing result.

## Automatic Input Package production routing (ENGINE)

A CEO request to build a video from a QuickFlow Input ZIP is a complete **Hybrid production** trigger, including natural-language requests containing a production ID or package filename. Automatically read and follow [docs/ENGINEERING_PLAYBOOK.md](docs/ENGINEERING_PLAYBOOK.md); the CEO does not need to repeat production instructions or name the playbook. Resolve the CEO-assigned production ID from the request and package, validate their agreement, and use `inputs/qfN-input.zip` relative to this workspace by default. Explicit package paths and accessible attachments take precedence; use the playbook's path and identity resolution rules, including supported legacy packages. Ask only when the package or required identity cannot be resolved, or another genuine blocker remains after independent work.

Validate the existing Universal Production Package contract, reuse valid P01–P03 deliverables, and execute P04 Audio & Timeline, P05 Remotion Motion Graphics and P06 Delivery autonomously. Chapter JSON is canonical creative scene data. Deliver the render-ready project, publishing deliverables and the actual supported owner render command. Resolve ordinary technical issues within existing authorization; never silently switch to all-in-one because a supplied package is missing or invalid. This trigger authorizes required standalone narration generation, but never composition rendering/export, publishing or uploading. Preserve the permanent NEVER AUTO RENDER rule.

Examples that require no additional production prompt:

- `Build video qf3 from qf3-input.zip.`
- `Build qf4 from inputs/qf4-input.zip.`
- `Build the video using this input package.` (use the accessible supplied package and validate its manifest identity).

Instruction authority remains divided as follows; reference these documents rather than copying their contracts:

- **AGENTS.md:** authoritative ENGINE rules, task routing, workspace, agent responsibilities and shared production constraints.
- **[ENGINEERING_PLAYBOOK.md](docs/ENGINEERING_PLAYBOOK.md):** Input Package integration and P04–P06 execution workflow.
- **[CREATIVE_PLAYBOOK.md](docs/CREATIVE_PLAYBOOK.md):** P01–P03 creative production and package preparation.
- **[EPISODE_FORMAT.md](docs/EPISODE_FORMAT.md):** canonical episode format and production phase definitions.
- **[VISUAL_DNA.md](docs/VISUAL_DNA.md):** canonical visual and technical production standards.

## Canonical editorial format

**Mandatory CEO Hook Confirmation:** For every new episode, before locking `CH00` / `INPUT.zip`, CG/GE (and any agent drafting an opening) MUST discuss and confirm with the **CEO** what to show in the Opening Hook (`00:00–00:15`: visual concept, stakes/curiosity, and spoken hook). See [CREATIVE_PLAYBOOK.md](docs/CREATIVE_PLAYBOOK.md#chapter-structure-and-opening).

**Mandatory AI-agent implementation chapter:** Every official new/revised video MUST follow [Build It With AI](docs/EPISODE_FORMAT.md#mandatory-chapter-build-it-with-ai): explain the quick workflow first, then show a standalone chapter with exactly three complete language-specific prompts for AI coding agents. This includes conceptual/architecture/historical explainers through a faithful implementable slice or simulation. The chapter appears after recap and before channel closing, in roadmap/progress/timestamps, with identical copy-ready publication prompts. NOT APPLICABLE cannot waive it. Use shared policy, ImplementationChapter and the existing production checks; missing/incorrect prompt coverage is an integration failure. Preserve older videos and all Git/render restrictions.

**Content independence and market-driven production:** Market-driven content. Brand-consistent experience. Engine-driven production. QuickFlow is a global technology explainer channel, not a sequential tutorial or continuous implementation project. Every video is an independent asset understandable without prior episodes. Series group technology or knowledge areas, not business domains, scenarios, actors or implementation projects. CEO + GE select the topic/domain, with CEO deciding; CG authors the creative package within those approved inputs. Neither domain continuity nor domain novelty is required. Preserve intentional continuity only when supplied in the current `INPUT.zip`; never infer it from production IDs, series membership or historical catalogs/packages. Each production must work from its own package and the shared engine without consulting previous videos to determine its content. AG/CX treat the current package and chapter JSON as authoritative. Topic, domain, scenario, illustrative values, actors, labels, technology objects, narrative/chapter content, diagrams, relationships, flows and visual metaphors belong to that package. Brand identity, typography, visual language, semantic communication, reusable components, layout/readability, audio/timeline/synchronization, package contracts, rendering/delivery and technical safeguards remain standardized. Reuse production capabilities, not topic-specific creative content. Legacy [example data](docs/EXAMPLE_DATA.md) remains for explicit existing consumers and test compatibility, not as a constraint on new videos. Instruction alignment does not authorize rebuilding or modifying existing compositions.

**Shared exploration mindset — owner direction:** Follow [the canonical channel storytelling voice](docs/EPISODE_FORMAT.md#shared-exploration-voice--owner-direction-21-december-2026). The narrator and audience explore the same question together; prefer natural we/our/let's rather than teacher-to-student or classroom framing. Preserve precise actor responsibilities and appropriate viewer-specific you/your; never apply a blind pronoun replacement. The centralized roadmap heading is OUR JOURNEY. Apply to future creative/engineering copy and the current video's relevant presentation, preserving approved narration/timing and older videos unless a rewrite is explicitly requested. Keep the detailed voice policy in EPISODE_FORMAT.md rather than creating a competing guide, schema or production stage.

Both AG (Antigravity) and CX (CodeX) must use [QuickFlow Episode Format](docs/EPISODE_FORMAT.md) for every official long-form episode. It defines the six ordered storytelling roles, mandatory standalone Build It With AI chapter with exactly three language prompts, and reusable Chapter Outline, Script and publication-handoff templates. Existing Studio pilots and prototypes are preserved.

The canonical [production phases P01-P06](docs/EPISODE_FORMAT.md#production-phases-p01-p06) define each phase's name, responsibilities and completion evidence for both CX/AG. Use those definitions when planning, implementing and handing off; production phases are distinct from the video's six chapter roles. CX/AG own the required P04-P06 work for their assigned video and perform routine checks autonomously within build/fix authorization.

## Production readiness

Both AG (Antigravity) and CX (CodeX) must apply the canonical [production readiness checklist and duration policy](docs/VISUAL_DNA.md#production-readiness-checklist) during scripting/storyboarding and before declaring an official episode production-ready. Keep the authoritative policy there. Official episode naming is defined once in the [canonical composition naming rule](docs/VISUAL_DNA.md#official-composition-naming).

CX/AG owns [audio-visual synchronization during construction](docs/VISUAL_DNA.md#audio-visual-synchronization-check). Use measured timing and existing fast deterministic checks; verify only affected cues after revisions. Do not add a separate mandatory QA gate, full-video ASR/alignment/playback audit, heavy tool installation or review-fix-repeat loop to routine build/fix/delivery. Full audits require an explicit owner request. Preserve existing valid timing and corrections; report known defects and actual verification limits. These cost/scope constraints apply equally to CX and AG.

## Adaptive diagram topology

Focused-scene actor selection: follow the [canonical topology contract](docs/VISUAL_DNA.md#adaptive-diagram-topology). Omit unexplained isolated actors that do not teach the current beat; preserve deliberate disconnection when that absence is the lesson. Never invent a connection or operation for visual completeness. Use existing visibility-driven framing/port geometry and preserve narration/cues. In snapshot-versus-reservation scenes, focus on the checked dependency and possible later changes without drawing an unexecuted reservation.

Follow [adaptive diagram topology in VISUAL_DNA.md](docs/VISUAL_DNA.md#adaptive-diagram-topology) for creative handoffs and P05 implementation. Architecture determines topology, narration determines focus, causality determines motion, and audience comprehension determines complexity. Choose the simplest accurate linear, hub-and-spoke, fan-out/fan-in, layered, mesh, loop or hybrid arrangement for each explanatory beat; never force every scene into a pipeline or radial composition. Preserve real relationships, explicit creative intent, actor continuity and the existing A/B/C visual modes and package schema. Reuse existing primitives and extend only for a concrete capability gap. This is guidance within P01–P06, not another workflow, mandatory review gate or authorization to rebuild videos during instruction-only tasks.

## Canonical visual direction

All videos follow the [engine-wide transition hierarchy](docs/VISUAL_DNA.md#transition-hierarchy--engine-wide-owner-rule-17-december-2026): chapter boundaries use the shared visual transition and configured chapter sound; related scenes within a chapter preserve diagram continuity without automatic wipes or chapter stingers. Nearly unchanged shots may have no visible transition. A real context change may use a simple cut or explicitly authored effect. AG/CX must apply the same narrative boundary selection to visuals and transition audio; scene IDs alone do not justify an effect.

Follow [chapter-latched activation](docs/VISUAL_DNA.md#chapter-activation-and-repeated-direction--latest-owner-override-17-december-2026), the latest [sequential transaction motion rule](docs/VISUAL_DNA.md#sequential-transaction-motion--owner-correction-21-december-2026) and [opening story pacing](docs/EPISODE_FORMAT.md#opening-story-pacing--owner-update-17-december-2026). Block activation persists, but packets do not replay automatically. The latest transaction rule supersedes continuous per-connection replay; preserve one-shot operation/audio semantics and all render restrictions.

QuickFlow Product Flow, implemented through the existing Style 2 API, is the engine default for future QuickFlow compositions. Read [docs/VISUAL_DNA.md](docs/VISUAL_DNA.md) before production work. Reuse its tokens, frame-based motion helpers and typed SVG diagram components; keep episode content and timing in the composition. `qf2` is the active production webhook episode. Its prototype sources remain on disk, unregistered.

Shared defaults include filled face lighting, bevel/contact/occlusion shadows, bounded idle/receiving/processing/resolved/rejected transitions, and path-following highlights. The shared actor roster allocator owns distinct identity accents; functional roles, labels, topology and shot timing belong to episodes. `Style2MotionLab` is the independent preview for shared behavior, with grayscale and glow/outline-off inspection options.

Use the same `IsoNode` for hero and compact treatments. Derive connector endpoints from node port definitions; use shared edge-label placement and nested `SystemBoundary` groups when they clarify ownership. Keep only story-participating branches visible and arrows readable, following the strict participation rule below; inactive state is not permission to display an unrelated actor. `Style2MotionLab` is an independent engine example under `Engine-labs`, not a revision or QA variant of the webhook video.

**Mandatory Semantic Actor Shape System (ENGINE):** Follow [VISUAL_DNA.md#semantic-actor-shape-system](docs/VISUAL_DNA.md#semantic-actor-shape-system). Same platform. Semantic color. Functional shape. Meaningful motion. Independent state. Resolve specific functional responsibilities through the central actor registry and reusable geometry. Different responsibilities require distinct shapes, not relabeled blocks. Same responsibilities reuse recognizable families across productions. Use existing `IsoNode.actorKey` from functional metadata/aliases, not arbitrary display labels or scene positions; register new known roles centrally. This supersedes fresh-per-episode actor geometry requirements. Episode content, vendor assets and topology remain episode-owned.

New scenes follow the implemented [shared diagram/card defaults and placement contract](docs/VISUAL_DNA.md#placement-contract): compact secondary objects, one hero focal node, plain screen-facing node names, attached packet/state badges, shared layered isometric foundations per the 17 December owner override in VISUAL_DNA, no hanging node-label leaders, fitted group bounds and separate heading/content/footer regions. Use meaningful message identities, frame-based transitions and the full on-screen implementation prompt. Keep operation effects clear of labels and group titles. The normal new-video scene API is `src/style2/index.ts`; the canonical Visual DNA remains authoritative.

## Annotation ownership and attachment (ENGINE)

Every diagram name, caption and badge must declare its semantic owner and derive position from that owner's current frame pose. Use platform-based `nodeLabelAnchor` for stationary node names; use shared `artworkAttachmentAt` for upright annotations following floating/rotating/scaling artwork; use `Packet.caption` and the built-in identity badge for moving messages. Route labels describe the route and use current route geometry, never impersonate a moving object's label. Group titles and permission badges derive from the current group boundary. Keep annotations inside the same camera/visibility context as their owner; do not use episode-specific fixed screen offsets for moving objects. Reserve annotation and motion bounds in framing. The implementation and defaults live in `src/style2/attachments.ts`, `src/diagram.tsx` and the canonical [Visual DNA](docs/VISUAL_DNA.md); future videos must reuse them. When correcting an attachment defect, update the shared mechanism and all affected scenes in the active video rather than patching a single timestamp.

Arrival effects must follow [port-owned arrival effects](docs/VISUAL_DNA.md#port-owned-arrival-effects--owner-correction-21-december-2026): retain the actual route in packet receipts and resolve the destination input with shared `receiveForPort` from the connector's endpoint map. Reuse `IsoNode` / `IsoPlatform` for fixed, inward, clipped receive feedback; never broadcast actor arrivals to all ports or draw platform effects under moving artwork. Cover affected current-video request/return scenes through the existing deterministic checks; no older-video migration or new QA pipeline.

## Mechanism explanations (ENGINE)

**Narrated workflow coverage — strict owner requirement:** Follow [the canonical coverage contract](docs/VISUAL_DNA.md#narrated-workflow-coverage--strict-owner-rule-21-december-2026). Architecture/workflow explanations must visibly demonstrate the narrated causal path and meaningful input/output, not merely display connected/lit blocks. Declare every scene's actual exchange, intentional partial stage/continuation, or justified static teaching purpose in its existing presentation adapter, and call shared assertWorkflowCoverage against compiled bounded motion. Full request/result explanations must show both directions through the real intermediaries and return to their origin. Reject missing replies, omitted hops, hidden actors, wrong order or unfinished motion; do not automatically infer operations from reveal/emphasis cue endpoints. Preserve true one-way behavior, failures with no backend answer, and deliberate local/static schema/validation comparisons without inventing calls/results. Explicit parallel branches retain their real causality. Use the existing checks and authoritative docs; no input-package change, extra production phase or QA pipeline. Apply to engine/current video only; preserve source narration/timing and owner Git/render restrictions.

**Strict actor participation — latest owner rule:** Follow [scene participation and complete workflow recaps](docs/VISUAL_DNA.md#scene-participation-and-complete-workflow-recaps). Every chapter/scene shows only actors that actually participate in its narrated flow or a necessary explained responsibility, input, output, constraint or comparison. Do not keep unused blocks as dim decoration, copy a chapter-wide cast into every scene, or add children/endpoints merely because a Host/link display flag exists. Use shared resolveSceneParticipants; actors, actual routes, camera bounds, annotations and motion SFX consume the same scope. A group may identify ownership of participating members but must not pull in other children. In a full-workflow summary, show the complete actual workflow roster and give every actor a concrete participation beat, including the initiating user and final answer recipient. Use shared compileWorkflowRecap with measured anchors and real predecessor arrivals; fail on missing/unengaged actors, hidden endpoints or an unfinished recap rather than inventing activity. Focused explanatory shots use their actual scope; complete recap shots must close the workflow. Apply to engine and the current episode, preserve original narration/timing where possible, and do not revise old videos, render/export, commit or push without their respective explicit owner requests.

For conceptual workflow videos, moving packet icons show direction but do not substitute for the message meaning. Pair the focused actors with readable cue-driven fields using shared `MechanismPanel` when explaining definitions, arguments, validation or results. Keep transaction IDs and domain inputs consistent; distinguish a counterexample from the main dataset. Explanatory direction loops must be visibly identified as illustrative and must never imply additional tool execution. Reveal outcome data only at its narration cue, including footer copy and state badges. When comparing business outcomes with execution errors, make both states explicit and separate (for example, a two-panel comparison). Keep episode values and cue selection in the episode; shared components contain no episode labels or coordinates. Source of truth for visual rules remains [VISUAL_DNA.md](docs/VISUAL_DNA.md).

## Flexible annotation and card templates (ENGINE)

Use [docs/TEMPLATE_CATALOG.md](docs/TEMPLATE_CATALOG.md) for the owner's badge/text and card references, implemented variants and selection rules. Choose templates intentionally by chapter/scene information role; vary protocol labels, capability rows, ordered steps, payloads and status/comparison panels without random selection or changing a known object's identity. Reuse shared BadgeFrame, RaisedCard and MechanismPanel template APIs, retain readable typography and owner-derived anchors, and measure wrapping with the selected variant. Do not invent percentages or chart data to match a reference. Record episode choices in its presentation/template plan; shared components contain no episode labels. The canonical Visual DNA and NEVER AUTO RENDER rule remain authoritative.

## Canonical display typography (ENGINE)

Use shared `CanonicalHeadline` for applicable generated display headlines, OpeningEmphasis and OutroThanks. Production channel names use `ChannelName` with the exact approved PNG; corner consumers use its shared underline treatment, while the Intro hero remains plain. The authoritative reference, API, vector glyph provenance, material and integration rules are [docs/CANONICAL_HEADLINE.md](docs/CANONICAL_HEADLINE.md). This owner requirement supersedes prior Arial/QuickFlow Block/QuickFlow Reference display-font overrides; ordinary annotations/card/body text remain readable Arial. Do not approximate canonical headlines with a replacement font, CSS-only gradient or new raster per phrase. Keep glyph geometry, whole-line brand gradients, material and measurement centralized. Unsupported glyphs must be handled explicitly. Normal scene titles use the single shared cap-height token and fixed fit mode; wrap balanced phrases instead of shrinking each title independently. Do not add scene-specific font-size overrides. Use the existing CanonicalHeadlineLab for owner inspection; do not create duplicate episode revisions or run media exports.

## Permanent rule: NEVER AUTO RENDER

AG (Antigravity) and CX (CodeX) must never initiate rendering or exporting on their own. Build, preview, QA, and bug-fix requests authorize source changes and live Remotion Studio preview only. Never invoke video renders, still exports, frame-sequence exports, or indirect rendering through scripts, CI, other agents, or external services. Rendering requires a separate explicit request from the project owner for a named composition. Development and validation commands must not render or export media.

Standalone voiceover asset generation is allowed when requested. This does not authorize exporting a Remotion composition as audio or any other media. Never connect generation or export to Studio startup or routine checks.

## Thumbnail prompt handoff — latest owner rule

For every completed video, the Current Engineering Owner delivers one complete copy-ready English prompt for the owner to paste into CG (ChatGPT) to generate the thumbnail. Populate the single canonical [Thumbnail Master Prompt](docs/THUMBNAIL_MASTER_PROMPT.md) with the final video topic, exact approved Thumbnail Text and optional concise factual context. Use public/images/canonical-thumbnail.png as the current reference image and tell the owner to attach it to CG. Reuse existing assets/THUMBNAIL_SPEC.md for valid episode context; the current master supersedes older conflicting thumbnail style. Standardize visual identity, not the MCP objects, platform selection or composition. Save the final prompt to the existing out/qfN-Thumbnail-Prompt.md and include the exact same prompt in one copyable text block in the delivery message. If packaging text is not approved, identify it as proposed rather than silently finalizing it.

The thumbnail prompt is the required deliverable; building a Remotion thumbnail, registering a qfN-thumbnail Still or delivering a thumbnail Studio page is not required. Do not automatically build thumbnails or invoke image generation. The owner generates the image with CG and retains final approval. Preserve existing thumbnail compositions and shared components; revise or remove them only when explicitly requested. No new generator, validator, production stage or subsystem is needed. Follow the existing P06 handoff in docs/ENGINEERING_PLAYBOOK.md and thumbnail visual direction in docs/VISUAL_DNA.md. Video rendering/export restrictions remain unchanged.

## One active composition per video

- Every video has exactly one active Remotion video composition with a stable ID. An existing or explicitly requested separate thumbnail Still is not a duplicate video; it is not a required production deliverable.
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

Whenever CX/AG lists or delivers `.srt` subtitle files for YouTube upload (in deliverables or in chat), it MUST show each `.srt` file paired with its corresponding localized YouTube **Title** (≤ 100 chars, no `<` or `>`) and **Description** (≤ 5000 chars, no `<` or `>`), stored in `docs/<episode>/youtube-translations.json` and validated with `scripts/captions.py`.

Every narrated production video must include the shared [Vietnamese Studio review panel](docs/VISUAL_DNA.md#vietnamese-studio-preview) during production: default CC on, Vietnamese selected, normal 1x playback, with owner controls. These defaults come from `config/captions.json`, not episode-specific settings. CX/AG maintains the review translation as the script/timing changes, reusing unaffected passages. The panel must remain outside the composition DOM and disabled in all rendering contexts. Preparing this reading aid does not trigger video QA, audio analysis or the full publication-language package.


## On-screen text density (ENGINE, owner update)
Use one primary teaching surface per moment: diagram plus a necessary data panel, or diagram plus one short takeaway. Do not stack subtitle paraphrases, context paragraphs, replay explanations and footer cards over the same idea. Narration carries explanation; screen text identifies actors, essential state and the data currently being discussed. Hide unrevealed panel rows rather than displaying dim paragraphs. Shared MechanismPanel supports `concise` to omit repeated eyebrow/note copy and reveal fields at their cues. Use a brief first-use qualifier where examples require it; do not repeat a long qualification on every scene. Direction replay is a visual convention, not repeated backend execution; explain it in production metadata or a brief first-use introduction when necessary, never a permanent footer sentence. This supersedes earlier requirements for a persistent replay disclaimer. Avoid decorative labels and redundant card rows; retain meaningful protocol values and failure distinctions.


Takeaway presentation: use shared `TakeawayCard` / `RaisedCard` with a readable title, one summary, padding, quiet background and complete border. A decorative dash beside loose text is not a badge or card template. Keep one takeaway visible, select the existing variant by teaching purpose, and keep its complete surface above the progress footer.


Audience chapter labels: `SceneCanvas.scene` is internal metadata only and must not automatically appear in the picture. Use optional `chapterLabel` for a meaningful audience-facing section name. Do not expose CH00/CH01, scene IDs, phase codes, or editorial labels such as Opening Hook. Omit the label when it adds no orientation beyond the headline. Chapter labels name the chapter topic consistently, using short topic phrases rather than numbered workflow steps. Reserve Step 1/2/3 for an explicitly introduced procedure inside a chapter, not chapter navigation. Keep Studio chapter labels and publication chapter names consistent; preserve original input packages and record episode title overrides outside them.


Annotation restraint (owner correction): SystemBoundary titles default to plain, centered readable text inside the existing boundary; do not nest a miniature decorative title frame inside the enclosing frame. OutcomeBadge defaults to the quiet rounded glass surface with sufficient padding. State text should read as a complete badge, without dotted underlines, micro-tabs or corner ornaments competing with it. Other catalog variants remain opt-in for a meaningful role, not mandatory decoration of every label. qf3 uses the quiet state surface throughout.


Diagram legibility: do not squeeze a wide multi-actor topology into a narrow side column to accommodate a detail panel. Give the overview full content width and move its concise data companion below it (`MechanismStrip`), or author a focused shot of the relevant group. Preserve readable node names and packet identities; fit-to-bounds alone is not proof of readability. Keep summaries above the progress footer, without stacking additional cards.


Do not add a free-floating “Illustrative example” caption or equivalent generic production qualifier to the composition. Keep example provenance in narration/source metadata, or attach a brief qualifier to the relevant object only when it changes interpretation. This supersedes the earlier qf3 standalone Hook qualifier; do not remove meaningful state, input or outcome labels.


Headline punctuation: use one natural phrase without decorative sentence-breaking periods or a trailing full stop. Rewrite fragmented slogans rather than merely deleting punctuation. Preserve meaningful protocol punctuation inside identifiers/values; do not strip dots globally from technical content. This applies to future authored headlines and revisions. Follow the canonical [scene headline editorial rule](docs/VISUAL_DNA.md#scene-headline-editorial-rule) for concrete, topic-led wording and meaningful punctuation.


Tool-definition semantics: present schema as parameter names, types, constraints and requiredness, not empty form slots. Qualify pre-execution status as “Availability not checked” (or the domain equivalent), not a bare Unknown attached to the backend. Identify tool-definition delivery in plain language; internal DEF/CONTEXT abbreviations are not MCP method names. Distinguish tool-specific parameter contracts from protocol-wide requirements.


Active icon lighting uses the shared cool cyan `visualDefaults.activeArtworkGlow` (`#56CFFF`), independently of actor identity or status accents. Do not use yellow/orange/lime activation halos for ordinary active blocks; `IsoPlatform` and platform activation highlights remain cool cyan (`#56CFFF`) across all actors, while actor objects above the platform use `semanticActorPalette` (including `#FBBF24` amber-gold for Execution / `MCP Server`). Semantic warning/error colors remain reserved for actual warning/error information.

## Semantic Actor Color Standard (ENGINE)

Follow the finalized standard in [VISUAL_DNA.md](docs/VISUAL_DNA.md#semantic-actor-color-system) (`Unified Platforms · Semantic Actor Colors · Independent State Effects · Controlled Cinematic Lighting`):

- **Unified Platforms:** `IsoPlatform` retains the shared dark navy and blue metallic identity with cool cyan/blue edge lighting (`visualDefaults.platformAccent = #56CFFF`) for all actors.
- **Semantic Actor Colors:** Actor objects above the platform resolve their primary accent by functional role via `resolveActorCategory` / `resolveActorAccent` ([src/style2/actors.ts](src/style2/actors.ts), [src/style2/tokens.ts](src/style2/tokens.ts)): Human / User `#E2E8F0`, Intelligence `#A78BFA`, Communication `#22D3EE`, Execution `#FBBF24`, Data & External Systems `#60A5FA`, with neutral fallback `#94A3B8` for unknown/ambiguous actors.
- **Independent State Effects:** Runtime states (request cyan, response violet, success green, warning/pending amber, error/rejection red, muted inactive) remain independent via connectors, packets, badges, explicit labels, and localized platform activation/arrival effects.
- **Shapes and Labels Primary:** Actor silhouettes and labels must remain recognizable independently of color; apply semantic accents selectively to object surfaces, illuminated edges, and internal details without increasing visual noise.


Active artwork zoom owner update:70%–100%,7seconds per complete cycle (210frames at30fps), using smooth cosine motion. Start at100%, reach70% halfway, return to100%; inactive icons remain still. Supersedes the previous50%–100% /4.8second setting.


## Information card layout — owner reference 2026-12-19

Use the mandatory [information card layout](docs/VISUAL_DNA.md#information-card-layout--owner-reference-2026-12-19) for shared capability, explanation and takeaway cards. Apply the shared template to the active video; keep episode copy and placement local. The owner's reference guides presentation, not sample instructions or wording.


## Synchronized active artwork rhythm (ENGINE)

Follow [the shared rhythm contract](docs/VISUAL_DNA.md#synchronized-active-artwork-rhythm): active actors in one diagram share zoom, bob and breathing-light phase and settled amplitude. Activation cues must not restart individual oscillators. Apply through shared motion helpers and preserve attachment pose consistency, narration, routes and activation timing.


## Real-world Visual Anchor System (ENGINE)

Follow [the canonical contextual anchor standard](docs/VISUAL_DNA.md#real-world-visual-anchor-system). Engine support is mandatory; display is selective and educationally justified. Use the shared registry, local approved assets and `IsoNode` anchor layer. Never infer vendor usage/integration from actor names, logos or popularity. Primary architecture wins over logos; omit uncertain, crowded, repeated or unavailable examples. No mandatory chapter JSON changes. Apply to the active video using existing measured beats, preserving source package and production restrictions.


Real-world reference coverage applies to every visible block in every chapter of the active video, not a few introduction timestamps. Use shared `actorReferenceContext` and registry resolution for each node and composite boundary. Show relevant approved product/protocol marks; use an explicitly generic role symbol for a human or role without a reliable commercial example, never an invented brand. Context affects owner visibility, opacity and collision safety rather than a chapter whitelist. Preserve narration, architecture and media-export restrictions. This supersedes the earlier first-use-only integration policy; canonical details remain in VISUAL_DNA.md.


Logo row owner update: show three distinct relevant platform marks when approved assets exist, otherwise one or two. Shared row size is 36px per mark in composition-screen space with 12px gaps, compensated for diagram-camera scale. Remove all visible `e.g.`/Like/Uses/Linked qualifiers; keep relation/provenance in metadata/accessibility. Apply through shared design tokens to every current-video row and preserve source assets, colors and aspect ratios.


Group containment includes complete child logo rows with at least 12px screen-space border clearance, using shared bounds helpers. MCP Client and MCP Server resolve separate documented platform-role examples; never substitute the same generic protocol logo for both platform rows. Canonical behavior and metadata references live in VISUAL_DNA.md.


Information card horizontal balance: the shared icon-row template centers the complete measured icon + text group within the card. Title and body retain one left-aligned text edge, with a fixed icon/text gap. Measure the longest wrapped title/body line; do not pin short content to the left edge of a wide empty surface. Preserve card width/position and typography. QF3 takeaways inherit this shared calculation for all scenes, with no per-title offsets.


Multi-column data companions use the shared [grouped panel contract](docs/VISUAL_DNA.md#grouped-multi-column-data-panels--owner-approved-layout). Apply the Engine template to the active video, preserve content/cues, and verify complete field surfaces remain above the footer. Do not restore per-column decorative rules or shrink typography to hide overflow.


Sparse diagrams use shared [sparse spacing guidance](docs/VISUAL_DNA.md#sparse-diagram-horizontal-spacing). Three visible blocks keep the established spread; exactly two use a 2/3 inward-port gap around the same center. Use sparseDiagramLayout and carry cameraReferenceNodes through the same annotation/boundary framing, then reserveDiagramBounds so camera auto-fit cannot cancel the shorter gap. Verify the ratio after camera projection across every eligible scene, including boundary-free pairs and backend state badges; never whitelist episode scene IDs. Count actual domain actors, not a containing Host boundary. Preserve source block dimensions and apply the same geometry/camera to ports, routes, packets, labels, logos and boundaries; retain dense/vertical topology and measured narration timing.

Packet readability and motion sound: follow [projected packet travel](docs/VISUAL_DNA.md#readable-projected-packet-travel--owner-update-21-december-2026), [sequential transaction motion](docs/VISUAL_DNA.md#sequential-transaction-motion--owner-correction-21-december-2026) and [connection audio defaults](docs/VISUAL_DNA.md#connection-audio-defaults). Use shared createPacketReplay (default playback once), compileSequentialFlows / compileWorkflowRecap and diagramViewAt for 110 composition-px/s travel, a two-second minimum and seek-safe real arrivals. Each sequential hop finishes before the next starts; requests cannot keep emitting during the response. Repeated focus cues and scene cuts do not create another operation. Keep explicit transaction identities for independent examples. Preserve completed block/route activation separately from movingFlows. After the final reply, hold the complete result without packets or travel sound; repeat only when content explicitly requests it, never by looping each connection independently. Derive receipt effects and passes() / packetTravelCues from the same bounded schedule and visibility; every actual visible passage has quiet movement SFX. Do not hardcode durations, accelerate to fit narration, invent arrivals or keep a separate sound clock. Preserve approved narration, scene lengths, captions and timestamps; older episodes remain untouched.

Latest grouped-field correction: center each label and each value line independently within MechanismStrip cells; retain vertical stack centering. This supersedes the earlier shared-left-edge rule for these cells and applies to Engine and the active video.


YouTube closing order owner override: keep `quickflowintro` then `thanks-for-watching`, followed by the silent End Screen as the absolute final segment. Default end screen is 9 seconds and must occupy a terminal 5–20-second interval. Shared policy is `config/closing.json`; follow EPISODE_FORMAT.md. Runtime normalization must preserve input-package IDs, source audio and substantive timing, and update closing captions/publication timestamps. Nothing may follow the end screen. This supersedes the old brand-pair-at-the-absolute-end ordering; it authorizes no rendering or uploading.

End-screen reserved surfaces use shared `endScreenDefaults` with no visible/dashed slot borders, following the latest VISUAL_DNA.md correction. Keep overlay placement separate in YouTube Studio.

End screens use shared `EndScreen`: channel artwork plus one short configurable sentence, with clear space for YouTube overlays. Copy defaults and optional per-episode overrides live in config/closing.json. No hardcoded episode title, technical recap or painted video/playlist/subscribe placeholders; see the latest VISUAL_DNA.md correction.


Outro duration owner update — 19 December 2026: shared OutroThanks targets about 5 seconds including a short speech tail. Use config/outro.json measured duration for the standalone composition and current episode; shorten narration rather than truncating speech. QF3 uses 154 frames (5.133 seconds), with Intro then the final 9-second EndScreen shifted earlier.


Latest closing owner override — 19 December 2026: substantive conclusion → QuickFlowIntro (10s, shared narrated channel explanation) → OutroThanks (~5s) → final EndScreen (9s). Follow EPISODE_FORMAT.md and config/closing.json. Intro narration starts at frame 12, uses en-US-GuyNeural and measured config/intro-narration.json metadata; assembly effects duck during speech. Preserve all substantive timing and existing visuals. Publish the three closing segments as one Closing chapter. This supersedes earlier Thanks → Intro ordering; applies to shared Engine defaults and QF3 without rebuilding other episodes.


## Video Roadmap System — owner requirement, 20 December 2026

Latest owner pacing rule — 21 December 2026: OUR JOURNEY holds for exactly 3 seconds after the measured narration audio ends, at frame precision, then enters the first content chapter. Shared scripts/roadmap_timeline.py owns POST_AUDIO_HOLD_SECONDS; do not add word-count reading padding, minimum total/page waits or episode-specific longer silence. Keep every chapter visible together in one stable overview through narration and the 3-second hold; cues only emphasize entries. Use shared roadmapLayout to fit readable cards, with equal-size cards and a centered incomplete final row. Never paginate, scroll, hide entries or shrink text; oversized copy/count must fail for authoring correction. Viewers can pause for detail. Use the existing --assemble-only path for timing-only revisions to preserve verified audio and synchronize all downstream timeline, activation, subtitle/review and publication checkpoints. Preserve each original scene's duration, content and relative cues; revise engine/current episode only, with no automatic render, commit or push.

Use the shared [Video Roadmap System](docs/VISUAL_DNA.md#video-roadmap-system) after the hook and before the first content chapter. It is an opening segment, not an additional content chapter or production stage. One derived navigation sequence owns actual chapter titles/order, concise learning outcomes, header counter, progress bar and publication timestamps. Keep production copy out of Engine components. Apply to qf3; preserve other episodes until explicitly integrated. Existing callers remain compatible. Owner performs final Studio visual review; use existing deterministic checks only, with no composition render/export.


Opening orientation — owner update, 20 December 2026: give the opening an audience-facing label through optional shared navigation.openingLabel, without a chapter number. See [Visual DNA](docs/VISUAL_DNA.md#opening-orientation-label). Qf3 uses The Starting Question; keep its approved narration, scene timing and roadmap intact. Future openings focus on the situation, stakes and guiding question, with detailed mechanism explanations reserved for content chapters.


## Channel artwork — latest owner override, 20 December 2026

Production ChannelName uses the exact owner-supplied `public/images/LZX - Quickflow metallic techno lettering.png`, replacing the vector wordmark requirement. Original PNG: 2169x725, SHA-256 `162c95d566ef231f2c7cc8d5d0ef15102c39d1241239d47f5941b5346614e3b4`, identical to the supplied Downloads file. Keep original bytes, alpha, colors and proportional geometry; do not redraw glyphs, recolor, apply extra gradients/shadows/glow or alter the asset. Central artwork dimensions and framing live in channelArtwork in src/style2/tokens.ts; ChannelName uses the SVG viewport `75 250 2020 240` to frame the lettering and its authored effects while leaving the full source file intact. The source contains extremely faint outer alpha specks; do not use those specks to size the visible wordmark. Corner opacity is 1 to retain authored colors; preserve existing visibility timing and consumer entrance animations. Scene chrome, roadmap, QuickFlowIntro and EndScreen inherit the shared component, with their existing widths. Headline typography, narration, scene timing, captions and publishing timestamps remain unchanged. CanonicalHeadlineLab remains a development/reference composition, not the production channel renderer. This supersedes prior PNG/vector channel instructions; owner Studio review remains final and no media export is authorized.


Canonical typography readability — owner correction: follow [shared word legibility and optical spacing](docs/CANONICAL_HEADLINE.md#word-legibility-and-optical-spacing--owner-correction). Maintain clearly separated words and cohesive letters within each word through the central shaper; apply fixes to SVG/measurement/font together and let the active episode inherit them. No manual per-letter/per-scene spacing overrides, stretched text or arbitrary punctuation removal. Preserve the approved channel artwork and all audio/timeline/subtitle contracts.


Scene header and packet-caption owner correction: follow [Visual DNA](docs/VISUAL_DNA.md#packet-caption-clearance-and-scene-header-hierarchy--owner-correction). Normal canonical scene titles use the shared 40px cap height (superseding 54px); compact chapter navigation stays readable rather than canonical display. Packet captions use current owner pose and visible connector geometry through the shared attachment resolver, with collision clearance at bends. Apply through Engine defaults and the active episode, without manual per-timestamp offsets or audio/timeline/subtitle changes.


Distinct actor colors — latest owner requirement: follow [the central identity-color contract](docs/VISUAL_DNA.md#distinct-actor-identity-colors--latest-owner-override). Every actor in the same diagram gets a unique primary object/icon accent from the expanded palette, stable across related scenes. Use a complete SceneCanvas.actors roster and the shared allocator/renderer propagation; no per-frame/random or manually duplicated colors. Green, orange and neon green are now permitted identity hues, superseding earlier category-only/state-reservation rules. Preserve functional shapes, approved vendor logos, unified cyan/navy platforms and explicit runtime-state semantics. Apply to qf3 through its stable actor roster; do not rebuild unrelated episodes.


Chapter progress owner correction: apply [the shared visibility contract](docs/VISUAL_DNA.md#chapter-progress-visibility--latest-owner-correction): one continuous canonical brand gradient fitted to the elapsed colored span across completed segments/current fill, the thicker current chapter with pale border and measured partial fill, and muted dark-blue upcoming chapters. The owner removed the triangular playhead: do not add a triangle or separate marker above the bar. Use central tokens and authoritative chapter timing; keep the footer minimal with no duplicate titles/numbers/legend. Apply through shared ChapterProgress to the active episode; do not change content/audio/timeline.


Uniform scene headlines: follow [the central technical-symbol/heading contract](docs/CANONICAL_HEADLINE.md#uniform-scene-headlines--technical-symbol-coverage). SceneCanvas always uses canonical flat, shared gradient and 40px cap height with strict glyph coverage; never allow an unsupported character to silently change a scene title's font/color/size. Expand the one glyph master and regenerate the shared TTF as needed. General body/label/code fallback and compact chapter navigation stay readable. This supersedes automatic readable fallback for normal scene headers only.


Chapter navigation color clarification — latest owner correction: the complete top-right chapter navigation combo (chapter title AND CHAPTER X OF N) uses the same solid cyan #22D3EE, matching the cyan endpoint of the canonical display palette. This replaces the preceding neon-green title/muted-counter choice. Both values come from chapterNavigationDesign; preserve readable fonts, existing sizes/placement and CSS protection from generic gray overrides. Applies to Engine/qf3 and the opening orientation label on the same surface. Channel artwork and scene headlines are unchanged.


Canonical scene-title authoring: use [one concise concrete uppercase teaching phrase](docs/CANONICAL_HEADLINE.md#concise-canonical-scene-headlines--owner-approved-editorial-update), usually 2–6 words, with meaningful identifiers/contrasts preserved. Rewrite long questions and incomplete clauses in episode copy rather than applying per-title font sizes or automatic text truncation. Engine typography remains centralized; keep narration, panels, timing and chapter labels unchanged for title-only edits.


Comparison-card UI owner update: use the [shared concise status-panel contract](docs/VISUAL_DNA.md#concise-comparison-cards--owner-ui-update-20-december-2026) for large outcome comparisons: semantic icon header, accent title, separate padded field surfaces, muted labels and off-white values. Reuse MechanismPanel concise/status and central statusPanelDesign/statusPanelMetrics; preserve original data and cue reveals. No episode-specific renderer or duplicate template. ChapterProgress reuses the canonical brand-gradient token across the elapsed painted span: Magenta at its left, Violet at its midpoint and Cyan at its current right edge, with muted #263B51 upcoming segments. This replaces the previous fixed-full-bar mapping; do not hide Cyan inside unplayed segments or restart the gradient inside each segment. This is color-only: preserve all segment geometry, existing state/partial-fill hierarchy and animations; no per-video gradients or layout changes. Apply to the active episode and future shared consumers without changing audio or timing.


Channel branding distinction: follow [the shared open-underline contract](docs/VISUAL_DNA.md#channel-underline--owner-correction-20-december-2026). Corner branding uses ChannelName underlined with central stroke/gap/color tokens and a one-shot global-frame line reveal plus traveling highlight. Do not enclose the logo in a nameplate/background/border. Later scenes/roadmap/chapters do not replay the entrance; EndScreen stays static and the large Intro wordmark remains plain. Preserve approved PNG pixels/alpha/colors/aspect/crop/placement and canonical scene headlines. Never filter the logo or duplicate a per-episode brand component. Shared SceneCanvas and EndScreen enforce this for existing/future consumers; no narration/timing/audio/subtitle changes.


Journey-card hierarchy and text balance: follow [the canonical roadmap contract](docs/VISUAL_DNA.md#video-roadmap-system). VideoRoadmap uses shared roadmapCardMetrics and roadmapCardDesign: a separate 48px brand-gradient ordinal lane, quiet vertical divider, generous copy gutter, 32px bold off-white title and 26px muted regular outcome. Center the complete copy stack and ordinal independently; protect these role colors from generic body CSS. No top-pinned baselines, per-episode/per-card offsets, type shrinking or timing changes. Apply shared layout fixes to the current video only; leave older episode sources/branches untouched.

Semantic card timing: follow [narration-led semantic text reveals](docs/VISUAL_DNA.md#narration-led-semantic-text-reveals--owner-update-21-december-2026). A title plus one supporting sentence is one unit: surface, icon and all text appear together at the later safe narration cue, with one shared fade. Reuse singleIdeaTiming before selecting takeaways via narratedItemAt; never mount a title-only card early, reveal future summary data to match its title, or stack another container fade on the shared card. RaisedCard one-entry bodies and ResultCard inherit this behavior; a wrapped sentence is still one idea. Multi-idea MechanismPanel/MechanismStrip retain their distinct measured label/value-group cues. Reuse CardTextTiming and spokenCueFrame, preserve established context/reading time, and fully hide future data. No typing, arbitrary positional stagger, reflow or episode-local renderer. Apply to engine/current episode only; preserve old episodes, copy, audio, captions and scene lengths.
