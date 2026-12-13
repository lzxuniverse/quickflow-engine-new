import {registerRoot,Composition,Folder} from 'remotion';
import {Style2MotionLab} from './style2-lab';
import {Qf2} from './qf2/Qf2';
import {qf2Spec} from './qf2/model';

const Root = () => <>
  <Folder name="Engine-labs"><Composition id="Style2MotionLab" width={1920} height={1080} fps={30} durationInFrames={360} component={Style2MotionLab} defaultProps={{glow:false,outlines:false,grayscale:false,reject:true}}/></Folder>
  <Composition {...qf2Spec} id="qf2" component={Qf2}/>
</>;
registerRoot(Root);
