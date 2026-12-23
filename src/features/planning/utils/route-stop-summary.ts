import type { RoutePlan } from '../types/route-plan'
import { formatRouteDistanceKm } from './route-distance'
import { formatRouteDrivingTime } from './route-driving-time'

const stopCountRules = new Intl.PluralRules('pl')

export function formatStopCount(count: number) {
  switch (stopCountRules.select(count)) {
    case 'one':
      return `${count} postój`
    case 'few':
      return `${count} postoje`
    default:
      return `${count} postojów`
  }
}

export function formatRouteStopSummary(plan: RoutePlan) {
  const stops = plan.points.filter((point) => point.pointType === 'STOP').length
  return stops === 0 ? 'bez postojów' : formatStopCount(stops)
}

export function formatRoutePlanFooter(plan: RoutePlan) {
  return [formatRouteDistanceKm(plan), formatRouteDrivingTime(plan), formatRouteStopSummary(plan)]
    .filter(Boolean)
    .join(', ')
}
