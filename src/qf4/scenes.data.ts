import type {TemplateIconKind} from '../style2/templates';
import type {Outcome} from '../style2/tokens';

export type ActorId =
  | 'guest'
  | 'host'
  | 'adapter'
  | 'client'
  | 'server'
  | 'api'
  | 'hotel'
  | 'apps'
  | 'services'
  | 'gate';

export type RouteKey =
  | 'guestToHost'
  | 'hostToGuest'
  | 'hostToAdapter'
  | 'adapterToHost'
  | 'adapterToApi'
  | 'apiToAdapter'
  | 'hostToApi'
  | 'apiToHost'
  | 'hostToClient'
  | 'clientToHost'
  | 'hostToServer'
  | 'serverToHost'
  | 'clientToServer'
  | 'serverToClient'
  | 'serverToApi'
  | 'apiToServer'
  | 'apiToHotel'
  | 'hotelToApi'
  | 'appsToServices'
  | 'appsToClient'
  | 'clientToApps'
  | 'serverToServices'
  | 'servicesToServer'
  | 'appsToServer'
  | 'serverToApps';

export type FlowStepSpec = {
  id: string;
  label: string;
  caption?: string;
  route: RouteKey;
  outcome?: Outcome;
  cueIndex: number;
};

export type EvidenceCardSpec = {
  icon: TemplateIconKind;
  title: string;
  lines: readonly string[];
  accent?: string;
  highlightOnCue?: number;
};

export type SceneVisualSpec = {
  sceneId: string;
  heading: string;
  subtitle: string;
  kind: 'opening' | 'architecture' | 'evidence' | 'results';
  layoutMode: 'comparison' | 'direct' | 'mcp' | 'multiply' | 'six' | 'failure' | 'decision';
  heroActor?: ActorId;
  activeActors: readonly ActorId[];
  showHostBoundary?: boolean;
  permissionGate?: 'pending' | 'approved' | 'denied' | 'none';
  blockedApi?: boolean;
  statusBadge?: {
    actor: ActorId;
    label: string;
    outcome: Outcome;
    cueIndex?: number;
  };
  flows: readonly FlowStepSpec[];
  connections?: readonly RouteKey[];
  cards: readonly EvidenceCardSpec[];
};

export const QF4_SCENES: Record<string, SceneVisualSpec> = {
  'CH00-S01': {
    sceneId: 'CH00-S01',
    heading: 'WHY ADD MCP?',
    subtitle: 'Compare direct API integration and Model Context Protocol',
    kind: 'opening',
    layoutMode: 'comparison',
    heroActor: 'host',
    activeActors: ['host', 'server', 'api'],
    flows: [
      {id: 'DIRECT', label: 'Direct API', caption: 'Direct connection', route: 'hostToApi', outcome: 'pending', cueIndex: 0},
      {id: 'MCP', label: 'MCP path', caption: 'Why another layer?', route: 'hostToServer', outcome: 'pending', cueIndex: 1},
      {id: 'BOTH', label: 'Same API', caption: 'Two paths', route: 'serverToApi', outcome: 'verified', cueIndex: 2},
    ],
    cards: [
      {title: 'Direct Connection', icon: 'integration', lines: ['AI app calls an API directly', 'Works immediately for one fixed path'], highlightOnCue: 0},
      {title: 'Two Paths', icon: 'tool', lines: ['MCP adds a shared tool layer', 'Both paths reach the same hotel API'], highlightOnCue: 2},
    ],
  },
  'CH00-S02': {
    sceneId: 'CH00-S02',
    heading: 'TWO PATHS TO ONE HOTEL',
    subtitle: 'Room 402 · June 10 · Fictional hotel example',
    kind: 'opening',
    layoutMode: 'comparison',
    heroActor: 'hotel',
    activeActors: ['host', 'adapter', 'client', 'server', 'api', 'hotel'],
    showHostBoundary: true,
    statusBadge: {actor: 'hotel', label: 'Room 402 · June 10', outcome: 'verified', cueIndex: 2},
    flows: [
      {id: 'API', label: 'Direct', caption: 'Custom adapter', route: 'adapterToApi', outcome: 'pending', cueIndex: 0},
      {id: 'MCP', label: 'MCP', caption: 'Shared tools', route: 'clientToServer', outcome: 'verified', cueIndex: 1},
      {id: 'DB', label: 'Hotel', caption: 'Same hotel', route: 'apiToHotel', outcome: 'verified', cueIndex: 2},
    ],
    connections: ['hostToAdapter', 'hostToClient', 'serverToApi'],
    cards: [
      {title: 'Same Hotel', icon: 'data', lines: ['The underlying API still does its job', 'MCP can still call the same API'], highlightOnCue: 0},
      {title: 'Different Connection Work', icon: 'integration', lines: ['How the app discovers operations', 'How much integration code can be reused'], highlightOnCue: 1},
    ],
  },
  'CH01-S01': {
    sceneId: 'CH01-S01',
    heading: 'HOW A DIRECT API WORKS',
    subtitle: 'Developer reads the API spec and builds a custom adapter',
    kind: 'architecture',
    layoutMode: 'direct',
    heroActor: 'adapter',
    activeActors: ['guest', 'host', 'adapter', 'api', 'hotel'],
    statusBadge: {actor: 'hotel', label: 'Free · not booked', outcome: 'verified', cueIndex: 3},
    flows: [
      {id: 'ASK', label: 'Room 402?', caption: 'Room + date', route: 'guestToHost', outcome: 'pending', cueIndex: 0},
      {id: 'BUILD', label: 'Build request', caption: 'Custom adapter', route: 'hostToAdapter', outcome: 'pending', cueIndex: 1},
      {id: 'REQ', label: 'GET /rooms/402', caption: 'Hotel API', route: 'adapterToApi', outcome: 'pending', cueIndex: 1},
      {id: 'READ', label: 'Lookup', caption: 'Hotel system', route: 'apiToHotel', outcome: 'pending', cueIndex: 2},
      {id: 'DATA', label: 'Free', caption: 'Read-only', route: 'hotelToApi', outcome: 'verified', cueIndex: 3},
      {id: 'RESP', label: 'Result', caption: 'Parsed JSON', route: 'apiToAdapter', outcome: 'verified', cueIndex: 3},
      {id: 'ANS', label: 'Free · not booked', caption: 'Answer guest', route: 'hostToGuest', outcome: 'verified', cueIndex: 3},
    ],
    cards: [
      {title: 'Custom Adapter', icon: 'integration', lines: ['Turns room + date into HTTP request', 'Model proposes; app checks; adapter executes'], highlightOnCue: 1},
      {title: 'Free · Not Booked', icon: 'result', lines: ['Reads availability without reserving', 'Returns a clean value to the AI app'], highlightOnCue: 3},
    ],
  },
  'CH01-S02': {
    sceneId: 'CH01-S02',
    heading: 'ONE FIXED OPERATION',
    subtitle: 'Direct adapters + OpenAPI can serve AI apps cleanly',
    kind: 'architecture',
    layoutMode: 'direct',
    heroActor: 'api',
    activeActors: ['host', 'adapter', 'api'],
    statusBadge: {actor: 'api', label: 'OpenAPI 3.2', outcome: 'verified', cueIndex: 1},
    flows: [
      {id: 'OP', label: 'One operation', caption: 'Fixed contract', route: 'hostToAdapter', outcome: 'verified', cueIndex: 0},
      {id: 'SPEC', label: 'OpenAPI spec', caption: 'Machine readable', route: 'adapterToApi', outcome: 'verified', cueIndex: 1},
      {id: 'RES', label: 'Controlled fields', caption: 'Scoped output', route: 'apiToAdapter', outcome: 'verified', cueIndex: 2},
    ],
    cards: [
      {title: 'OpenAPI Description', icon: 'evidence', lines: ['Describes operations and inputs in JSON/YAML', 'Both APIs and MCP can serve software and AI'], highlightOnCue: 1},
      {title: 'Reuse Is The Question', icon: 'question', lines: ['One app + one API is already simple', 'The cost appears when connections grow'], highlightOnCue: 2},
    ],
  },
  'CH02-S01': {
    sceneId: 'CH02-S01',
    heading: 'WHERE CONNECTIONS MULTIPLY',
    subtitle: 'Three apps × three services = nine custom adapters',
    kind: 'evidence',
    layoutMode: 'multiply',
    heroActor: 'apps',
    activeActors: ['apps', 'services'],
    statusBadge: {actor: 'services', label: '3 × 3 = 9 adapters', outcome: 'rejected', cueIndex: 1},
    flows: [
      {id: 'M1', label: '3 × 3', caption: '9 custom adapters', route: 'appsToServices', outcome: 'rejected', cueIndex: 0},
    ],
    cards: [
      {title: '9 Custom Adapters', icon: 'warning', lines: ['3 apps × 3 services = 9 integration pieces', 'A field rename breaks every price adapter'], highlightOnCue: 1},
      {title: 'Illustrative Model', icon: 'evidence', lines: ['Shared libraries or codegen can also help', 'Nine is the cost of pairwise custom code'], highlightOnCue: 2},
    ],
  },
  'CH03-S01': {
    sceneId: 'CH03-S01',
    heading: 'WHAT MCP CHANGES',
    subtitle: 'A shared interface between AI apps and existing services',
    kind: 'architecture',
    layoutMode: 'mcp',
    heroActor: 'server',
    activeActors: ['host', 'client', 'server', 'api', 'hotel'],
    showHostBoundary: true,
    statusBadge: {actor: 'api', label: 'Keep existing API', outcome: 'verified', cueIndex: 2},
    flows: [
      {id: 'PROTO', label: 'MCP', caption: 'Client → Server', route: 'clientToServer', outcome: 'verified', cueIndex: 0},
      {id: 'WRAP', label: 'Translate', caption: 'Server → API', route: 'serverToApi', outcome: 'verified', cueIndex: 1},
      {id: 'KEEP', label: 'Hotel DB', caption: 'Existing system', route: 'apiToHotel', outcome: 'verified', cueIndex: 2},
    ],
    connections: ['hostToClient'],
    cards: [
      {title: 'Client → Server → API', icon: 'tool', lines: ['AI app hosts a standard MCP client', 'Service-specific code stays on the server'], highlightOnCue: 1},
      {title: 'Keep The Existing API', icon: 'integration', lines: ['Compatible apps share discovery and calling', 'Servers can also wrap databases or local code'], highlightOnCue: 2},
    ],
  },
  'CH03-S02': {
    sceneId: 'CH03-S02',
    heading: 'DISCOVERY AND INVOCATION',
    subtitle: 'First tools/list, then tools/call with host approval',
    kind: 'architecture',
    layoutMode: 'mcp',
    heroActor: 'client',
    activeActors: ['host', 'client', 'server', 'api', 'hotel'],
    showHostBoundary: true,
    permissionGate: 'approved',
    statusBadge: {actor: 'hotel', label: 'Free · not booked', outcome: 'verified', cueIndex: 3},
    flows: [
      {id: 'LIST', label: 'tools/list', caption: 'Discover tools', route: 'clientToServer', outcome: 'pending', cueIndex: 0},
      {id: 'SCHEMA', label: 'Tool schema', caption: 'Room + date inputs', route: 'serverToClient', outcome: 'verified', cueIndex: 1},
      {id: 'ALLOW', label: 'Approve tool', caption: 'App allows call', route: 'hostToClient', outcome: 'verified', cueIndex: 2},
      {id: 'CALL', label: 'tools/call', caption: 'Room 402 · June 10', route: 'clientToServer', outcome: 'pending', cueIndex: 2},
      {id: 'API', label: 'API request', caption: 'Translated call', route: 'serverToApi', outcome: 'pending', cueIndex: 2},
      {id: 'DB', label: 'Lookup', caption: 'Hotel check', route: 'apiToHotel', outcome: 'pending', cueIndex: 3},
      {id: 'BACK', label: 'Free', caption: 'Same result', route: 'hotelToApi', outcome: 'verified', cueIndex: 3},
      {id: 'RES', label: 'Tool result', caption: 'Free · not booked', route: 'serverToClient', outcome: 'verified', cueIndex: 3},
      {id: 'USE', label: 'Compose answer', caption: 'App receives result', route: 'clientToHost', outcome: 'verified', cueIndex: 3},
    ],
    connections: ['hostToClient'],
    cards: [
      {title: 'tools/list', icon: 'tool', lines: ['Connected server describes its tools', 'Tool discovery is not an Internet search'], highlightOnCue: 0},
      {title: 'tools/call', icon: 'result', lines: ['App approves the proposed tool call', 'Server translates and returns the free status'], highlightOnCue: 2},
    ],
  },
  'CH04-S01': {
    sceneId: 'CH04-S01',
    heading: 'NINE ADAPTERS OR SIX?',
    subtitle: '3 client integrations + 3 service adapters = 6 reusable pieces',
    kind: 'evidence',
    layoutMode: 'six',
    heroActor: 'server',
    activeActors: ['apps', 'client', 'server', 'services'],
    statusBadge: {actor: 'server', label: '3 + 3 = 6 pieces', outcome: 'verified', cueIndex: 1},
    flows: [
      {id: 'CLI', label: '3 clients', caption: 'Shared interface', route: 'appsToClient', outcome: 'verified', cueIndex: 0},
      {id: 'MCP', label: 'Standard', caption: 'Common protocol', route: 'clientToServer', outcome: 'verified', cueIndex: 1},
      {id: 'SRV', label: '3 adapters', caption: 'One per service', route: 'serverToServices', outcome: 'verified', cueIndex: 1},
    ],
    cards: [
      {title: '3 + 3 = 6 Pieces', icon: 'integration', lines: ['Illustrative implementation count, not sockets', 'Advantage grows when many apps share tools'], highlightOnCue: 1},
      {title: 'Reuse Depends On Compatibility', icon: 'evidence', lines: ['Shrinks if apps need custom permissions or features', 'Stable tool contracts enable reuse'], highlightOnCue: 2},
    ],
  },
  'CH04-S02': {
    sceneId: 'CH04-S02',
    heading: 'COMPATIBILITY BOUNDARY',
    subtitle: 'Shared adapters absorb unit changes—and concentrate risk',
    kind: 'evidence',
    layoutMode: 'six',
    heroActor: 'server',
    activeActors: ['apps', 'server', 'api'],
    statusBadge: {actor: 'server', label: '10000¢ → $100', outcome: 'verified', cueIndex: 0},
    flows: [
      {id: 'CENTS', label: '10000 cents', caption: 'New API unit', route: 'apiToServer', outcome: 'pending', cueIndex: 0},
      {id: 'DOLLARS', label: '$100 stable', caption: 'Converted contract', route: 'serverToApps', outcome: 'verified', cueIndex: 1},
    ],
    cards: [
      {title: '10000 Cents → 100 Dollars', icon: 'data', lines: ['Server adapter keeps public contract stable', 'If conversion fails, every app gets wrong price'], highlightOnCue: 0},
      {title: 'Discover ≠ Authorize', icon: 'shield', lines: ['Refreshing tools/list reveals new tools', 'App and server must still gate who can cancel'], highlightOnCue: 2},
    ],
  },
  'CH05-S01': {
    sceneId: 'CH05-S01',
    heading: 'WHAT MCP CANNOT FIX',
    subtitle: 'Upstream outages, permission checks, stale data and ops cost remain',
    kind: 'evidence',
    layoutMode: 'failure',
    heroActor: 'gate',
    activeActors: ['host', 'client', 'gate', 'server', 'api', 'hotel'],
    showHostBoundary: true,
    permissionGate: 'denied',
    blockedApi: true,
    statusBadge: {actor: 'api', label: 'Check failed', outcome: 'rejected', cueIndex: 0},
    flows: [
      {id: 'TRY', label: 'tools/call', caption: 'Upstream down', route: 'clientToServer', outcome: 'pending', cueIndex: 0},
      {id: 'FAIL', label: 'isError: true', caption: 'Check failed', route: 'serverToApi', outcome: 'rejected', cueIndex: 0},
      {id: 'DENY', label: 'Access denied', caption: 'Permission check', route: 'serverToClient', outcome: 'rejected', cueIndex: 1},
      {id: 'APP_ERR', label: 'Explain failure', caption: 'App reports error', route: 'clientToHost', outcome: 'rejected', cueIndex: 1},
    ],
    connections: ['hostToClient', 'apiToHotel'],
    cards: [
      {title: 'Check Failed · Access Denied', icon: 'warning', lines: ['Protocol does not repair a broken API', 'Server must enforce permissions per request'], highlightOnCue: 1},
      {title: 'Data Is Not A Guarantee', icon: 'shield', lines: ['Returned data can be stale a moment later', 'MCP server is another component to secure & monitor'], highlightOnCue: 2},
    ],
  },
  'CH06-S01': {
    sceneId: 'CH06-S01',
    heading: 'WHEN SHOULD YOU USE MCP?',
    subtitle: 'Start with requirements—direct API and MCP can coexist',
    kind: 'results',
    layoutMode: 'decision',
    heroActor: 'host',
    activeActors: ['host', 'adapter', 'server', 'api'],
    statusBadge: {actor: 'api', label: 'Both can coexist', outcome: 'verified', cueIndex: 2},
    flows: [
      {id: 'DIR', label: 'Direct fit', caption: 'One fixed app', route: 'hostToAdapter', outcome: 'verified', cueIndex: 0},
      {id: 'MCP', label: 'Shared tools', caption: 'Many apps', route: 'hostToServer', outcome: 'verified', cueIndex: 1},
      {id: 'CO', label: 'Coexist', caption: 'Same backend', route: 'serverToApi', outcome: 'verified', cueIndex: 2},
    ],
    connections: ['adapterToApi'],
    cards: [
      {title: 'One App: Direct May Fit', icon: 'integration', lines: ['Simple, stable internal operation', 'No extra protocol layer needed'], highlightOnCue: 0},
      {title: 'Check Compatibility And Ownership', icon: 'tool', lines: ['Target apps support the shared tool contract', 'A team owns server operation and permissions'], highlightOnCue: 1},
    ],
  },
  'CH06-S02': {
    sceneId: 'CH06-S02',
    heading: 'COMPARE BEFORE ADOPTING',
    subtitle: 'Test both paths on your own project with a read-only example',
    kind: 'results',
    layoutMode: 'decision',
    heroActor: 'server',
    activeActors: ['host', 'server', 'api'],
    statusBadge: {actor: 'server', label: 'Build It With AI', outcome: 'verified', cueIndex: 1},
    flows: [
      {id: 'TEST', label: 'Same request', caption: 'Compare paths', route: 'hostToServer', outcome: 'verified', cueIndex: 0},
      {id: 'CHK', label: 'Verify', caption: 'Sandbox data', route: 'serverToApi', outcome: 'verified', cueIndex: 1},
    ],
    cards: [
      {title: 'Build It With AI', icon: 'tool', lines: ['Inspect existing API integration first', 'Build a small read-only MCP adapter only if justified'], highlightOnCue: 0},
      {title: 'Compare Before Adopting', icon: 'evidence', lines: ['Check results, permissions and failure behavior', 'Choose the connection that fits the job'], highlightOnCue: 1},
    ],
  },
  'CH07-S01': {
    sceneId: 'CH07-S01',
    heading: 'THE ANSWER',
    subtitle: 'APIs expose capabilities · MCP makes them easier to share',
    kind: 'results',
    layoutMode: 'comparison',
    heroActor: 'hotel',
    activeActors: ['host', 'adapter', 'client', 'server', 'api', 'hotel'],
    showHostBoundary: true,
    statusBadge: {actor: 'hotel', label: 'Same answer · Room 402', outcome: 'verified', cueIndex: 0},
    flows: [
      {id: 'DIR', label: 'Direct API', caption: 'Known operation', route: 'adapterToApi', outcome: 'verified', cueIndex: 0},
      {id: 'MCP', label: 'MCP tool', caption: 'Standard discovery', route: 'clientToServer', outcome: 'verified', cueIndex: 0},
      {id: 'SAME', label: 'Room 402 free', caption: 'Same hotel', route: 'apiToHotel', outcome: 'verified', cueIndex: 1},
    ],
    connections: ['hostToAdapter', 'hostToClient', 'serverToApi'],
    cards: [
      {title: 'Same Answer, Different Path', icon: 'result', lines: ['Direct adapter knew the operation in advance', 'MCP standardized discovery and tool calls'], highlightOnCue: 0},
      {title: 'Choose The Right Interface', icon: 'shield', lines: ['APIs expose what systems can do', 'Add MCP when a shared tool interface helps'], highlightOnCue: 1},
    ],
  },
};
