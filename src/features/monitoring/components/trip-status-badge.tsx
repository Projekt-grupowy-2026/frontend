import { cn } from '@/lib/utils'
import type { TripStatus } from '../types/trip'
import { TRIP_STATUS_LABELS } from '../utils/trip-status'

const STATUS_CLASS: Record<TripStatus, string> = {
  PLANNED: 'border border-primary/40 bg-accent text-foreground',
  IN_PROGRESS: 'bg-primary text-primary-foreground',
  COMPLETED: 'bg-success text-success-foreground',
}

export function TripStatusBadge({ status }: { status: TripStatus }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap',
        STATUS_CLASS[status],
      )}
    >
      {TRIP_STATUS_LABELS[status]}
    </span>
  )
}
