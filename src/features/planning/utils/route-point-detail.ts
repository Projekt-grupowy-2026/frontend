import type { RoutePlan, RoutePoint } from '../types/route-plan'
import { formatRouteStartTime } from './format-route-plan'
import { STOP_TYPE_LABELS } from './stop-types'

export function formatRoutePointDetail(plan: RoutePlan, point: RoutePoint) {
  if (point.pointType === 'START') {
    const departure = formatRouteStartTime(plan.plannedStartAt)
    return departure === '—' ? 'start' : `odjazd ${departure}`
  }

  if (point.pointType === 'END') {
    const arrival = formatRouteStartTime(point.plannedArrivalAt ?? plan.plannedEndAt)
    return arrival === '—' ? 'koniec' : `przyjazd ${arrival}`
  }

  const arrival = formatRouteStartTime(point.plannedArrivalAt)
  const stopLabel = point.stopType ? STOP_TYPE_LABELS[point.stopType].toLowerCase() : 'postój'
  const durationMinutes =
    point.plannedDurationSeconds && point.plannedDurationSeconds > 0
      ? Math.round(point.plannedDurationSeconds / 60)
      : null
  const stopDetail = durationMinutes ? `${stopLabel} ${durationMinutes} min` : stopLabel

  return arrival === '—' ? stopDetail : `${arrival}, ${stopDetail}`
}
