import {bookingExample} from '../examples';
import type {TemplateIconKind} from '../style2/templates';
import {palette as C, type Outcome} from '../style2/tokens';

export type ActorId = 'user' | 'host' | 'model' | 'client' | 'server' | 'booking';

export type EvidenceCardSpec = {
  icon: TemplateIconKind;
  title: string;
  lines: readonly string[];
  accent?: string;
  outcome?: Outcome;
  highlightOnCue?: number;
};

export type SceneVisualSpec = {
  sceneId: string;
  heading: string;
  subtitle: string;
  kind: 'opening' | 'architecture' | 'evidence' | 'results';
  heroActor?: ActorId;
  activeActors: readonly ActorId[];
  workflowSummary?:boolean;
  /** Explicitly separate narrated counterexamples; not an input-package field. */
  transactionId?:string;
  dashedUnknownLink?: boolean;
  showMcpLabel?: boolean;
  showBackendLink?: boolean;
  blockedBackend?: boolean;
  blockedValidation?: boolean;
  permissionGate?: 'pending' | 'approved' | 'none';
  packet?: {
    id: string;
    label: string;
    route: 'userToHost' | 'hostToUser' | 'modelToClient' | 'clientToModel' | 'clientToServer' | 'serverToClient' | 'serverToBooking' | 'bookingToServer';
    outcome?: Outcome;
    cueIndex?: number;
  };
  secondaryPacket?: {
    id: string;
    label: string;
    route: 'serverToClient' | 'clientToModel' | 'bookingToServer' | 'hostToUser' | 'userToHost';
    outcome?: Outcome;
    cueIndex: number;
  };
  bookingStatus?: string;
  bookingOutcome?: Outcome;
  backendLabel?: string;
  cards: readonly EvidenceCardSpec[];
};

export const QF3_SCENES: Record<string, SceneVisualSpec> = {
  'CH00.S01': {
    sceneId:'CH00.S01',heading:'AN UNVERIFIED ANSWER',subtitle:'Illustrative story: a fluent yes can disagree with real hotel records',kind:'opening',heroActor:'model',
    activeActors:['user','model','booking'],dashedUnknownLink:true,showMcpLabel:false,showBackendLink:false,
    packet:{id:'Q1',label:`${bookingExample.displayLabel}?`,route:'userToHost',cueIndex:0},secondaryPacket:{id:'ANS',label:'Unchecked yes',route:'hostToUser',outcome:'pending',cueIndex:1},bookingStatus:'Booked five minutes ago · Example',
    cards:[{title:'The Risk',icon:'warning',lines:['The assistant says yes','But did it check the hotel?']},{title:'The Missing Evidence',icon:'evidence',lines:['A recent booking changes the answer','A fluent sentence is not a live record'],highlightOnCue:2}],
  },
  'CH00.S02': {
    sceneId:'CH00.S02',heading:'REAL DATA THROUGH TOOLS',subtitle:'Model proposes · Application authorizes · Backend supplies the facts',kind:'opening',heroActor:'host',
    activeActors:['model','host','client','server','booking'],showMcpLabel:true,showBackendLink:true,
    permissionGate:'pending',
    cards:[{title:'Model + Application',icon:'intelligence',lines:['Choose a tool for the question','Authorize the check before execution'],highlightOnCue:2},{title:'Real Tool + Backend',icon:'integration',lines:['Use an existing authorized integration','Read hotel records, not model memory'],highlightOnCue:3}],
  },
  'CH00.S03': {
    sceneId:'CH00.S03',heading:'FROM TOOL RESULT TO AI',subtitle:'MCP standardizes discovery, tool calls and returned results',kind:'opening',heroActor:'server',
    activeActors:['client','server','booking'],showMcpLabel:true,showBackendLink:true,
    packet:{id:'CALL',label:'Tool call',route:'clientToServer',cueIndex:1},
    secondaryPacket:{id:'RES',label:'Tool result',route:'serverToClient',outcome:'verified',cueIndex:2},
    cards:[{title:'The Promise',icon:'result',lines:['Discover → Call → Result','Follow one room and one request']},{title:'What MCP Does Not Do',icon:'shield',lines:['It does not grant private database access','The backend still performs the real check'],highlightOnCue:3}],
  },
  'CH01.S01': {
    sceneId: 'CH01.S01',
    heading: 'MODEL CONTEXT PROTOCOL',
    subtitle: 'Standard way for an AI application to use external tools',
    kind: 'architecture',
    heroActor: 'server',
    activeActors: ['host', 'client', 'server', 'booking'],
    showMcpLabel: true,
    showBackendLink: true,
    packet: {id: 'MCP', label: 'Protocol Bridge', route: 'clientToServer', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'MCP Role',icon:'integration', lines: ['Standardizes tool discovery & calls', 'Lives between MCP Client and MCP Server'], accent: C.cyan},
      {title:'Data Source',icon:'evidence', lines: ['Hotel Booking System holds real records', 'MCP connects — it does not invent facts'], accent: C.violet},
    ],
  },
  'CH01.S02': {
    sceneId: 'CH01.S02',
    heading: 'LANGUAGE IS NOT LIVE DATA',
    subtitle: 'Model weights are static; live room calendars change constantly',
    kind: 'evidence',
    heroActor: 'model',
    activeActors: ['model', 'booking'],
    dashedUnknownLink: true,
    showMcpLabel: false,
    showBackendLink: false,
    bookingStatus: 'Live updates',
    cards: [
      {title:'AI Model Weights',icon:'intelligence', lines: ['Trained on past text', 'Cannot see a booking made 5 minutes ago'], accent: C.violet},
      {title:'Booking System',icon:'database', lines: ['New reservation arrives in real time', 'Model status remains: Unknown'], accent: C.amber, highlightOnCue: 1},
    ],
  },
  'CH01.S03': {
    sceneId: 'CH01.S03',
    heading: 'AI APPLICATION / HOST',
    subtitle: 'The host coordinates the user chat, the AI model, and permissions',
    kind: 'architecture',
    heroActor: 'host',
    activeActors: ['user', 'host', 'model'],
    showMcpLabel: false,
    showBackendLink: false,
    packet: {id: 'Q1', label: 'User Prompt', route: 'userToHost', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'AI Application (Host)',icon:'application', lines: ['Owns conversation & permission gates', 'Coordinates model and MCP client'], accent: C.cyan},
      {title:'AI Model',icon:'intelligence', lines: ['Logically coordinated component', 'Proposes actions; does not open sockets'], accent: C.violet, highlightOnCue: 1},
    ],
  },
  'CH01.S04': {
    sceneId: 'CH01.S04',
    heading: 'MCP AND BACKEND CONNECTIONS',
    subtitle: 'MCP labels only the link between MCP Client and MCP Server',
    kind: 'architecture',
    heroActor: 'server',
    activeActors: ['client', 'server', 'booking'],
    showMcpLabel: true,
    showBackendLink: true,
    packet: {id: 'MCP', label: 'MCP Link', route: 'clientToServer', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'MCP Client & Server',icon:'integration', lines: ['Client lives inside the Host', 'Server exposes specific hotel tools'], accent: C.cyan},
      {title:'Separate Backend Link',icon:'integration', lines: ['Server talks to Booking System', 'Backend API is separate from MCP'], accent: C.violet, highlightOnCue: 2},
    ],
  },
  'CH01.S05': {
    sceneId: 'CH01.S05',
    heading: 'THE TOOL WORKFLOW',
    subtitle: `Simulated read-only check · ${bookingExample.displayLabel} · Dec 18–20, 2026`,
    kind: 'architecture',
    heroActor: 'host',
    activeActors: ['user', 'host', 'model', 'client', 'server', 'booking'],
    showMcpLabel: true,
    showBackendLink: true,
    permissionGate: 'approved',
    bookingStatus: 'Dec 18–20',
    cards: [
      {title:'Scope: Read-Only Check',icon:'shield', lines: ['Authorized availability lookup only', 'No booking or payment side effects'], accent: C.cyan},
      {title:'Example Dates',icon:'calendar', lines: [`${bookingExample.displayLabel} · Check-in: 2026-12-18`, 'Check-out: 2026-12-20 (Simulated)'], accent: C.amber, highlightOnCue: 1},
    ],
  },
  'CH02.S01': {
    sceneId: 'CH02.S01',
    heading: 'DISCOVER CAPABILITIES',
    subtitle: 'Like reading a menu before ordering — operations, not room data',
    kind: 'evidence',
    heroActor: 'client',
    activeActors: ['client', 'server'],
    showMcpLabel: true,
    showBackendLink: false,
    packet: {id: '1', label: 'Discover Tools', route: 'clientToServer', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'Capability Menu',icon:'tool', lines: ['Client asks what operations exist', 'Reveals tool definitions, not room state'], accent: C.cyan},
      {title:'Focus Tool',icon:'tool', lines: ['Server may offer multiple tools', 'We follow one: check_availability'], accent: C.violet, highlightOnCue: 3},
    ],
  },
  'CH02.S02': {
    sceneId: 'CH02.S02',
    heading: 'TOOLS/LIST',
    subtitle: 'Actual MCP method name sent from Client to Server',
    kind: 'evidence',
    heroActor: 'server',
    activeActors: ['client', 'server'],
    showMcpLabel: true,
    showBackendLink: false,
    packet: {id: '1', label: 'tools/list', route: 'clientToServer', outcome: 'pending', cueIndex: 0},
    secondaryPacket: {id: '1', label: 'Tool List', route: 'serverToClient', outcome: 'verified', cueIndex: 2},
    cards: [
      {title:'Request · tools/list',icon:'tool', lines: ['Method: tools/list over MCP', 'Server replies with available tools'], accent: C.cyan},
      {title:'Optional Client Cache',icon:'data', lines: ['Client may reuse a valid cached list', 'Discovery need not repeat every turn'], accent: C.violet, highlightOnCue: 3},
    ],
  },
  'CH02.S03': {
    sceneId: 'CH02.S03',
    heading: 'CHECK_AVAILABILITY',
    subtitle: 'Tool definition travels through Client and Host to the AI Model',
    kind: 'evidence',
    heroActor: 'model',
    activeActors: ['server', 'client', 'host', 'model'],
    showMcpLabel: true,
    showBackendLink: false,
    packet: {id: '1', label: 'Tool Definition', route: 'serverToClient', outcome: 'pending', cueIndex: 0},
    secondaryPacket: {id: 'DEF', label: 'check_availability', route: 'clientToModel', outcome: 'pending', cueIndex: 2},
    bookingStatus: 'Availability not checked',
    cards: [
      {title:'Tool Definition',icon:'data', lines: ['name: check_availability', 'description: Check room status for dates'], accent: C.cyan},
      {title:'Room Status Still Unknown',icon:'calendar', lines: ['Model now knows the tool exists', 'No hotel query has happened yet'], accent: C.amber, highlightOnCue: 4},
    ],
  },
  'CH02.S04': {
    sceneId: 'CH02.S04',
    heading: 'INPUT SCHEMA',
    subtitle: 'Structured contract telling the model which fields are required',
    kind: 'evidence',
    heroActor: 'model',
    activeActors: ['server', 'client', 'model'],
    showMcpLabel: true,
    showBackendLink: false,
    cards: [
      {title:'inputSchema (JSON Schema)',icon:'data', lines: ['room_number: string (required)', 'check_in: string · check_out: string'], accent: C.cyan},
      {title:'Why Schema Matters',icon:'data', lines: ['Defines expected argument structure', 'Defines exact types before calling'], accent: C.violet, highlightOnCue: 2},
    ],
  },
  'CH02.S05': {
    sceneId: 'CH02.S05',
    heading: 'REQUIRED INPUTS',
    subtitle: 'Friday & Saturday nights map to check_in and check_out strings',
    kind: 'evidence',
    heroActor: 'model',
    activeActors: ['model', 'booking'],
    showMcpLabel: false,
    showBackendLink: false,
    bookingStatus: 'Fri + Sat',
    cards: [
      {title:'Calendar Semantics',icon:'calendar', lines: ['Fri Dec 18 + Sat Dec 19 occupied nights', 'Sun Dec 20 = check_out date'], accent: C.amber},
      {title:'Required Argument Types',icon:'data', lines: ['room_number: text · check_in: date text', 'check_out: date text · No check performed'], accent: C.cyan, highlightOnCue: 2},
    ],
  },
  'CH02.S06': {
    sceneId: 'CH02.S06',
    heading: 'DEFINITION ≠ RESULT',
    subtitle: 'Knowing how to call a tool does not give you the hotel’s answer',
    kind: 'evidence',
    heroActor: 'client',
    activeActors: ['model', 'client', 'server'],
    showMcpLabel: true,
    showBackendLink: false,
    bookingStatus: 'Availability not checked',
    cards: [
      {title:'What Discovery Gives',icon:'data', lines: ['Tool name + description + inputSchema', 'Read-only capability contract'], accent: C.cyan},
      {title:'What Discovery Does NOT Give',icon:'question', lines: [`No live availability for ${bookingExample.displayLabel}`, 'Booking System untouched'], accent: C.amber, highlightOnCue: 1},
    ],
  },
  'CH03.S01': {
    sceneId: 'CH03.S01',
    heading: 'TOOL SELECTION',
    subtitle: 'Guest question + tool definition converge at the AI Model',
    kind: 'architecture',
    heroActor: 'model',
    activeActors: ['user', 'host', 'model'],
    showMcpLabel: false,
    showBackendLink: false,
    packet: {id: 'Q1', label: 'Question + Schema', route: 'userToHost', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'Model Decision',icon:'intelligence', lines: ['Matches guest question to check_availability', 'Proposes a structured tool call'], accent: C.violet},
      {title:'Boundary Kept',icon:'shield', lines: ['Model outputs a proposal only', 'Host still controls execution'], accent: C.cyan, highlightOnCue: 3},
    ],
  },
  'CH03.S02': {
    sceneId: 'CH03.S02',
    heading: 'CONFIRM THE DATES',
    subtitle: 'Ambiguous "this weekend" resolved to explicit ISO dates',
    kind: 'architecture',
    heroActor: 'host',
    activeActors: ['host', 'user', 'model'],
    showMcpLabel: false,
    showBackendLink: false,
    packet: {id: 'DATES', label: 'Which exact dates?', route: 'hostToUser', outcome: 'pending', cueIndex: 1},
    secondaryPacket: {id: 'DATES', label: 'Guest confirms Dec 18–20', route: 'userToHost', outcome: 'verified', cueIndex: 2},
    cards: [
      {title:'Clarified Arguments',icon:'data', lines: [`room_number: "${bookingExample.roomNumber}"`, 'check_in: "2026-12-18" · check_out: "2026-12-20"'], accent: C.cyan},
      {title:'Explicit Over Guessed',icon:'data', lines: ['Host confirms exact dates with guest', 'Schema slots now completely filled'], accent: C.green, highlightOnCue: 2},
    ],
  },
  'CH03.S03': {
    sceneId: 'CH03.S03',
    heading: 'AUTHORIZED READ ONLY',
    subtitle: 'Host permission gate approves the read-only check before dispatch',
    kind: 'architecture',
    heroActor: 'host',
    activeActors: ['model', 'host', 'client'],
    showMcpLabel: false,
    showBackendLink: false,
    permissionGate: 'approved',
    packet: {id: 'REQ', label: 'Proposed Call', route: 'modelToClient', outcome: 'verified', cueIndex: 0},
    cards: [
      {title:'Host Permission Gate',icon:'shield', lines: ['Checks policy & user consent', 'Allows read-only availability query'], accent: C.green},
      {title:'No Write Action',icon:'shield', lines: ['Cannot create or alter a reservation', 'Host remains the security boundary'], accent: C.amber, highlightOnCue: 2},
    ],
  },
  'CH03.S04': {
    sceneId: 'CH03.S04',
    heading: 'TOOLS/CALL',
    subtitle: 'MCP Client sends the structured invocation across the MCP link',
    kind: 'architecture',
    heroActor: 'client',
    activeActors: ['host', 'client', 'server'],
    showMcpLabel: true,
    showBackendLink: false,
    packet: {id: '2', label: 'tools/call', route: 'clientToServer', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'Payload Excerpt (MCP)',icon:'data', lines: ['method: "tools/call"', 'name: "check_availability"'], accent: C.cyan},
      {title:'Arguments Sent',icon:'data', lines: [`room_number: "${bookingExample.roomNumber}"`, 'check_in: "2026-12-18", check_out: "2026-12-20"'], accent: C.violet, highlightOnCue: 2},
    ],
  },
  'CH03.S05': {
    sceneId: 'CH03.S05',
    heading: 'REQUEST CORRELATION',
    subtitle: 'JSON-RPC correlation ID links this request to its future reply',
    kind: 'evidence',
    heroActor: 'client',
    activeActors: ['client', 'server'],
    showMcpLabel: true,
    showBackendLink: false,
    packet: {id: '2', label: 'id: 2 · tools/call', route: 'clientToServer', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'Payload Excerpt',icon:'data', lines: ['id: 2 · method: "tools/call"', 'Correlates response to pending call'], accent: C.cyan},
      {title:'Not Full Wire Dump',icon:'data', lines: ['Focuses on key protocol fields', 'Client tracks pending ID 2'], accent: C.amber, highlightOnCue: 2},
    ],
  },
  'CH03.S06': {
    sceneId: 'CH03.S06',
    heading: 'VALIDATE INPUTS',
    subtitle: 'MCP Server verifies schema, date ordering, and access before querying',
    kind: 'architecture',
    heroActor: 'server',
    activeActors: ['server'],
    showMcpLabel: true,
    showBackendLink: true,
    cards: [
      {title:'Server Validation Gate',icon:'shield', lines: [`${bookingExample.displayLabel} exists · Check-in < Check-out`, 'Read-only access scope verified'], accent: C.amber},
      {title:'Pass to Backend',icon:'integration', lines: ['Valid request proceeds to hotel lookup', 'Malformed inputs would stop here'], accent: C.green, highlightOnCue: 2},
    ],
  },
  'CH03.S07': {
    sceneId: 'CH03.S07',
    heading: 'QUERY BOOKING RECORDS',
    subtitle: 'Server queries the hotel Booking System over its separate backend link',
    kind: 'architecture',
    heroActor: 'booking',
    activeActors: ['server', 'booking'],
    showMcpLabel: true,
    showBackendLink: true,
    bookingStatus: 'Fri Free · Sat Free',
    packet: {id: 'QRY', label: `Query ${bookingExample.displayLabel}`, route: 'serverToBooking', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'Separate Backend Link',icon:'integration', lines: ['MCP Server → Hotel Booking System', 'Standard hotel API / DB query (not MCP)'], accent: C.violet},
      {title:`${bookingExample.displayLabel} Calendar`,icon:'calendar', lines: ['Fri Dec 18: Free · Sat Dec 19: Free', 'Sun Dec 20: Check-out'], accent: C.green, highlightOnCue: 4},
    ],
  },
  'CH03.S08': {
    sceneId: 'CH03.S08',
    heading: 'SOURCE OF TRUTH',
    subtitle: 'Availability originates in the Booking System — no reservation is created',
    kind: 'architecture',
    heroActor: 'booking',
    activeActors: ['booking', 'server'],
    showMcpLabel: true,
    showBackendLink: true,
    bookingStatus: 'available: true',
    bookingOutcome: 'verified',
    packet: {id: 'OK', label: 'available: true', route: 'bookingToServer', outcome: 'verified', cueIndex: 0},
    cards: [
      {title:'Simulated Record Returned',icon:'database', lines: ['Booking System reports: available = true', 'From simulated hotel records'], accent: C.green},
      {title:'Configured Read-Only Example',icon:'shield', lines: ['This tool performs no database writes', `${bookingExample.displayLabel} is NOT reserved`], accent: C.amber, highlightOnCue: 2},
    ],
  },
  'CH04.S01': {
    sceneId: 'CH04.S01',
    heading: 'AVAILABLE: TRUE',
    subtitle: 'MCP Server packages the backend answer into a structured tool result',
    kind: 'evidence',
    heroActor: 'server',
    activeActors: ['booking', 'server'],
    showMcpLabel: true,
    showBackendLink: true,
    bookingStatus: 'available: true',
    bookingOutcome: 'verified',
    packet: {id: 'RES', label: 'available: true', route: 'bookingToServer', outcome: 'verified', cueIndex: 0},
    cards: [
      {title:'Structured Tool Result',icon:'result', lines: [`room_number: "${bookingExample.roomNumber}" · available: true`, 'dates: 2026-12-18 → 2026-12-20'], accent: C.green},
      {title:'Provenance Retained',icon:'evidence', lines: ['Source: Hotel Booking System', 'Checked at query timestamp'], accent: C.violet, highlightOnCue: 2},
    ],
  },
  'CH04.S02': {
    sceneId: 'CH04.S02',
    heading: 'RESPONSE CORRELATION',
    subtitle: 'Tool response returns on MCP, matching pending Request ID 2',
    kind: 'architecture',
    heroActor: 'client',
    activeActors: ['server', 'client'],
    showMcpLabel: true,
    showBackendLink: false,
    packet: {id: '2', label: 'id: 2 · isError: false', route: 'serverToClient', outcome: 'verified', cueIndex: 0},
    cards: [
      {title:'Matched Response (MCP)',icon:'link', lines: ['id: 2 matches pending tools/call', `available: true · room_number: "${bookingExample.roomNumber}"`], accent: C.violet},
      {title:'Execution Status',icon:'result', lines: ['isError: false (tool succeeded)', 'Separate from domain availability value'], accent: C.green, highlightOnCue: 2},
    ],
  },
  'CH04.S03': {
    sceneId: 'CH04.S03',
    heading: 'GROUNDED CONTEXT',
    subtitle: 'Host validates the tool result and places it into the AI Model context',
    kind: 'architecture',
    heroActor: 'model',
    activeActors: ['client', 'host', 'model'],
    showMcpLabel: false,
    showBackendLink: false,
    packet: {id: '2', label: 'Tool Result', route: 'clientToModel', outcome: 'verified', cueIndex: 0},
    cards: [
      {title:'Original Question',icon:'question', lines: [`Guest asked about ${bookingExample.displayLabel}`, 'Dec 18–20, 2026'], accent: C.cyan},
      {title:'Grounded Tool Evidence',icon:'evidence', lines: ['available: true (from Booking System)', 'Model now drafts answer from evidence'], accent: C.green, highlightOnCue: 1},
    ],
  },
  'CH04.S04': {
    sceneId: 'CH04.S04',
    heading: 'ANSWER WITH EVIDENCE',
    subtitle: 'Final chat reply cites dates and source — and notes room is not reserved',
    kind: 'results',
    heroActor: 'user',
    activeActors: ['model', 'host', 'user'],
    showMcpLabel: false,
    showBackendLink: false,
    packet: {id: 'ANS', label: 'Grounded Reply', route: 'hostToUser', outcome: 'verified', cueIndex: 0},
    cards: [
      {title:'AI Chat Reply',icon:'chat', lines: [`"${bookingExample.displayLabel} is available Dec 18–20, 2026"`, 'Sourced from the hotel booking check'], accent: C.green},
      {title:'Status: Not Reserved',icon:'calendar', lines: ['Read-only check completed', 'Booking requires a separate action'], accent: C.amber, highlightOnCue: 2},
    ],
  },
  'CH04.S05': {
    sceneId: 'CH04.S05',
    heading: 'THE LIMITS OF TOOL RESULTS',
    subtitle: 'Grounded answers beat guesses, yet remain snapshots at check time',
    kind: 'evidence',
    heroActor: 'host',
    activeActors: ['booking', 'host', 'model', 'client', 'server'],
    showMcpLabel: true,
    showBackendLink: true,
    cards: [
      {title:'Unsupported Guess',icon:'warning', lines: ['No tool call · No provenance', 'Fluent text without hotel data'], accent: C.red},
      {title:'Sourced Snapshot',icon:'evidence', lines: ['Backed by live check at timestamp T', 'Evidence — not an eternal guarantee'], accent: C.green, highlightOnCue: 1},
    ],
  },
  'CH04.S06': {
    sceneId: 'CH04.S06',
    heading: 'CHECK ≠ RESERVATION',
    subtitle: `Another guest can book ${bookingExample.displayLabel} moments after an availability check`,
    kind: 'evidence',
    heroActor: 'booking',
    // Focus on the checked data dependency; no guest reservation is executed here.
    activeActors: ['server', 'booking'],
    showMcpLabel: false,
    showBackendLink: true,
    bookingStatus: 'Can change',
    cards: [
      {title:'Time Advances',icon:'clock', lines: [`Check at T0: ${bookingExample.displayLabel} free`, 'At T1: Another guest may reserve it'], accent: C.amber},
      {title:'No Lock Held',icon:'shield', lines: ['Read-only lookup holds no inventory', 'Checking availability ≠ booking'], accent: C.violet, highlightOnCue: 1},
    ],
  },
  'CH05.S01': {
    transactionId:'missing-dates',
    sceneId: 'CH05.S01',
    heading: 'MISSING DATES',
    subtitle: 'Alternate branch: incomplete inputs trigger clarification, not a tool call',
    kind: 'evidence',
    heroActor: 'model',
    activeActors: ['model', 'host', 'user'],
    showMcpLabel: true,
    showBackendLink: false,
    packet: {id: 'ASK', label: 'Need Dates', route: 'hostToUser', outcome: 'pending', cueIndex: 0},
    cards: [
      {title:'Incomplete Schema Slots',icon:'warning', lines: [`room_number: "${bookingExample.roomNumber}"`, 'check_in: [missing] · check_out: [missing]'], accent: C.amber},
      {title:'No MCP Call Sent',icon:'chat', lines: ['Client stays idle — no guessed dates', 'Host asks guest to clarify dates'], accent: C.cyan, highlightOnCue: 2},
    ],
  },
  'CH05.S02': {
    transactionId:'invalid-dates',
    sceneId: 'CH05.S02',
    heading: 'INVALID DATE RANGE',
    subtitle: 'Server validation gate stops bad dates before touching the backend',
    kind: 'evidence',
    heroActor: 'server',
    activeActors: ['client', 'server'],
    showMcpLabel: true,
    showBackendLink: true,
    blockedValidation: true,
    packet: {id: 'ERR', label: 'check_out < check_in', route: 'clientToServer', outcome: 'rejected', cueIndex: 0},
    secondaryPacket: {id: 'ERR', label: 'Validation Error', route: 'serverToClient', outcome: 'rejected', cueIndex: 2},
    cards: [
      {title:'Rejected at Server Gate',icon:'warning', lines: ['check_in: 2026-12-20 · check_out: 2026-12-18', 'Stopped before Booking System'], accent: C.red},
      {title:'Structured Error Return',icon:'warning', lines: ['isError: true · Invalid date range', 'Backend protected from bad query'], accent: C.amber, highlightOnCue: 2},
    ],
  },
  'CH05.S03': {
    transactionId:'backend-unavailable',
    sceneId: 'CH05.S03',
    heading: 'BACKEND UNAVAILABLE',
    subtitle: 'Disconnected booking database returns an error — never a guessed status',
    kind: 'evidence',
    heroActor: 'booking',
    activeActors: ['server', 'booking', 'client'],
    showMcpLabel: true,
    showBackendLink: true,
    blockedBackend: true,
    bookingStatus: 'Offline',
    bookingOutcome: 'rejected',
    packet: {id: 'QRY', label: 'Backend Timeout', route: 'serverToBooking', outcome: 'rejected', cueIndex: 0},
    secondaryPacket: {id: 'ERR', label: 'isError: true', route: 'serverToClient', outcome: 'rejected', cueIndex: 2},
    cards: [
      {title:'Backend Unreachable',icon:'warning', lines: ['Query stops at disconnected database', 'No availability value returned'], accent: C.red},
      {title:'Tool Error Packet',icon:'warning', lines: ['isError: true · Service unavailable', 'Status is UNKNOWN, not free or booked'], accent: C.amber, highlightOnCue: 2},
    ],
  },
  'CH05.S04': {
    transactionId:'room-booked',
    sceneId: 'CH05.S04',
    heading: 'AVAILABLE: FALSE',
    subtitle: 'A booked room is a successful tool response (isError: false)',
    kind: 'evidence',
    heroActor: 'booking',
    activeActors: ['booking', 'server', 'client'],
    showMcpLabel: true,
    showBackendLink: true,
    bookingStatus: 'Occupied',
    bookingOutcome: 'pending',
    packet: {id: 'RES', label: 'available: false', route: 'bookingToServer', outcome: 'pending', cueIndex: 0},
    secondaryPacket: {id: 'RES', label: 'isError: false', route: 'serverToClient', outcome: 'verified', cueIndex: 2},
    cards: [
      {title:'Occupied Night Found',icon:'calendar', lines: [`${bookingExample.displayLabel} already booked on Sat Dec 19`, 'Booking System returns: available = false'], accent: C.violet},
      {title:'Successful Tool Execution',icon:'result', lines: ['isError: false · Not a system error', 'Real negative answer from source of truth'], accent: C.cyan, highlightOnCue: 2},
    ],
  },
  'CH05.S05': {
    sceneId: 'CH05.S05',
    heading: 'BOOKED ≠ UNKNOWN',
    subtitle: 'Distinguish a confirmed "no" from a failed availability check',
    kind: 'evidence',
    heroActor: 'server',
    activeActors: ['server', 'client', 'host'],
    showMcpLabel: true,
    showBackendLink: false,
    cards: [
      {title:'Confirmed Booked (OK)',icon:'calendar', lines: ['isError: false · available: false', 'Tool succeeded — room is occupied'], accent: C.violet},
      {title:'Failed Check (Error)',icon:'warning', lines: ['isError: true · no availability value', 'Tool failed — status is UNKNOWN'], accent: C.red, highlightOnCue: 2},
    ],
  },
  'CH05.S06': {
    transactionId:'honest-failure-answer',
    sceneId: 'CH05.S06',
    heading: 'COULD NOT VERIFY',
    subtitle: 'When the check fails, the assistant reports the failure honestly',
    kind: 'results',
    heroActor: 'user',
    activeActors: ['host', 'model', 'user'],
    showMcpLabel: false,
    showBackendLink: false,
    packet: {id: 'MSG', label: 'Could not verify', route: 'hostToUser', outcome: 'rejected', cueIndex: 0},
    cards: [
      {title:'Honest Failure Reply',icon:'chat', lines: [`"I could not verify ${bookingExample.displayLabel} right now."`, 'No invented "free" or "booked" answer'], accent: C.amber},
      {title:'Safe Fallback',icon:'shield', lines: ['Retry option remains manual / inactive', 'Preserves user trust under failure'], accent: C.cyan, highlightOnCue: 2},
    ],
  },
  'CH06.S01': {
    sceneId: 'CH06.S01',
    heading: 'DISCOVER → CALL → RESULT',
    subtitle: 'Three clean stages connect the AI application to live hotel records',
    kind: 'results',
    workflowSummary:true,
    heroActor: 'server',
    activeActors: ['user', 'host', 'model', 'client', 'server', 'booking'],
    showMcpLabel: true,
    showBackendLink: true,
    bookingStatus: 'Source of Truth',
    bookingOutcome: 'verified',
    cards: [
      {title:'1 · Discover',icon:'tool', lines: ['tools/list + inputSchema', 'Learn available operations'], accent: C.cyan},
      {title:'2 · Call',icon:'integration', lines: ['tools/call + Request ID', 'Host approves · Server validates'], accent: C.amber, highlightOnCue: 1},
      {title:'3 · Result',icon:'result', lines: ['Booking System answers', 'Grounded reply returns'], accent: C.green, highlightOnCue: 2},
    ],
  },
  'CH06.S02': {
    sceneId: 'CH06.S02',
    heading: 'ONE PATTERN ACROSS TOOLS',
    subtitle: 'Swap the MCP Server & backend — the client-server contract stays identical',
    kind: 'results',
    heroActor: 'server',
    activeActors: ['client', 'server', 'booking'],
    showMcpLabel: true,
    showBackendLink: true,
    backendLabel: 'External System',
    cards: [
      {title:'Calendar Tool',icon:'calendar', lines: ['check_appointment', 'Reads live schedule'], accent: C.cyan, highlightOnCue: 1},
      {title:'Database Tool',icon:'database', lines: ['query_record', 'Reads structured rows'], accent: C.violet, highlightOnCue: 2},
      {title:'Codebase Tool',icon:'code', lines: ['search_files', 'Inspects live repository'], accent: C.green, highlightOnCue: 3},
    ],
  },
  'CH06.S03': {
    sceneId: 'CH06.S03',
    heading: 'MCP AND MODEL RESPONSIBILITIES',
    subtitle: 'Clear architectural boundaries turn language models into grounded assistants',
    kind: 'results',
    workflowSummary:true,
    heroActor: 'host',
    activeActors: ['user', 'host', 'model', 'client', 'server', 'booking'],
    showMcpLabel: true,
    showBackendLink: true,
    bookingStatus: `${bookingExample.displayLabel} · Simulated`,
    bookingOutcome: 'verified',
    cards: [
      {title:'Model & Host',icon:'intelligence', lines: ['Model proposes the call', 'Host gates access'], accent: C.violet},
      {title:'MCP Bridge',icon:'integration', lines: ['Client ↔ Server standard', 'Discover · Call · Result'], accent: C.cyan, highlightOnCue: 2},
      {title:'External System',icon:'database', lines: [`Owns live ${bookingExample.displayLabel} data`, 'Real facts, not guesses'], accent: C.green, highlightOnCue: 3},
    ],
  },
};
