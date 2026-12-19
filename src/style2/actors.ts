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
 if(key&&ACTOR_ALIASES[key])return ACTOR_ALIASES[key];
 if(role&&ROLE_CATEGORY[role])return ROLE_CATEGORY[role];
 return 'unknown';
};

/** Resolve the semantic accent color for an actor object above IsoPlatform. */
export const resolveActorAccent=(input:Readonly<{category?:ActorCategory;actor?:string;role?:NodeRole}>):string=>{
 const resolved=resolveActorCategory(input);
 return resolved==='unknown'?semanticActorPalette.fallback:semanticActorPalette[resolved];
};
