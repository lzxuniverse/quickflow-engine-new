import {EngineTypography} from './typography';
import React,{useId} from 'react';
import {AbsoluteFill,Audio,staticFile,useCurrentFrame} from 'remotion';
import {typography} from './tokens';
import {ease,pointOnRoute,routeSegment,pathData,settle} from './motion';

export const quickFlowIntroSpec={id:'QuickFlowIntro',width:1920,height:1080,fps:30,durationInFrames:300} as const;
export const quickFlowIntroChapter={id:'quickflowintro',title:'QuickFlow Intro',durationInFrames:300,fps:30,audioAsset:'audio/engine/intro-ironman.wav'} as const;
export const CLOSING_CHAPTER_SEQUENCE=['thanks-for-watching','quickflowintro'] as const;

// 0s-2s Outward-drawing HUD circuit trunks (center -> outer nodes) + outer gear-bracket arms
const INNER_TRUNKS=[
  [{x:805,y:350},{x:725,y:350},{x:640,y:265},{x:515,y:265},{x:415,y:145},{x:310,y:175}],
  [{x:805,y:490},{x:725,y:490},{x:640,y:575},{x:515,y:575},{x:415,y:715},{x:310,y:685}],
  [{x:1115,y:350},{x:1195,y:350},{x:1280,y:265},{x:1405,y:265},{x:1505,y:145},{x:1610,y:175}],
  [{x:1115,y:490},{x:1195,y:490},{x:1280,y:575},{x:1405,y:575},{x:1505,y:715},{x:1610,y:685}],
] as const;

const OUTER_ARMS=[
  [{x:290,y:205},{x:195,y:280},{x:195,y:360},{x:115,y:385},{x:115,y:410}],
  [{x:290,y:655},{x:195,y:580},{x:195,y:500},{x:115,y:475},{x:115,y:450}],
  [{x:1630,y:205},{x:1725,y:280},{x:1725,y:360},{x:1805,y:385},{x:1805,y:410}],
  [{x:1630,y:655},{x:1725,y:580},{x:1725,y:500},{x:1805,y:475},{x:1805,y:450}],
] as const;

const PLASMA_RAYS=Array.from({length:24},(_,i)=>i*15);

/** Deterministic crackling electric trail from (x1,y1) to (x2,y2) for flying shards. */
const electricTrail=(x1:number,y1:number,x2:number,y2:number,seed:number)=>{
  const pts:[{x:number;y:number}]=[{x:x1,y:y1}];
  const steps=8;
  for(let i=1;i<steps;i++){
    const t=i/steps;
    const j=Math.sin(seed*1.7+i*4.3)*26*(1-Math.abs(t-0.5)*1.4);
    const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1;
    pts.push({x:x1+dx*t+(-dy/len)*j,y:y1+dy*t+(dx/len)*j});
  }
  pts.push({x:x2,y:y2});
  return pathData(pts);
};

/** Pure frame-driven 10s intro renderer; safe in both Remotion and static tests. */
export const QuickFlowIntroView:React.FC<{frame:number}>=({frame})=>{
  const f=Math.max(0,Math.min(300,frame));
  const uid=useId().replace(/:/g,'');

  const hudIn=settle(f,0,18);
  const hudFadeOut=f>176?1-ease((f-176)/32):1;
  const corePulse=0.55+0.45*Math.sin(f*0.18);
  const reactorFlare=ease((f-30)/26); // 1.0s - 1.87s violet plasma flare ignition
  const bracketsIn=ease((f-16)/22); // 0.53s - 1.26s side HUD brackets appear

  const boltWindow=0;

  // Continuous fast fluid flight (frames 55 -> 155, ~3.3s) with no pause/stutter:
  // Center drops top-down, Left flies from bottom-left up, Right flies from bottom-right up;
  // all 3 spin + zoom continuously and lock together smoothly at frame 155.
  const flyL=settle(f,55,95);
  const flyR=settle(f,60,92);
  const flyC=settle(f,65,90);
  const recoil=f>=154&&f<=172?Math.sin(Math.PI*(f-154)/18)*0.04:0;

  const leftX=960-1180*(1-flyL);
  const leftY=355+765*(1-flyL);
  const leftScale=(2.35-1.35*flyL)+recoil;
  const leftRot=-420*(1-flyL)*(1-flyL);

  const rightX=960+1180*(1-flyR);
  const rightY=355+765*(1-flyR);
  const rightScale=(2.35-1.35*flyR)+recoil;
  const rightRot=420*(1-flyR)*(1-flyR);

  const centerY=355-720*(1-flyC);
  const centerScale=(2.45-1.45*flyC)+recoil;
  const centerRot=360*(1-flyC)*(1-flyC);

  const lockFlash=f>=152&&f<=174?Math.sin(Math.PI*(f-152)/22):0;
  const surge=ease((f-155)/26);

  const titleT=settle(f,158,22);
  const sloganT=settle(f,170,22);

  const shardFilter=`url(#intro-glow-${uid})`;
  const pulseFilter=`url(#intro-pulse-${uid})`;

  return <AbsoluteFill style={{background:'#05060F',fontFamily:typography.family}}>
    <style>{`
      @font-face{font-family:'Orbitron';font-style:normal;font-weight:800 900;src:url('${staticFile('fonts/orbitron-900-latin.woff2')}') format('woff2');unicode-range:U+0000-00FF;}
      @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:500;src:url('${staticFile('fonts/chakra-500-latin.woff2')}') format('woff2');unicode-range:U+0000-00FF;}
      @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:600;src:url('${staticFile('fonts/chakra-600-latin.woff2')}') format('woff2');unicode-range:U+0000-00FF;}
      @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:700;src:url('${staticFile('fonts/chakra-700-latin.woff2')}') format('woff2');unicode-range:U+0000-00FF;}
    `}</style>
    <svg data-testid="quickflow-intro" data-frame={f} viewBox="0 0 1920 1080" width="1920" height="1080" style={{fontFamily:typography.family}}>
      <EngineTypography/>
      <defs>
        <radialGradient id={`intro-bg-${uid}`} cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor={surge>0.5?'#1B144A':'#261D6B'}/>
          <stop offset="42%" stopColor="#100C2B"/>
          <stop offset="100%" stopColor="#05060F"/>
        </radialGradient>
        <linearGradient id={`intro-cyan-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={surge>0.4?'#78FFFF':'#00F0FF'}/>
          <stop offset="100%" stopColor="#2962FF"/>
        </linearGradient>
        <linearGradient id={`intro-violet-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F46FF"/>
          <stop offset="60%" stopColor="#8F2BFF"/>
          <stop offset="100%" stopColor={surge>0.4?'#FF5CFF':'#D624FF'}/>
        </linearGradient>
        <linearGradient id={`intro-text-grad-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF3BF5"/>
          <stop offset="32%" stopColor="#C24DFF"/>
          <stop offset="60%" stopColor="#6278FF"/>
          <stop offset="100%" stopColor="#00E8FF"/>
        </linearGradient>
        <filter id={`intro-bevel-${uid}`} x="-10%" y="-20%" width="120%" height="150%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur"/>
          <feSpecularLighting in="blur" surfaceScale="4.5" specularConstant="0.9" specularExponent="20" lightingColor="#FFFFFF" result="spec">
            <feDistantLight azimuth="235" elevation="52"/>
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip"/>
          <feComposite in="SourceGraphic" in2="specClip" operator="arithmetic" k1="0" k2="1" k3="0.62" k4="0" result="litFace"/>
          <feDropShadow dx="2" dy="6" stdDeviation="2.5" floodColor="#03020B" floodOpacity="0.9"/>
        </filter>
        <linearGradient id={`intro-beam-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#72FFFF" stopOpacity="0.65"/>
          <stop offset="100%" stopColor="#72FFFF" stopOpacity="0"/>
        </linearGradient>
        <filter id={`intro-glow-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation={3+9*surge+14*lockFlash} result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id={`intro-pulse-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="1920" height="1080" fill={`url(#intro-bg-${uid})`}/>

      <g opacity={hudIn*hudFadeOut}>
        <path d="M90 60 H740 L770 42 H1150 L1180 60 H1830" fill="none" stroke="#4D5F9E" strokeOpacity="0.45" strokeWidth="2"/>
        <path d="M90 1020 H740 L770 1038 H1150 L1180 1020 H1830" fill="none" stroke="#4D5F9E" strokeOpacity="0.45" strokeWidth="2"/>
        <g transform="translate(960 420)">
          <circle r={235} fill="none" stroke="#5368B8" strokeOpacity="0.32" strokeWidth="1.5" strokeDasharray="10 14"/>
          <circle r={182} fill="none" stroke="#00F0FF" strokeOpacity={0.28+0.35*boltWindow} strokeWidth="2.5" strokeDasharray="36 18" transform={`rotate(${f*0.8})`}/>
          <circle r={136} fill="none" stroke="#C85CFF" strokeOpacity={0.35+0.4*corePulse} strokeWidth="3.5" strokeDasharray="16 10" transform={`rotate(${-f*1.2})`}/>
          {reactorFlare>0.02&&<g opacity={reactorFlare*(0.75+0.25*corePulse)} transform={`rotate(${f*0.5})`}>
            {PLASMA_RAYS.map((deg,ri)=>{
              const rayLen=95+((ri%3)*24+16*Math.sin(f*0.25+ri))*reactorFlare;
              return <line key={ri} x1="0" y1="0" x2={Math.cos(deg*Math.PI/180)*rayLen} y2={Math.sin(deg*Math.PI/180)*rayLen} stroke={ri%2===0?'#B84DFF':'#FF6BFF'} strokeWidth={ri%2===0?4.5:2.5} strokeLinecap="round" filter={pulseFilter} opacity="0.72"/>;
            })}
          </g>}
          <circle r={68+18*corePulse} fill="#965CFF" fillOpacity={0.22+0.28*boltWindow+0.3*lockFlash+0.2*reactorFlare} filter={pulseFilter}/>
          <circle r={34+8*corePulse} fill="#FFFFFF" fillOpacity={0.35+0.4*boltWindow}/>
        </g>

        {/* Side HUD Brackets (fade in 0.5s - 1.2s) */}
        <g opacity={bracketsIn*0.65} fill="none" stroke="#6B7BC8" strokeWidth="2">
          <path d="M520 355 H630 L675 385 V455 L630 485 H520"/>
          <path d="M1400 355 H1290 L1245 385 V455 L1290 485 H1400"/>
          <path d="M355 310 A280 280 0 0 0 355 530" strokeDasharray="6 8"/>
          <path d="M1565 310 A280 280 0 0 1 1565 530" strokeDasharray="6 8"/>
        </g>

        {/* 0s-2s Outward-Drawing Cyan Circuit Trunks + Outer Gear Arms */}
        {INNER_TRUNKS.map((pts,idx)=>{
          const prog=ease((f-6)/28);
          if(prog<=0)return null;
          const drawn=routeSegment(pts,0,prog);
          const headPt=pointOnRoute(pts,prog);
          return <g key={`trunk-${idx}`} data-circuit-trace={idx}>
            <path d={pathData(drawn)} fill="none" stroke="#5CE8FF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" filter={pulseFilter} opacity="0.9"/>
            <path d={pathData(drawn)} fill="none" stroke="#C8FAFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx={pts[0].x} cy={pts[0].y} r="4.5" fill="#FFFFFF" filter={pulseFilter}/>
            <circle cx={headPt.x} cy={headPt.y} r={prog<1?6.5:4.5} fill="#FFFFFF" filter={pulseFilter}/>
          </g>;
        })}

        {OUTER_ARMS.map((pts,idx)=>{
          const prog=ease((f-22)/28);
          if(prog<=0)return null;
          const drawn=routeSegment(pts,0,prog);
          const headPt=pointOnRoute(pts,prog);
          return <g key={`arm-${idx}`} data-circuit-trace={idx+4}>
            <path d={pathData(drawn)} fill="none" stroke="#7AD8FF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.82"/>
            <circle cx={pts[0].x} cy={pts[0].y} r="4" fill="#FFFFFF" filter={pulseFilter}/>
            <circle cx={headPt.x} cy={headPt.y} r={prog<1?5.5:4} fill="#FFFFFF" filter={pulseFilter}/>
          </g>;
        })}
      </g>

      {/* Electric current arcs trailing each flying, spinning, zooming crystal */}
      {f>=55&&f<162&&<g filter={pulseFilter}>
        {flyL>0.02&&flyL<0.98&&<>
          <path d={electricTrail(leftX-260*(1-flyL),leftY+170*(1-flyL),leftX-60,leftY+20,f*1.3+1)} fill="none" stroke="#00F0FF" strokeWidth="5.5" strokeLinecap="round" opacity="0.85"/>
          <path d={electricTrail(leftX-260*(1-flyL),leftY+170*(1-flyL),leftX-60,leftY+20,f*1.3+1)} fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
        </>}
        {flyR>0.02&&flyR<0.98&&<>
          <path d={electricTrail(rightX+260*(1-flyR),rightY+170*(1-flyR),rightX+60,rightY+20,f*1.5+7)} fill="none" stroke="#D45CFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.85"/>
          <path d={electricTrail(rightX+260*(1-flyR),rightY+170*(1-flyR),rightX+60,rightY+20,f*1.5+7)} fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
        </>}
        {flyC>0.02&&flyC<0.98&&<>
          <path d={electricTrail(960,centerY-260*(1-flyC),960,centerY-40,f*1.7+13)} fill="none" stroke="#72FFFF" strokeWidth="6" strokeLinecap="round" opacity="0.9"/>
          <path d={electricTrail(960,centerY-260*(1-flyC),960,centerY-40,f*1.7+13)} fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round"/>
        </>}
      </g>}

      <g data-intro-logo="crystals" filter={shardFilter} style={{filter:surge>0?`brightness(${1+0.28*surge}) saturate(${1+0.22*surge})`:undefined}}>
        <g opacity={Math.min(1,flyL*2.4)} transform={`translate(${leftX} ${leftY}) scale(${leftScale}) rotate(${leftRot})`}>
          <polygon points="-86,-92 -218,36 -156,48 -86,-4" fill={`url(#intro-cyan-${uid})`} stroke="#7CF9FF" strokeWidth="2"/>
          <polygon points="-218,36 -174,154 -128,116 -156,48" fill={`url(#intro-violet-${uid})`} stroke="#C76BFF" strokeWidth="2"/>
          <polygon points="-156,48 -128,116 -56,70 -86,-4" fill="#5D2CE6" stroke="#9580FF" strokeWidth="1.5"/>
          <polygon points="-128,116 -174,154 -56,70" fill="#A61CFF" fillOpacity="0.92"/>
        </g>

        <g opacity={Math.min(1,flyR*2.4)} transform={`translate(${rightX} ${rightY}) scale(${rightScale}) rotate(${rightRot})`}>
          <polygon points="86,-92 218,36 156,48 86,-4" fill={`url(#intro-cyan-${uid})`} stroke="#7CF9FF" strokeWidth="2"/>
          <polygon points="218,36 174,154 128,116 156,48" fill={`url(#intro-violet-${uid})`} stroke="#C76BFF" strokeWidth="2"/>
          <polygon points="156,48 128,116 56,70 86,-4" fill="#5D2CE6" stroke="#9580FF" strokeWidth="1.5"/>
          <polygon points="128,116 174,154 56,70" fill="#A61CFF" fillOpacity="0.92"/>
        </g>

        <g opacity={Math.min(1,flyC*2.4)} transform={`translate(960 ${centerY}) scale(${centerScale}) rotate(${centerRot})`}>
          <polygon points="0,-234 -74,-62 0,-116 74,-62" fill={`url(#intro-cyan-${uid})`} stroke="#98FFFF" strokeWidth="2.4"/>
          <polygon points="0,-104 -36,-44 0,16 36,-44" fill="#67F8FF" stroke="#FFFFFF" strokeWidth="2.2"/>
          <polygon points="-74,-48 -46,-4 0,38 46,-4 74,-48 0,234" fill={`url(#intro-violet-${uid})`} stroke="#D578FF" strokeWidth="2.4"/>
          <path d="M0 -234 V234" stroke="#FFFFFF" strokeOpacity={0.35+0.45*surge} strokeWidth="2.2"/>
        </g>
      </g>

      {/* Brief seam-flash sparks at exact snap-lock moment */}
      {lockFlash>0.02&&<g opacity={lockFlash} filter={pulseFilter}>
        <line x1="895" y1="305" x2="870" y2="415" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="1025" y1="305" x2="1050" y2="415" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round"/>
      </g>}

      <g data-intro-channel="true" opacity={titleT} transform={`translate(960 ${745+24*(1-titleT)}) scale(${1.32-0.32*titleT})`} style={{fontFamily:"'Orbitron', 'Chakra Petch', sans-serif"}}>
        <text data-engine-text-depth="true" x="2" y="6" textAnchor="middle" fill="#0B071C" fontSize="82" fontWeight="900" letterSpacing={4+18*(1-titleT)}>LZX - QUICKFLOW</text>
        <text data-engine-text-depth="true" x="1" y="3" textAnchor="middle" fill="#231654" fontSize="82" fontWeight="900" letterSpacing={4+18*(1-titleT)}>LZX - QUICKFLOW</text>
        <text x="0" y="0" textAnchor="middle" fill={`url(#intro-text-grad-${uid})`} fontSize="82" fontWeight="900" letterSpacing={4+18*(1-titleT)} filter={`url(#intro-bevel-${uid})`}>LZX - QUICKFLOW</text>
      </g>

      <g data-intro-slogan="true" opacity={sloganT} transform={`translate(960 ${835+20*(1-sloganT)}) scale(${1.24-0.24*sloganT})`} style={{fontFamily:"'Orbitron', 'Chakra Petch', sans-serif"}}>
        <text data-engine-text-depth="true" x="1.5" y="4.5" textAnchor="middle" fill="#0B071C" fontSize="42" fontWeight="900" letterSpacing={3+14*(1-sloganT)}>HOW TECHNOLOGY REALLY WORKS</text>
        <text data-engine-text-depth="true" x="0.8" y="2.2" textAnchor="middle" fill="#231654" fontSize="42" fontWeight="900" letterSpacing={3+14*(1-sloganT)}>HOW TECHNOLOGY REALLY WORKS</text>
        <text x="0" y="0" textAnchor="middle" fill={`url(#intro-text-grad-${uid})`} fontSize="42" fontWeight="900" letterSpacing={3+14*(1-sloganT)} filter={`url(#intro-bevel-${uid})`}>HOW TECHNOLOGY REALLY WORKS</text>
      </g>
    </svg>
  </AbsoluteFill>;
};

/** Shared 10s (300-frame) cinematic Iron-Man-style intro composition with Iron-Man assembly audio. */
export const QuickFlowIntro:React.FC=()=>{
  const frame=useCurrentFrame();
  return <>
    <QuickFlowIntroView frame={frame}/>
    <Audio src={staticFile('audio/engine/intro-ironman.wav')} volume={1}/>
  </>;
};
