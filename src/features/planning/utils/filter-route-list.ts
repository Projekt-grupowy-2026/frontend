import type { RoutePlan } from '../types/route-plan'
import type { RoutePlansFiltersState } from '../types/route-plans-filters'
import { formatRoutePointsPath } from './format-route-plan'

function toLocalDayKey(iso: string | null) {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function filterRoutePlans(plans: RoutePlan[], filters: RoutePlansFiltersState) {
  const query = filters.query.trim().toLowerCase()

  return plans.filter((plan) => {
    if (filters.status !== 'ALL' && plan.status !== filters.status) {
      return false
    }

    if (filters.day) {
      const startDay = toLocalDayKey(plan.plannedStartAt)
      if (startDay !== filters.day) {
        return false
      }
    }

    if (!query) {
      return true
    }

    const haystack = [plan.name, formatRoutePointsPath(plan.points)].join(' ').toLowerCase()
    return haystack.includes(query)
  })
}
