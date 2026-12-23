import { cn } from '@/lib/utils'
import type { RoutePlanStatus } from '../types/route-plan'
import { routePlanStatusLabel } from '../utils/format-route-plan'

const STATUS_CLASS: Record<RoutePlanStatus, string> = {
  DRAFT: 'bg-secondary text-secondary-foreground',
  ASSIGNED: 'border border-primary/40 bg-accent text-foreground',
}

type RoutePlanStatusBadgeProps = {
  status: RoutePlanStatus
}

export function RoutePlanStatusBadge({ status }: RoutePlanStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        STATUS_CLASS[status],
      )}
    >
      {routePlanStatusLabel(status)}
    </span>
  )
}
