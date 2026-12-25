# MCP vs API: Why Do We Need Both?

Why add MCP when an AI app can already call an API? Follow a fictional hotel room lookup through both designs, see how compatible apps can reuse a shared tool interface over existing APIs, and learn when a direct API is the better choice. We explain Model Context Protocol, tool discovery, tool calls, REST-style APIs, OpenAPI, and the limits of the nine-versus-six adapter example. No live hotel data or booking actions.

Official references:
https://modelcontextprotocol.io/specification/2026-07-28
https://modelcontextprotocol.io/specification/2026-07-28/server/tools
https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
https://spec.openapis.org/oas/v3.2.1.html
https://modelcontextprotocol.io/docs/2026-07-28/learn/versioning

Build it with AI — implementation prompt:
Inspect the existing AI application and its API integrations before changing anything. Identify the current read-only room lookup operation or equivalent, its documented inputs, output semantics, authentication, permissions, error handling and consumers. Compare direct integration with an MCP tool interface based on actual reuse needs; retain the direct path if it is sufficient. If justified, propose a minimal MCP server adapter around the existing service and a compatible host/client integration. Verify the protocol revision and SDK support from official documentation; use supported versions and required metadata, do not copy obsolete handshake examples blindly. Expose only a read-only tool with explicit name, description and validated input schema. Keep credentials server-side, enforce least privilege and per-request authorization, validate results, redact logs, set timeouts and handle rate limits. Use mock or sandbox data, never production credentials or write operations. Test discovery, valid call, invalid arguments, denied access, unavailable upstream, stale data, changed response units and equivalent direct/MCP results. Measure actual overhead if relevant. Document assumptions, compatibility and rollback; present changes and test evidence for human review before deployment. Do not claim production readiness or enable booking/cancellation automatically.

Keywords: MCP vs API, Model Context Protocol, REST API, AI agents, tool calling, OpenAPI, AI architecture, MCP explained.

Ordered chapters (engineering supplies actual timestamps):
- The Starting Question
- How a Direct API Works
- Where Connections Multiply
- What MCP Changes
- Nine Adapters or Six?
- What MCP Cannot Fix
- When Should You Use MCP?
- The Answer

Estimated duration: 701.0s. Natural mid-roll candidates: after Where Connections Multiply and Nine Adapters or Six? (owner chooses actual breaks).

Quiz
1. What happens to the existing hotel API when an AI app connects through an MCP server?
A. It is deleted and replaced by the AI model
B. It remains behind the MCP server, which translates tool calls into API requests
C. It automatically books the room on every tool discovery call

Answer key: B
Explanation: MCP standardizes how compatible AI apps discover and invoke tools (`tools/list`, `tools/call`), while the MCP server still calls the existing Hotel API behind it.
