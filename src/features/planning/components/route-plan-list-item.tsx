import { Link } from '@tanstack/react-router'
import { ChevronRightIcon } from 'lucide-react'
import type { RouteListRow } from '../types/route-list-row'
import {
  formatRoutePointsPath,
  formatRouteStartDate,
  formatRouteStartTime,
} from '../utils/format-route-plan'
import { RoutePlanStatusBadge } from './route-plan-status-badge'

type RoutePlanListItemProps = {
  row: RouteListRow
}

export function RoutePlanListItem({ row }: RoutePlanListItemProps) {
  const { plan, displayStatus, driver, nextPoint } = row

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
        {driver ? (
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground"
            >
              {driver.initials}
            </span>
            <span className="truncate font-medium text-foreground">{driver.name}</span>
          </div>
        ) : (
          <Link
            to="/route-plans/$routePlanId/assign"
            params={{ routePlanId: plan.id }}
            className="inline-flex min-h-9 items-center rounded-lg border border-dashed border-primary/50 px-3 text-sm font-medium text-primary transition-colors hover:bg-accent"
          >
            + Przydziel kierowcę
          </Link>
        )}
      </td>

      <td className="px-4 py-3.5 align-middle">
        <RoutePlanStatusBadge status={displayStatus} />
      </td>

      <td className="px-4 py-3.5 align-middle">
        <div className="min-w-0">
          {displayStatus === 'DRAFT' ? (
            <p className="text-sm text-muted-foreground">{nextPoint.detail}</p>
          ) : (
            <>
              <p className="truncate font-medium text-foreground">{nextPoint.name}</p>
              <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <span>{nextPoint.detail}</span>
                {nextPoint.delayMinutes ? (
                  <span className="rounded-md bg-warning px-1.5 py-0.5 font-medium text-warning-foreground">
                    +{nextPoint.delayMinutes} min
                  </span>
                ) : null}
              </p>
            </>
          )}
        </div>
      </td>

      <td className="px-3 py-3.5 align-middle">
        <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground" />
      </td>
    </tr>
  )
}
