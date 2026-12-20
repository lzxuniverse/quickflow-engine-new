import React from 'react';
import {staticFile} from 'remotion';
import {channelArtwork,channelBranding} from './tokens';

/** Exact supplied PNG; SVG viewport frames the lettering while preserving the source bytes. */
export const ChannelName:React.FC<{x:number;y:number;width?:number;opacity?:number}>=({x,y,width=360,opacity=1})=>(
 <svg data-channel-name="owner-artwork" x={x} y={y} width={width} height={width*channelBranding.aspectRatio}
  viewBox={`${channelArtwork.viewBox.x} ${channelArtwork.viewBox.y} ${channelArtwork.viewBox.width} ${channelArtwork.viewBox.height}`}
  preserveAspectRatio="xMidYMid meet" opacity={opacity} role="img" aria-label="LZX - QUICKFLOW">
  <image href={staticFile(channelArtwork.source)} width={channelArtwork.width} height={channelArtwork.height}/>
 </svg>
);
