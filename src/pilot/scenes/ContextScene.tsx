import React from 'react';
import {SceneCanvas} from '../../style2/scene';
import type {PreviewOptions} from '../../style2/appearance';
import {IsoNode,IsoBlock,Connector,Packet,RoutePulse} from '../../diagram';
import {palette as C,type NodeMaterial} from '../../style2/tokens';
import {reveal} from '../../style2/motion';
import {offsetPoint,sceneRegions} from '../../style2/layout';
import {contextNodes as N,contextRoute,contextTrack,contextState,spokenCues} from '../model';
import {webhookMaterials as M} from '../../webhook/materials';
import {contextCopy} from './context.config';

const eventMaterial:NodeMaterial={top:'#E8F7FF',front:'#BBDFEE',side:'#76A8C1',rim:'#FFFFFF',inset:'#1D2636',lit:'#EAF8FF'};
export const ContextScene:React.FC<PreviewOptions & {frame:number}>=({frame,...appearance})=>{
  const s=contextState(frame),open=reveal(frame,150,18)*(1-reveal(frame,270,18));
  const card=offsetPoint(s.point,{x:-190,y:-245}),scale=0.1+0.9*open;
  return <SceneCanvas {...appearance} id="pilot-diagram" frame={frame} scene="01 / Context" regions={sceneRegions(240,850)} {...contextCopy}>
    <g data-region="diagram">
      <IsoNode id="pilot-ota" role="client" {...N.ota} label="Online travel agency" accent={C.cyan} material={M.client} opacity={reveal(frame,0,24)} activity={{sendSweep:reveal(frame,spokenCues.context.send-18,18),sendIntensity:reveal(frame,spokenCues.context.send-18,4)*(1-reveal(frame,spokenCues.context.send-4,4))}}/>
      <IsoNode id="pilot-pms" role="server" {...N.pms} label="Hotel system" accent={M.server.lit} material={M.server} opacity={reveal(frame,24,24)} attention={0.65}/>
      <path d={`M${s.point.x} ${s.point.y-24} V${card.y+132}`} stroke={C.cyan} strokeWidth="2" opacity={open*0.65}/>
      <g data-artwork-label="booking-event" data-anchor-x={s.point.x} data-anchor-y={s.point.y} opacity={open} transform={`translate(${s.point.x} ${s.point.y}) scale(${scale}) translate(${-s.point.x} ${-s.point.y})`}>
        <IsoBlock {...card} width={380} height={132} depth={0.4} cast={false} accent={C.cyan} material={eventMaterial}/>
        <text x={card.x+190} y={card.y+54} textAnchor="middle" fill={C.bg} fontSize="32" fontWeight="800">Booking notification</text>
        <text x={card.x+190} y={card.y+101} textAnchor="middle" fill={C.bg} fontSize="28">Fictional event A</text>
      </g>
      <Connector id="pilot-context-route" points={contextRoute} reveal={reveal(frame,48,24)} quiet/>
      <RoutePulse id="A" points={contextTrack} progress={s.progress} moving={s.moving} outcome="pending"/>
      {frame>=spokenCues.context.send&&<Packet id="A" {...s.point} origin="Travel agency" outcome="pending"/>}
    </g>
  </SceneCanvas>;
};
