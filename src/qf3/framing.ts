import type {ActorId,SceneVisualSpec} from './scenes.data';
import {diagramForScene} from './model';
import {unionBounds,nodeArtworkBounds,nodeLabelAnchor,textBounds,fitBoundary} from '../style2/layout';
import {edgeLabelPoint} from '../style2/routing';

export const endpoints={userToHost:['user','model'],hostToUser:['model','user'],modelToClient:['model','client'],clientToModel:['client','model'],clientToServer:['client','server'],serverToClient:['server','client'],serverToBooking:['server','booking'],bookingToServer:['booking','server']} as const;
/** Episode framing data is shared by old/new camera poses, never inferred from DOM state. */
export const framingFor=(spec:SceneVisualSpec,diagram:ReturnType<typeof diagramForScene>)=>{
 const {nodes,routes}=diagram,visibleActors=new Set<ActorId>(spec.activeActors);
 if(visibleActors.has('host')){visibleActors.add('model');visibleActors.add('client');}
 if(spec.showMcpLabel){visibleActors.add('client');visibleActors.add('server');}
 if(spec.showBackendLink){visibleActors.add('server');visibleActors.add('booking');}
 for(const packet of [spec.packet,spec.secondaryPacket])if(packet)for(const actor of endpoints[packet.route])visibleActors.add(actor);
 const names={user:'Guest',model:'AI Model',client:'MCP Client',server:'MCP Server',booking:spec.backendLabel??'Booking System'};
 const labelPositions=Object.fromEntries(Object.entries(nodes).map(([key,node])=>[key,nodeLabelAnchor(node)])) as Record<keyof typeof nodes,{x:number;y:number}>;
 const actorBounds=(key:keyof typeof nodes)=>unionBounds([nodeArtworkBounds(nodes[key]),textBounds(names[key],labelPositions[key],30)]);
 const hostActors=(['model','client'] as const).filter(key=>visibleActors.has(key));
 const hostBoundary=hostActors.length?fitBoundary(hostActors.map(actorBounds),40,spec.permissionGate&&spec.permissionGate!=='none'?108:60):{x:0,y:0,width:0,height:0};
 const statusAnchor={x:nodes.booking.x+nodes.booking.width/2,y:nodes.booking.y-28};
 const mcpAnchor=edgeLabelPoint(routes.clientToServer,{text:'MCP',offset:56});
 const unknown=[routes.modelToBookingUnknown[0],routes.modelToBookingUnknown[3]];
 const unknownCenter={x:(unknown[0].x+unknown[1].x)/2,y:(unknown[0].y+unknown[1].y)/2};
 const bounds=Object.keys(nodes).filter(key=>visibleActors.has(key as ActorId)).map(key=>actorBounds(key as keyof typeof nodes));
 if(hostActors.length)bounds.push(hostBoundary);
 if(spec.bookingStatus&&visibleActors.has('booking')){const width=Math.max(400,textBounds(spec.bookingStatus,{x:0,y:0},24).width+80);bounds.push({x:statusAnchor.x-width/2,y:statusAnchor.y-60,width,height:110});}
 if(spec.showMcpLabel)bounds.push({x:Math.min(nodes.client.x+nodes.client.width,nodes.server.x)-65,y:mcpAnchor.y-28,width:Math.abs(nodes.server.x-nodes.client.x-nodes.client.width)+130,height:110});
 if(spec.dashedUnknownLink)bounds.push({x:unknownCenter.x-210,y:unknownCenter.y-60,width:420,height:70});
 return {visibleActors,labelPositions,hostActors,hostBoundary,statusAnchor,mcpAnchor,unknown,unknownCenter,cameraBounds:unionBounds(bounds)};
};
