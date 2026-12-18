import { Link } from '@tanstack/react-router'
import { ArrowRightIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { RoutePlan } from '../types/route-plan'
import { formatRoutePlanDateTime } from '../utils/format-route-plan'
import { RoutePlanStatusBadge } from './route-plan-status-badge'

type RoutePlanListItemProps = {
  plan: RoutePlan
}

export function RoutePlanListItem({ plan }: RoutePlanListItemProps) {
  const stopCount = plan.points.filter((point) => point.pointType === 'STOP').length

  return (
    <li className="flex flex-col gap-3 border-b border-border px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="truncate text-base font-semibold text-foreground">{plan.name}</h2>
          <RoutePlanStatusBadge status={plan.status} />
        </div>
        <p className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
          <span className="truncate">{plan.startPointName}</span>
          <ArrowRightIcon aria-hidden className="size-3.5 shrink-0" />
          <span className="truncate">{plan.endPointName}</span>
        </p>
        <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <div className="flex gap-1">
            <dt>Start:</dt>
            <dd>{formatRoutePlanDateTime(plan.plannedStartAt)}</dd>
          </div>
          <div className="flex gap-1">
            <dt>Koniec:</dt>
            <dd>{formatRoutePlanDateTime(plan.plannedEndAt)}</dd>
          </div>
          <div className="flex gap-1">
            <dt>Postoje:</dt>
            <dd>{stopCount}</dd>
          </div>
        </dl>
      </div>

      {plan.status === 'DRAFT' ? (
        <Link
          to="/route-plans/$routePlanId/assign"
          params={{ routePlanId: plan.id }}
          className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'w-full sm:w-auto')}
        >
          Przydziel
        </Link>
      ) : (
        <p className="text-xs font-medium text-muted-foreground sm:text-right">Kierowca przydzielony</p>
      )}
    </li>
  )
}
