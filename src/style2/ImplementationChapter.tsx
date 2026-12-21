import React from 'react';
import policy from '../../config/implementation.json';
import {SceneCanvas} from './scene';
import {CompletePrompt,ChapterProgress,type PromptVariant} from './presentation';
import type {ChapterNavigation} from './navigation';

export const implementationPolicy=Object.freeze(policy);
export const assertImplementationPrompts=(variants:readonly PromptVariant[])=>{
 if(variants.length!==policy.variantCount||new Set(variants.map(v=>v.language.trim().toLowerCase())).size!==policy.variantCount)throw Error('Build It With AI requires exactly three distinct language prompts');
 for(const variant of variants)if(!variant.language.trim()||!variant.prompt.trim()||/\[(?:insert|todo|desired outcome)|\bTODO\b/i.test(variant.prompt))throw Error('Implementation prompts must be complete and standalone');
};

/** One mandatory application chapter; each measured language page shows its full prompt once. */
export const ImplementationChapter:React.FC<{id:string;frame:number;fps:number;from:number;variants:readonly PromptVariant[];activeIndex:number;navigation:ChapterNavigation}>=({id,frame,fps,from,variants,activeIndex,navigation})=>{
 assertImplementationPrompts(variants);
 if(!Number.isInteger(activeIndex)||activeIndex<0||activeIndex>=variants.length)throw Error('Invalid implementation language page');
 return <SceneCanvas id={id} frame={frame} fps={fps} entranceAt={from} headingAt={from} kind="evidence" scene={policy.chapterId} heading={policy.chapterTitle} navigation={navigation}>
  <g data-implementation-chapter="true" data-implementation-page={activeIndex+1}>
   <CompletePrompt variants={variants} activeIndex={activeIndex}/>
  </g>
  <ChapterProgress frame={frame} duration={navigation.chapters.at(-1)!.to} chapters={navigation.chapters} navigation={navigation}/>
 </SceneCanvas>;
};
