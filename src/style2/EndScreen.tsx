import React from 'react';
import {AbsoluteFill} from 'remotion';
import closingPolicy from '../../config/closing.json';
import {palette} from './tokens';
import {ChannelName} from './ChannelName';
import {EngineTypography} from './typography';
import {ReadableHeadline} from './ReadableHeadline';

export const resolveEndScreenMessage=(episodeId?:string,message?:string)=>{
 const overrides:Readonly<Record<string,string>>=closingPolicy.endScreen.episodeMessages;
 return message??(episodeId?overrides[episodeId]:undefined)??closingPolicy.endScreen.message;
};

/** Clean terminal background; clickable elements are configured in YouTube Studio. */
export const EndScreen:React.FC<{episodeId?:string;message?:string;testId?:string}>=({episodeId,message,testId='end-screen'})=>(
 <AbsoluteFill style={{background:palette.bg}}>
  <svg data-testid={testId} data-end-screen="shared" viewBox="0 0 1920 1080" width="1920" height="1080">
   <EngineTypography/>
   <g data-region="brand"><ChannelName variant="underlined" x={64} y={20} width={360}/></g>
   <ReadableHeadline text={resolveEndScreenMessage(episodeId,message)} x={80} y={99}
    fontSize={54} fit="fixed" maxWidth={1760} maxHeight={140} maxLines={2}/>
  </svg>
 </AbsoluteFill>
);
