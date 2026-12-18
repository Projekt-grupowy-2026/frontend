/** Typy zgodne z RoutePlan / RoutePoint z backend `docs/api/openapi.yaml` (listRoutes). */

export type GeoPoint = {
  latitude: number
  longitude: number
}

export type RoutePointType = 'START' | 'STOP' | 'END'

export type StopType = 'UNLOADING' | 'LOADING' | 'DRIVER_BREAK' | 'OTHER'

export type RoutePlanStatus = 'DRAFT' | 'ASSIGNED'

export type RoutePoint = {
  id: string
  sequence: number
  pointType: RoutePointType
  name: string
  location: GeoPoint
  stopType?: StopType | null
  plannedDurationSeconds?: number
}

export type RoutePlan = {
  id: string
  name: string
  status: RoutePlanStatus
  plannedStartAt: string | null
  startPointName: string
  endPointName: string
  plannedEndAt: string | null
  createdAt: string
  updatedAt: string
  points: RoutePoint[]
}

export type RoutePlanListResponse = {
  items: RoutePlan[]
  page: number
  size: number
  totalItems: number
}
