import type { RoutePoint } from './route-point'

export type TripStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED'

export type StopType = 'UNLOADING' | 'LOADING' | 'DRIVER_BREAK' | 'OTHER'

export type Trip = {
  id: string
  assignmentId: string
  routePlanId: string
  status: TripStatus
  startedAt: string | null
  completedAt: string | null
}

export type TripListItem = Trip & {
  lastPosition: unknown
  eta: unknown
}

export type TripListResponse = {
  items: TripListItem[]
}

export type TripRoutePoint = RoutePoint & {
  stopType?: StopType
  plannedDurationSeconds?: number
}

export type TripRoutePlan = {
  id: string
  name: string
  plannedStartAt: string | null
  plannedEndAt: string | null
  startPointName: string
  endPointName: string
  points: TripRoutePoint[]
}

export type TripDetails = {
  trip: Trip
  route: TripRoutePlan
  steps: unknown[]
}

export type TripRouteSummary = {
  id: string
  name: string
  plannedStartAt: string | null
  startPointName: string
  endPointName: string
}

export type TripRouteSummaryPage = {
  items: TripRouteSummary[]
}
