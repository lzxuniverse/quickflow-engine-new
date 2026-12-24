# Research brief
Central question: If APIs already work, why do we need MCP?
Core answer: APIs expose system operations; MCP standardizes how compatible AI apps discover and call tools, which may use those APIs. Direct integration remains useful.
Stakes: avoid unnecessary complexity while enabling reuse. Audience: curious international non-specialists and developers. Outcome: explain both paths, conditional reuse and failure boundaries.
Core: direct integration, repeated adapters, MCP discovery/call, comparison and choice. Supporting: API descriptions, permissions and errors. Optional: implementation prompt. Exclude transport internals, authentication implementation, SDK tutorial, historical protocol changes and unrelated agent frameworks. GE research note informs packaging; view counts not independently reverified or used as technical evidence.
Currentness: official latest specification redirects to 2026-07-28; official versioning page explicitly identifies it as current: https://modelcontextprotocol.io/docs/2026-07-28/learn/versioning. OpenAPI latest identifies published 3.2.1, dated 2026-09-10: https://spec.openapis.org/oas/v3.2.1.html. Architecture and tools sections opened on 2026-12-23. No version-specific SDK claims. Protocol examples are conceptual, not complete wire messages.
Implementation applicability: APPLICABLE; compare existing integration with a sandbox read-only tool; payoff in decision chapter.
Chapter plan (question/contribution, prerequisite, example, visual payoff, estimated spoken seconds):
- CH00 The Starting Question: Why another layer? / no prerequisite / room question / two routes; 46.0s
- CH01 How a Direct API Works: How direct calls work / room question / room lookup / adapter path; 110.8s
- CH02 Where Connections Multiply: Why repeated adapters matter / direct path / three apps and services / nine tiles; 69.2s
- CH03 What MCP Changes: What standard discovery changes / adapter concept / room tool / client-server sequence; 129.2s
- CH04 Nine Adapters or Six?: How reuse scales / discovery / nine vs six and price change / count and maintenance; 126.8s
- CH05 What MCP Cannot Fix: What can fail / both paths / outage and denial / stopped request; 74.4s
- CH06 When Should You Use MCP?: When to choose each / tradeoffs / fixed vs shared / decision lanes; 94.0s
- CH07 The Answer: Resolve question / all chapters / room result / matched paths; 41.6s
- CH08 End Screen: End screen / conclusion / none / existing end screen; 0.0s
Owner-authorized editorial revision, 2026-12-24: compare composable integration designs rather than replacement technologies. Clarify model proposal versus app execution, configured-server tool discovery, tools-only teaching scope, retained service-specific adapters, illustrative implementation counts versus runtime instances, stable-contract reuse, and compatibility/operating ownership. Direct API integration can remain sufficient. Measured production timing is authoritative; original per-chapter estimates above are retained as intake history.
