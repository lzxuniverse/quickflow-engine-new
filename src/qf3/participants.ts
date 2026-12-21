import {resolveSceneParticipants} from '../style2/participation';
import type {ActorId,SceneVisualSpec} from './scenes.data';
import {workflowPlans,sceneMotionContracts,routeActors,workflowActors} from './recap-plan';

/** activeActors is the authored story scope, not a request to light up every listed node. */
export const visibleActorsForScene=(spec:SceneVisualSpec)=>{
 const recap=workflowPlans[spec.sceneId];
 if(!sceneMotionContracts[spec.sceneId])throw Error(`Missing scene motion contract: ${spec.sceneId}`);
 if(spec.workflowSummary&&!recap)throw Error(`Missing full-workflow recap plan: ${spec.sceneId}`);
 const flows=[...[spec.packet,spec.secondaryPacket].flatMap(packet=>packet?[routeActors[packet.route]]:[]),...(recap??[]).map(step=>routeActors[step.route])];
 return resolveSceneParticipants<ActorId>(spec.activeActors,{flows,groups:[{owner:'host',members:['model','client']}],summary:spec.workflowSummary?{workflow:workflowActors,beats:recap!}:undefined});
};
