import React from 'react';
import {Audio,Sequence,staticFile} from 'remotion';
import transitionConfig from '../../config/transitions.json';

/** Source SFX only, supplied by the owner-approved shared audio configuration. */
export const TransitionSound:React.FC<{boundaries:readonly {frame:number;chapter:boolean}[]}>=({boundaries})=>{
  const sound=transitionConfig;
  if(!sound.enabled)return null;
  return <>{boundaries.map(b=><Sequence key={b.frame} from={b.frame-sound.leadFrames} durationInFrames={sound.durationFrames} layout="none" name="Mechanical scene transition">
    <Audio src={staticFile(sound.asset)} volume={b.chapter?sound.chapterVolume:sound.volume}/>
  </Sequence>)}</>;
};
