/** Which events have a score calculator, and which of those have a track to plan. Small, so any page can ask. */
export type Planner = 'hover' | 'scrambler' | 'vehicle';

export const PLANNER_NAMES: Record<Planner, string> = { hover: 'Track simulator', scrambler: 'Path planner', vehicle: 'Drive planner' };

export const BUILD_EVENTS: Record<string, { planner?: Planner }> = {
  'hovercraft': { planner: 'hover' },
  'boomilever': {},
  'electric-vehicle': { planner: 'vehicle' },
  'scrambler': { planner: 'scrambler' },
  'mission-possible': {},
  'roller-coaster': {},
  'elastic-launch-glider': {},
  'wright-stuff': {},
  'ping-pong-parachute': {},
  'thermodynamics': {},
  'hydraulics': {},
};

export const hasBuildTool = (id?: string | null): id is string => !!id && Object.keys(BUILD_EVENTS).includes(id);
