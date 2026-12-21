# Research brief — qf3
Central question: How does an AI application check room 402 in a hotel booking system?
Core answer: MCP standardizes tool discovery, invocation and result exchange; the booking system supplies the data.
Audience: curious global technology viewers. Stakes: confident language is not proof of a live check. Viewer can explain roles, causal flow and unknown versus booked.
CORE: discovery, decision, invocation, backend and result. SUPPORTING: permission, dates, errors, snapshot boundary. EXCLUDED from the narrated mechanism explanation: transport internals, authentication implementation, SDK walkthroughs, MCP resources and MCP prompt primitives. The required AI-agent handoff builds a local read-only MCP server/client demo of this episode’s mechanism without turning the explainer into a coding tutorial. Implementation prompt APPLICABLE under the owner-required Build It With AI chapter: three complete language prompts for a local read-only MCP demo. The narrated explanation stays conceptual; implementation details belong in the prompt chapter.
Baseline: official latest URL redirected to 2026-07-28 on access 2026-12-16; official key changes page compared previous 2025-11-25. No legacy initialization handshake depicted. Requests are schematic excerpts, not complete wire messages. Server capability and authorized configuration assumed. Sources opened: https://modelcontextprotocol.io/specification/2026-07-28, https://modelcontextprotocol.io/specification/2026-07-28/architecture, https://modelcontextprotocol.io/specification/2026-07-28/server/tools, https://modelcontextprotocol.io/specification/2026-07-28/basic, https://modelcontextprotocol.io/specification/2026-07-28/changelog. No actual hotel integration or live measurements.
Chapter plan (question → payoff; each depends on preceding chapter):
- Hook: did AI check? preview path.
- Setup: why external data? separate roles and source.
- Discover: how know tool? reveal definition and empty slots.
- Call: who decides and executes? fill slots, gate, packet, calendar.
- Result: where answer comes from? trace record back to chat.
- Failure: what if no result? compare booked and unknown.
- Epilogue: what generalizes? reuse protocol pattern with different integrations.
- End screen: silent overlay space.
- CH00 Opening Hook: 135 spoken tokens; engineering measured 51.233s including normal speech lead/tail windows. Problem → missing capability → protocol promise.
- CH01 The Missing Connection: 268 spoken words; 107.2s
- CH02 Step 1: Discover the Tool: 379 spoken words; 151.6s
- CH03 Step 2: Decide and Call the Tool: 490 spoken words; 196.0s
- CH04 Step 3: Return the Grounded Result: 351 spoken words; 140.4s
- CH05 When Things Go Wrong: 364 spoken words; 145.6s
- CH06 What MCP Really Does: 158 spoken words; 63.2s
- CH07 End Screen: 0 spoken words; 0.0s + 9s silent
Owner-revised total 2145 spoken tokens; estimated 867.0s including end screen. Actual engineering timeline: 873.100s including closing sequence. Count whitespace-separated ttsText tokens, 150 WPM, no extra planned silence except end screen. Core chapters 2–4: 59.7% of spoken words. Mid-roll candidates after discovery or result, not inside causal exchange.

17 December owner revision: checked official MCP architecture and tools pages. The story remains an illustrative hotel scenario; its core is standardized tool discovery/call/result, explicit application responsibility and existing backend integration, not AI omniscience.
