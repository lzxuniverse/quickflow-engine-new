import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {PreviewOptions} from '../style2/appearance';
import {pilotSceneAt} from './config';
import {ContextScene} from './scenes/ContextScene';
import {IncomingRoutesScene} from './scenes/IncomingRoutesScene';
import {SignatureScene} from './scenes/SignatureScene';
import {OutcomesScene} from './scenes/OutcomesScene';
import {PilotNarration} from './Narration';

export const WorkflowPilot:React.FC<PreviewOptions>=(appearance)=>{
  const frame=useCurrentFrame(),shot=pilotSceneAt(frame),local=frame-shot.from;
  const scenes={context:ContextScene,routes:IncomingRoutesScene,signature:SignatureScene,outcomes:OutcomesScene};
  const Scene=scenes[shot.id];
  return <><Scene {...appearance} frame={local}/><PilotNarration/></>;
};
