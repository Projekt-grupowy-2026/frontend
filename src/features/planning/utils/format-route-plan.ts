import type { RouteListDisplayStatus } from '../types/route-list-row'
import type { RoutePoint } from '../types/route-plan'

const timeFormatter = new Intl.DateTimeFormat('pl-PL', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

const dayMonthFormatter = new Intl.DateTimeFormat('pl-PL', {
  day: '2-digit',
  month: '2-digit',
})

export function formatRouteStartTime(value: string | null) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return timeFormatter.format(date)
}

export function formatRouteStartDate(value: string | null) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return dayMonthFormatter.format(date)
}

export function formatRoutePointsPath(points: RoutePoint[]) {
  return points
    .slice()
    .sort((a, b) => a.sequence - b.sequence)
    .map((point) => point.name)
    .join(' → ')
}

export function routeListStatusLabel(status: RouteListDisplayStatus) {
  switch (status) {
    case 'IN_PROGRESS':
      return 'W trakcie'
    case 'ASSIGNED':
      return 'Przydzielona'
    case 'DRAFT':
      return 'Szkic'
    case 'COMPLETED':
      return 'Zakończona'
  }
}
