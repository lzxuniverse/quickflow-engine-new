export type NavigationChapter=Readonly<{id:string;title:string;outcome:string;from:number;to:number}>;
export type ChapterNavigation=Readonly<{chapters:readonly NavigationChapter[];openingLabel?:string}>;
export const navigationAt=(chapters:readonly NavigationChapter[],frame:number)=>{
 const index=chapters.findIndex(c=>frame>=c.from&&frame<c.to);
 return index<0?undefined:{index: index+1,total:chapters.length,chapter:chapters[index]};
};
