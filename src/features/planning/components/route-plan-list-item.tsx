import { Link } from '@tanstack/react-router'
import { ChevronRightIcon } from 'lucide-react'
import type { RoutePlan } from '../types/route-plan'
import {
  formatRoutePointsPath,
  formatRouteStartDate,
  formatRouteStartTime,
  getNextPlannedPoint,
} from '../utils/format-route-plan'
import { RoutePlanStatusBadge } from './route-plan-status-badge'

type RoutePlanListItemProps = {
  plan: RoutePlan
}

export function RoutePlanListItem({ plan }: RoutePlanListItemProps) {
  const nextPoint = getNextPlannedPoint(plan)

  return (
    <tr className="border-b border-border last:border-b-0 hover:bg-muted/40">
      <td className="px-4 py-3.5 align-middle">
        <div className="min-w-0">
          <p className="truncate font-semibold text-foreground">{plan.name}</p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {formatRoutePointsPath(plan.points)}
          </p>
        </div>
      </td>

      <td className="px-4 py-3.5 align-middle whitespace-nowrap">
        <p className="font-medium text-foreground">{formatRouteStartTime(plan.plannedStartAt)}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {formatRouteStartDate(plan.plannedStartAt)}
        </p>
      </td>

      <td className="px-4 py-3.5 align-middle">
        <RoutePlanStatusBadge status={plan.status} />
      </td>

      <td className="px-4 py-3.5 align-middle">
        {plan.status === 'DRAFT' ? (
          <Link
            to="/route-plans/$routePlanId/assign"
            params={{ routePlanId: plan.id }}
            className="inline-flex min-h-9 items-center rounded-lg border border-dashed border-primary/50 px-3 text-sm font-medium text-primary transition-colors hover:bg-accent"
          >
            + Przydziel kierowcę
          </Link>
        ) : nextPoint ? (
          <div className="min-w-0">
            <p className="truncate font-medium text-foreground">{nextPoint.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {formatRouteStartTime(nextPoint.plannedArrivalAt)}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">—</p>
        )}
      </td>

      <td className="px-3 py-3.5 align-middle">
        <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground" />
      </td>
    </tr>
  )
}
