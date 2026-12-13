export const pilotSpec={id:'QuickFlowWorkflowPilot60',width:1920,height:1080,fps:30,durationInFrames:1800} as const;
export const shots=[
  {id:'context',from:0,duration:360},
  {id:'routes',from:360,duration:450},
  {id:'signature',from:810,duration:540},
  {id:'outcomes',from:1350,duration:450},
] as const;
export const pilotSceneAt=(frame:number)=>shots.find(s=>frame>=s.from&&frame<s.from+s.duration) ?? shots[shots.length-1];
