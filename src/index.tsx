import outroConfig from '../config/outro.json';
import {CanonicalHeadlineLab} from './style2/canonical/CanonicalHeadlineLab';
import {registerRoot,Composition,Folder,Still} from 'remotion';
import {DefaultsExample} from './style2/DefaultsExample';
import {Style2MotionLab} from './style2-lab';
import {QuickFlowIntro,quickFlowIntroSpec} from './style2/QuickFlowIntro';
import {OutroThanksComposition} from './style2/SceneLayouts';
import {Qf2} from './qf2/Qf2';
import {qf2Spec} from './qf2/model';
import {Qf3} from './qf3/Qf3';
import {qf3Spec} from './qf3/model';
import {Qf3Thumbnail,qf3ThumbnailDefaults} from './qf3/Thumbnail';
import {Qf4} from './qf4/Qf4';
import {qf4Spec} from './qf4/model';
import {thumbnailSpec} from './style2';

const Root = () => <>
  <Folder name="Engine-labs"><Composition id="CanonicalHeadlineLab" width={1920} height={1080} fps={30} durationInFrames={450} component={CanonicalHeadlineLab}/><Composition id="QuickFlowDefaults" width={1920} height={1080} fps={30} durationInFrames={180} component={DefaultsExample}/><Composition id="Style2MotionLab" width={1920} height={1080} fps={30} durationInFrames={360} component={Style2MotionLab} defaultProps={{glow:false,outlines:false,grayscale:false,reject:true}}/></Folder>
  <Composition {...quickFlowIntroSpec} component={QuickFlowIntro}/>
  <Composition id="OutroThanks" width={1920} height={1080} fps={30} durationInFrames={outroConfig.durationInFrames} component={OutroThanksComposition}/>
  <Composition {...qf2Spec} id="qf2" component={Qf2}/>
  <Composition {...qf3Spec} id="qf3" component={Qf3}/>
  <Composition {...qf4Spec} id="qf4" component={Qf4}/>
  <Still id="qf3-thumbnail" component={Qf3Thumbnail} {...thumbnailSpec} defaultProps={qf3ThumbnailDefaults}/>
</>;
registerRoot(Root);
