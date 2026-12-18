import type { RouteListRow } from '../types/route-list-row'
import type { RoutePlansFiltersState } from '../types/route-plans-filters'
import { formatRoutePointsPath } from './format-route-plan'

function toDayKey(iso: string | null) {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  return date.toISOString().slice(0, 10)
}

export function filterRouteListRows(rows: RouteListRow[], filters: RoutePlansFiltersState) {
  const query = filters.query.trim().toLowerCase()

  return rows.filter((row) => {
    if (filters.status !== 'ALL' && row.displayStatus !== filters.status) {
      return false
    }

    if (filters.day) {
      const startDay = toDayKey(row.plan.plannedStartAt)
      if (startDay !== filters.day) {
        return false
      }
    }

    if (!query) {
      return true
    }

    const haystack = [
      row.plan.name,
      formatRoutePointsPath(row.plan.points),
      row.driver?.name ?? '',
      row.nextPoint.name,
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(query)
  })
}
