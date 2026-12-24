import {resolveSceneParticipants} from '../style2/participation';
import type {ActorId, RouteKey, SceneVisualSpec} from './scenes.data';

export const routeActors: Record<RouteKey, readonly [ActorId, ActorId]> = {
  guestToHost: ['guest', 'host'],
  hostToGuest: ['host', 'guest'],
  hostToAdapter: ['host', 'adapter'],
  adapterToHost: ['adapter', 'host'],
  adapterToApi: ['adapter', 'api'],
  apiToAdapter: ['api', 'adapter'],
  hostToApi: ['host', 'api'],
  apiToHost: ['api', 'host'],
  hostToClient: ['host', 'client'],
  clientToHost: ['client', 'host'],
  hostToServer: ['host', 'server'],
  serverToHost: ['server', 'host'],
  clientToServer: ['client', 'server'],
  serverToClient: ['server', 'client'],
  serverToApi: ['server', 'api'],
  apiToServer: ['api', 'server'],
  apiToHotel: ['api', 'hotel'],
  hotelToApi: ['hotel', 'api'],
  appsToServices: ['apps', 'services'],
  appsToClient: ['apps', 'client'],
  clientToApps: ['client', 'apps'],
  serverToServices: ['server', 'services'],
  servicesToServer: ['services', 'server'],
  appsToServer: ['apps', 'server'],
  serverToApps: ['server', 'apps'],
};

export const visibleActorsForScene = (spec: SceneVisualSpec) => {
  const flows = spec.flows.map((flow) => routeActors[flow.route]);
  return resolveSceneParticipants<ActorId>(spec.activeActors, {
    flows,
    groups: spec.showHostBoundary ? [{owner: 'host', members: ['client']}] : [],
  });
};
