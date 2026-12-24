import type {SceneVisualSpec} from './scenes.data';
import implementationPrompts from './implementation-prompts.json';
import type {BadgeTemplate, CardTemplate, PanelTemplate, TemplateIconKind} from '../style2/templates';

export type SceneTemplates = {
  panel: PanelTemplate;
  card: CardTemplate;
  badge: BadgeTemplate;
  icon: TemplateIconKind;
  accent: string;
};

/** Display-only grouping: setup, contract/exchange, then verification/delivery. Canonical copy stays intact. */
export const implementationPromptViews = implementationPrompts.variants.map((variant) => {
  const starts = [
    0,
    variant.prompt.indexOf('Expose only a read-only tool'),
    variant.prompt.indexOf('Test discovery'),
    variant.prompt.length,
  ];
  if (starts.some((offset, index) => index > 0 && offset <= starts[index - 1])) {
    throw Error('qf4 prompt paragraph anchors must match the current copy');
  }
  return {
    ...variant,
    paragraphs: starts.slice(0, -1).map((offset, index) => variant.prompt.slice(offset, starts[index + 1]).trim()),
    highlightTerms: [
      'read-only',
      'MCP',
      'API',
      'per-request authorization',
      'discovery',
      'invalid arguments',
      'denied access',
      'unavailable upstream',
      'stale data',
    ],
  };
});

/** Authored by teaching purpose, never randomized or changed each frame. */
export const templatesFor = (spec: SceneVisualSpec): SceneTemplates => {
  const id = spec.sceneId;
  if (id.startsWith('CH01')) return {panel: 'steps', card: 'icon-row', badge: 'tag', icon: 'integration', accent: '#3BCFFF'};
  if (id.startsWith('CH02')) return {panel: 'status', card: 'status', badge: 'signal', icon: 'warning', accent: '#FFAF7E'};
  if (id.startsWith('CH03')) return {panel: 'icon-list', card: 'icon-row', badge: 'bracket', icon: 'tool', accent: '#49CCFF'};
  if (id.startsWith('CH04')) return {panel: 'fields', card: 'icon-row', badge: 'stack', icon: 'data', accent: '#62E3BF'};
  if (id.startsWith('CH05')) return {panel: 'status', card: 'status', badge: 'signal', icon: 'shield', accent: '#FFAF7E'};
  if (id.startsWith('CH06')) return {panel: 'steps', card: 'step', badge: 'tab', icon: 'tool', accent: '#42CFFF'};
  return {panel: 'fields', card: 'icon-row', badge: 'tab', icon: 'result', accent: '#69D9EE'};
};
