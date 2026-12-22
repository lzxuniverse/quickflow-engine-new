import {visualAnchorHeaderMetrics,visualAnchorOwnerBounds,resolveVisualAnchors,actorReferenceContext} from '../style2/visualAnchors';
import type {ActorId,SceneVisualSpec} from './scenes.data';
import type {diagramForScene} from './model';
import {visibleActorsForScene} from './participants';
import {fitDiagramView,reserveDiagramBounds,unionBounds,nodeArtworkBounds,nodeLabelAnchor,textBounds,fitBoundary,type Bounds} from '../style2/layout';
import {edgeLabelPoint} from '../style2/routing';

export const endpoints={userToHost:['user','model'],hostToUser:['model','user'],modelToClient:['model','client'],clientToModel:['client','model'],clientToServer:['client','server'],serverToClient:['server','client'],serverToBooking:['server','booking'],bookingToServer:['booking','server']} as const;
/** Episode framing data is shared by old/new camera poses, never inferred from DOM state. */
const frameDiagram=(spec:SceneVisualSpec,diagram:Pick<ReturnType<typeof diagramForScene>,'nodes'|'routes'>,cameraReference?:Bounds)=>{
 const {nodes,routes}=diagram,visibleActors=visibleActorsForScene(spec);
 const names={user:'Guest',model:'AI Model',client:'MCP Client',server:'MCP Server',booking:spec.backendLabel??'Booking System'};
 const labelPositions=Object.fromEntries(Object.entries(nodes).map(([key,node])=>[key,nodeLabelAnchor(node)])) as Record<keyof typeof nodes,{x:number;y:number}>;
 const actorBounds=(key:keyof typeof nodes)=>unionBounds([nodeArtworkBounds(nodes[key]),textBounds(names[key],labelPositions[key],30)]);
 const hostActors=(['model','client'] as const).filter(key=>visibleActors.has(key));
 let hostContents:Bounds[]=[],hostTitleBand=80;
 let hostBoundary=hostActors.length?fitBoundary(hostActors.map(actorBounds),40,spec.permissionGate&&spec.permissionGate!=='none'?108:80):{x:0,y:0,width:0,height:0};
 const statusAnchor={x:nodes.booking.x+nodes.booking.width/2,y:nodes.booking.y-28};
 const mcpAnchor=edgeLabelPoint(routes.clientToServer,{text:'MCP',offset:56});
 const unknown=[routes.modelToBookingUnknown[0],routes.modelToBookingUnknown[3]];
 const unknownCenter={x:(unknown[0].x+unknown[1].x)/2,y:(unknown[0].y+unknown[1].y)/2};
 const bounds=Object.keys(nodes).filter(key=>visibleActors.has(key as ActorId)).map(key=>actorBounds(key as keyof typeof nodes));
 if(hostActors.length)bounds.push(hostBoundary);
 if(spec.bookingStatus&&visibleActors.has('booking')){const width=Math.max(400,textBounds(spec.bookingStatus,{x:0,y:0},24).width+80);bounds.push({x:statusAnchor.x-width/2,y:statusAnchor.y-60,width,height:110});}
 if(spec.showMcpLabel&&visibleActors.has('client')&&visibleActors.has('server'))bounds.push({x:Math.min(nodes.client.x+nodes.client.width,nodes.server.x)-65,y:mcpAnchor.y-28,width:Math.abs(nodes.server.x-nodes.client.x-nodes.client.width)+130,height:110});
 if(spec.dashedUnknownLink)bounds.push({x:unknownCenter.x-210,y:unknownCenter.y-60,width:420,height:70});
 // Resolve camera-dependent row dimensions before finalizing the enclosing boundary.
 if(hostActors.length){
  const hostIndex=bounds.indexOf(hostBoundary);
  for(let pass=0;pass<4;pass++){
   const scale=fitDiagramView(reserveDiagramBounds(unionBounds(bounds),cameraReference),{x:80,y:300,width:1760,height:470},1.65).scale;
   hostContents=hostActors.map(key=>{
    const role=key==='model'?'ai-model':'mcp-client';
    const resolved=resolveVisualAnchors(role,actorReferenceContext(0,Infinity));
    return visualAnchorOwnerBounds(actorBounds(key),labelPositions[key],resolved.roleSymbol?1:resolved.logos.length,scale);
   });
   const {titleBand}=visualAnchorHeaderMetrics(scale,Boolean(spec.permissionGate&&spec.permissionGate!=='none'));
   hostTitleBand=titleBand;
   hostBoundary=fitBoundary(hostContents,40,hostTitleBand);
   bounds[hostIndex]=hostBoundary;
  }
 }
 const anchorObstacles=[...bounds];
 // Camera reservation is not a collision obstacle for that actor's own reference row.
 // A focused single actor still needs room for its attached real-world reference row.
 const domainActors=Object.keys(nodes).filter(key=>visibleActors.has(key as ActorId)) as (keyof typeof nodes)[];
 if(!hostActors.length&&domainActors.length===1){
  const key=domainActors[0],roles={user:'guest',model:'ai-model',client:'mcp-client',server:'mcp-server',booking:'booking-system'};
  const resolved=resolveVisualAnchors(roles[key],actorReferenceContext(0,Infinity));
  for(let pass=0;pass<4;pass++){
   const scale=fitDiagramView(reserveDiagramBounds(unionBounds(bounds),cameraReference),{x:80,y:300,width:1760,height:470},1.65).scale;
   bounds[0]=visualAnchorOwnerBounds(actorBounds(key),labelPositions[key],resolved.roleSymbol?1:resolved.logos.length,scale);
  }
 }
 const anchorRoutes=[
  ...(visibleActors.has('user')&&visibleActors.has('model')?[routes.userToHost]:[]),
  ...(visibleActors.has('model')&&visibleActors.has('client')?[routes.modelToClient]:[]),
  ...(visibleActors.has('client')&&visibleActors.has('server')?[routes.clientToServer]:[]),
  ...(spec.showBackendLink&&visibleActors.has('server')&&visibleActors.has('booking')?[routes.serverToBooking]:[]),
  ...(spec.dashedUnknownLink?[unknown]:[]),
 ];
 return {visibleActors,labelPositions,hostActors,hostBoundary,hostContents,hostTitleBand,statusAnchor,mcpAnchor,unknown,unknownCenter,anchorRoutes,anchorObstacles,cameraBounds:reserveDiagramBounds(unionBounds(bounds),cameraReference)};
};

export const framingFor=(spec:SceneVisualSpec,diagram:ReturnType<typeof diagramForScene>)=>{
 const reference=diagram.cameraReference?frameDiagram(spec,diagram.cameraReference).cameraBounds:undefined;
 return frameDiagram(spec,diagram,reference);
};
