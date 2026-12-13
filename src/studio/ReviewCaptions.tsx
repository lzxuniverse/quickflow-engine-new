import React,{useEffect,useState} from 'react';
import {createPortal} from 'react-dom';
import {Internals,useCurrentFrame,useRemotionEnvironment,useVideoConfig} from 'remotion';
import captionConfig from '../../config/captions.json';

export type ReviewCue={fromMs:number;toMs:number;vi:string;en:string};
export const showReviewCaptions=(env:{isStudio:boolean;isRendering:boolean;isClientSideRendering:boolean})=>
  env.isStudio&&!env.isRendering&&!env.isClientSideRendering;

// The portal lives in Studio's document body, never in the composition artwork.
const ReviewPanel:React.FC<{cues:readonly ReviewCue[];defaultEnabled:boolean}>=({cues,defaultEnabled})=>{
  const frame=useCurrentFrame(),{fps}=useVideoConfig();
  // Studio owns playback rate. Never compensate by changing the source audio.
  const {playbackRate,setPlaybackRate}=Internals.usePlaybackRate();
  const [host,setHost]=useState<HTMLDivElement|null>(null);
  const [enabled,setEnabled]=useState(defaultEnabled);
  const [language,setLanguage]=useState<'vi'|'en'>(captionConfig.studioPreview.language==='en'?'en':'vi');
  useEffect(()=>{
    setPlaybackRate(captionConfig.studioPreview.playbackRate);
    try{localStorage.setItem('remotion.playbackrate',String(captionConfig.studioPreview.playbackRate));}catch{/* Storage may be disabled. */}
  },[setPlaybackRate]);
  const normalSpeed=()=>{
    setPlaybackRate(1);
    try{localStorage.setItem('remotion.playbackrate','1');}catch{/* The live setting still works. */}
  };
  useEffect(()=>{
    const node=document.createElement('div');node.dataset.studioReviewCaptions='true';
    document.body.appendChild(node);setHost(node);
    return ()=>{node.remove();};
  },[]);
  const ms=frame/fps*1000;
  // SRT millisecond rounding must not exclude a cue's first/last integer frame.
  const cue=cues.find(c=>frame>=Math.round(c.fromMs*fps/1000)&&frame<Math.round(c.toMs*fps/1000));
  if(!host)return null;
  return createPortal(<aside data-testid="studio-review-captions" style={{position:'fixed',bottom:18,right:18,width:'min(720px, calc(100vw - 36px))',zIndex:1000,background:'#101827f5',border:'1px solid #60748c',borderRadius:10,color:'#fff',fontFamily:'Arial, sans-serif',boxShadow:'0 4px 18px #0006'}}>
    <div style={{display:'flex',alignItems:'center',gap:12,padding:'8px 12px',fontSize:13}}>
      <button type="button" aria-label="Bật/tắt phụ đề xem trước" aria-pressed={enabled} onClick={()=>setEnabled(v=>!v)} style={{cursor:'pointer',background:enabled?'#167b8d':'#354052',color:'white',border:0,borderRadius:5,padding:'5px 10px'}}>CC {enabled?'Bật':'Tắt'}</button>
      <select aria-label="Ngôn ngữ phụ đề xem trước" value={language} onChange={e=>setLanguage(e.target.value as 'vi'|'en')} style={{background:'#263449',color:'white',padding:4,borderRadius:4}}>
        <option value="vi">Tiếng Việt</option><option value="en">English</option>
      </select>
      <button type="button" aria-label="Tốc độ chuẩn 1×" onClick={normalSpeed} style={{cursor:'pointer',background:playbackRate===1?'#263449':'#a15e16',color:'white',border:0,borderRadius:5,padding:'5px 8px'}}>{playbackRate}×{playbackRate===1?'':' → 1×'}</button>
      <span style={{color:'#b8c6d9'}}>Chỉ xem trong Studio · Không xuất vào video</span>
    </div>
    {enabled&&<div data-testid="studio-review-caption-text" data-frame={frame} lang={language} style={{padding:'0 16px 12px',minHeight:48,fontSize:18,lineHeight:1.45,textAlign:'center',whiteSpace:'pre-line'}}>
      {cue?.[language]??(!cues.length?'Chưa có dữ liệu phụ đề duyệt cho video này.':ms<cues[0].fromMs?'Nhấn Play để xem phụ đề.':'\u00a0')}
    </div>}
  </aside>,host);
};

export const StudioReviewCaptions:React.FC<{cues:readonly ReviewCue[];defaultEnabled?:boolean}>=({cues,defaultEnabled=captionConfig.studioPreview.enabled})=>{
  const env=useRemotionEnvironment();
  // Rendering contexts never mount ReviewPanel, create a portal, or touch document.
  return showReviewCaptions(env)?<ReviewPanel cues={cues} defaultEnabled={defaultEnabled}/>:null;
};
