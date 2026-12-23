# QF3 — How Model Context Protocol (MCP) Actually Works

## CH00 — Opening Hook

### CH00.S01 — Establish a concrete failed-answer risk before explaining the mechanism

You ask an AI whether room one oh one is free for your trip. It answers yes. But another guest booked that room five minutes ago. If the assistant never checked the hotel records, that confident answer could ruin your plans.

TTS: You ask an A I whether room one oh one is free for your trip. It answers yes. But another guest booked that room five minutes ago. If the assistant never checked the hotel records, that confident answer could ruin your plans.

### CH00.S02 — Show the missing capability and distinguish model, host and real backend responsibilities

The missing piece is not a smarter sentence. It is access to a real tool. The model can propose a check, but the application must authorize it, and the hotel booking system must supply the facts.

TTS: The missing piece is not a smarter sentence. It is access to a real tool. The model can propose a check, but the application must authorize it, and the hotel booking system must supply the facts.

### CH00.S03 — Preview MCP discovery, call and result, then open the causal question

MCP gives that exchange a standard format: discover the available tool, send a call with the room and dates, and bring back the result. It does not make the model omniscient or unlock private databases. So what exactly crosses that connection, and who actually checks the room? Let us follow one request, step by step.

TTS: M C P gives that exchange a standard format: discover the available tool, send a call with the room and dates, and bring back the result. It does not make the model omniscient or unlock private databases. So what exactly crosses that connection, and who actually checks the room? Let us follow one request, step by step.

## CH01 — The Missing Connection

### CH01.S01 — Model Context Protocol

MCP gives an AI application a standard way to use external tools. The hotel system supplies the actual answer. MCP stands for Model Context Protocol.

TTS: M C P gives an A I application a standard way to use external tools. The hotel system supplies the actual answer. M C P stands for Model Context Protocol.

### CH01.S02 — Language is not live data

Imagine a guest booked room one oh one five minutes ago. A language model might know what a hotel is, and it might understand exactly what you mean by a weekend. Neither ability tells it whether that new reservation exists. The information is private to the hotel system unless the application has a way to retrieve it. A fluent sentence alone is not evidence that a check happened.

TTS: Imagine a guest booked room one oh one five minutes ago. A language model might know what a hotel is, and it might understand exactly what you mean by a weekend. Neither ability tells it whether that new reservation exists. The information is private to the hotel system unless the application has a way to retrieve it. A fluent sentence alone is not evidence that a check happened.

### CH01.S03 — AI Application / Host

Start with the person asking the question. Next comes the application, the chat interface and the software behind it. We call this application the host. It coordinates the model and manages the connection to external tools. The model may run elsewhere, so the box around it in our diagram represents coordination, not necessarily the same computer.

TTS: Start with the person asking the question. Next comes the application, the chat interface and the software behind it. We call this application the host. It coordinates the model and manages the connection to external tools. The model may run elsewhere, so the box around it in our diagram represents coordination, not necessarily the same computer.

### CH01.S04 — Client / Server / Booking System

Inside that application is a connector called the MCP client. Across the connection is the MCP server, which offers specific capabilities. Behind the server is the booking system, where room records are maintained. The server needs an actual integration with that system. MCP does not create that integration or grant access to private records by itself.

TTS: Inside that application is a connector called the M C P client. Across the connection is the M C P server, which offers specific capabilities. Behind the server is the booking system, where room records are maintained. The server needs an actual integration with that system. M C P does not create that integration or grant access to private records by itself.

### CH01.S05 — Illustrative workflow

For this example, assume the hotel has configured an authorized, read only connection. The guest wants to check a stay from Friday, December eighteenth, to Sunday, December twentieth, twenty twenty six. All records and tool definitions you see are simulated. We will follow the same room and dates all the way through.

TTS: For this example, assume the hotel has configured an authorized, read only connection. The guest wants to check a stay from Friday, December eighteenth, to Sunday, December twentieth, twenty twenty six. All records and tool definitions you see are simulated. We will follow the same room and dates all the way through.

## CH02 — Step 1: Discover the Tool

### CH02.S01 — Discover capabilities

Before the application can ask the hotel anything, it needs to know which capabilities are offered. Think of opening a menu before placing an order. The menu tells you what you can request, not whether the kitchen has already prepared your meal. In our case, the menu describes operations, not hotel rooms. It might include several tools, but we will focus on one.

TTS: Before the application can ask the hotel anything, it needs to know which capabilities are offered. Think of opening a menu before placing an order. The menu tells you what you can request, not whether the kitchen has already prepared your meal. In our case, the menu describes operations, not hotel rooms. It might include several tools, but we will focus on one.

### CH02.S02 — tools/list

The client sends a request named tools list. That is the actual MCP method name, shown on the connection. The server replies with the tools available to that client. In this example the application already knows which server to contact and that it supports tools. A client can also reuse a valid cached list, so discovery does not necessarily happen again for every question.

TTS: The client sends a request named tools list. That is the actual M C P method name, shown on the connection. The server replies with the tools available to that client. In this example the application already knows which server to contact and that it supports tools. A client can also reuse a valid cached list, so discovery does not necessarily happen again for every question.

### CH02.S03 — check_availability

Here is our tool. Its name is check availability. Its description says that it checks whether a specific room is available for a given stay. Notice the difference between this description and an answer. The description explains what the operation does. It does not say whether any room is free. The application can present this definition to the model as an available action.

TTS: Here is our tool. Its name is check availability. Its description says that it checks whether a specific room is available for a given stay. Notice the difference between this description and an answer. The description explains what the operation does. It does not say whether any room is free. The application can present this definition to the model as an available action.

### CH02.S04 — inputSchema

The definition also contains an input schema. A schema is a description of the shape of the information a tool expects. Our example requires three fields: room number, check in, and check out. Each is text. The dates use year, month, and day in that order. The room number is text because a hotel could also use a label such as one oh one A.

TTS: The definition also contains an input schema. A schema is a description of the shape of the information a tool expects. Our example requires three fields: room number, check in, and check out. Each is text. The dates use year, month, and day in that order. The room number is text because a hotel could also use a label such as one oh one A.

### CH02.S05 — Required inputs

Why do we need both dates? A room can be free on Friday and booked on Saturday. A room number alone cannot describe the whole stay. The schema gives the application and model a common description of the inputs. It reduces the need for a custom discovery format for every tool, but someone still has to implement the hotel integration and adapt the definition to the model interface.

TTS: Why do we need both dates? A room can be free on Friday and booked on Saturday. A room number alone cannot describe the whole stay. The schema gives the application and model a common description of the inputs. It reduces the need for a custom discovery format for every tool, but someone still has to implement the hotel integration and adapt the definition to the model interface.

### CH02.S06 — Definition ≠ result

At this point no availability check has happened. The application has learned how to ask a question of the hotel system. It has not learned the answer. Keep the tool definition on screen as we move to the next step, because those empty fields are about to become the arguments for a real request.

TTS: At this point no availability check has happened. The application has learned how to ask a question of the hotel system. It has not learned the answer. Keep the tool definition on screen as we move to the next step, because those empty fields are about to become the arguments for a real request.

## CH03 — Step 2: Decide and Call the Tool

### CH03.S01 — Model chooses

Now return to the guest question. The model receives the question and the available tool definition from the application. In this workflow, the model identifies check availability as the appropriate action. That choice belongs to the model and application, not to the MCP protocol. Other applications can select tools differently. MCP does not prescribe a particular decision algorithm.

TTS: Now return to the guest question. The model receives the question and the available tool definition from the application. In this workflow, the model identifies check availability as the appropriate action. That choice belongs to the model and application, not to the M C P protocol. Other applications can select tools differently. M C P does not prescribe a particular decision algorithm.

### CH03.S02 — Confirm the dates

The phrase this weekend needs a concrete meaning. In our example the application confirms the intended dates with the guest before proceeding. The guest confirms Friday the eighteenth through Sunday the twentieth. The model can now propose the room number and both dates as structured arguments. These are the values that fill the slots we saw earlier.

TTS: The phrase this weekend needs a concrete meaning. In our example the application confirms the intended dates with the guest before proceeding. The guest confirms Friday the eighteenth through Sunday the twentieth. The model can now propose the room number and both dates as structured arguments. These are the values that fill the slots we saw earlier.

### CH03.S03 — Authorized read only

The application checks that the proposed operation is allowed. This example assumes the guest has authorized the read only check. A tool being listed does not mean every possible use is permitted. The host is responsible for coordinating permissions, and the server must enforce its own access rules. We are checking availability, not making a reservation or changing a room record.

TTS: The application checks that the proposed operation is allowed. This example assumes the guest has authorized the read only check. A tool being listed does not mean every possible use is permitted. The host is responsible for coordinating permissions, and the server must enforce its own access rules. We are checking availability, not making a reservation or changing a room record.

### CH03.S04 — tools/call

The host hands the approved request to its MCP client. The client sends the method named tools call to the server. The message identifies check availability and includes the three arguments. Notice where the standardized protocol begins. It is the link between the MCP client and the MCP server. The model interface on one side and the hotel integration on the other may use different formats.

TTS: The host hands the approved request to its M C P client. The client sends the method named tools call to the server. The message identifies check availability and includes the three arguments. Notice where the standardized protocol begins. It is the link between the M C P client and the M C P server. The model interface on one side and the hotel integration on the other may use different formats.

### CH03.S05 — Request ID: 2

A request also has an identifier, so the application can associate a reply with the operation that produced it. We will show request number two for this call. Real protocol messages carry additional information, which we omit from our diagrams for clarity. The important part here is that both ends agree on the meaning of the method and its fields.

TTS: A request also has an identifier, so the application can associate a reply with the operation that produced it. We will show request number two for this call. Real protocol messages carry additional information, which we omit from our diagrams for clarity. The important part here is that both ends agree on the meaning of the method and its fields.

### CH03.S06 — Validate inputs

The server receives the request and locates the implementation of the named tool. It validates the inputs before using them. A correctly shaped date is not enough if the departure comes before the arrival. The server also checks whether the caller is allowed to access the requested data. These checks belong to the actual implementation, not to the model guessing what is safe.

TTS: The server receives the request and locates the implementation of the named tool. It validates the inputs before using them. A correctly shaped date is not enough if the departure comes before the arrival. The server also checks whether the caller is allowed to access the requested data. These checks belong to the actual implementation, not to the model guessing what is safe.

### CH03.S07 — Query booking records

The tool implementation now queries the hotel booking system using its own integration. It asks about room one oh one for the two nights beginning on Friday and Saturday. Sunday is the checkout date, not a third night. In our simulated hotel, the booking system checks its records for both nights. Both are free at the moment of this check.

TTS: The tool implementation now queries the hotel booking system using its own integration. It asks about room one oh one for the two nights beginning on Friday and Saturday. Sunday is the checkout date, not a third night. In our simulated hotel, the booking system checks its records for both nights. Both are free at the moment of this check.

### CH03.S08 — Source of truth

This is the first moment in our workflow when the actual availability becomes known. The model did not invent it, and the protocol did not calculate it. The hotel system performed the check. The server has obtained a result that can now travel back to the application. A later reservation could still change that result.

TTS: This is the first moment in our workflow when the actual availability becomes known. The model did not invent it, and the protocol did not calculate it. The hotel system performed the check. The server has obtained a result that can now travel back to the application. A later reservation could still change that result.

## CH04 — Step 3: Return the Grounded Result

### CH04.S01 — available: true

The booking system returns its answer to the tool implementation. Our example reports that room one oh one is available for the requested stay. The server packages that information into an MCP tool result. It can include readable content and structured data. Here we use a structured field named available with the value true, alongside the room number and dates.

TTS: The booking system returns its answer to the tool implementation. Our example reports that room one oh one is available for the requested stay. The server packages that information into an M C P tool result. It can include readable content and structured data. Here we use a structured field named available with the value true, alongside the room number and dates.

### CH04.S02 — Result ID: 2

The response travels back across the same protocol boundary, from server to client. It carries the identifier of the original call, number two. The client can associate it with the pending request. The result also indicates that the tool did not report an execution error. That is a different fact from the availability value inside the result.

TTS: The response travels back across the same protocol boundary, from server to client. It carries the identifier of the original call, number two. The client can associate it with the pending request. The result also indicates that the tool did not report an execution error. That is a different fact from the availability value inside the result.

### CH04.S03 — Grounded context

The application receives the tool result and supplies the relevant information to the model. The exact way it does that depends on the model interface. The model now has something it did not have at the start: a result from the hotel system for the requested dates. The application should check the returned data before relying on it.

TTS: The application receives the tool result and supplies the relevant information to the model. The exact way it does that depends on the model interface. The model now has something it did not have at the start: a result from the hotel system for the requested dates. The application should check the returned data before relying on it.

### CH04.S04 — Answer with evidence

The model turns the result into a sentence. Room one oh one is available for December eighteenth through December twentieth, according to the hotel system at the time of the check. Notice that the reply includes the dates. It does not claim that the room has been reserved. The tool was only asked to check availability.

TTS: The model turns the result into a sentence. Room one oh one is available for December eighteenth through December twentieth, according to the hotel system at the time of the check. Notice that the reply includes the dates. It does not claim that the room has been reserved. The tool was only asked to check availability.

### CH04.S05 — Evidence, not certainty

Compare the answer we could have generated before the call with the answer we can generate now. Both might sound confident. Only the second has the illustrated data path behind it. Even that path does not guarantee that every backend record is correct or that the model will summarize it perfectly. The value is that the application has a concrete result to use and can preserve its source.

TTS: Compare the answer we could have generated before the call with the answer we can generate now. Both might sound confident. Only the second has the illustrated data path behind it. Even that path does not guarantee that every backend record is correct or that the model will summarize it perfectly. The value is that the application has a concrete result to use and can preserve its source.

### CH04.S06 — Check ≠ reservation

The same room could be booked a minute later. A check is a snapshot, not a lock on inventory. If the guest wants to reserve the room, that is a separate action with its own rules and permissions. For this episode our workflow ends with the answer, not a booking.

TTS: The same room could be booked a minute later. A check is a snapshot, not a lock on inventory. If the guest wants to reserve the room, that is a separate action with its own rules and permissions. For this episode our workflow ends with the answer, not a booking.

## CH05 — When Things Go Wrong

### CH05.S01 — Missing dates

Let us replay the same question with three different problems. These are alternative outcomes, not events that happened during our successful call. First, suppose the guest says sometime this weekend but never confirms which nights. The model should not silently choose dates when the meaning is uncertain. The application can ask a short follow up question instead of sending an incomplete request.

TTS: Let us replay the same question with three different problems. These are alternative outcomes, not events that happened during our successful call. First, suppose the guest says sometime this weekend but never confirms which nights. The model should not silently choose dates when the meaning is uncertain. The application can ask a short follow up question instead of sending an incomplete request.

### CH05.S02 — Invalid date range

Suppose instead that a request reaches the server with a checkout date earlier than the check in date. The fields are present, but the stay is impossible. The server rejects the input. A tool execution error can describe what went wrong so the application can ask for corrected dates. It is not a statement about whether the room is booked.

TTS: Suppose instead that a request reaches the server with a checkout date earlier than the check in date. The fields are present, but the stay is impossible. The server rejects the input. A tool execution error can describe what went wrong so the application can ask for corrected dates. It is not a statement about whether the room is booked.

### CH05.S03 — Backend unavailable

Now imagine the dates are valid but the booking system cannot be reached. The server tries to query it and receives no usable answer. Our example reports a tool execution error with an explanation that the booking system is unavailable. A timeout or a protocol failure could also prevent a usable result. None of these outcomes tells us the room status.

TTS: Now imagine the dates are valid but the booking system cannot be reached. The server tries to query it and receives no usable answer. Our example reports a tool execution error with an explanation that the booking system is unavailable. A timeout or a protocol failure could also prevent a usable result. None of these outcomes tells us the room status.

### CH05.S04 — available: false

There is another possibility that is not a failure at all. The booking system responds normally and says the room is already booked for one of the requested nights. The tool returns available false, with no execution error. That is a successful check with a negative business answer. The application can tell the guest the room is not available for that stay.

TTS: There is another possibility that is not a failure at all. The booking system responds normally and says the room is already booked for one of the requested nights. The tool returns available false, with no execution error. That is a successful check with a negative business answer. The application can tell the guest the room is not available for that stay.

### CH05.S05 — Booked ≠ unknown

Put the two outcomes side by side. On the left, the check completed and the answer is no. On the right, the check failed and the answer is unknown. The error flag describes the execution of the tool. The availability field describes the hotel room. They answer different questions. Never turn an unknown room status into a negative availability result.

TTS: Put the two outcomes side by side. On the left, the check completed and the answer is no. On the right, the check failed and the answer is unknown. The error flag describes the execution of the tool. The availability field describes the hotel room. They answer different questions. Never turn an unknown room status into a negative availability result.

### CH05.S06 — Could not verify

A useful reply in the failure case is simple: I could not verify room one oh one because the booking system did not respond. Please try again later. That answer is less satisfying than a confirmed result, but it is more accurate than a guess. The application may offer a retry when appropriate, without pretending the failed attempt succeeded.

TTS: A useful reply in the failure case is simple: I could not verify room one oh one because the booking system did not respond. Please try again later. That answer is less satisfying than a confirmed result, but it is more accurate than a guess. The application may offer a retry when appropriate, without pretending the failed attempt succeeded.

## CH06 — What MCP Really Does

### CH06.S01 — Discover → Call → Result

Return to our opening question. How does an AI application find out whether room one oh one is available? It learns which tool can answer the question, requests that tool with the correct inputs, and receives the result. The model helps choose the action and explain the answer. The hotel system supplies the actual availability.

TTS: Return to our opening question. How does an A I application find out whether room one oh one is available? It learns which tool can answer the question, requests that tool with the correct inputs, and receives the result. The model helps choose the action and explain the answer. The hotel system supplies the actual availability.

### CH06.S02 — Same pattern, new tools

This pattern is useful beyond hotels. A calendar tool could check an appointment. A database tool could retrieve a record. A code tool could inspect a file. Each needs its own server capability, integration and permissions. But the application can use the same MCP communication pattern instead of inventing a new protocol for each one.

TTS: This pattern is useful beyond hotels. A calendar tool could check an appointment. A database tool could retrieve a record. A code tool could inspect a file. Each needs its own server capability, integration and permissions. But the application can use the same M C P communication pattern instead of inventing a new protocol for each one.

### CH06.S03 — Model decides. MCP connects.

Remember the boundary. The model proposes an action. The application coordinates it. MCP standardizes the exchange. The external system supplies the facts. That is how an AI application can move from a plausible answer to an answer grounded in a tool result.

TTS: Remember the boundary. The model proposes an action. The application coordinates it. M C P standardizes the exchange. The external system supplies the facts. That is how an A I application can move from a plausible answer to an answer grounded in a tool result.


## Build It With AI

### build-it-with-ai.typescript — TypeScript / Node.js

Let's turn this workflow into a working demo. Choose TypeScript for the Node ecosystem. Pause to copy this complete prompt into your AI coding agent.

On-screen prompt:

Build a local read-only MCP hotel demo in TypeScript on Node.js. Use stdio transport and npm scripts. Inspect the repository and its conventions first. Use the current stable official MCP SDK; check its docs and pin the version. Expose check_availability with required string fields room_number, check_in and check_out (YYYY-MM-DD; check_in < check_out). Use local FREE, BOOKED and OFFLINE fixtures for Room 101, December 18-20, 2026; never access a real hotel. Add an SDK client showing tools/list, tools/call and correlated results. Missing inputs require clarification before calling. On success return room_number, dates and available; BOOKED means available:false with isError:false. Invalid dates or backend failure mean isError:true with no availability value. A check never reserves a room. Test discovery, valid/free, booked, missing fields, invalid dates and offline failure. Provide install/run commands and the client exchange. Run tests and report changes, results and limitations. SDK: https://github.com/modelcontextprotocol/typescript-sdk

### build-it-with-ai.python — Python

For Python, use this version. Ask the agent to build and test the same workflow. The demo uses local sample data, not a real hotel.

On-screen prompt:

Build a local read-only MCP hotel demo in Python. Use stdio transport and the existing Python tooling. Inspect the repository and its conventions first. Use the current stable official MCP SDK; check its docs and pin the version. Expose check_availability with required string fields room_number, check_in and check_out (YYYY-MM-DD; check_in < check_out). Use local FREE, BOOKED and OFFLINE fixtures for Room 101, December 18-20, 2026; never access a real hotel. Add an SDK client showing tools/list, tools/call and correlated results. Missing inputs require clarification before calling. On success return room_number, dates and available; BOOKED means available:false with isError:false. Invalid dates or backend failure mean isError:true with no availability value. A check never reserves a room. Test discovery, valid/free, booked, missing fields, invalid dates and offline failure. Provide install/run commands and the client exchange. Run tests and report changes, results and limitations. SDK: https://github.com/modelcontextprotocol/python-sdk

### build-it-with-ai.go — Go

Here is the Go version. Each prompt includes the same contract and failure cases. Pick one language, then let the agent implement it.

On-screen prompt:

Build a local read-only MCP hotel demo in Go. Use stdio transport, a Go module and the standard Go test runner. Inspect the repository and its conventions first. Use the current stable official MCP SDK; check its docs and pin the version. Expose check_availability with required string fields room_number, check_in and check_out (YYYY-MM-DD; check_in < check_out). Use local FREE, BOOKED and OFFLINE fixtures for Room 101, December 18-20, 2026; never access a real hotel. Add an SDK client showing tools/list, tools/call and correlated results. Missing inputs require clarification before calling. On success return room_number, dates and available; BOOKED means available:false with isError:false. Invalid dates or backend failure mean isError:true with no availability value. A check never reserves a room. Test discovery, valid/free, booked, missing fields, invalid dates and offline failure. Provide install/run commands and the client exchange. Run tests and report changes, results and limitations. SDK: https://github.com/modelcontextprotocol/go-sdk

## CH07 — End Screen

Silent 9-second end screen.
