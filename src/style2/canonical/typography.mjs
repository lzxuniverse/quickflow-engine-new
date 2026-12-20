import {GLYPHS} from './glyphs.mjs';
import {SPACING,pairAdvance} from './spacing.mjs';
export const TOKENS=Object.freeze({
  version:'1.0.0', capHeight:100, ...SPACING, lineAdvance:126,
  gradient:Object.freeze(['#D946EF','#7563FF','#22D3EE']), background:'#1D2636',
  faceTopHighlight:0.16, bevelWidth:2.6, depthX:1.2, depthY:6.0, padding:9,
});
export const SUPPORTED=Object.freeze(Object.keys(GLYPHS));
export function normalizeText(text){
  return String(text).normalize('NFC').replace(/\r\n?/g,'\n').replace(/[–—]/g,'-').replace(/[\t ]+/g,' ').toUpperCase();
}
export function layoutText(text){
  const lines=normalizeText(text).split('\n').map(s=>s.trim());
  if(!lines.length || lines.some(s=>!s))throw new Error('Nonempty display lines required');
  const laid=lines.map(s=>{
    let x=0,previous=null;const glyphs=[];
    for(const [index,char] of Array.from(s).entries()){
      const glyph=GLYPHS[char];
      if(!glyph)throw new Error('Unsupported QuickFlow Display character: '+char);
      if(char===' '){x+=(s[index-1]==='-' || s[index+1]==='-') ? TOKENS.hyphenSpace : TOKENS.wordSpace;previous=null;continue}
      if(previous)x=previous.x+pairAdvance(previous.char,char);
      glyphs.push({char,x,contours:glyph.contours});
      previous={char,x};
      x+=glyph.width;
    }
    return {width:x,glyphs};
  });
  const width=Math.max(...laid.map(l=>l.width));
  return {width,height:(laid.length-1)*TOKENS.lineAdvance+113,lines:laid.map((l,i)=>({...l,x:(width-l.width)/2,y:i*TOKENS.lineAdvance}))};
}
const round=n=>Number(n.toFixed(3));
function pathFor(line){
  return line.glyphs.flatMap(g=>g.contours.map(p=>p.map(([x,y],i)=>
    (i?'L':'M')+round(x+g.x+line.x)+' '+round(y+line.y)).join(' ')+' Z')).join(' ');
}
const colorStops=(colors)=>[0,.42,.78,1].map((offset,i)=>'<stop offset="'+offset+'" stop-color="'+colors[Math.min(i,2)]+'"/>').join('');
export function renderTypographySvg(text,{treatment='metallic'}={}){
  if(!['metallic','flat','mono'].includes(treatment))throw new Error('Invalid treatment');
  const {width,height,lines}=layoutText(text);
  const p=TOKENS.padding, defs=[], art=[];
  lines.forEach((line,i)=>{
    const path=pathFor(line), x=line.x, y=line.y;
    const gradient='g'+i, light='l'+i, bevel='b'+i;
    defs.push('<linearGradient id="'+gradient+'" gradientUnits="userSpaceOnUse" x1="'+x+'" y1="'+y+'" x2="'+(x+line.width)+'" y2="'+y+'">'+colorStops(TOKENS.gradient)+'</linearGradient>');
    defs.push('<linearGradient id="'+light+'" gradientUnits="userSpaceOnUse" x1="0" y1="'+y+'" x2="0" y2="'+(y+100)+'"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.16"/><stop offset=".48" stop-color="#FFFFFF" stop-opacity=".035"/><stop offset=".75" stop-color="#000D35" stop-opacity=".07"/><stop offset="1" stop-color="#000D35" stop-opacity=".07"/></linearGradient>');
    defs.push('<linearGradient id="'+bevel+'" gradientUnits="userSpaceOnUse" x1="0" y1="'+y+'" x2="0" y2="'+(y+100)+'"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".98"/><stop offset=".1" stop-color="#F0F5FF" stop-opacity=".8"/><stop offset=".25" stop-color="#E0E8FF" stop-opacity=".55"/><stop offset=".62" stop-color="#17214E" stop-opacity=".45"/><stop offset="1" stop-color="#0C1646" stop-opacity=".9"/></linearGradient>');
    const d=' d="'+path+'" fill-rule="evenodd" stroke-linejoin="bevel"';
    if(treatment==='metallic'){
      // Stacked offset silhouettes create deterministic shallow depth without blur or external filters.
      for(let depth=5;depth>=1;depth--) art.push('<path'+d+' transform="translate('+round(TOKENS.depthX*depth/5)+' '+round(TOKENS.depthY*depth/5)+')" fill="'+(depth===5?'#080F2D':'#1D2859')+'" stroke="#0C1640" stroke-width="1.3"/>');
    }
    art.push('<path'+d+' fill="'+(treatment==='mono'?'#F7FAFF':'url(#'+gradient+')')+'"/>');
    if(treatment==='metallic'){
      art.push('<path'+d+' fill="url(#'+light+')"/>');
      art.push('<path'+d+' fill="none" stroke="url(#'+bevel+')" stroke-width="'+TOKENS.bevelWidth+'"/>');
      art.push('<path'+d+' fill="none" stroke="#FFFFFF" stroke-opacity=".17" stroke-width=".55"/>');
    }
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+(width+2*p)+'" height="'+(height+2*p)+'" viewBox="'+[-p,-p,width+2*p,height+2*p].join(' ')+'"><defs>'+defs.join('')+'</defs>'+art.join('')+'</svg>';
}
export function typographyDataUri(text,options){
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(renderTypographySvg(text,options));
}
