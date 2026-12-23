import type { TripListItem, TripRouteSummary, TripStatus } from '../types/trip'

export type TripRow = {
  trip: TripListItem
  route: TripRouteSummary | undefined
}

const STATUS_ORDER: Record<TripStatus, number> = {
  IN_PROGRESS: 0,
  PLANNED: 1,
  COMPLETED: 2,
}

function timeOf(value: string | null | undefined) {
  return value ? Date.parse(value) : Number.MAX_SAFE_INTEGER
}

function compareTripRows(a: TripRow, b: TripRow) {
  const byStatus = STATUS_ORDER[a.trip.status] - STATUS_ORDER[b.trip.status]
  if (byStatus !== 0) return byStatus
  if (a.trip.status === 'PLANNED') {
    return timeOf(a.route?.plannedStartAt) - timeOf(b.route?.plannedStartAt)
  }
  if (a.trip.status === 'IN_PROGRESS') {
    return timeOf(b.trip.startedAt) - timeOf(a.trip.startedAt)
  }
  return timeOf(b.trip.completedAt) - timeOf(a.trip.completedAt)
}

export function toTripRows(trips: TripListItem[], routes: TripRouteSummary[]): TripRow[] {
  const routesById = new Map(routes.map((route) => [route.id, route]))
  return trips
    .map((trip) => ({ trip, route: routesById.get(trip.routePlanId) }))
    .sort(compareTripRows)
}
