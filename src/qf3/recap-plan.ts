import type {ActorId} from './scenes.data';
import type {WorkflowCoverage} from '../style2/participation';

/** Connections and arrival effects share the same physical endpoint ownership. */
export const routeEndpoints={
 userToHost:{from:{actor:'user',port:'out'},to:{actor:'model',port:'in-user'}},
 hostToUser:{from:{actor:'model',port:'out-user'},to:{actor:'user',port:'in'}},
 modelToClient:{from:{actor:'model',port:'out-client'},to:{actor:'client',port:'in-model'}},
 clientToModel:{from:{actor:'client',port:'out-model'},to:{actor:'model',port:'in-client'}},
 clientToServer:{from:{actor:'client',port:'out'},to:{actor:'server',port:'in'}},
 serverToClient:{from:{actor:'server',port:'out-client'},to:{actor:'client',port:'in'}},
 serverToBooking:{from:{actor:'server',port:'out-booking'},to:{actor:'booking',port:'in'}},
 bookingToServer:{from:{actor:'booking',port:'out'},to:{actor:'server',port:'in-booking'}},
} as const;
export const routeActors=Object.fromEntries(Object.entries(routeEndpoints).map(([route,ends])=>[route,[ends.from.actor,ends.to.actor]])) as unknown as {[R in keyof typeof routeEndpoints]:readonly [(typeof routeEndpoints)[R]['from']['actor'],(typeof routeEndpoints)[R]['to']['actor']]};
export const workflowActors:readonly ActorId[]=['user','host','model','client','server','booking'];
export type RecapStep={key:string;at?:number|string;after?:string;route:keyof typeof routeActors;actors:readonly ActorId[];id:string;label:string;caption?:string;verified?:boolean};
const returnPath:readonly RecapStep[]=[
 {key:'record',at:4,after:'query',route:'bookingToServer',actors:['booking','server'],id:'RES',label:'Existing availability evidence',verified:true},
 {key:'result',after:'record',route:'serverToClient',actors:['server','client'],id:'2',label:'MCP result · id 2',verified:true},
 {key:'context',after:'result',route:'clientToModel',actors:['client','host','model'],id:'RES',label:'Result context for the model',verified:true},
 {key:'answer',after:'context',route:'hostToUser',actors:['host','model','user'],id:'ANS',label:'Grounded answer to the Guest',verified:true},
];
/** Actual illustrative exchanges and recap stages; no source cue is treated as an operation. */
export const workflowPlans:Readonly<Record<string,readonly RecapStep[]>>={
 'CH00.S02':[
  {key:'proposal',at:'The model can propose',route:'modelToClient',actors:['model','host','client'],id:'PLAN',label:'Model proposes the check'},
  {key:'call',after:'proposal',route:'clientToServer',actors:['client','server'],id:'CALL',label:'Application-authorized tool call'},
  {key:'query',after:'call',route:'serverToBooking',actors:['server','booking'],id:'QRY',label:'Read through the actual integration'},
 ],
 'CH00.S03':[
  {key:'call',at:1,route:'clientToServer',actors:['client','server'],id:'CALL',label:'Illustrated MCP call'},
  {key:'query',after:'call',route:'serverToBooking',actors:['server','booking'],id:'QRY',label:'Actual backend integration'},
  {key:'data',after:'query',route:'bookingToServer',actors:['booking','server'],id:'RES',label:'Backend returns the data'},
  {key:'result',after:'data',route:'serverToClient',actors:['server','client'],id:'CALL',label:'MCP result returns to the client'},
 ],
 'CH01.S01':[
  {key:'request',at:0,route:'clientToServer',actors:['host','client','server'],id:'MCP',label:'Standardized protocol request'},
  {key:'result',after:'request',route:'serverToClient',actors:['server','client'],id:'MCP',label:'Standardized protocol response'},
 ],
 'CH01.S04':[
  {key:'call',at:1,route:'clientToServer',actors:['client','server'],id:'MCP',label:'Client/server protocol boundary'},
  {key:'query',at:2,after:'call',route:'serverToBooking',actors:['server','booking'],id:'READ',label:'Separate authorized integration'},
  {key:'data',after:'query',route:'bookingToServer',actors:['booking','server'],id:'DATA',label:'External data returns through the integration'},
  {key:'result',after:'data',route:'serverToClient',actors:['server','client'],id:'MCP',label:'Protocol result returns to the application'},
 ],
 'CH04.S05':[
  {key:'source',at:'Only the second',route:'bookingToServer',actors:['booking','server'],id:'RES',label:'Trace the already established source result'},
  {key:'result',after:'source',route:'serverToClient',actors:['server','client'],id:'2',label:'Established result and its provenance'},
  {key:'context',after:'result',route:'clientToModel',actors:['client','host','model'],id:'RES',label:'Source-backed model context'},
 ],
 'CH06.S02':[
  // Begin the protocol leg while examples are introduced; backend work starts after Codebase settles.
  {key:'call',at:2,route:'clientToServer',actors:['host','client','server'],id:'CALL',label:'Shared MCP request pattern',caption:'CALL'},
  {key:'integration',after:'call',route:'serverToBooking',actors:['server','booking'],id:'READ',label:'Tool-specific implementation and permissions',caption:'TOOL REQUEST'},
  {key:'data',after:'integration',route:'bookingToServer',actors:['booking','server'],id:'DATA',label:'Illustrative tool data; no domain value asserted',caption:'TOOL DATA'},
  {key:'result',after:'data',route:'serverToClient',actors:['server','client'],id:'CALL',label:'Shared MCP result pattern',caption:'RESULT'},
 ],
 'CH06.S01':[
  {key:'question',at:0,route:'userToHost',actors:['user','host','model'],id:'Q1',label:'Established Guest question'},
  {key:'proposal',at:'It learns which tool',after:'question',route:'modelToClient',actors:['model','host','client'],id:'PLAN',label:'Model proposes the read-only check'},
  {key:'call',at:'requests that tool',after:'proposal',route:'clientToServer',actors:['client','server'],id:'2',label:'MCP call · id 2'},
  {key:'query',after:'call',route:'serverToBooking',actors:['server','booking'],id:'QRY',label:'Read-only lookup recap'},
  {...returnPath[0],at:'receives the result'},...returnPath.slice(1),
 ],
 'CH06.S03':[
  {key:'question',at:0,route:'userToHost',actors:['user','host','model'],id:'Q1',label:'Established Guest question'},
  {key:'proposal',at:1,after:'question',route:'modelToClient',actors:['model','host','client'],id:'PLAN',label:'Model proposes the read-only check'},
  {key:'call',at:2,after:'proposal',route:'clientToServer',actors:['host','client','server'],id:'2',label:'Host-coordinated MCP call · id 2'},
  {key:'query',at:3,after:'call',route:'serverToBooking',actors:['server','booking'],id:'QRY',label:'Separate backend integration'},
  ...returnPath,
 ],
};
export const recapPlans=workflowPlans;

type Route=keyof typeof routeActors;
export type SceneMotionContract=WorkflowCoverage<Route>&{scenes?:readonly string[]};
const still=(reason:string):SceneMotionContract=>({kind:'static',reason});
const stage=(routes:readonly Route[],reason:string,scenes?:readonly string[]):SceneMotionContract=>({kind:'stage',routes,reason,scenes});
const exchange=(routes:readonly Route[],reason:string,scenes?:readonly string[]):SceneMotionContract=>({kind:'exchange',routes,reason,scenes});
const full=['userToHost','modelToClient','clientToServer','serverToBooking','bookingToServer','serverToClient','clientToModel','hostToUser'] as const;
const tool=['clientToServer','serverToBooking','bookingToServer','serverToClient'] as const;
/** Every shot explicitly declares its teaching purpose, including deliberate one-way/static views. */
export const sceneMotionContracts:Readonly<Record<string,SceneMotionContract>>={
 'CH00.S01':exchange(['userToHost','hostToUser'],'The hook shows a question and an unverified reply, with no hotel lookup.'),
 'CH00.S02':stage(['modelToClient','clientToServer','serverToBooking'],'Introduce proposal, application authorization and the external data dependency; the next shot explains the return.'),
 'CH00.S03':exchange(tool,'The opening explains a call and the result arriving back across the protocol boundary.'),
 'CH01.S01':exchange(['clientToServer','serverToClient'],'Define the bidirectional MCP boundary; the hotel is shown as source context, not another execution.'),
 'CH01.S02':still('Contrast static model knowledge with private hotel facts; no actual connection or check exists.'),
 'CH01.S03':stage(['userToHost'],'Introduce the user input and Host coordination, not a backend operation.'),
 'CH01.S04':exchange(tool,'Distinguish the protocol link from the real integration that supplies and returns data.'),
 'CH01.S05':still('Establish the simulated room, dates and read-only setup before executing the workflow.'),
 'CH02.S01':exchange(['clientToServer','serverToClient'],'Discovery request and definition reply span the menu introduction and detailed method explanation.',['CH02.S01','CH02.S02']),
 'CH02.S02':exchange(['clientToServer','serverToClient'],'Continue the same discovery exchange instead of issuing another tools/list.',['CH02.S01','CH02.S02']),
 'CH02.S03':stage(['serverToClient','clientToModel'],'Follow the existing definition from server through the application to the model.',['CH02.S02','CH02.S03']),
 'CH02.S04':still('Read the schema structure and constraints; this is not a live availability request.'),
 'CH02.S05':still('Explain the two-night input requirement with a static comparison, without querying the hotel.'),
 'CH02.S06':still('Explicitly state that a definition is not a result and no availability check has occurred.'),
 'CH03.S01':stage(['userToHost'],'The model receives the question before selecting an action.'),
 'CH03.S02':exchange(['hostToUser','userToHost'],'The application asks for dates and receives the confirmed inputs.'),
 'CH03.S03':stage(['modelToClient'],'Hand the permitted proposal through the Host; backend execution belongs to the later call.'),
 'CH03.S04':stage(['clientToServer'],'Send the approved request; validation/query and reply are explained in subsequent shots.'),
 'CH03.S05':stage(['clientToServer'],'Inspect the same already sent request identity without emitting a duplicate call.',['CH03.S04','CH03.S05']),
 'CH03.S06':still('Explain local server validation through cue-driven fields, with no backend lookup before validation.'),
 'CH03.S07':exchange(['serverToBooking','bookingToServer'],'The authorized read and its source result span the query and source-of-truth shots.',['CH03.S07','CH03.S08']),
 'CH03.S08':exchange(['serverToBooking','bookingToServer'],'Complete the same backend read by showing where the result originates.',['CH03.S07','CH03.S08']),
 'CH04.S01':stage(['bookingToServer'],'Focus on the source result being packaged, not another request.'),
 'CH04.S02':stage(['serverToClient'],'Return the correlated MCP result across the protocol boundary.'),
 'CH04.S03':stage(['clientToModel'],'Supply the returned evidence to the model through the application.'),
 'CH04.S04':stage(['hostToUser'],'Deliver the evidence-backed answer to the guest; do not invent a new call.'),
 'CH04.S05':stage(['bookingToServer','serverToClient','clientToModel'],'Trace the established evidence path while comparing its limits, without another backend check.'),
 'CH04.S06':still('A snapshot is not a reservation; narration explicitly excludes a new booking action.'),
 'CH05.S01':stage(['hostToUser'],'Ask for missing dates; the guest has not confirmed and no tool call should run.'),
 'CH05.S02':exchange(['clientToServer','serverToClient'],'Reject invalid arguments and return an execution error before any backend query.'),
 'CH05.S03':stage(['serverToBooking','serverToClient'],'A failed query yields no backend data; the server reports the error to its client.'),
 'CH05.S04':stage(['bookingToServer','serverToClient'],'A normal negative backend result is returned as a successful tool response.'),
 'CH05.S05':still('Compare the two established alternatives side by side, without new execution.'),
 'CH05.S06':stage(['hostToUser'],'Deliver the honest failure reply; a manual retry is not an executed request.'),
 'CH06.S01':exchange(full,'Complete the entire established question-to-answer workflow including Guest.'),
 'CH06.S02':exchange(tool,'Different tools reuse the complete client/server call-result exchange and their real integrations.'),
 'CH06.S03':exchange(full,'Close the full recap through every actual actor and return the answer to Guest.'),
};
