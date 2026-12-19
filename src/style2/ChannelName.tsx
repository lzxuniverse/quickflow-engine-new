import React from 'react';
import {staticFile} from 'remotion';

/** Owner-supplied channel artwork; crop only the transparent canvas, never redraw the letters. */
export const ChannelName:React.FC<{x:number;y:number;width?:number;opacity?:number}>=({x,y,width=360,opacity=1})=>(
 <svg data-channel-name="owner-artwork" x={x} y={y} width={width} height={width*211/2092} opacity={opacity<1?opacity:undefined}
   viewBox="49 249 2092 211" preserveAspectRatio="xMidYMid meet" role="img" aria-label="LZX - QUICKFLOW">
  <image href={staticFile('images/channel-name.png')} width="2172" height="724"/>
 </svg>
);
