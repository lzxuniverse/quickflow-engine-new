import React from 'react';
import {IsoNode,SystemBoundary,type NodePort} from '../diagram';
import {palette as C,type NodeMaterial} from '../style2/tokens';
import {activityAt,type ActivityVisual,type ReceiveCue} from '../style2/activity';
import {fitBoundary,labeledNodeBounds} from '../style2/layout';
import {overview,type GatePlacement} from './model';
import {webhookMaterials as M} from '../webhook/materials';
import {VerifierFace} from '../webhook/VerifierFace';

export const unverifiedMaterial:NodeMaterial={top:'#AABDD5',front:'#60728B',side:'#3F506A',inset:'#26354C',rim:'#D3E1EF',lit:'#C6D8EA'};
export const OverviewNodes:React.FC<{gate?:GatePlacement;gateState:ActivityVisual;pmsState?:ActivityVisual;aReceive?:ReceiveCue;bReceive?:ReceiveCue;pmsReceive?:ReceiveCue;surroundings?:number;attention?:number;outcomes?:boolean;decisions?:boolean}>=({gate=overview.gate,gateState,pmsState=activityAt(0,{}),aReceive,bReceive,pmsReceive,surroundings=1,attention=0.5,outcomes=false,decisions=outcomes})=>{
  // Compact base spans x-16 .. x+width+49; exclude the asymmetric cast shadow from title centering.
  const pmsLabelOffset={x:-16.5,y:0};
  const group=fitBoundary([labeledNodeBounds(gate,'Signature verifier'),labeledNodeBounds(overview.pms,'Booking validation',undefined,pmsLabelOffset)]);
  return <>
    <g opacity={surroundings}>
      <SystemBoundary id="pilot-hotel" {...group} label="Hotel system · PMS"/>
      <IsoNode id="pilot-ota" role="client" {...overview.ota} label="Travel agency · OTA" accent={C.cyan} material={M.client} attention={0.65}/>
      <IsoNode id="pilot-source" role="client" {...overview.source} label="Unverified source" accent={C.neutral} material={unverifiedMaterial} attention={0.65}/>
      <IsoNode id="pilot-pms" role="server" {...overview.pms} label="Booking validation" labelOffset={pmsLabelOffset} accent={M.server.lit} material={M.server} state={pmsState} attention={0.65} ports={overview.pms.ports.map(p=>({...p,receive:pmsReceive}))}/>
    </g>
    <IsoNode id="pilot-gate" role="verifier" {...gate} label="Signature verifier" accent={C.amber} material={M.verifier} state={gateState} attention={attention}
      ports={gate.ports.map<NodePort>(p=>({...p,receive:p.id==='a-in'?aReceive:p.id==='b-in'?bReceive:undefined,outcome:p.id==='b-in'&&outcomes?'rejected':'pending',stopSymbol:!outcomes}))}>
      <VerifierFace width={gate.width} a={decisions?'verified':'pending'} b={decisions?'rejected':'pending'}/>
    </IsoNode>
  </>;
};
