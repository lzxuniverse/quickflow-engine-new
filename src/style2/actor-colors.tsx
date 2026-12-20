import React,{createContext,useContext,useMemo} from 'react';
import {resolveActorAccent,type FunctionalActor} from './actors';
import {actorIdentityPalette as palette,type ActorCategory} from './tokens';

export type DiagramActor=Readonly<{id:string;actor?:FunctionalActor;category?:ActorCategory}>;
const rolePreferences:Partial<Record<FunctionalActor,string>>={
 'mcp-server':palette.orange,'booking-system':palette.green,'cache':palette.neonGreen,
};
/** Allocate against the complete stable roster, not the changing visible subset. */
export const assignActorColors=(actors:readonly DiagramActor[]):ReadonlyMap<string,string>=>{
 const colors=new Map<string,string>(),used=new Set<string>();
 const available=Object.values(palette);
 if(actors.length>available.length)throw Error('Distinct actor palette exhausted: extend the central palette or split the diagram');
 const roster=[...actors].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 if(roster.some((actor,i)=>!actor.id.trim()||(i>0&&actor.id===roster[i-1].id)))throw Error('Diagram actors need unique nonempty stable IDs');
 for(const actor of roster){
  const preferred=(actor.actor&&rolePreferences[actor.actor])||resolveActorAccent({actor:actor.actor,category:actor.category});
  if(available.some(color=>color===preferred)&&!used.has(preferred)){colors.set(actor.id,preferred);used.add(preferred);}
 }
 for(const actor of roster)if(!colors.has(actor.id)){
  const color=available.find(color=>!used.has(color))!;
  colors.set(actor.id,color);used.add(color);
 }
 return colors;
};
const ColorContext=createContext<ReadonlyMap<string,string>|undefined>(undefined);
export const DiagramActorColors:React.FC<{actors?:readonly DiagramActor[];children:React.ReactNode}>=({actors,children})=>{
 const inherited=useContext(ColorContext);
 const colors=useMemo(()=>actors?assignActorColors(actors):inherited,[actors,inherited]);
 return <ColorContext.Provider value={colors}>{children}</ColorContext.Provider>;
};
export const useDiagramActorAccent=(id:string)=>{
 const colors=useContext(ColorContext);
 if(colors&&!colors.has(id))throw Error(`Actor ${id} is missing from the diagram color roster`);
 return colors?.get(id);
};
