/** Compatibility view derived exclusively from the v1 package polygon master. */
import {GLYPHS} from './glyphs.mjs';
import {normalizeText} from './typography.mjs';
export type CanonicalGlyph={path:string;width:number;yMin:number;yMax:number;provenance:'package-reconstructed';fillRule:'evenodd'};
export const canonicalGlyphs:Readonly<Record<string,CanonicalGlyph>>=Object.freeze(Object.fromEntries(Object.entries(GLYPHS).map(([char,glyph])=>[char,{
 path:glyph.contours.map(contour=>contour.map(([x,y],i)=>`${i?'L':'M'}${x*10} ${y*10}`).join(' ')+'Z').join(' '),
 width:glyph.width*10,yMin:0,yMax:Math.max(1000,...glyph.contours.flat().map(p=>p[1]*10)),provenance:'package-reconstructed' as const,fillRule:'evenodd' as const,
}])));
/** Legacy export; v1 does not claim any recovered/reference-exact characters. */
export const CANONICAL_REFERENCE_CHARACTERS='';
export const normalizeCanonicalText=(text:string)=>normalizeText(text).trim();
export const requireCanonicalGlyph=(char:string)=>{
 const glyph=canonicalGlyphs[char];
 if(!glyph)throw Error(`Unsupported CanonicalHeadline character ${JSON.stringify(char)} (U+${char.codePointAt(0)!.toString(16).toUpperCase()})`);
 return glyph;
};
