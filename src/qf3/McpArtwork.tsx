/** Compatibility exports; functional geometry is owned by the engine. */
import React from 'react';
import {SemanticActorArtwork} from '../style2/ActorArtwork';
export {AiModelArtwork,McpClientArtwork,McpServerArtwork} from '../style2/actorAssemblies';
export const GuestArtwork=React.memo(({w,h}:{w?:number;h?:number})=><SemanticActorArtwork actor="guest" w={w} h={h}/>);
export const BookingSystemArtwork=React.memo(({variant='hotel',w,h}:{variant?:'hotel'|'calendar'|'database'|'codebase';w?:number;h?:number})=><SemanticActorArtwork actor={variant==='hotel'?'booking-system':variant} w={w} h={h}/>);
