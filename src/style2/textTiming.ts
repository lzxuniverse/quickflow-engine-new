import {reveal} from './motion';

/** Whole semantic units only: no character slicing, layout motion or playback state. */
export const textRevealDesign={titleFrames:12,ideaFrames:14} as const;
export type CardTextTiming=Readonly<{frame:number;titleAt:number;bodyAt:number}>;
/** One title + one complete idea share the later safe cue, including legacy two-anchor callers. */
export const singleIdeaTiming=<T extends {titleAt:number;bodyAt:number}>(timing:T):T=>{
 const at=Math.max(timing.titleAt,timing.bodyAt);
 return {...timing,titleAt:at,bodyAt:at};
};
export const cardTextOpacityAt=(timing?:CardTextTiming)=>timing?{
 title:reveal(timing.frame,timing.titleAt,textRevealDesign.titleFrames),
 body:reveal(timing.frame,timing.bodyAt,textRevealDesign.ideaFrames),
}:{title:1,body:1};

/** Authored order need not match narration order; the latest introduced idea wins. */
export const narratedItemAt=<T extends {titleAt:number}>(items:readonly T[],frame:number)=>
 items.reduce<T|undefined>((current,item)=>item.titleAt<=frame&&(!current||item.titleAt>=current.titleAt)?item:current,undefined);

export type MeasuredWord=Readonly<{text:string;startSeconds:number;endSeconds:number}>;
const tokens=(text:string)=>(text.normalize('NFKC').replace(/[‘’]/g,"'").toLowerCase().match(/[\p{L}\p{N}]+(?:'[\p{L}\p{N}]+)*/gu)??[]);
/** Resolve an idea from existing measured word boundaries; never estimate speech timing. */
export const spokenCueFrame=(words:readonly MeasuredWord[],phrase:string,{fps=30,offsetFrames=0,occurrence=1}:{fps?:number;offsetFrames?:number;occurrence?:number}={})=>{
 const wanted=tokens(phrase),spoken=words.flatMap(word=>tokens(word.text).map(token=>({token,word})));
 if(!wanted.length||fps<=0||!Number.isFinite(fps)||!Number.isFinite(offsetFrames)||!Number.isInteger(occurrence)||occurrence<1)throw Error('Invalid spoken text cue');
 let seen=0;
 for(let i=0;i<=spoken.length-wanted.length;i++)if(wanted.every((token,j)=>spoken[i+j].token===token)){
  if(++seen===occurrence){
   const seconds=spoken[i].word.startSeconds;
   if(!Number.isFinite(seconds)||seconds<0)throw Error('Invalid measured word timing');
   return offsetFrames+Math.floor(seconds*fps+.5);
  }
 }
 throw Error(`Spoken text cue not found: ${phrase} (occurrence ${occurrence})`);
};
