import settings from '../../config/audio.json';
import closingPolicy from '../../config/closing.json';

/** One fixed narrator for every English QuickFlow video. No implicit fallback. */
export const audioConfig=settings;

/** Shared closing components own their audio; a global narration track must not mount it again. */
export const timelineOwnsNarration=(kind:string)=>!closingPolicy.segmentKinds.includes(kind);
