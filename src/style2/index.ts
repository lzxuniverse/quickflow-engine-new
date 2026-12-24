/** Normal entry point for new QuickFlow scenes. No episode dependencies. */
export {ThumbnailCanvas,ThumbnailArrow,ThumbnailSymbol,ThumbnailPlinth,thumbnailSpec} from './Thumbnail';
export {thumbnailDesign} from './tokens';
export {SceneCanvas,isChannelBrandVisible} from './scene';
export {IsoNode,NodeLabel,Port,Packet,Connector,RoutePulse,OutcomeBadge,SystemBoundary,ComparisonPanel,SignatureMarks} from '../diagram';
export type {NodeProps,NodePort,ComparisonRow} from '../diagram';
export {RaisedCard,CompletePrompt,promptComposerLayout,HOT_PROMPT_LANGUAGES,ChapterProgress,MechanicalTransition,SceneTransition} from './presentation';
export type {PromptVariant} from './presentation';
export {endScreenDefaults,palette,typography,visualDefaults,diagramRules,diagramViewportDefaults,sceneDesign,semanticActorPalette,channelBranding,resolveChannelBranding,motionTiming,chapterNavigationDesign,chapterProgressDesign,statusPanelDesign,channelUnderlineDesign,completePromptDesign} from './tokens';
export type {ActorCategory} from './tokens';
export {actorDefinitions,actorStateEffects,resolveSemanticActor,resolveActorCategory,resolveActorAccent} from './actors';
export {attachedRoute,portPoint,receiveForPort} from './routing';
export {activityAt,receiveAt,replayArrivalAt,chapterActivityAt} from './activity';
export {resolveSceneParticipants,resolveSceneLinks,compileWorkflowRecap,compileSequentialFlows,assertWorkflowCoverage} from './participation';
export type {WorkflowCoverage,SceneLink} from './participation';
export type {ParticipationGroup,WorkflowRecapBeat} from './participation';
export type {ChapterActivityEvent,ChapterFlow,PacketReceipt} from './activity';
export {reveal,pointOnRoute,routeLength,routeSegment} from './motion';
export {fitBoundary,labeledNodeBounds,nodeLabelAnchor,boundsOverlap,assertDiagramClearance,expandDiagramColumns} from './layout';
export {MotionGroup,ContinuityView} from './staging';
export {OpeningEmphasis,EvidenceLayout,ResultCard,TakeawayLayout,OutroThanks} from './SceneLayouts';
export {QuickFlowIntro,QuickFlowIntroView,quickFlowIntroSpec,quickFlowIntroChapter,CLOSING_CHAPTER_SEQUENCE,CLOSING_SEGMENT_KINDS,youtubeEndScreenPolicy} from './QuickFlowIntro';
export type {SceneKind} from './scene';
export {settle,entranceAt,viewAt} from './motion';
export {CueAudio} from '../audio/CueAudio';
export {timelineOwnsNarration} from '../audio/config';
export {resolveCueSounds,packetTravelCues} from '../audio/cue-plan';
export type {SoundCue,SpeechGap} from '../audio/cue-plan';
export {EngineTypography} from './typography';

export {IsoPlatform} from './IsoPlatform';
export {GlassBox,IsoPanel,isoPoint} from './isometric';

export {DiagramViewport} from './staging';
export {fitDiagramView} from './layout';
export {raisedCardMetrics} from './presentation';
export {platformSideAnchor,platformReceivePoint} from './IsoPlatform';
export {attachedElbowRoute} from './routing';
export {latchedIdsAt,replayProgressAt} from './activity';
export {directionReplayAt} from './activity';
export {roundedRoute,routeHeadingAt} from './motion';
export {activationAmountAt} from './activity';

export {artworkPoseAt,artworkAttachmentAt,packetCaptionAt,routeCrossesBounds} from './attachments';

export {MechanismPanel,MechanismStrip,mechanismStripMetrics,statusPanelMetrics} from './MechanismPanel';
export type {MechanismField,MechanismPanelProps} from './MechanismPanel';

export {BadgeFrame,TemplateIcon,TEMPLATE_CATALOG} from './templates';
export type {BadgeTemplate,CardTemplate,PanelTemplate,TemplateIconKind} from './templates';

export {CanonicalHeadline,canonicalHeadlineStyle,layoutCanonicalHeadline,measureCanonicalLine,canonicalGlyphCoverage,canonicalGlyphs,CANONICAL_REFERENCE_CHARACTERS,normalizeCanonicalText} from './canonical';
export type {CanonicalHeadlineProps,CanonicalHeadlineAnimation,CanonicalLayoutOptions,CanonicalAlign,CanonicalGlyph} from './canonical';

export {TakeawayCard} from './presentation';

export {ReadableHeadline} from './ReadableHeadline';

export {ChannelName} from './ChannelName';
export type {ChannelNameProps} from './ChannelName';

export {SemanticActorArtwork} from './ActorArtwork';
export type {FunctionalActor,ActorShapeFamily} from './actors';

export {visualAnchorRegistry,visualAnchorAssets,actorReferenceContext,resolveVisualAnchors,visualAnchorHeaderMetrics,visualAnchorOwnerBounds,visualAnchorRowLayout,visualAnchorPlacementFor} from './visualAnchors';
export type {VisualAnchorContext,AnchorCategory,AnchorRelation} from './visualAnchors';
export {VisualAnchorRow} from './VisualAnchorRow';
export type {VisualAnchorPlacement} from './VisualAnchorRow';

export {spreadSparseNodes,sparseDiagramLayout,reserveDiagramBounds,sparseDiagramDefaults,diagramViewAt} from './layout';
export {createPacketReplay,packetReplayTrack,packetMotionDesign} from './packetMotion';
export type {PacketRouteSample,PacketPassWindow} from './packetMotion';

export {EndScreen,resolveEndScreenMessage} from './EndScreen';

export {VideoRoadmap,roadmapCardMetrics,roadmapLayout} from './VideoRoadmap';
export {ImplementationChapter,implementationPolicy,assertImplementationPrompts} from './ImplementationChapter';
export {roadmapCardDesign} from './tokens';
export {cardTextOpacityAt,singleIdeaTiming,narratedItemAt,spokenCueFrame,textRevealDesign} from './textTiming';
export type {CardTextTiming,MeasuredWord} from './textTiming';
export {navigationAt,type NavigationChapter,type ChapterNavigation} from './navigation';

export {CanonicalTypography,canonicalTypographyTokens,canonicalSupportedGlyphs,renderTypographySvg,typographyDataUri} from './canonical';
export type {CanonicalTypographyProps,Treatment} from './canonical';

export {canonicalDisplayFont} from './canonical';

export {actorIdentityPalette} from './tokens';
export {DiagramActorColors,assignActorColors,useDiagramActorAccent} from './actor-colors';
export type {DiagramActor} from './actor-colors';
