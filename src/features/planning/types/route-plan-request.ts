import type { GeoPoint, RoutePointType, StopType } from './route-plan'

export type RoutePointRequest = {
  pointType: RoutePointType
  name: string
  location: GeoPoint
  stopType?: StopType
  plannedDurationSeconds?: number
}

export type RoutePlanRequest = {
  name: string
  plannedStartAt: string | null
  points: RoutePointRequest[]
}
