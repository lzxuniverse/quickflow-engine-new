import React from 'react';
import {ThumbnailCanvas,ThumbnailArrow,IsoNode,DiagramActorColors,platformSideAnchor,attachedElbowRoute} from '../style2';

export type Qf3ThumbnailProps={headline:string};
export const qf3ThumbnailDefaults:Qf3ThumbnailProps={headline:'HOW MCP ACTUALLY WORKS'};

/** Topic adapter: application -> MCP tool runtime -> hotel records, never a direct model/database link. */
export const thumbnailActors=[
 {id:'thumbnail-app',actor:'client',x:105,y:590,width:410,height:330},
 {id:'thumbnail-tool',actor:'mcp-server',x:660,y:440,width:550,height:450},
 {id:'thumbnail-hotel',actor:'booking-system',x:1430,y:430,width:360,height:360},
] as const;
const nodes=thumbnailActors.map(actor=>({...actor,ports:([
 {id:'request-in',side:'left',direction:'in',lane:-18},
 {id:'request-out',side:'right',direction:'out',lane:-18},
 {id:'result-in',side:'right',direction:'in',lane:18},
 {id:'result-out',side:'left',direction:'out',lane:18},
] as const).map(port=>{const anchor=platformSideAnchor(actor.width,actor.height,port.side);return {...port,...anchor,y:anchor.y+port.lane};})}));
export const thumbnailRoutes=nodes.slice(0,-1).flatMap((source,index)=>{
 const destination=nodes[index+1];
 return [
  {id:`request-${index}`,kind:'request' as const,points:attachedElbowRoute({node:source,port:'request-out'},{node:destination,port:'request-in'})},
  {id:`result-${index}`,kind:'result' as const,points:attachedElbowRoute({node:destination,port:'result-out'},{node:source,port:'result-in'})},
 ];
});

export const Qf3Thumbnail:React.FC<Qf3ThumbnailProps>=({headline})=><ThumbnailCanvas headline={headline}>
 <DiagramActorColors actors={thumbnailActors}>
  {thumbnailRoutes.map(route=><ThumbnailArrow key={route.id} points={route.points} kind={route.kind}/>)}
  {nodes.map(node=><IsoNode key={node.id} {...node} actorKey={node.actor} role={node.actor==='client'?'client':'server'}
   label="" treatment={node.actor==='mcp-server'?'hero':'compact'} attention={1} activeSince={0} showPorts={false}/>)}
 </DiagramActorColors>
</ThumbnailCanvas>;
