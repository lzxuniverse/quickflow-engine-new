import type {NodeMaterial,NodeRole} from '../style2/tokens';

/** Episode art direction, not engine role-to-color defaults. */
export const webhookMaterials:Record<NodeRole,NodeMaterial> = {
  client:{top:'#C4F6FF',front:'#43C3F0',side:'#267FB4',rim:'#E8FCFF',inset:'#164A69',lit:'#B1F0FF'},
  verifier:{top:'#FFF0B8',front:'#ECA52F',side:'#885015',rim:'#FFF8DE',inset:'#62421F',lit:'#FFE3A1'},
  server:{top:'#EEE4FF',front:'#9765EF',side:'#52318E',rim:'#FCF7FF',inset:'#4A3387',lit:'#E2D3FF'},
};
