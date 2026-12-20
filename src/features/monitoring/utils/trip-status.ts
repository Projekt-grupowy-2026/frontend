import type { TripStatus } from '../types/trip'

export const TRIP_STATUS_LABELS: Record<TripStatus, string> = {
  PLANNED: 'Zaplanowany',
  IN_PROGRESS: 'W trakcie',
  COMPLETED: 'Zakończony',
}

export type TripFilter = 'ACTIVE' | TripStatus | 'ALL'

export const TRIP_FILTERS: { value: TripFilter; label: string }[] = [
  { value: 'ACTIVE', label: 'Aktywne' },
  { value: 'IN_PROGRESS', label: 'W trakcie' },
  { value: 'PLANNED', label: 'Zaplanowane' },
  { value: 'COMPLETED', label: 'Zakończone' },
  { value: 'ALL', label: 'Wszystkie' },
]

export function matchesTripFilter(status: TripStatus, filter: TripFilter) {
  if (filter === 'ALL') return true
  if (filter === 'ACTIVE') return status !== 'COMPLETED'
  return status === filter
}
