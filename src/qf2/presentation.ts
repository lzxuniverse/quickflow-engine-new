import type {SoundCue} from '../style2';
import {script,timeline,cue,type Beat,type Timing} from './model';

/** Audio follows the same measured movement intervals as the existing qf2 picture. */
export const soundCuesForBeat=(beat:Beat,timing:Timing):SoundCue[]=>{
 const cues:SoundCue[]=[];
 const add=(identity:string,start:number,end:number)=>{
  if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)return;
  const finish=Math.min(end,timing.durationInFrames-12);
  if(finish<=start)return;
  cues.push({id:`${beat.id}-${identity}`,kind:'travel',frame:timing.from+start,durationSeconds:(finish-start)/30});
 };
 const send=cue(timing,'send'),arrival=cue(timing,'arrival'),move=cue(timing,'move');
 if(beat.layout==='overview'||beat.layout==='route'){
  if(beat.id==='two-messages'){add('A-in',send,arrival);add('B-in',send+20,arrival);}
  else if(beat.id==='follow-a')add('A-in',send,arrival);
  else if(beat.id==='separate-b')add('B-in',send,arrival);
  if(Number.isFinite(move))add('A-forward',move,Number.isFinite(arrival)?arrival:move+80);
 }else if(beat.layout==='context')add('A-notification',send,Number.isFinite(arrival)?arrival:send+120);
 else if(beat.layout==='sign')add('signature-trace',cue(timing,'process'),cue(timing,'process')+45);
 return cues;
};
export const qf2SoundCues=timeline.segments.flatMap(timing=>soundCuesForBeat(script.segments.find(s=>s.id===timing.id)!,timing));
