import assets from '../../public/images/brands/sources.json';
import {resolveSemanticActor,type FunctionalActor} from './actors';
import type {TemplateIconKind} from './templates';
import {containsBounds,overlaps,fitDiagramView,unionBounds,type Bounds} from './layout';
import type {Point} from './tokens';

/** Candidates are educational vocabulary, not claims about deployed architecture. */
export const visualAnchorRegistry={
 'booking-platform':['Booking.com','Airbnb','Expedia'],
 'property-management':['Cloudbeds','Guesty','Mews'],
 'ai-application':['ChatGPT','Claude','Gemini application'],
 'ai-model':['GPT models','Claude models','Gemini models'],
 'mcp-protocol':['Model Context Protocol'],
 'mcp-client-platform':['Claude Desktop','Visual Studio Code','Cursor'],
 'mcp-server-platform':['GitHub MCP Server','Figma MCP Server','Sentry MCP Server'],
 calendar:['Google Calendar','Outlook Calendar','Apple Calendar','Proton Calendar'],
 payment:['Stripe','PayPal','Adyen'],
 'relational-database':['PostgreSQL','MySQL'],
 'document-database':['MongoDB','Couchbase'],
 cache:['Redis','Memcached'],
 'message-queue':['RabbitMQ','Amazon SQS'],
 'event-streaming':['Apache Kafka','Redpanda'],
 'object-storage':['Amazon S3','Google Cloud Storage','Azure Blob Storage'],
 'cloud-infrastructure':['AWS','Google Cloud','Microsoft Azure'],
 identity:['Auth0','Okta','Keycloak'],
 email:['SendGrid','Mailgun','Amazon SES'],
 search:['Elasticsearch','OpenSearch','Algolia'],
 monitoring:['Datadog','Grafana','New Relic'],
 'source-control':['GitHub','GitLab','Bitbucket'],
 'container-runtime':['Docker','containerd'],
 'container-orchestration':['Kubernetes','Amazon EKS','Google Kubernetes Engine'],
 automation:['n8n','Zapier','Make'],
 notification:['Firebase Cloud Messaging','OneSignal'],
} as const;
export type AnchorCategory=keyof typeof visualAnchorRegistry;
export type AnchorRelation='analogy'|'category-example'|'actual-technology'|'verified-integration';
export type VisualAnchorContext=Readonly<{
 purpose:'actor-reference'|'introduction'|'practical-example'|'comparison'|'mechanism'|'packet-flow';
 category?:AnchorCategory;
 relation?:AnchorRelation;
 /** Required for actual usage/integration: cite production evidence, never infer from a logo. */
 evidence?:string;
 products?:readonly string[];
 focal:boolean;
 dense?:boolean;
 alreadyEstablished?:boolean;
 from:number;
 until:number;
}>;
const categoriesByFunction:Readonly<Record<string,readonly AnchorCategory[]>>={
 human:[], 'ai-model':['ai-model'],'ai-agent':[],client:['ai-application'],
 'mcp-client':['mcp-client-platform'],'mcp-server':['mcp-server-platform'], 'booking-system':['property-management'],
 calendar:['calendar'], 'payment-system':['payment'],database:['relational-database','document-database'],
 cache:['cache'],'message-queue':['message-queue'],'event-bus':['event-streaming'],
 'object-storage':['object-storage'],'authentication-service':['identity'],
 'email-service':['email'],'search-engine':['search'],'monitoring-service':['monitoring'],
 'file-system':[],'notification-service':['notification'],
};
/** Generic role symbols are explicit semantic UI, never fabricated product logos. */
const roleSymbols:Readonly<Record<FunctionalActor,TemplateIconKind>>={
 human:'user','ai-model':'intelligence','ai-agent':'intelligence',client:'application',
 'mcp-client':'integration','mcp-server':'tool','api-gateway':'link','load-balancer':'integration',
 'backend-service':'tool',worker:'tool',database:'database',cache:'data','message-queue':'data',
 'event-bus':'link','object-storage':'database','booking-system':'calendar',calendar:'calendar',
 'payment-system':'result','authentication-service':'shield','authorization-service':'shield',
 webhook:'link','external-api':'integration','search-engine':'evidence','email-service':'chat',
 'file-system':'code','monitoring-service':'data','notification-service':'chat',
};
export const visualAnchorAssets=assets;
export const resolveVisualAnchors=(actor:string|undefined,context?:VisualAnchorContext)=>{
 const functional=resolveSemanticActor({actor}).functionalActor;
 // Specific independent responsibilities may exist before they need actor geometry.
 const direct=actor&&Object.hasOwn(visualAnchorRegistry,actor)?actor as AnchorCategory:undefined;
 const allowed=direct?[direct]:functional?categoriesByFunction[functional]??[]:[];
 // A generic application client is not necessarily an AI host; require that context.
 const category=context?.category??(functional!=='client'&&allowed.length===1?allowed[0]:undefined);
 const candidates=category&&allowed.includes(category)?visualAnchorRegistry[category]:[];
 const relation=context?.relation??'category-example';
 const reference=context?.purpose==='actor-reference';
 const permitted=Boolean(context&&(reference||category&&candidates.length)&&context.focal&&!context.dense&&!context.alreadyEstablished&&
  !['mechanism','packet-flow'].includes(context.purpose)&&context.until>context.from&&
  (!['actual-technology','verified-integration'].includes(relation)||(context.evidence?.trim()&&context.products?.length)));
 const approved=(candidates as readonly string[]).flatMap(name=>Object.entries(assets).filter(([,asset])=>asset.name===name&&(!context?.products||context.products.includes(asset.name))));
 const roleSymbol=reference&&permitted&&functional&&approved.length===0?roleSymbols[functional]:undefined;
 return {category,candidates,relation,roleSymbol,logos:permitted?approved.slice(0,3).map(([id,asset])=>({id,...asset})):[],
  diagnostic:!category?'No reliable functional/category context':!permitted?'Context suppresses visual anchors':!approved.length?'No approved local compact asset':undefined};
};
export const visualAnchorDesign={screenSize:36,screenGap:12,cameraReserve:18} as const;
export type AnchorObstacle=Bounds & {segment?:readonly [Point,Point]};
/** Clip the real centerline against the row's packet-clearance envelope. */
const routeTouchesRow=(segment:readonly [Point,Point],row:Bounds)=>{
 const [a,b]=segment,dx=b.x-a.x,dy=b.y-a.y;
 const p=[-dx,dx,-dy,dy],q=[a.x-row.x+16,row.x+row.width+16-a.x,a.y-row.y+16,row.y+row.height+16-a.y];
 let enter=0,exit=1;
 for(let i=0;i<4;i++){
  if(p[i]===0){if(q[i]<0)return false;continue;}
  const t=q[i]/p[i];if(p[i]<0)enter=Math.max(enter,t);else exit=Math.min(exit,t);
  if(enter>exit)return false;
 }
 return true;
};
/** One compact owner-centered row; collision/space failure omits it, never shrinks actors. */
export const visualAnchorRowLayout=(anchor:Point,count:number,available:Bounds|undefined,obstacles:readonly AnchorObstacle[]=[],labelSize=30,subtitle=false,minScale=1,indicator=0)=>{
 const size=visualAnchorDesign.screenSize/Math.max(.01,minScale),gap=visualAnchorDesign.screenGap/Math.max(.01,minScale),width=count*size+Math.max(0,count-1)*gap;
 const preferredY=anchor.y+(subtitle?47:16),minimumY=anchor.y+(subtitle?41:10);
 const y=available?Math.max(minimumY,Math.min(preferredY,available.y+available.height-size-4)):preferredY;
 const bounds={x:anchor.x-width/2,y,width,height:size};
 const visible=count>0&&count<=3&&minScale>=.35&&Boolean(available&&containsBounds(available,bounds,4))&&!obstacles.some(b=>overlaps(b,bounds)&&(!b.segment||routeTouchesRow(b.segment,bounds)));
 return {bounds,size,gap,indicator,visible};
};

/** Use spare room in the existing camera; anchors never change its scale or node geometry. */
export const visualAnchorPlacementFor=(content:Bounds,viewport:Bounds,obstacles:readonly Bounds[],maxScale=1.6,routes:readonly (readonly Point[])[]=[])=>{
 const camera=fitDiagramView(content,viewport,maxScale);
 camera.y-=visualAnchorDesign.cameraReserve;
 const routeBounds=routes.flatMap(route=>route.slice(1).map((b,i)=>{
  const a=route[i];return {x:Math.min(a.x,b.x)-16,y:Math.min(a.y,b.y)-16,width:Math.abs(a.x-b.x)+32,height:Math.abs(a.y-b.y)+32,segment:[a,b] as const};
 }));
 return {cameraScale:camera.scale,obstacles:[...obstacles,...routeBounds],available:{x:(viewport.x-camera.x)/camera.scale,y:(viewport.y-camera.y)/camera.scale,width:viewport.width/camera.scale,height:viewport.height/camera.scale}};
};


/** All visible actors participate; chapter IDs and one-off time windows never select coverage. */
export const actorReferenceContext=(from:number,until:number,visible=true,category?:AnchorCategory):VisualAnchorContext=>({
 purpose:'actor-reference',category,relation:'category-example',focal:visible,from,until,
});


/** Enclosing groups must contain the entire owner row, not just artwork and name. */
export const visualAnchorOwnerBounds=(ownerBounds:Bounds,labelAnchor:Point,count:number,cameraScale:number):Bounds=>{
 if(!count)return ownerBounds;
 const row=visualAnchorRowLayout(labelAnchor,count,undefined,[],30,false,cameraScale).bounds;
 return unionBounds([ownerBounds,row]);
};


/** Boundary header reserves examples first, then an optional permission/status row. */
export const visualAnchorHeaderMetrics=(cameraScale:number,secondary=false)=>{
 const rowBottom=42+16+visualAnchorDesign.screenSize/Math.max(.01,cameraScale);
 const secondaryTop=rowBottom+16;
 const contentBottom=secondary?secondaryTop+34:rowBottom;
 return {rowBottom,secondaryTop,titleBand:Math.max(80,contentBottom+32-40)};
};
