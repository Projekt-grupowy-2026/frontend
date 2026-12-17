import type { RoutePoint } from '../types/route-point'

export const SAMPLE_ROUTE_POINTS: RoutePoint[] = [
  {
    id: 'point-1',
    sequence: 1,
    pointType: 'START',
    name: 'Port Gdynia',
    location: { latitude: 54.5328, longitude: 18.5502 },
  },
  {
    id: 'point-2',
    sequence: 2,
    pointType: 'STOP',
    name: 'Magazyn 1',
    location: { latitude: 54.3721, longitude: 18.631 },
  },
  {
    id: 'point-3',
    sequence: 3,
    pointType: 'STOP',
    name: 'Magazyn 2',
    location: { latitude: 54.352, longitude: 18.594 },
  },
  {
    id: 'point-4',
    sequence: 4,
    pointType: 'END',
    name: 'Port Gdynia',
    location: { latitude: 54.5328, longitude: 18.5502 },
  },
]
