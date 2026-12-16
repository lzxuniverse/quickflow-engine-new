# Claim ledger

## C01
MCP standardizes application-to-tool communication
Source: https://modelcontextprotocol.io/specification/2026-07-28 | Section: Overview | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: documented
Scenes: CH00.S01, CH00.S02, CH00.S03, CH01.S01, CH01.S02, CH01.S03, CH01.S04, CH01.S05, CH06.S01, CH06.S02, CH06.S03
Limitations: Applies to selected protocol revision; host and backend implementation details are illustrative.

## C02
Host coordinates model integration and manages clients; client communicates with one server
Source: https://modelcontextprotocol.io/specification/2026-07-28/architecture | Section: Core Components | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: documented
Scenes: CH01.S01, CH01.S02, CH01.S03, CH01.S04, CH01.S05, CH03.S01, CH03.S02, CH03.S03, CH03.S04, CH03.S05, CH03.S06, CH03.S07, CH03.S08, CH06.S01, CH06.S02, CH06.S03
Limitations: Applies to selected protocol revision; host and backend implementation details are illustrative.

## C03
Tool listing returns definitions, may be cached, and describes inputs
Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools | Section: Capabilities; Listing Tools; Tool | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: documented
Scenes: CH02.S01, CH02.S02, CH02.S03, CH02.S04, CH02.S05, CH02.S06
Limitations: Applies to selected protocol revision; host and backend implementation details are illustrative.

## C04
Tool calls identify name and arguments; model-controlled interaction is not mandated
Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools | Section: User Interaction Model; Calling Tools | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: documented
Scenes: CH03.S01, CH03.S02, CH03.S03, CH03.S04, CH03.S05, CH03.S06, CH03.S07, CH03.S08
Limitations: Applies to selected protocol revision; host and backend implementation details are illustrative.

## C05
Request identifiers correlate replies; result and error are distinct
Source: https://modelcontextprotocol.io/specification/2026-07-28/basic | Section: Messages | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: documented
Scenes: CH03.S01, CH03.S02, CH03.S03, CH03.S04, CH03.S05, CH03.S06, CH03.S07, CH03.S08, CH04.S01, CH04.S02, CH04.S03, CH04.S04, CH04.S05, CH04.S06
Limitations: Applies to selected protocol revision; host and backend implementation details are illustrative.

## C06
Tool results may carry structured data; execution errors use isError
Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools | Section: Tool Result; Error Handling | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: documented
Scenes: CH04.S01, CH04.S02, CH04.S03, CH04.S04, CH04.S05, CH04.S06, CH05.S01, CH05.S02, CH05.S03, CH05.S04, CH05.S05, CH05.S06
Limitations: Applies to selected protocol revision; host and backend implementation details are illustrative.

## C07
Host coordinates consent; server validates inputs and access; client should validate results
Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools | Section: Security Considerations | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: documented
Scenes: CH03.S01, CH03.S02, CH03.S03, CH03.S04, CH03.S05, CH03.S06, CH03.S07, CH03.S08, CH04.S01, CH04.S02, CH04.S03, CH04.S04, CH04.S05, CH04.S06, CH05.S01, CH05.S02, CH05.S03, CH05.S04, CH05.S05, CH05.S06
Limitations: Applies to selected protocol revision; host and backend implementation details are illustrative.

## C08
Hotel workflow, dates, tool schema and availability are fictional; availability is a snapshot, not reservation
Source: CEO brief | Section: Illustrative scenario | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: simulated
Scenes: CH00.S01, CH00.S02, CH00.S03, CH01.S01, CH01.S02, CH01.S03, CH01.S04, CH01.S05, CH02.S01, CH02.S02, CH02.S03, CH02.S04, CH02.S05, CH02.S06, CH03.S01, CH03.S02, CH03.S03, CH03.S04, CH03.S05, CH03.S06, CH03.S07, CH03.S08, CH04.S01, CH04.S02, CH04.S03, CH04.S04, CH04.S05, CH04.S06, CH05.S01, CH05.S02, CH05.S03, CH05.S04, CH05.S05, CH05.S06, CH06.S01, CH06.S02, CH06.S03
Limitations: Fictional example, no live execution.

## C09
Shared protocol permits composable integrations, not identical backend implementations
Source: https://modelcontextprotocol.io/specification/2026-07-28/architecture | Section: Design Principles | Version: 2026-07-28 (official docs only); accessed 2026-12-16 | Classification: documented
Scenes: CH06.S01, CH06.S02, CH06.S03
Limitations: Applies to selected protocol revision; host and backend implementation details are illustrative.