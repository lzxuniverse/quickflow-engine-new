# Claim ledger — accessed 2026-12-23

## C1
MCP standardizes host/client/server exchange; it does not dictate model orchestration.
Source: https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
Section: Participants; Scope
Revision: MCP 2026-07-28; accessed 2026-12-23.
Classification: documented
Scenes: CH00-S01, CH00-S02, CH03-S01, CH03-S02, CH04-S01, CH06-S01, CH07-S01
Limit: Applies to described interface and revision; no universal implementation guarantee.

## C2
HTTP APIs can have machine-readable descriptions, including operations and parameters.
Source: https://spec.openapis.org/oas/v3.2.1.html
Section: Introduction; Paths; Operation; Parameter
Revision: OpenAPI 3.2.1 (2026-09-10); accessed 2026-12-23.
Classification: documented
Scenes: CH01-S01, CH01-S02, CH02-S01, CH07-S01
Limit: Applies to described interface and revision; no universal implementation guarantee.

## C3
Tools-capable servers expose names, descriptions and input schemas via tools/list; clients invoke via tools/call.
Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
Section: Capabilities; Protocol Messages; Data Types
Revision: MCP 2026-07-28; accessed 2026-12-23.
Classification: documented
Scenes: CH00-S02, CH03-S02, CH04-S02, CH07-S01
Limit: Applies to described interface and revision; no universal implementation guarantee.

## C4
MCP tools may call existing APIs; structured results and errors are supported.
Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
Section: Tools; Structured Content; Error Handling
Revision: MCP 2026-07-28; accessed 2026-12-23.
Classification: documented
Scenes: CH03-S01, CH03-S02, CH05-S01
Limit: Applies to described interface and revision; no universal implementation guarantee.

## C5
Pairwise adapters versus shared protocol adapters: 3×3=9 versus 3+3=6 under full connectivity and reuse assumptions; not a network link count.
Source: https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
Section: Participants; Scope
Revision: MCP 2026-07-28; accessed 2026-12-23.
Classification: inferred
Scenes: CH02-S01, CH04-S01, CH04-S02, CH06-S01
Limit: Illustrative only; no empirical measurement or live hotel.

## C6
Access controls, input validation, consent and safe handling remain necessary.
Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
Section: Security Considerations; User Interaction Model
Revision: MCP 2026-07-28; accessed 2026-12-23.
Classification: documented
Scenes: CH03-S02, CH04-S02, CH05-S01, CH06-S02
Limit: Applies to described interface and revision; no universal implementation guarantee.

## C7
Hotel room 402, dates, responses and failure states are fictional; no live data.
Source: https://spec.openapis.org/oas/v3.2.1.html
Section: Operation; Responses (format inspiration only)
Revision: OpenAPI 3.2.1 (2026-09-10); accessed 2026-12-23.
Classification: hypothetical
Scenes: CH00-S02, CH01-S01, CH02-S01, CH03-S02, CH04-S02, CH05-S01, CH07-S01
Limit: Illustrative only; no empirical measurement or live hotel.

## C8
Direct integration may be simpler for a fixed workflow; extra mediation adds a component, not a measured latency claim.
Source: https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
Section: Participants; Layers
Revision: MCP 2026-07-28; accessed 2026-12-23.
Classification: inferred
Scenes: CH00-S01, CH01-S02, CH04-S01, CH05-S01, CH06-S01, CH06-S02, CH07-S01
Limit: Illustrative only; no empirical measurement or live hotel.
## Editorial clarification — 2026-12-24
CH00/CH01/CH03/CH06/CH07: MCP and a backend API may compose in the same integration; the host controls orchestration and execution, while tool discovery queries the connected server. Tools are the episode focus, not the complete capability set (resources and prompts also exist). Sources: https://modelcontextprotocol.io/specification/2026-07-28/architecture/index and https://modelcontextprotocol.io/specification/2026-07-28/server/tools (official search excerpts checked during owner review on 2026-12-24). No claim of automatic Internet-wide server discovery or mandatory per-call human approval.
CH04: six is an inferred illustrative implementation-work count under the stated reuse assumptions, not a protocol-required number of client instances, server processes, network links or guaranteed savings. Stable tool semantics, compatible applications, access policy and operating ownership determine practical reuse. This is an architectural decision framework, not measured performance evidence.
