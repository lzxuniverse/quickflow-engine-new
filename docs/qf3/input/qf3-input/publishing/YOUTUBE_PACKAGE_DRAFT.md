# YouTube publishing draft
Title: How Model Context Protocol (MCP) Actually Works
Description: How does an AI application know whether hotel room 101 is available? Follow one simulated tool call through the Model Context Protocol, from discovery to invocation and the returned result. Learn where the model makes a decision, where the application coordinates the request, and where the actual data comes from. Episode 1 of MCP Zero to Hero.
Official references: https://modelcontextprotocol.io/specification/latest
Keywords: MCP, Model Context Protocol, AI tools, tool calling, AI agents, MCP client, MCP server, hotel booking, AI architecture
Chapters (timestamps pending measured audio):
- Opening Hook
- The Missing Connection
- Step 1: Discover the Tool
- Step 2: Decide and Call the Tool
- Step 3: Return the Grounded Result
- When Things Go Wrong
- What MCP Really Does
- End Screen
Owner-revised estimated duration: 867.0s. Engineering measured total including closing sequence: 873.100s; see out/qf3-YouTube-Package.md for actual chapter timestamps. Mid-roll candidates: after CH02 or CH04, subject to measured timeline.

Quiz
1. Where does actual room availability come from? A. Model weights B. Booking system C. MCP client D. Tool description
2. What does tools/list provide? A. Reservation confirmation B. Room status C. Tool definitions D. Payment receipt
3. A failed check means: A. Room booked B. Room free C. Reservation made D. Availability unknown
Answer key: 1 B; 2 C; 3 D.
Implementation prompt: APPLICABLE. Three complete language variants in the required Build It With AI chapter.


# Build It With AI — qf3

Pick one complete standalone language prompt.

## TypeScript / Node.js

Build a local read-only MCP hotel demo in TypeScript on Node.js. Use stdio transport and npm scripts. Inspect the repository and its conventions first. Use the current stable official MCP SDK; check its docs and pin the version. Expose check_availability with required string fields room_number, check_in and check_out (YYYY-MM-DD; check_in < check_out). Use local FREE, BOOKED and OFFLINE fixtures for Room 101, December 18-20, 2026; never access a real hotel. Add an SDK client showing tools/list, tools/call and correlated results. Missing inputs require clarification before calling. On success return room_number, dates and available; BOOKED means available:false with isError:false. Invalid dates or backend failure mean isError:true with no availability value. A check never reserves a room. Test discovery, valid/free, booked, missing fields, invalid dates and offline failure. Provide install/run commands and the client exchange. Run tests and report changes, results and limitations. SDK: https://github.com/modelcontextprotocol/typescript-sdk

## Python

Build a local read-only MCP hotel demo in Python. Use stdio transport and the existing Python tooling. Inspect the repository and its conventions first. Use the current stable official MCP SDK; check its docs and pin the version. Expose check_availability with required string fields room_number, check_in and check_out (YYYY-MM-DD; check_in < check_out). Use local FREE, BOOKED and OFFLINE fixtures for Room 101, December 18-20, 2026; never access a real hotel. Add an SDK client showing tools/list, tools/call and correlated results. Missing inputs require clarification before calling. On success return room_number, dates and available; BOOKED means available:false with isError:false. Invalid dates or backend failure mean isError:true with no availability value. A check never reserves a room. Test discovery, valid/free, booked, missing fields, invalid dates and offline failure. Provide install/run commands and the client exchange. Run tests and report changes, results and limitations. SDK: https://github.com/modelcontextprotocol/python-sdk

## Go

Build a local read-only MCP hotel demo in Go. Use stdio transport, a Go module and the standard Go test runner. Inspect the repository and its conventions first. Use the current stable official MCP SDK; check its docs and pin the version. Expose check_availability with required string fields room_number, check_in and check_out (YYYY-MM-DD; check_in < check_out). Use local FREE, BOOKED and OFFLINE fixtures for Room 101, December 18-20, 2026; never access a real hotel. Add an SDK client showing tools/list, tools/call and correlated results. Missing inputs require clarification before calling. On success return room_number, dates and available; BOOKED means available:false with isError:false. Invalid dates or backend failure mean isError:true with no availability value. A check never reserves a room. Test discovery, valid/free, booked, missing fields, invalid dates and offline failure. Provide install/run commands and the client exchange. Run tests and report changes, results and limitations. SDK: https://github.com/modelcontextprotocol/go-sdk

Owner-approved packaging:
- Video Title: How Model Context Protocol (MCP) Actually Works
- Thumbnail Text: HOW MCP ACTUALLY WORKS
- Explicit owner wording takes precedence over the default packaging overlap/jargon guidelines.
