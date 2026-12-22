import React from 'react';
import {ThumbnailCanvas,ThumbnailArrow,IsoNode,DiagramActorColors,platformSideAnchor,attachedElbowRoute} from '../style2';

export type Qf3ThumbnailProps={headline:string};
export const qf3ThumbnailDefaults:Qf3ThumbnailProps={headline:'MCP CONNECTS AI TO TOOLS'};

/** Topic adapter: application -> MCP tool runtime -> hotel records, never a direct model/database link. */
export const thumbnailActors=[
 {id:'thumbnail-app',actor:'client',x:140,y:600,width:300,height:270},
 {id:'thumbnail-tool',actor:'mcp-server',x:790,y:560,width:320,height:310},
 {id:'thumbnail-hotel',actor:'booking-system',x:1460,y:590,width:300,height:280},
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
