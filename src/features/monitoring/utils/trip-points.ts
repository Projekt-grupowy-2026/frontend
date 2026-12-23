import type { StopType, TripRoutePoint } from '../types/trip'

const STOP_TYPE_LABELS: Record<StopType, string> = {
  UNLOADING: 'rozładunek',
  LOADING: 'załadunek',
  DRIVER_BREAK: 'przerwa kierowcy',
  OTHER: 'inny postój',
}

export function describeTripPoint(point: TripRoutePoint) {
  if (point.pointType === 'START') return 'start'
  if (point.pointType === 'END') return 'koniec'

  const kind = point.stopType ? STOP_TYPE_LABELS[point.stopType] : 'postój'
  if (point.plannedDurationSeconds === undefined) return kind
  return `${kind}, ${Math.round(point.plannedDurationSeconds / 60)} min`
}

export function sortTripPoints(points: TripRoutePoint[]) {
  return [...points].sort((a, b) => a.sequence - b.sequence)
}
