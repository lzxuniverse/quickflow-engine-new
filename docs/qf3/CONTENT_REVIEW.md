# qf3 content and Studio review — 2026-12-18

Workspace: `E:/Media/quickflow-engine-new`, branch `qf3`. Review only: no episode source, narration, captions or timeline changed by this review.

## Verdict

The conceptual content aligns with the canonical topic **How MCP Lets AI Use Real Tools**. The central answer is standardized discovery, invocation and returned results; the hotel integration supplies availability. The current visual implementation does not yet explain that causal mechanism clearly enough. Do not treat this review as owner visual approval or an editorial PASS.

The local-MCP / no-web-server thumbnail supplied earlier was a typography reference, not this episode's content brief. Transport, authentication implementation, SDK setup, resources and prompts are explicitly outside this conceptual opener's brief. Their absence is not a defect.

## Evidence and limits

Read the production manifest, research brief, master script, narration source text, scene specifications and current implementation. Opened current official pages for the episode's declared MCP revision 2026-07-28. In live Remotion Studio, sought a representative point at 70% of each of all 37 narrated diagram scenes, inspected eight screenshots, and played four 3.5-second windows in CH02.S02, CH03.S04, CH04.S02 and CH05.S05. Page errors: none. Used current on-screen Vietnamese review captions to compare the scene with the narration text. This was not uninterrupted full-video playback, an audio listening audit, or a render. No new production tests were needed/run for this report.

Inspected screenshot frames: CH00.S01 f331 (00:11.01), CH02.S02 f6048 (03:21.18), CH02.S04 f7595 (04:13.05), CH03.S02 f10442 (05:48.02), CH03.S07 f14114 (07:50.14), CH04.S02 f16221 (09:00.21), CH05.S05 f22374 (12:25.24), CH06.S02 f24454 (13:35.04). Timestamps use 30fps.

## What is conceptually correct

- Host/model/client/server/backend responsibilities are distinguished; the host box is described as logical coordination rather than physical deployment.
- Discovery provides definitions, not availability; the tool decision is an example application/model behavior, not a protocol-mandated algorithm.
- `tools/list`, `tools/call`, request/response IDs and structured tool results are used in their intended roles. Wire messages are explicitly schematic excerpts, so omitted metadata is not presented as complete valid wire JSON.
- Server validation/access control and client result validation are acknowledged.
- A successful negative availability value differs from an execution error; a check does not reserve inventory or guarantee future availability.

Official cross-checks: [MCP architecture](https://modelcontextprotocol.io/specification/2026-07-28/architecture), [tools and error handling](https://modelcontextprotocol.io/specification/2026-07-28/server/tools), [message overview](https://modelcontextprotocol.io/specification/2026-07-28/basic).

## Findings

| Priority | Scene / observed time | Finding | Required editorial or visual correction |
| --- | --- | --- | --- |
| High | Hook 00:11; main lookup 07:50 | Hook says the room was booked five minutes ago; the main workflow later says both nights are free. The hook is called illustrative, but the switch of hypothetical state/stay is not made explicit. This is a continuity ambiguity, not proof that the two statements cannot coexist for different stays. | Clearly separate the counterexample from the main simulation, or keep the same room/stay outcome throughout. |
| High | tools/list 03:21; tools/call chapter; result 09:00 | Moving objects are generic glass cubes. At f6048 the visible packet says MCP with no method/ID; DOM description is only Connection direction / replay. At f16221 it says MCP plus 2, while isError/availability are only in footer cards. Important method/payload information is mostly detached from the moving exchange. | Show a readable request/definition/result panel attached to the active exchange, with consistent ID 2 and actual semantic fields. Do not imply that a bare cube explains the message content. |
| High | inputSchema 04:13; dates 05:48 | Narration promises empty slots becoming concrete arguments. The actual stage remains the same object diagram; fields exist mainly as footer text. The visible date exchange has only the host-to-guest DATES direction, without a separate guest confirmation step. | Show required slots, then visibly fill room/date values; distinguish clarification question, guest confirmation and approved arguments. |
| High | Replay behavior across discovery/call/result | Repeated traffic communicates direction but is not visibly labeled as explanatory replay. It can be read as repeated tool invocations/queries. This conflicts with the intended single-request walkthrough even though source code does not repeat backend work/audio. | Preserve owner-requested direction loops while making the repeated motion clearly illustrative, with one persistent transaction identity and a visible completed-operation state. |
| Medium | query 07:50; source-of-truth scene | Calendar is described but not shown as a two-night calendar; the backend remains glass cubes. SQL is shown on the packet although the story permits either a hotel API or DB integration. | Show Fri/Sat lookup and returned state; use a neutral Query label unless explicitly choosing a SQL implementation. |
| Medium | booked versus unknown 12:25 | The two footer cards correctly distinguish the outcomes, but the main stage shows the same shared flow with an ERR packet instead of two explicit result states. | Make successful negative result and execution failure the focal comparison, with isError and availability clearly separated. |
| Medium | schema and read-only cards | “Prevents vague free-text arguments” and “Read-Only Guarantee / Zero writes” sound stronger than the contract alone establishes. Server validation and the simulated read-only implementation are the enforcement, not MCP itself. | Use “defines expected arguments; server validates” and “this configured example performs no writes.” |
| Medium | hook / source-of-truth / epilogue | Some labels say Live / real hotel records; the simulation qualifier is not continuously salient. In the hook the long state badge is also clipped at the diagram's right edge in the observed frame. | Keep the simulated-example qualifier visible at decisive result moments and fit the full state badge. |

## Revision order

1. Resolve hook-to-main-example continuity and keep simulated/live wording consistent.
2. Make one concrete transaction visible: definition → arguments → call → backend record → result → chat answer. Use the same room, dates and ID throughout.
3. Separate explanatory direction loops from actual execution; show date confirmation and failure branches explicitly.
4. Correct overstrong schema/read-only phrasing. Keep the currently correct architecture, cache caveat, error semantics and snapshot/reservation distinction.

This review does not authorize or perform a source/narration rewrite. The findings are ready to implement on the current composition if requested.


## Implementation follow-up — owner-authorized fixes, 2026-12-18

The owner subsequently authorized implementing these findings. Current qf3 now:
- Explicitly labels the booked-room hook as a counterexample and the main stay as a separate simulation. Simulation and alternative-case context remain on screen.
- Uses shared cue-driven MechanismPanel to show tool definitions, required input slots, confirmed values, tools/call id 2, backend nights, structured result and grounded answer.
- Adds an explicit Guest → Application confirmation after the Application → Guest date question, at the existing confirmation narration cue.
- Keeps known packet IDs through generic emphasis cues; short captions identify LIST/DEF/CALL/RESULT/QUERY and internal application messages. A visible note distinguishes direction loops from additional executions.
- Presents Booked and Unknown in a full-width two-state comparison, with a brief crossfade when entering/leaving that comparison.
- Replaces SQL with a neutral query identity; shows Fri/Sat night records and Sunday checkout. Positive availability is withheld in panel, badge and footer until the existing “Both are free” cue.
- Rewords schema/read-only claims as implementation behavior, preserves simulation wording and reserves the full long hook badge bounds.

Narration, measured scene duration, English/Vietnamese captions and audio assets are unchanged: the corrections synchronize visual explanation to the existing accurate narration. Shared component/rules and working chapter visual handoffs are updated. Owner visual approval remains pending; no new editorial PASS is claimed.
