import {semanticActorPalette,type ActorCategory,type NodeRole} from './tokens';

const ACTOR_ALIASES:Readonly<Record<string,ActorCategory>>={
 human:'human',
 user:'human',
 guest:'human',
 customer:'human',
 admin:'human',
 intelligence:'intelligence',
 model:'intelligence',
 'ai-model':'intelligence',
 llm:'intelligence',
 agent:'intelligence',
 'ai-agent':'intelligence',
 verifier:'intelligence',
 shield:'intelligence',
 communication:'communication',
 client:'communication',
 'mcp-client':'communication',
 gateway:'communication',
 'api-gateway':'communication',
 connector:'communication',
 host:'communication',
 ota:'communication',
 reservation:'communication',
 execution:'execution',
 server:'execution',
 'mcp-server':'execution',
 worker:'execution',
 backend:'execution',
 'backend-service':'execution',
 data:'data',
 database:'data',
 db:'data',
 storage:'data',
 booking:'data',
 'booking-system':'data',
 calendar:'data',
 codebase:'data',
 repo:'data',
 hotel:'data',
 pms:'data',
};

const ROLE_CATEGORY:Readonly<Record<NodeRole,ActorCategory>>={
 client:'communication',
 verifier:'intelligence',
 server:'execution',
};

const normalizeActorKey=(raw?:string):string|undefined=>{
 if(!raw)return undefined;
 const cleaned=raw.trim().toLowerCase().replace(/[\s_]+/g,'-').replace(/^(qf[0-9]+|pilot|style2|example)-/,'');
 return cleaned||undefined;
};

/** Resolve an actor's functional category from explicit category, functional key/alias, or NodeRole. */
export const resolveActorCategory=({
 category,
 actor,
 role,
}:Readonly<{
 category?:ActorCategory;
 actor?:string;
 role?:NodeRole;
}>):ActorCategory|'unknown'=>{
 if(category)return category;
 const key=normalizeActorKey(actor);
 const definition=(Object.keys(actorDefinitions) as FunctionalActor[]).find(type=>type===key||(actorDefinitions[type].aliases as readonly string[]).includes(key??''));
 if(definition)return actorDefinitions[definition].category;
 if(key&&ACTOR_ALIASES[key])return ACTOR_ALIASES[key];
 if(role&&ROLE_CATEGORY[role])return ROLE_CATEGORY[role];
 return 'unknown';
};

/** Resolve the semantic accent color for an actor object above IsoPlatform. */
export const resolveActorAccent=(input:Readonly<{category?:ActorCategory;actor?:string;role?:NodeRole}>):string=>{
 const resolved=resolveActorCategory(input);
 return resolved==='unknown'?semanticActorPalette.fallback:semanticActorPalette[resolved];
};


/** Functional responsibility, never display copy, selects geometry. Category alone cannot. */
export const actorDefinitions = {
 human: {category:'human',shape:'human-avatar',aliases:['user','guest','customer','admin']},
 'ai-model': {category:'intelligence',shape:'layered-intelligence-core',aliases:['model','llm']},
 'ai-agent': {category:'intelligence',shape:'orchestration-core',aliases:['agent']},
 client: {category:'communication',shape:'application-terminal',aliases:['host']},
 'mcp-client': {category:'communication',shape:'tool-interface',aliases:[]},
 'mcp-server': {category:'execution',shape:'tool-runtime',aliases:[]},
 'api-gateway': {category:'communication',shape:'routing-gate',aliases:['gateway']},
 'load-balancer': {category:'communication',shape:'traffic-distributor',aliases:['balancer']},
 'backend-service': {category:'execution',shape:'service-module',aliases:['backend','server']},
 worker: {category:'execution',shape:'task-processor',aliases:[]},
 database: {category:'data',shape:'database-stack',aliases:['db']},
 cache: {category:'data',shape:'memory-bank',aliases:[]},
 'message-queue': {category:'communication',shape:'ordered-containers',aliases:['queue']},
 'event-bus': {category:'communication',shape:'publish-subscribe-hub',aliases:[]},
 'object-storage': {category:'data',shape:'object-repository',aliases:['storage']},
 'booking-system': {category:'data',shape:'room-inventory',aliases:['booking','hotel','pms']},
 calendar: {category:'data',shape:'calendar-grid',aliases:['scheduling']},
 'payment-system': {category:'execution',shape:'payment-terminal',aliases:['payment','payments']},
 'authentication-service': {category:'execution',shape:'credential-lock',aliases:['authentication','auth']},
 'authorization-service': {category:'execution',shape:'permission-gate',aliases:['authorization','access-control']},
 webhook: {category:'communication',shape:'callback-loop',aliases:['callback']},
 'external-api': {category:'data',shape:'external-interface',aliases:[]},
 'search-engine': {category:'data',shape:'search-index',aliases:['search']},
 'email-service': {category:'communication',shape:'mail-delivery',aliases:['email','mail']},
 'file-system': {category:'data',shape:'folder-hierarchy',aliases:['filesystem','codebase','repo']},
 'monitoring-service': {category:'execution',shape:'telemetry-console',aliases:['monitoring','observability']},
 'notification-service': {category:'communication',shape:'notification-bell',aliases:['notification','notifications']},
} as const satisfies Record<string,{category:ActorCategory;shape:string;aliases:readonly string[]}>;
export type FunctionalActor = keyof typeof actorDefinitions;
export type ActorShapeFamily = (typeof actorDefinitions)[FunctionalActor]['shape'] | 'neutral-object';
export const actorStateEffects = ['idle','receiving','processing','resolved','rejected'] as const;
export const resolveSemanticActor=(input:Readonly<{actor?:string;category?:ActorCategory;role?:NodeRole}>)=>{
 const key=normalizeActorKey(input.actor);
 const functionalActor=(Object.keys(actorDefinitions) as FunctionalActor[]).find(type=>type===key || (actorDefinitions[type].aliases as readonly string[]).includes(key??''));
 const definition=functionalActor?actorDefinitions[functionalActor]:undefined;
 // A coarse NodeRole/category cannot disambiguate a specific responsibility.
 const category=definition?.category??'unknown';
 return {functionalActor,category,accent:category==='unknown'?semanticActorPalette.fallback:semanticActorPalette[category],
  shape:definition?.shape??'neutral-object',component:'SemanticActorArtwork',stateEffects:actorStateEffects,
  diagnostic:definition?undefined:`Unresolved functional actor: ${input.actor??'(missing functional metadata)'}`} as const;
};
