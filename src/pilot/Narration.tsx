import React from 'react';
import {Audio,Sequence,staticFile} from 'remotion';
import narration from './narration.generated.json';
import {audioConfig} from '../audio/config';

export const PilotNarration:React.FC=()=>{
  if(narration.voice!==audioConfig.englishVoice) throw new Error('Narration voice differs from the fixed English narrator. Regenerate the assets; never substitute a voice.');
  return <>{narration.segments.map(segment=><Sequence key={segment.id} from={segment.startFrame} durationInFrames={segment.windowFrames} name={`Narration · ${segment.id}`} layout="none">
    <Audio src={staticFile(segment.asset)} volume={1}/>
  </Sequence>)}</>;
};
