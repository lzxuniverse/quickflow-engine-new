import type {SceneVisualSpec} from './scenes.data';
import implementationPrompts from './implementation-prompts.json';
import type {BadgeTemplate,CardTemplate,PanelTemplate,TemplateIconKind} from '../style2/templates';
export type SceneTemplates={panel:PanelTemplate;card:CardTemplate;badge:BadgeTemplate;icon:TemplateIconKind;accent:string};
/** Display-only grouping: setup, contract/exchange, then verification/delivery. Canonical copy stays intact. */
export const implementationPromptViews=implementationPrompts.variants.map(variant=>{
 const starts=[0,variant.prompt.indexOf('Expose check_availability'),variant.prompt.indexOf('Test discovery'),variant.prompt.length];
 if(starts.some((offset,index)=>index>0&&offset<=starts[index-1]))throw Error('qf3 prompt paragraph anchors must match the current copy');
 return {...variant,paragraphs:starts.slice(0,-1).map((offset,index)=>variant.prompt.slice(offset,starts[index+1]).trim()),
  highlightTerms:['check_availability','tools/list','tools/call','FREE','BOOKED','OFFLINE','available:false','isError:false','isError:true']};
});
/** Authored by teaching purpose, never randomized or changed each frame. */
export const templatesFor=(spec:SceneVisualSpec):SceneTemplates=>{
 const id=spec.sceneId,chapter=id.slice(0,4);
 if(chapter==='CH02')return {panel:id==='CH02.S01'?'icon-list':id==='CH02.S02'?'steps':'fields',card:'icon-row',badge:'bracket',icon:'tool',accent:'#3BCFFF'};
 if(chapter==='CH03'){
  const query=id==='CH03.S07'||id==='CH03.S08',payload=id==='CH03.S04'||id==='CH03.S05';
  return {panel:query?'icon-list':payload?'terminal':id==='CH03.S02'||id==='CH03.S06'?'steps':'icon-list',card:payload?'glass':'icon-row',badge:query?'signal':'tag',icon:query?'calendar':payload?'data':'shield',accent:query?'#62E3BF':'#49CCFF'};
 }
 if(chapter==='CH04')return {panel:id==='CH04.S01'||id==='CH04.S02'?'terminal':id==='CH04.S03'?'fields':'status',card:'icon-row',badge:'stack',icon:'result',accent:'#78CCE8'};
 if(chapter==='CH05')return {panel:id==='CH05.S01'?'steps':'status',card:'status',badge:'signal',icon:'question',accent:id==='CH05.S04'?'#60D6E9':'#FFAF7E'};
 if(chapter==='CH06')return {panel:id==='CH06.S01'?'steps':'icon-list',card:id==='CH06.S01'?'step':'icon-row',badge:'tab',icon:'tool',accent:'#42CFFF'};
 return {panel:'fields',card:id==='CH00.S01'?'status':'icon-row',badge:id==='CH00.S01'?'signal':'tab',icon:chapter==='CH00'?'question':'data',accent:'#69D9EE'};
};
