import {bookingExample} from '../examples';
import type {SceneVisualSpec} from './scenes.data';
import {cueFrame,type Qf3Segment} from './model';
import type {MechanismField} from '../style2/MechanismPanel';
import {textAt,type TextAnchor} from './text-cues';
export type Lesson={eyebrow:string;title:string;titleAt?:number;fields:MechanismField[];note:string};
const stay='2026-12-18 → 2026-12-20';
export const lessonAt=(spec:SceneVisualSpec,timing:Qf3Segment,local:number):Lesson|null=>{
 const id=spec.sceneId,chapter=timing.chapterId,at=(anchor:TextAnchor)=>textAt(timing,anchor);
 const fields=(values:readonly [string,string,TextAnchor?][]):MechanismField[]=>values.map(([name,value,cue])=>({name,value,at:cue===undefined?0:at(cue)}));
 const make=(title:string,values:readonly [string,string,TextAnchor?][],note:string,eyebrow='ONE SIMULATED READ-ONLY CHECK'):Lesson=>({title,fields:fields(values),note,eyebrow});
 if(chapter==='CH00'||chapter==='CH01'||id==='CH06.S03')return null;
 if(chapter==='CH02'){
  if(id==='CH02.S01'||id==='CH02.S02')return make('1 · Discover the tool',[
   ['Client → Server','tools/list · id: 1',0],['Server → Client','Tool name + description + schema',2],['Available tool','check_availability',id==='CH02.S01'?4:2],
  ],'A tool definition is not a room-status result.');
  return make('Tool definition — not a result',[
   ['Tool name','check_availability',id==='CH02.S03'?1:undefined],['room_number · required','Required text value',id==='CH02.S03'?'specific room':id==='CH02.S04'?'room number':undefined],['check_in · required','string · YYYY-MM-DD',id==='CH02.S03'?'given stay':id==='CH02.S04'?'check in':undefined],['check_out · required','string · YYYY-MM-DD',id==='CH02.S03'?'given stay':id==='CH02.S04'?'check out':undefined],
  ],'Expected inputs only. No hotel query has run.');
 }
 if(id==='CH03.S01')return make('Model proposes an action',[
  ['Question',`Is ${bookingExample.displayLabel} available?`,0],['Available action','check_availability',1],['Decision','Propose a check; do not execute',2],
 ],'The application controls execution; MCP does not choose.');
 if(id==='CH03.S02')return {...make(local<at(2)?'Clarify → confirm':'Confirmed inputs',[
  ['Application → Guest','Which exact dates?',1],['Guest → Application','December 18–20, 2026',2],['room_number',bookingExample.roomNumber,'room number'],['check_in → check_out',stay,'both dates'],
 ],'The guest confirms before the proposed call is sent.'),titleAt:local<at(2)?undefined:at(2)};
 if(id==='CH03.S03')return make('Authorize this check',[
  ['Proposed action','check_availability',0],['Allowed scope',`Read-only ${bookingExample.displayLabel} lookup`,1],['Side effects','No reservation or payment',4],
 ],'This configured tool performs no writes.');
 if(id==='CH03.S04'||id==='CH03.S05')return make('tools/call · id: 2',[
  ['params.name','check_availability',id==='CH03.S04'?'check availability':undefined],['arguments.room_number',`"${bookingExample.roomNumber}"`,id==='CH03.S04'?'three arguments':undefined],['arguments.check_in','"2026-12-18"',id==='CH03.S04'?'three arguments':undefined],['arguments.check_out','"2026-12-20"',id==='CH03.S04'?'three arguments':undefined],
 ],'MCP excerpt: metadata and envelope omitted.');
 if(id==='CH03.S06')return make('Server validates the call',[
  ['Input shape','Required strings are present',1],['Date rule','check_in < check_out',2],['Access rule','Caller may read this room',3],
 ],'Schema describes inputs; the server enforces rules.');
 if(id==='CH03.S07'||id==='CH03.S08')return make(`Hotel records · ${bookingExample.displayLabel}`,[
  ['Integration','Hotel API / database query',0],['Fri Dec 18 · night 1','FREE',id==='CH03.S07'?4:0],['Sat Dec 19 · night 2','FREE',id==='CH03.S07'?4:0],['Sun Dec 20','CHECK-OUT · not a third night',id==='CH03.S07'?2:0],
 ],'Simulated records. Querying does not reserve the room.');
 if(chapter==='CH04'){
  if(id==='CH04.S04')return make('Assistant reply from evidence',[
   ['Result supplied by application',`${bookingExample.displayLabel} · available: true`,0],['Stay checked',stay,2],['Reply','Available at the time of the check',1],['Reservation','NOT CREATED',3],
  ],'This answer uses the tool result, not model memory.');
  if(id==='CH04.S05'||id==='CH04.S06')return make('Evidence has limits',[
   ['Checked result','available: true',id==='CH04.S05'?2:undefined],['Meaning','Free when queried',id==='CH04.S05'?2:1],['Not a reservation','A later booking can change this',id==='CH04.S05'?3:0],
  ],'Evidence improves the answer; it is not a guarantee.');
  return make('Result for request id: 2',[
   ['Tool execution','isError: false',id==='CH04.S01'?2:undefined],['structuredContent.room_number',`"${bookingExample.roomNumber}"`,id==='CH04.S01'?1:undefined],['structuredContent.available','true',id==='CH04.S01'?4:undefined],['Requested stay',stay,id==='CH04.S01'?4:undefined],
  ],'Server → Client → Application → Model.');
 }
 if(id==='CH05.S01')return make('Alternative · missing dates',[
  ['Guest question','Sometime this weekend',2],['Missing values','check_in / check_out','never confirms which nights'],['Next action','Ask the guest; no tool call yet',4],
 ],'Alternative branch, not the successful transaction.');
 if(id==='CH05.S02')return make('Alternative · invalid dates',[
  ['check_in','2026-12-20',0],['check_out','2026-12-18',0],['Server response','isError: true',2],['Room availability','UNKNOWN · no lookup result',4],
 ],'Input validation fails before querying hotel records.');
 if(id==='CH05.S03'||id==='CH05.S06')return make('Alternative · check failed',[
  ['Backend query','No usable response',id==='CH05.S03'?1:undefined],['Tool execution','isError: true',id==='CH05.S03'?2:undefined],['Room availability','UNKNOWN',id==='CH05.S03'?4:undefined],['Honest reply','Could not verify; try again later',id==='CH05.S03'?4:'I could not verify'],
 ],'A failure is neither “free” nor “booked”.');
 if(id==='CH05.S04')return make('Successful check · room booked',[
  ['Tool execution','isError: false',2],['Room availability','available: false',2],['Business meaning','Booked for a requested night',3],
 ],'A negative business answer is not an execution error.');
 if(id==='CH05.S05')return make('Booked is not unknown',[
  ['Completed check · no error','isError: false → available: false',1],['Meaning','The room is booked',1],['Failed check · execution error','isError: true → availability unknown',2],['Meaning','No usable room-status evidence',2],
 ],'Alternative outcomes: never convert unknown into false.');
 if(id==='CH06.S01')return make('One complete transaction',[
  ['1 · Discover','tools/list → definition','It learns which tool'],['2 · Call','tools/call · id: 2','requests that tool'],['3 · Result','id: 2 · isError: false','receives the result'],['Business answer',`${bookingExample.displayLabel} · available: true`,3],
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
 {eyebrow:'ALTERNATIVE A · COMPLETED CHECK',title:'BOOKED · a confirmed no',titleAt:cueFrame(timing,1),fields:[
  {name:'Tool execution',value:'isError: false',at:cueFrame(timing,1)},
  {name:'Room availability',value:'available: false',at:cueFrame(timing,1)},
  {name:'What the guest learns',value:`${bookingExample.displayLabel} is not available for this stay.`,at:cueFrame(timing,1)},
 ],note:'The tool succeeded and returned a negative answer.'},
 {eyebrow:'ALTERNATIVE B · FAILED CHECK',title:'UNKNOWN · no usable answer',titleAt:cueFrame(timing,2),fields:[
  {name:'Tool execution',value:'isError: true',at:cueFrame(timing,2)},
  {name:'Room availability',value:'UNKNOWN · no availability value',at:cueFrame(timing,2)},
  {name:'What the guest learns',value:`The application could not verify ${bookingExample.displayLabel}.`,at:cueFrame(timing,2)},
 ],note:'An execution failure does not mean the room is booked.'},
];
