export type Treatment = 'metallic' | 'flat' | 'mono';
export const TOKENS: Readonly<{version:string;capHeight:number;tracking:number;wordSpace:number;hyphenSpace:number;maxTightening:number;lineAdvance:number;gradient:readonly string[];background:string;faceTopHighlight:number;bevelWidth:number;depthX:number;depthY:number;padding:number}>;
export const SUPPORTED: readonly string[];
export function normalizeText(text: string): string;
export function layoutText(text:string): {width:number;height:number;lines:Array<{width:number;x:number;y:number;glyphs:Array<{char:string;x:number;contours:number[][][]}>}>};
export function renderTypographySvg(text:string,options?:{treatment?:Treatment}):string;
export function typographyDataUri(text:string,options?:{treatment?:Treatment}):string;
