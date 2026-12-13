import type {NodeMaterial,NodeRole} from '../style2/tokens';

/** Episode art direction, not engine role-to-color defaults. */
export const webhookMaterials:Record<NodeRole,NodeMaterial> = {
  client:{top:'#8EE5FF',front:'#238CC9',side:'#155883',rim:'#CAF4FF',inset:'#124568',lit:'#83E6FF'},
  verifier:{top:'#FFE6A0',front:'#D99624',side:'#955F21',rim:'#FFF1C2',inset:'#51371B',lit:'#FFD476'},
  server:{top:'#C1B4FF',front:'#8266D9',side:'#514098',rim:'#E5DCFF',inset:'#392A70',lit:'#C8B7FF'},
};
