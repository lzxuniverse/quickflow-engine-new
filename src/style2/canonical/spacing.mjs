import {GLYPHS} from './glyphs.mjs';

/** Cap-relative optical spacing, shared by SVG shaping and the generated font. */
export const SPACING=Object.freeze({tracking:8,wordSpace:72,hyphenSpace:40,maxTightening:35});
const profiles=new Map(),pairs=new Map();

/** Exterior ink at each scanline; counters cannot change the outside silhouette. */
export function inkProfile(char){
  if(profiles.has(char))return profiles.get(char);
  const glyph=GLYPHS[char];
  if(!glyph)throw new Error('Unsupported QuickFlow Display character: '+char);
  const rows=[];
  for(let y=.5;y<113;y++){
    const xs=[];
    for(const contour of glyph.contours)for(let i=0;i<contour.length;i++){
      const [x1,y1]=contour[i],[x2,y2]=contour[(i+1)%contour.length];
      if((y1<=y&&y2>y)||(y2<=y&&y1>y))xs.push(x1+(y-y1)*(x2-x1)/(y2-y1));
    }
    rows.push(xs.length?{left:Math.min(...xs),right:Math.max(...xs)}:null);
  }
  profiles.set(char,rows);
  return rows;
}

export function pairAdvance(left,right){
  const key=left+right;
  if(pairs.has(key))return pairs.get(key);
  const a=inkProfile(left),b=inkProfile(right),base=GLYPHS[left].width+SPACING.tracking;
  // Keep punctuation advances conservative; optical tightening belongs within words.
  if(!/^[A-Z0-9]$/.test(left)||!/^[A-Z0-9]$/.test(right)){
    pairs.set(key,base);
    return base;
  }
  let required=-Infinity;
  for(let i=0;i<a.length;i++)if(a[i]&&b[i])required=Math.max(required,a[i].right-b[i].left+SPACING.tracking);
  const advance=Number(Math.max(base-SPACING.maxTightening,Number.isFinite(required)?required:base).toFixed(3));
  pairs.set(key,advance);
  return advance;
}
