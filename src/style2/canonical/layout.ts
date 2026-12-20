import {canonicalGlyphs,normalizeCanonicalText,requireCanonicalGlyph} from './glyphs';
import {canonicalHeadlineStyle as style} from './tokens';
export type CanonicalAlign='left'|'center'|'right';
export type CanonicalLayoutOptions={text?:string;lines?:readonly string[];fontSize?:number;maxWidth?:number;maxHeight?:number;maxLines?:1|2;align?:CanonicalAlign;fit?:'shrink'|'fixed'};
import {layoutText,TOKENS} from './typography.mjs';
export const measureCanonicalLine=(input:string)=>{
 const text=normalizeCanonicalText(input).replace(/\s+/g,' ');
 for(const char of text)requireCanonicalGlyph(char);
 const shaped=layoutText(text),line=shaped.lines[0];
 return {text,width:line.width*10,yMax:shaped.height*10,glyphs:line.glyphs.map(g=>({char:g.char,x:g.x*10}))};
};
export const layoutCanonicalHeadline=(options:CanonicalLayoutOptions)=>{
 const {fontSize=120,maxWidth=1700,maxHeight=fontSize*3.1,maxLines=2,align='center',fit='shrink'}=options;
 for(const [name,value]of Object.entries({fontSize,maxWidth,maxHeight}))if(!Number.isFinite(value)||value<=0)throw Error(`CanonicalHeadline ${name} must be a positive finite number`);
 if(options.text!==undefined&&options.lines!==undefined)throw Error('Provide CanonicalHeadline text OR lines, not both');
 if(maxLines!==1&&maxLines!==2)throw Error('CanonicalHeadline maxLines must be 1 or 2');
 if(!['shrink','fixed'].includes(fit))throw Error('Invalid CanonicalHeadline fit mode');
 if(!['left','center','right'].includes(align))throw Error('Invalid CanonicalHeadline alignment');
 const explicit=options.lines??(options.text?.includes('\n')?options.text.split('\n'):undefined);
 const text=normalizeCanonicalText(options.text??'').replace(/\s+/g,' ');
 const choices:string[][]=[];
 if(explicit){if(!explicit.length||explicit.length>maxLines||explicit.some(line=>!line.trim()))throw Error('CanonicalHeadline explicit line count is invalid');choices.push(explicit.map(normalizeCanonicalText));}
 else{
  if(!text)throw Error('CanonicalHeadline needs non-empty text');choices.push([text]);
  const words=text.split(' ');
  if(maxLines===2)for(let i=1;i<words.length;i++)choices.push([words.slice(0,i).join(' '),words.slice(i).join(' ')]);
 }
 const p=style.bounds;
 const candidates=choices.map(lines=>{
  const measured=lines.map(measureCanonicalLine),inkWidth=Math.max(...measured.map(l=>l.width));
  const inkHeight=Math.max(...measured.map((l,i)=>i*TOKENS.lineAdvance*10+l.yMax));
  const unitWidth=p.left+inkWidth+p.right,unitHeight=p.top+inkHeight+p.bottom;
  const scale=Math.min(fontSize/1000,maxWidth/unitWidth,maxHeight/unitHeight);
  const wordCounts=measured.map(line=>line.text.split(' ').length),totalWords=wordCounts.reduce((sum,n)=>sum+n,0);
  const orphan=measured.length>1&&totalWords>=4&&Math.min(...wordCounts)<2?1:0;
  const phraseBreak=measured.length>1&&/[.!?:;]$/.test(measured[0].text)?0:1;
  const imbalance=(Math.max(...measured.map(line=>line.width))-Math.min(...measured.map(line=>line.width)))/inkWidth;
  return {measured,inkWidth,scale,unitWidth,unitHeight,orphan,phraseBreak,imbalance};
 });
 const eligible=fit==='fixed'?candidates.filter(c=>c.scale>=fontSize/1000-1e-10):candidates;
 if(!eligible.length)throw Error('CanonicalHeadline fixed size does not fit: shorten the copy, author two lines, or enlarge the region');
 eligible.sort((a,b)=>(Math.abs(a.scale-b.scale)>1e-10?b.scale-a.scale:0)||a.measured.length-b.measured.length||a.orphan-b.orphan||a.phraseBreak-b.phraseBreak||a.imbalance-b.imbalance);
 const best=eligible[0],width=best.unitWidth*best.scale,height=best.unitHeight*best.scale;
 const offsetX=align==='left'?0:align==='right'?maxWidth-width:(maxWidth-width)/2;
 return {width,height,offsetX,scale:best.scale,capHeight:best.scale*1000,unitWidth:best.unitWidth,unitHeight:best.unitHeight,
  lines:best.measured.map((line,i)=>({...line,x:p.left+(best.inkWidth-line.width)/2,y:p.top+i*TOKENS.lineAdvance*10})),
 };
};
export const canonicalGlyphCoverage=(text:string)=>[...new Set(normalizeCanonicalText(text).replace(/\s/g,''))].filter(c=>!canonicalGlyphs[c]);
