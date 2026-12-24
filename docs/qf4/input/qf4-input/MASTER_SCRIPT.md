# QF4 master script

## CH00 — The Starting Question

### CH00-S01 — Opening hook

An AI app can already call an API. So why add another layer called MCP? Let us compare both paths and see when each makes sense.

TTS: An AI app can already call an A P I. So why add another layer called M C P? Let us compare both paths and see when each makes sense.

On screen: AI App | Hotel API | MCP Server | Direct connection | Why another layer? | Two paths

### CH00-S02 — Early answer and context

Both paths can reach the same hotel system. We are comparing two integration designs, and the M C P design can still use the same A P I behind it. We are comparing two integration designs, and the MCP design can still use the same API behind it. MCP gives AI apps a common way to discover and use tools. The API still does its job. The difference is how the app learns what it can ask for, and how much connection work can be reused. Imagine a guest asking whether room 402 is free on June ten. All the room data in this video is fictional, so we can follow the mechanism without depending on a real hotel.

TTS: Both paths can reach the same hotel system. We are comparing two integration designs, and the M C P design can still use the same A P I behind it. We are comparing two integration designs, and the MCP design can still use the same API behind it. M C P gives AI apps a common way to discover and use tools. The A P I still does its job. The difference is how the app learns what it can ask for, and how much connection work can be reused. Imagine a guest asking whether room four oh two is free on June ten. All the room data in this video is fictional, so we can follow the mechanism without depending on a real hotel.

On screen: AI App | Custom Adapter | MCP Client | MCP Server | Hotel API | Hotel System | Same hotel | Different connection work | Room 402 • June 10

## CH01 — How a Direct API Works

### CH01-S01 — Direct request construction

Start with a hotel that already has a booking system. It keeps track of rooms and exposes a way for other software to ask questions. That doorway is an application programming interface, or API. A developer reads the hotel interface description and learns which operation checks a room. In our example, the operation needs a room number and a date. The developer builds a small adapter inside the AI app. When the guest asks about room 402, the app extracts the room number and date. The adapter turns those values into the particular request that this hotel expects. The model can propose an operation with structured arguments. The app checks that proposal, and the adapter executes the API request. The model can propose an operation with structured arguments. The app checks that proposal, and the adapter executes the A P I request. The model does not need to invent a web address. The hotel system looks up the room and returns a result. The adapter reads the response and gives the app a useful value. The app can then explain that the room is free, without making a reservation.

TTS: Start with a hotel that already has a booking system. It keeps track of rooms and exposes a way for other software to ask questions. That doorway is an application programming interface, or A P I. A developer reads the hotel interface description and learns which operation checks a room. In our example, the operation needs a room number and a date. The developer builds a small adapter inside the AI app. When the guest asks about room four oh two, the app extracts the room number and date. The adapter turns those values into the particular request that this hotel expects. The model can propose an operation with structured arguments. The app checks that proposal, and the adapter executes the API request. The model can propose an operation with structured arguments. The app checks that proposal, and the adapter executes the A P I request. The model does not need to invent a web address. The hotel system looks up the room and returns a result. The adapter reads the response and gives the app a useful value. The app can then explain that the room is free, without making a reservation.

On screen: Guest | AI App | Custom Adapter | Hotel API | Hotel System | Application programming interface | Room + date | Build request | Free • not booked

### CH01-S02 — Direct integration strengths

This is a perfectly reasonable design. If the app only checks rooms, the adapter can be small. The team controls exactly which operation is allowed and which fields are returned. There is no need to expose every hotel function. The team can also use a machine readable API description. A standard called OpenAPI describes web operations and their inputs in a form software can understand. An AI app can use that information to build or discover callable operations too. So the difference is not that APIs are for humans and MCP is for machines. Both can serve software and AI. The real question is how much work each application must repeat to understand and use a growing collection of services.

TTS: This is a perfectly reasonable design. If the app only checks rooms, the adapter can be small. The team controls exactly which operation is allowed and which fields are returned. There is no need to expose every hotel function. The team can also use a machine readable A P I description. A standard called OpenA P I describes web operations and their inputs in a form software can understand. An AI app can use that information to build or discover callable operations too. So the difference is not that A P Is are for humans and M C P is for machines. Both can serve software and AI. The real question is how much work each application must repeat to understand and use a growing collection of services.

On screen: AI App | Custom Adapter | Hotel API | Result | One fixed operation | OpenAPI description | Reuse is the question

## CH02 — Where Connections Multiply

### CH02-S01 — Pairwise integration model

Now imagine the hotel adds a travel assistant and a customer support assistant alongside the original chat app. Each needs room information, prices and hotel policies. We have three apps and three services, and every app needs every service. If each app builds its own adapter for every service, the first app needs three adapters. The second app needs another three. The third app needs another three. Count the separate pieces of integration code, not the messages that travel across them. Suppose the price service changes the name of a field. Each independent price adapter may need an update. The teams must coordinate their releases, and each app must still handle errors and permissions correctly. The hotel itself has not become more complicated. The integration work has. This is a deliberately simple example. Real teams can share libraries, generate clients from API descriptions or use an existing integration platform. Nine is not an unavoidable cost of using APIs. It is the cost of the particular design we just drew.

TTS: Now imagine the hotel adds a travel assistant and a customer support assistant alongside the original chat app. Each needs room information, prices and hotel policies. We have three apps and three services, and every app needs every service. If each app builds its own adapter for every service, the first app needs three adapters. The second app needs another three. The third app needs another three. Count the separate pieces of integration code, not the messages that travel across them. Suppose the price service changes the name of a field. Each independent price adapter may need an update. The teams must coordinate their releases, and each app must still handle errors and permissions correctly. The hotel itself has not become more complicated. The integration work has. This is a deliberately simple example. Real teams can share libraries, generate clients from A P I descriptions or use an existing integration platform. Nine is not an unavoidable cost of using A P Is. It is the cost of the particular design we just drew.

On screen: Three Apps | Three Services | Integration Map | 3 apps × 3 services | 9 custom adapters | Repeated maintenance | Illustrative model

## CH03 — What MCP Changes

### CH03-S01 — Standard interface

Instead of teaching each app the details of every hotel service, imagine giving the apps a shared way to ask what tools are available. This is the role of the Model Context Protocol, or MCP. It is a standard for exchanging context and capabilities. Here we focus on tools; M C P also supports resources and prompts. Here we focus on tools; MCP also supports resources and prompts. The AI app contains a connector called an MCP client. It communicates with an MCP server, a program that exposes capabilities. In this example the server contains the hotel specific adapter. It still knows how to call the existing hotel API. The service specific code remains, but compatible apps can reuse a common discovery and calling interface. The hotel does not have to throw away its booking system. The new server can translate a common tool request into the request that the old hotel API understands. Other MCP servers might use a database or local code instead. An API wrapper is one design, not a requirement.

TTS: Instead of teaching each app the details of every hotel service, imagine giving the apps a shared way to ask what tools are available. This is the role of the Model Context Protocol, or M C P. It is a standard for exchanging context and capabilities. Here we focus on tools; M C P also supports resources and prompts. Here we focus on tools; MCP also supports resources and prompts. The AI app contains a connector called an M C P client. It communicates with an M C P server, a program that exposes capabilities. In this example the server contains the hotel specific adapter. It still knows how to call the existing hotel A P I. The service specific code remains, but compatible apps can reuse a common discovery and calling interface. The hotel does not have to throw away its booking system. The new server can translate a common tool request into the request that the old hotel A P I understands. Other M C P servers might use a database or local code instead. An A P I wrapper is one design, not a requirement.

On screen: AI App | MCP Client | MCP Server | Hotel API | Hotel System | Model Context Protocol | Client → Server → API | Keep the existing API

### CH03-S02 — Discovery and invocation

Before choosing a tool, the app needs to know what it can use. Our app is already configured to connect to this server. Tool discovery asks that connected server what it offers; it does not search the Internet for every M C P server. Our app is already configured to connect to this server. Tool discovery asks that connected server what it offers; it does not search the Internet for every MCP server. Its client asks the server for the available tools. The standard operation is called tools list. The server returns a description of each available tool and the inputs it expects. Our fictional room checking tool describes its purpose and requires a room number and a date. That description is not the room data itself. It tells the app how to request the data. The app can present this tool to its model when deciding how to answer. The model proposes the room checking tool with room 402 and June ten. The app controls whether that proposed action is allowed. Its client sends the standard tool call to the server with the chosen name and arguments. The server translates the arguments into the hotel API request. The hotel returns the same free room result as before. The server packages that result for the client, and the app uses it to compose an answer. The room has not been booked.

TTS: Before choosing a tool, the app needs to know what it can use. Our app is already configured to connect to this server. Tool discovery asks that connected server what it offers; it does not search the Internet for every M C P server. Our app is already configured to connect to this server. Tool discovery asks that connected server what it offers; it does not search the Internet for every MCP server. Its client asks the server for the available tools. The standard operation is called tools list. The server returns a description of each available tool and the inputs it expects. Our fictional room checking tool describes its purpose and requires a room number and a date. That description is not the room data itself. It tells the app how to request the data. The app can present this tool to its model when deciding how to answer. The model proposes the room checking tool with room four oh two and June ten. The app controls whether that proposed action is allowed. Its client sends the standard tool call to the server with the chosen name and arguments. The server translates the arguments into the hotel A P I request. The hotel returns the same free room result as before. The server packages that result for the client, and the app uses it to compose an answer. The room has not been booked.

On screen: AI App | MCP Client | MCP Server | Tool List | Hotel API | Hotel System | Result | tools/list | Tool description + inputs | tools/call | Free • not booked

## CH04 — Nine Adapters or Six?

### CH04-S01 — Before and after comparison

Return to our three apps and three services. Assume every app supports the same MCP capabilities, and every service exposes a compatible tool interface. We can build the common client integration once per app and the service specific adapter once per service. That gives us three client integrations plus three service adapters. Six implementation pieces instead of nine in this simplified counting model. These are categories of reusable integration work, not a required number of client instances or deployed servers. Each app may still connect to each server, so the number of network connections is not necessarily six. We are counting reusable integration work. The practical test is whether the server can keep the tool contract stable when the underlying A P I changes. The practical test is whether the server can keep the tool contract stable when the underlying API changes. If the hotel price API changes, the server adapter can absorb the change while keeping the tool contract stable. The apps may not need a change. But if the meaning of the tool changes, or an app needs a special feature, additional work may still be necessary. The advantage grows when many compatible apps reuse the same tools. It shrinks when each app has very different needs, when permissions differ, or when teams already share a strong integration library. The arithmetic is a mental model, not a promise of engineering savings.

TTS: Return to our three apps and three services. Assume every app supports the same M C P capabilities, and every service exposes a compatible tool interface. We can build the common client integration once per app and the service specific adapter once per service. That gives us three client integrations plus three service adapters. Six implementation pieces instead of nine in this simplified counting model. These are categories of reusable integration work, not a required number of client instances or deployed servers. Each app may still connect to each server, so the number of network connections is not necessarily six. We are counting reusable integration work. The practical test is whether the server can keep the tool contract stable when the underlying A P I changes. The practical test is whether the server can keep the tool contract stable when the underlying API changes. If the hotel price A P I changes, the server adapter can absorb the change while keeping the tool contract stable. The apps may not need a change. But if the meaning of the tool changes, or an app needs a special feature, additional work may still be necessary. The advantage grows when many compatible apps reuse the same tools. It shrinks when each app has very different needs, when permissions differ, or when teams already share a strong integration library. The arithmetic is a mental model, not a promise of engineering savings.

On screen: Three Apps | Three Services | Integration Map | MCP Server | MCP Client | Shared interface | 3 + 3 = 6 | Change in one adapter | Reuse depends on compatibility

### CH04-S02 — Concrete compatibility boundary

Consider a specific change. The price service used to return an amount in dollars, but a new version returns an amount in cents. If the server adapter converts the new value correctly and keeps its public tool result in dollars, all three apps can keep using the same contract. If the adapter forgets to convert the value, every app may receive the wrong price. Reuse reduces duplicated work, but it also concentrates responsibility. A shared adapter needs tests that check the meaning of its results, not just whether a message arrived. Now suppose the hotel adds a cancellation tool. A compatible app can discover the new tool when it refreshes the list, but discovery alone does not grant permission to cancel a booking. The app and server still need to decide who may perform that action.

TTS: Consider a specific change. The price service used to return an amount in dollars, but a new version returns an amount in cents. If the server adapter converts the new value correctly and keeps its public tool result in dollars, all three apps can keep using the same contract. If the adapter forgets to convert the value, every app may receive the wrong price. Reuse reduces duplicated work, but it also concentrates responsibility. A shared adapter needs tests that check the meaning of its results, not just whether a message arrived. Now suppose the hotel adds a cancellation tool. A compatible app can discover the new tool when it refreshes the list, but discovery alone does not grant permission to cancel a booking. The app and server still need to decide who may perform that action.

On screen: Three Apps | MCP Server | Hotel API | Tool List | Result | 10000 cents → 100 dollars | Shared failure risk | Discover ≠ authorize

## CH05 — What MCP Cannot Fix

### CH05-S01 — Failure and trust boundaries

Imagine the hotel API is temporarily unavailable. The MCP server can report a tool execution error, and the app can explain that it could not check the room. The common protocol has not repaired the hotel system. A failed check must not become a confident answer that the room is free. Now imagine the app requests a room that the user is not allowed to inspect. The server must enforce access controls and validate the request. The app should also make sensitive actions visible to the user. A common protocol is not a substitute for permission checks. Even a successful result only tells us what the source returned. The source could contain outdated information. A free room might be booked by another guest a moment later. Checking and reserving are different operations, and a reservation would need its own safeguards. There is also an operational cost. The server is another component to maintain, secure and monitor. It may introduce additional processing or network work depending on deployment. We cannot say how much slower or faster it is without measuring the actual system.

TTS: Imagine the hotel A P I is temporarily unavailable. The M C P server can report a tool execution error, and the app can explain that it could not check the room. The common protocol has not repaired the hotel system. A failed check must not become a confident answer that the room is free. Now imagine the app requests a room that the user is not allowed to inspect. The server must enforce access controls and validate the request. The app should also make sensitive actions visible to the user. A common protocol is not a substitute for permission checks. Even a successful result only tells us what the source returned. The source could contain outdated information. A free room might be booked by another guest a moment later. Checking and reserving are different operations, and a reservation would need its own safeguards. There is also an operational cost. The server is another component to maintain, secure and monitor. It may introduce additional processing or network work depending on deployment. We cannot say how much slower or faster it is without measuring the actual system.

On screen: AI App | MCP Client | MCP Server | Hotel API | Hotel System | Result | Permission Check | Check failed | Access denied | Data is not a guarantee | Another component

## CH06 — When Should You Use MCP?

### CH06-S01 — Decision framework

For one internal app that calls one stable API, a direct adapter may be the simplest choice. If the team already knows the operation, controls the app and rarely changes the integration, adding a new protocol might not solve a problem worth solving. For several AI apps that need a growing set of shared tools, MCP becomes more attractive. A standard discovery and calling interface can help separate app integration from service implementation. The value is greatest when the tools can actually be reused across those apps. Check whether the target apps already support M C P, whether they can share the same tool contract, and who will operate the server. App count alone does not decide the answer. Check whether the target apps already support MCP, whether they can share the same tool contract, and who will operate the server. App count alone does not decide the answer. You can also use both approaches in one product. A fixed internal operation can keep its direct API adapter, while reusable tools are exposed through MCP. Start with the requirements, not the popularity of a protocol. The two approaches are not mutually exclusive.

TTS: For one internal app that calls one stable A P I, a direct adapter may be the simplest choice. If the team already knows the operation, controls the app and rarely changes the integration, adding a new protocol might not solve a problem worth solving. For several AI apps that need a growing set of shared tools, M C P becomes more attractive. A standard discovery and calling interface can help separate app integration from service implementation. The value is greatest when the tools can actually be reused across those apps. Check whether the target apps already support M C P, whether they can share the same tool contract, and who will operate the server. App count alone does not decide the answer. Check whether the target apps already support MCP, whether they can share the same tool contract, and who will operate the server. App count alone does not decide the answer. You can also use both approaches in one product. A fixed internal operation can keep its direct A P I adapter, while reusable tools are exposed through M C P. Start with the requirements, not the popularity of a protocol. The two approaches are not mutually exclusive.

On screen: AI App | Custom Adapter | Hotel API | MCP Server | Decision Card | One app: direct may fit | Many apps: consider MCP | Both can coexist

### CH06-S02 — Implementation prompt scene

If you are building an AI app, you can test this decision on your own project. The implementation prompt in the video description asks your coding assistant to inspect your existing API integration, compare both designs and build a small read only example only if MCP is justified. Use a test environment and compare the same request through both paths. Check the results, permissions and failure behavior before deciding which design to keep. The goal is not to add MCP everywhere. It is to choose the connection that fits the job.

TTS: If you are building an AI app, you can test this decision on your own project. The implementation prompt in the video description asks your coding assistant to inspect your existing A P I integration, compare both designs and build a small read only example only if M C P is justified. Use a test environment and compare the same request through both paths. Check the results, permissions and failure behavior before deciding which design to keep. The goal is not to add M C P everywhere. It is to choose the connection that fits the job.

On screen: Decision Card | AI App | MCP Server | Hotel API | Build it with AI | Compare before adopting

## CH07 — The Answer

### CH07-S01 — Resolve opening question

Our guest asked whether room 402 was free. Both designs could answer using the same hotel system. The direct API adapter knew the operation in advance. The MCP path offered a standard way to discover and call a tool that could use that same API. So what does MCP add? APIs expose what systems can do. MCP can make those capabilities easier to share with compatible AI applications. A direct API integration may already be enough. Add MCP when compatible apps benefit from a shared tool interface. Understanding that difference is more useful than choosing a winner.

TTS: Our guest asked whether room four oh two was free. Both designs could answer using the same hotel system. The direct A P I adapter knew the operation in advance. The M C P path offered a standard way to discover and call a tool that could use that same A P I. So what does MCP add? A P Is expose what systems can do. M C P can make those capabilities easier to share with compatible AI applications. A direct API integration may already be enough. Add MCP when compatible apps benefit from a shared tool interface. Understanding that difference is more useful than choosing a winner.

On screen: AI App | Custom Adapter | MCP Client | MCP Server | Hotel API | Hotel System | Same answer, different path | Choose the right interface

## CH08 — End Screen

### CH08-S01 — Separate 9-second end screen



TTS: 

On screen: 

