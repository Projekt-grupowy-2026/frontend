import { cn } from '@/lib/utils'
import type { RoutePlanStatus } from '../types/route-plan'
import { routePlanStatusLabel } from '../utils/format-route-plan'

const STATUS_CLASS: Record<RoutePlanStatus, string> = {
  DRAFT: 'bg-secondary text-secondary-foreground',
  ASSIGNED: 'bg-success text-success-foreground',
}

type RoutePlanStatusBadgeProps = {
  status: RoutePlanStatus
}

export function RoutePlanStatusBadge({ status }: RoutePlanStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
        STATUS_CLASS[status],
      )}
    >
      {routePlanStatusLabel(status)}
    </span>
  )
}
