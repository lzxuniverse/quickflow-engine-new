import React from 'react';
import {CanonicalHeadline} from './canonical/CanonicalHeadline';
import {channelBranding} from './tokens';

/** Shared canonical vector wordmark; all branding consumers inherit one material. */
export const ChannelName:React.FC<{x:number;y:number;width?:number;opacity?:number}>=({x,y,width=360,opacity=1})=>(
 <g data-channel-name="canonical-vector" transform={`translate(${x} ${y})`}>
  <CanonicalHeadline text="LZX - QUICKFLOW" role="channel" x={0} y={0}
   fontSize={width} maxWidth={width} maxHeight={width*channelBranding.aspectRatio}
   maxLines={1} align="left" opacity={opacity}/>
 </g>
);
