/** Material proportions in normalized 1000-unit cap-height coordinates. */
export const canonicalHeadlineStyle={
 capHeight:1000,tracking:240,wordSpace:1000,lineGap:235,
 gradient:[{offset:0,color:'#D946EF'},{offset:.5,color:'#7563FF'},{offset:1,color:'#22D3EE'}],
 material:{hotMagenta:'#FF35EA',violetHighlight:'#A78BFA',electricBlue:'#259EF7',cyanHighlight:'#00E5F5',specular:'#FFFFFF',lowerEdge:'#3021A8',extrusion:'#171044',shadow:'#000000'},
 bevel:10,lowerBevel:12,depthX:12,depthY:20,shadowX:6,shadowY:45,shadowBlur:50,shadowOpacity:.55,
 upperLight:.14,lowerShade:.1,specularOpacity:.28,
 // Three sigma bounded filter support, including offsets; applied at every size.
 bounds:{left:156,right:156,top:105,bottom:195},
} as const;
