import { cn } from '@/lib/utils'
import type { RouteListDisplayStatus } from '../types/route-list-row'
import { routeListStatusLabel } from '../utils/format-route-plan'

const STATUS_CLASS: Record<RouteListDisplayStatus, string> = {
  IN_PROGRESS: 'bg-primary text-primary-foreground',
  ASSIGNED: 'border border-primary/40 bg-accent text-foreground',
  DRAFT: 'bg-secondary text-secondary-foreground',
  COMPLETED: 'bg-success text-success-foreground',
}

type RoutePlanStatusBadgeProps = {
  status: RouteListDisplayStatus
}

export function RoutePlanStatusBadge({ status }: RoutePlanStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        STATUS_CLASS[status],
      )}
    >
      {routeListStatusLabel(status)}
    </span>
  )
}
