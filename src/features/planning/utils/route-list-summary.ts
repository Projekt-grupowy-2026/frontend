import type { RoutePlan } from '../types/route-plan'

const routeCountRules = new Intl.PluralRules('pl')

export function formatRouteCount(count: number) {
  switch (routeCountRules.select(count)) {
    case 'one':
      return `${count} trasa`
    case 'few':
      return `${count} trasy`
    default:
      return `${count} tras`
  }
}

export function formatRouteListSummary(plans: RoutePlan[]) {
  const withoutDriver = plans.filter((plan) => plan.status === 'DRAFT').length
  const parts = [formatRouteCount(plans.length)]

  if (withoutDriver > 0) {
    parts.push(`${withoutDriver} bez kierowcy`)
  }

  return parts.join(', ')
}
