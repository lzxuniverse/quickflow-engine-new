import React,{createContext,useContext,useMemo} from 'react';

/** Studio-only inspection switches; never capture or export media. */
export type PreviewOptions = {glow?:boolean;outlines?:boolean;grayscale?:boolean;diagnostics?:boolean};
const Appearance=createContext({glow:true,outlines:true});
export const Style2Appearance:React.FC<PreviewOptions & {children:React.ReactNode}> = ({glow=true,outlines=true,children}) => {
 const value=useMemo(()=>({glow,outlines}),[glow,outlines]);
 return <Appearance.Provider value={value}>{children}</Appearance.Provider>;
};
export const useAppearance=()=>useContext(Appearance);
