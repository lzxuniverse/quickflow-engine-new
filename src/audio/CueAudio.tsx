import React,{useMemo} from 'react';
import {Audio,Sequence,staticFile} from 'remotion';
import {resolveCueSounds,type SoundCue,type SpeechGap} from './cue-plan';
/** Source sound design follows explicit scene cues; no wall-clock triggers or media export. */
const CueAudioView:React.FC<{cues:readonly SoundCue[];speechGaps?:readonly SpeechGap[];fps?:number;enabled?:boolean}>=({cues,speechGaps,fps=30,enabled=true})=>{const sounds=useMemo(()=>resolveCueSounds(cues,speechGaps,fps),[cues,speechGaps,fps]);return enabled?<>{sounds.map(c=><Sequence key={c.id} from={c.from} durationInFrames={c.durationFrames} layout="none" name={`SFX ${c.kind} ${c.id}`}>
 <Audio data-quickflow-sfx={c.kind} data-sfx-cue={c.id} src={staticFile(c.asset)} loop={false} trimBefore={c.trimBefore} playbackRate={c.playbackRate} volume={f=>{const fade=Math.max(1,Math.round(.04*fps));return c.volume*Math.max(0,Math.min(1,f/fade,(c.durationFrames-f)/fade));}}/>
</Sequence>)}</>:null;};

export const CueAudio=React.memo(CueAudioView);
