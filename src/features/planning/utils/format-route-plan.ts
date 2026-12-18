import type { RoutePlanStatus } from '../types/route-plan'

const dateTimeFormatter = new Intl.DateTimeFormat('pl-PL', {
  dateStyle: 'short',
  timeStyle: 'short',
})

export function formatRoutePlanDateTime(value: string | null) {
  if (!value) {
    return '—'
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return '—'
  }

  return dateTimeFormatter.format(date)
}

export function routePlanStatusLabel(status: RoutePlanStatus) {
  switch (status) {
    case 'DRAFT':
      return 'Szkic'
    case 'ASSIGNED':
      return 'Przydzielona'
  }
}
