import type { RoutePlan, RoutePlanStatus, RoutePoint } from '../types/route-plan'

const timeFormatter = new Intl.DateTimeFormat('pl-PL', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

const dayMonthFormatter = new Intl.DateTimeFormat('pl-PL', {
  day: '2-digit',
  month: '2-digit',
})

const fullDateFormatter = new Intl.DateTimeFormat('pl-PL', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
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

export function formatRouteFullDate(value: string | null) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return fullDateFormatter.format(date)
}

export function formatRouteTimeRange(start: string | null, end: string | null) {
  const startTime = formatRouteStartTime(start)
  const endTime = formatRouteStartTime(end)
  if (startTime === '—' && endTime === '—') return '—'
  if (endTime === '—') return startTime
  if (startTime === '—') return endTime
  return `${startTime}–${endTime}`
}

export function formatRoutePointsPath(points: RoutePoint[]) {
  return points
    .slice()
    .sort((a, b) => a.sequence - b.sequence)
    .map((point) => point.name)
    .join(' → ')
}

export function routePlanStatusLabel(status: RoutePlanStatus) {
  switch (status) {
    case 'DRAFT':
      return 'Szkic'
    case 'ASSIGNED':
      return 'Przydzielona'
  }
}

/** Pierwszy punkt po starcie — na liście jako „następny” planowany punkt. */
export function getNextPlannedPoint(plan: RoutePlan): RoutePoint | undefined {
  return plan.points
    .slice()
    .sort((a, b) => a.sequence - b.sequence)
    .find((point) => point.pointType !== 'START')
}
