import type { GeoPoint } from '@/types/geo'

export type { GeoPoint }

export type RoutePointType = 'START' | 'STOP' | 'END'

export type RoutePoint = {
  id: string
  sequence: number
  pointType: RoutePointType
  name: string
  location: GeoPoint
}
