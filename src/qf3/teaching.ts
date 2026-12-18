import type {SceneVisualSpec} from './scenes.data';
import {cueFrame,type Qf3Segment} from './model';
import type {MechanismField} from '../style2/MechanismPanel';
export type Lesson={eyebrow:string;title:string;fields:MechanismField[];note:string};
const stay='2026-12-18 → 2026-12-20';
export const lessonAt=(spec:SceneVisualSpec,timing:Qf3Segment,local:number):Lesson|null=>{
 const id=spec.sceneId,chapter=timing.chapterId,at=(index:number)=>cueFrame(timing,index);
 const fields=(values:readonly [string,string,number?][]):MechanismField[]=>values.map(([name,value,cue])=>({name,value,at:cue===undefined?0:at(cue)}));
 const make=(title:string,values:readonly [string,string,number?][],note:string,eyebrow='ONE SIMULATED READ-ONLY CHECK'):Lesson=>({title,fields:fields(values),note,eyebrow});
 if(chapter==='CH00'||chapter==='CH01'||id==='CH06.S03')return null;
 if(chapter==='CH02'){
  if(id==='CH02.S01'||id==='CH02.S02')return make('1 · Discover the tool',[
   ['Client → Server','tools/list · id: 1',0],['Server → Client','Tool name + description + schema',2],['Available tool','check_availability',2],
  ],'A tool definition is not a room-status result.');
  return make('Tool definition — not a result',[
   ['Tool name','check_availability'],['room_number · required','Required text value',id==='CH02.S04'?2:0],['check_in · required','string · YYYY-MM-DD',id==='CH02.S04'?2:0],['check_out · required','string · YYYY-MM-DD',id==='CH02.S04'?2:0],
  ],'Expected inputs only. No hotel query has run.');
 }
 if(id==='CH03.S01')return make('Model proposes an action',[
  ['Question','Is Room 402 available?'],['Available action','check_availability'],['Decision','Propose a check; do not execute',2],
 ],'The application controls execution; MCP does not choose.');
 if(id==='CH03.S02')return make(local<at(2)?'Clarify → confirm':'Confirmed inputs',[
  ['Application → Guest','Which exact dates?',1],['Guest → Application','December 18–20, 2026',2],['room_number','402',3],['check_in → check_out',stay,3],
 ],'The guest confirms before the proposed call is sent.');
 if(id==='CH03.S03')return make('Authorize this check',[
  ['Proposed action','check_availability'],['Allowed scope','Read-only Room 402 lookup',0],['Side effects','No reservation or payment',2],
 ],'This configured tool performs no writes.');
 if(id==='CH03.S04'||id==='CH03.S05')return make('tools/call · id: 2',[
  ['params.name','check_availability',0],['arguments.room_number','"402"',0],['arguments.check_in','"2026-12-18"',2],['arguments.check_out','"2026-12-20"',2],
 ],'MCP excerpt: metadata and envelope omitted.');
 if(id==='CH03.S06')return make('Server validates the call',[
  ['Input shape','Required strings are present',0],['Date rule','check_in < check_out',2],['Access rule','Caller may read this room',3],
 ],'Schema describes inputs; the server enforces rules.');
 if(id==='CH03.S07'||id==='CH03.S08')return make('Hotel records · Room 402',[
  ['Integration','Hotel API / database query',0],['Fri Dec 18 · night 1','FREE',id==='CH03.S07'?4:0],['Sat Dec 19 · night 2','FREE',id==='CH03.S07'?4:0],['Sun Dec 20','CHECK-OUT · not a third night',id==='CH03.S07'?2:0],
 ],'Simulated records. Querying does not reserve the room.');
 if(chapter==='CH04'){
  if(id==='CH04.S04')return make('Assistant reply from evidence',[
   ['Result supplied by application','Room 402 · available: true',0],['Stay checked',stay,0],['Reply','Available at the time of the check',1],['Reservation','NOT CREATED',2],
  ],'This answer uses the tool result, not model memory.');
  if(id==='CH04.S05'||id==='CH04.S06')return make('Evidence has limits',[
   ['Checked result','available: true'],['Meaning','Free when queried'],['Not a reservation','A later booking can change this',1],
  ],'Evidence improves the answer; it is not a guarantee.');
  return make('Result for request id: 2',[
   ['Tool execution','isError: false',0],['structuredContent.room_number','"402"',0],['structuredContent.available','true',1],['Requested stay',stay,1],
  ],'Server → Client → Application → Model.');
 }
 if(id==='CH05.S01')return make('Alternative · missing dates',[
  ['Guest question','Sometime this weekend',0],['Missing values','check_in / check_out',0],['Next action','Ask the guest; no tool call yet',2],
 ],'Alternative branch, not the successful transaction.');
 if(id==='CH05.S02')return make('Alternative · invalid dates',[
  ['check_in','2026-12-20',0],['check_out','2026-12-18',0],['Server response','isError: true',2],['Room availability','UNKNOWN · no lookup result',2],
 ],'Input validation fails before querying hotel records.');
 if(id==='CH05.S03'||id==='CH05.S06')return make('Alternative · check failed',[
  ['Backend query','No usable response',0],['Tool execution','isError: true',1],['Room availability','UNKNOWN',2],['Honest reply','Could not verify; try again later',2],
 ],'A failure is neither “free” nor “booked”.');
 if(id==='CH05.S04')return make('Successful check · room booked',[
  ['Tool execution','isError: false',0],['Room availability','available: false',0],['Business meaning','Booked for a requested night',1],
 ],'A negative business answer is not an execution error.');
 if(id==='CH05.S05')return make('Booked is not unknown',[
  ['Completed check · no error','isError: false → available: false',0],['Meaning','The room is booked',0],['Failed check · execution error','isError: true → availability unknown',2],['Meaning','No usable room-status evidence',2],
 ],'Alternative outcomes: never convert unknown into false.');
 if(id==='CH06.S01')return make('One complete transaction',[
  ['1 · Discover','tools/list → definition'],['2 · Call','tools/call · id: 2'],['3 · Result','id: 2 · isError: false'],['Business answer','Room 402 · available: true'],
 ],'The backend supplies facts; MCP standardizes exchange.');
 if(id==='CH06.S02')return make('Same protocol, new integration',[
  ['Protocol','MCP discovery / call / result'],['Calendar tool','Its own implementation + permission',1],['Database tool','Its own implementation + permission',2],['Codebase tool','Its own implementation + permission',3],
 ],'A shared protocol does not create the integrations.');
 return null;
};
export const packetMeaning=(chapter:string,route:string)=>{
 if(route==='clientToServer')return chapter==='CH02'?'LIST':'CALL';
 if(chapter==='CH02'&&(route==='serverToClient'||route==='clientToModel'))return 'Tool definition';
 if(route==='serverToClient')return 'RESULT';
 if(route==='serverToBooking')return 'QUERY';
 if(route==='bookingToServer')return 'RECORD';
 if(route==='hostToUser')return 'REPLY';
 if(route==='userToHost')return 'INPUT';
 return route==='modelToClient'?'PROPOSE':'CONTEXT';
};

export const comparisonAt=(timing:Qf3Segment):readonly Lesson[]=>[
 {eyebrow:'ALTERNATIVE A · COMPLETED CHECK',title:'BOOKED · a confirmed no',fields:[
  {name:'Tool execution',value:'isError: false',at:cueFrame(timing,0)},
  {name:'Room availability',value:'available: false',at:cueFrame(timing,0)},
  {name:'What the guest learns',value:'Room 402 is not available for this stay.',at:cueFrame(timing,1)},
 ],note:'The tool succeeded and returned a negative answer.'},
 {eyebrow:'ALTERNATIVE B · FAILED CHECK',title:'UNKNOWN · no usable answer',fields:[
  {name:'Tool execution',value:'isError: true',at:cueFrame(timing,2)},
  {name:'Room availability',value:'UNKNOWN · no availability value',at:cueFrame(timing,2)},
  {name:'What the guest learns',value:'The application could not verify Room 402.',at:cueFrame(timing,2)},
 ],note:'An execution failure does not mean the room is booked.'},
];
