import {CanonicalHeadline} from './style2/canonical';
import {EngineTypography} from './style2/typography';
import React from 'react';
import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {Style2Appearance,type PreviewOptions} from './style2/appearance';
import {palette as C,typography,sceneDesign,type NodeMaterial} from './style2/tokens';
import {labLayout as L,labRoutes as R,labStateAt} from './lab-model';
import {Style2Defs,IsoNode,Connector,Packet,Port,RoutePulse,FocusSweep,OutcomeBadge,SystemBoundary} from './diagram';
export {labStateAt} from './lab-model';

const sourceMaterial:NodeMaterial={top:'#F1C8FF',front:'#A568B8',side:'#67407A',inset:'#392442',rim:'#FBEAFF',lit:'#E1BCF2'};
const routerMaterial:NodeMaterial={top:'#B9D5E5',front:'#557D99',side:'#37556E',inset:'#233E52',rim:'#EAF7FF',lit:'#C6EBFF'};
const aMaterial:NodeMaterial={top:'#8DDDF8',front:'#328ABE',side:'#215B88',inset:'#153D5D',rim:'#DEF6FF',lit:'#A2E4FF'};
const bMaterial:NodeMaterial={top:'#C5B5FF',front:'#8062C8',side:'#513A87',inset:'#362451',rim:'#E6DFFF',lit:'#CFC0FF'};
export type LabProps=PreviewOptions & {reject?:boolean};
export const Style2MotionLab:React.FC<LabProps>=({glow=false,outlines=false,grayscale=false,reject=true})=>{
  const s=labStateAt(useCurrentFrame(),reject);
  return <Style2Appearance glow={glow} outlines={outlines}><AbsoluteFill style={{background:C.bg,fontFamily:typography.family}}>
    <svg data-testid="style2-lab" data-glow={glow} data-outlines={outlines} style={{filter:grayscale?'grayscale(1)':undefined}} width="1920" height="1080" viewBox="0 0 1920 1080">
      <EngineTypography/><Style2Defs/>
      <text x="80" y="65" fill={C.cyan} fontSize="27" fontWeight="800">QUICKFLOW · Style 2 branch lab</text>
      <text x="1840" y="65" textAnchor="end" fill={C.muted} fontSize="24">{s.phase}</text>
      <CanonicalHeadline text="One platform. Two service lanes." x={80} y={96} fontSize={sceneDesign.headlineSize} fit="fixed" maxWidth={1760} maxHeight={140} treatment="flat"/>
      <text x="960" y="205" textAnchor="middle" fill={C.muted} fontSize="27">Compact context · one routing hero · explicit ports and ownership</text>
      <SystemBoundary id="platform" x={500} y={240} width={1320} height={700} label="QuickFlow platform" opacity={s.reveal}>
        <SystemBoundary id="workers" x={1110} y={290} width={660} height={610} label="Worker services" level={1}>
          <IsoNode id="lab-service-a" role="server" {...L.serviceA} treatment="compact" material={aMaterial} accent={aMaterial.lit} label="Service A" labelPosition={{x:1400,y:515}} state={s.serviceA} attention={s.serviceA.phase==='processing'?1:0.6} ports={L.serviceA.ports.map(p=>({...p,receive:p.id==='in'?s.a.receive:undefined}))}/>
          <IsoNode id="lab-service-b" role="server" {...L.serviceB} treatment="compact" material={bMaterial} accent={bMaterial.lit} label="Service B" labelPosition={{x:1400,y:835}} state={s.serviceB} attention={s.serviceB.phase==='processing'?1:0.6} ports={L.serviceB.ports.map(p=>({...p,receive:p.id==='in'?s.b.receive:undefined}))}/>
          <Port x={L.resultA.x} y={L.resultA.y} color={C.neutral} id="result-a" direction="in"/>
          <Port x={L.resultB.x} y={L.resultB.y} color={C.neutral} id="result-b" direction="in"/>
        </SystemBoundary>
        <FocusSweep x={770} y={515} opacity={s.router.focus} angle={-70+s.router.detailTravel*180} color={routerMaterial.lit} radius={190}/>
        <IsoNode id="lab-router" role="verifier" {...L.router} material={routerMaterial} accent={routerMaterial.lit} label="Router" labelPosition={{x:790,y:720}} state={s.router} attention={s.router.phase==='processing'?1:0.5} ports={L.router.ports.map(p=>({...p,receive:p.id==='in'?s.trunk.receive:undefined}))}/>
      </SystemBoundary>
      <IsoNode id="lab-source" role="client" {...L.source} treatment="compact" material={sourceMaterial} accent={sourceMaterial.lit} label="Source" labelPosition={{x:210,y:650}} opacity={s.reveal} assembly={s.reveal} state={s.source} attention={s.trunk.moving?1:0.65}/>
      <g opacity={s.pathReveal}>
        <Connector id="lab-inbound" points={R.input} reveal={s.pathReveal} quiet={!s.trunk.moving} label={{text:'Request'}}/>
        <Connector id="lab-a" points={R.a} quiet={!s.a.moving} label={{text:'Dispatch A',segment:2,side:'below'}}/>
        <Connector id="lab-b" points={R.b} quiet={!s.b.moving} blocked={s.serviceB.phase==='rejected'} label={{text:'Dispatch B',segment:2}}/>
        <Connector id="lab-a-out" points={R.aOut} quiet activeProgress={s.a.trace} activeOutcome="verified" label={{text:'Result'}}/>
        <Connector id="lab-b-out" points={R.bOut} quiet activeProgress={s.b.trace} activeOutcome="verified" label={{text:'Result'}}/>
      </g>
      <RoutePulse id="R" points={R.trunk} progress={s.trunk.progress} moving={s.trunk.moving} outcome="pending"/>
      <RoutePulse id="R1" points={s.a.route} progress={s.a.progress} moving={s.a.moving} outcome={s.a.outcome}/>
      <RoutePulse id="R2" points={s.b.route} progress={s.b.progress} moving={s.b.moving} outcome={s.b.outcome}/>
      {s.trunk.visible && <Packet id="R" {...s.trunk.point} outcome="pending" origin="Source"/>}
      {s.a.visible && <Packet id="R1" {...s.a.point} outcome={s.a.outcome} origin="Router"/>}
      {s.b.visible && <Packet id="R2" {...s.b.point} outcome={s.b.outcome} origin="Router"/>}
      {s.a.outcome!=='pending' && <OutcomeBadge id="lab-a-result" x={1650} y={450} outcome={s.a.outcome} label="Completed"/>}
      {s.b.outcome!=='pending' && <OutcomeBadge id="lab-b-result" x={reject?1160:1650} y={reject?800:770} outcome={s.b.outcome} label={reject?'Rejected':'Completed'}/>}
      <text x="960" y="1015" textAnchor="middle" fill={C.muted} fontSize="25">Illustrative branching workflow · identity, activity and outcomes remain separate</text>
    </svg>
  </AbsoluteFill></Style2Appearance>;
};
