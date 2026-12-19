import type { RouteListRow } from '../types/route-list-row'

export function summarizeRouteList(rows: RouteListRow[]) {
  const inProgress = rows.filter((row) => row.displayStatus === 'IN_PROGRESS').length
  const withoutDriver = rows.filter((row) => row.driver === null).length

  return {
    total: rows.length,
    inProgress,
    withoutDriver,
  }
}

export function formatRouteListSummary(rows: RouteListRow[]) {
  const { total, inProgress, withoutDriver } = summarizeRouteList(rows)
  const parts = [`${total} ${total === 1 ? 'trasa' : 'tras'}`]

  if (inProgress > 0) {
    parts.push(`${inProgress} w trakcie`)
  }
  if (withoutDriver > 0) {
    parts.push(`${withoutDriver} bez kierowcy`)
  }

  return parts.join(', ')
}
