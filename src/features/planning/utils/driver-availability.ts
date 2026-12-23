import type { Driver, RoutePlan } from '../types/route-plan'
import {
  formatRouteStartDate,
  formatRouteTimeRange,
} from './format-route-plan'

export type DriverAvailability =
  | { kind: 'available'; detail: string | null }
  | { kind: 'collision'; detail: string }

function parseTime(value: string | null) {
  if (!value) return null
  const time = new Date(value).getTime()
  return Number.isNaN(time) ? null : time
}

function rangesOverlap(
  startA: string | null,
  endA: string | null,
  startB: string | null,
  endB: string | null,
) {
  const aStart = parseTime(startA)
  const aEnd = parseTime(endA) ?? aStart
  const bStart = parseTime(startB)
  const bEnd = parseTime(endB) ?? bStart
  if (aStart === null || aEnd === null || bStart === null || bEnd === null) return false
  return aStart < bEnd && bStart < aEnd
}

function assignedRoutesForDriver(driver: Driver, routes: RoutePlan[], currentPlanId: string) {
  return routes
    .filter(
      (route) =>
        route.id !== currentPlanId &&
        route.status === 'ASSIGNED' &&
        route.driver?.id === driver.id,
    )
    .slice()
    .sort((a, b) => {
      const aTime = parseTime(a.plannedStartAt) ?? 0
      const bTime = parseTime(b.plannedStartAt) ?? 0
      return bTime - aTime
    })
}

export function getDriverAvailability(
  driver: Driver,
  plan: RoutePlan,
  routes: RoutePlan[],
): DriverAvailability {
  const assigned = assignedRoutesForDriver(driver, routes, plan.id)
  const collision = assigned.find((route) =>
    rangesOverlap(plan.plannedStartAt, plan.plannedEndAt, route.plannedStartAt, route.plannedEndAt),
  )

  if (collision) {
    const date = formatRouteStartDate(collision.plannedStartAt)
    const timeRange = formatRouteTimeRange(collision.plannedStartAt, collision.plannedEndAt)
    return {
      kind: 'collision',
      detail: `${date}, ${timeRange} jedzie ${collision.name}. Godziny się nakładają.`,
    }
  }

  const planDate = formatRouteStartDate(plan.plannedStartAt)
  const lastRoute = assigned[0]
  if (planDate === '—' && !lastRoute) return { kind: 'available', detail: null }

  const parts: string[] = []
  if (planDate !== '—') parts.push(`Wolny ${planDate}`)
  if (lastRoute) {
    const lastDate = formatRouteStartDate(lastRoute.plannedStartAt)
    parts.push(lastDate === '—' ? `ostatnia trasa ${lastRoute.name}` : `ostatnia trasa ${lastDate}`)
  }

  return { kind: 'available', detail: parts.join(', ') || null }
}

export function availableOnlyLabel(plan: RoutePlan) {
  const date = formatRouteStartDate(plan.plannedStartAt)
  return date === '—' ? 'Tylko dostępni' : `Tylko dostępni ${date}`
}

export function driverAvailabilityLabel(availability: DriverAvailability) {
  return availability.kind === 'collision' ? 'Kolizja' : 'Dostępny'
}
