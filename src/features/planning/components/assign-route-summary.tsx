import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/utils'
import type { RoutePlan } from '../types/route-plan'
import {
  formatRouteFullDate,
  formatRouteTimeRange,
} from '../utils/format-route-plan'
import { pointLetter } from '../utils/point-letter'
import { formatRoutePointDetail } from '../utils/route-point-detail'
import { formatRoutePlanFooter } from '../utils/route-stop-summary'
import { RoutePlanStatusBadge } from './route-plan-status-badge'

type AssignRouteSummaryProps = {
  plan: RoutePlan
}

export function AssignRouteSummary({ plan }: AssignRouteSummaryProps) {
  const points = plan.points.slice().sort((a, b) => a.sequence - b.sequence)

  return (
    <section className="flex h-fit flex-col rounded-xl border border-border bg-card px-5 py-5">
      <div className="self-start">
        <RoutePlanStatusBadge status={plan.status} />
      </div>
      <h2 className="mt-3 text-xl font-semibold text-foreground">{plan.name}</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {formatRouteFullDate(plan.plannedStartAt)},{' '}
        {formatRouteTimeRange(plan.plannedStartAt, plan.plannedEndAt)}
      </p>

      <ol className="mt-5 flex flex-col">
        {points.map((point, index) => {
          const isLast = index === points.length - 1
          const tone = point.pointType === 'STOP' ? 'stop' : 'endpoint'

          return (
            <li key={point.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span
                  aria-hidden
                  className={cn(
                    'flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold',
                    tone === 'endpoint'
                      ? 'bg-foreground text-white'
                      : 'bg-highlight text-highlight-foreground',
                  )}
                >
                  {pointLetter(index)}
                </span>
                {isLast ? null : <span aria-hidden className="w-px flex-1 bg-border" />}
              </div>
              <div className={cn('min-w-0 pb-4', isLast && 'pb-0')}>
                <p className="font-semibold text-foreground">{point.name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {formatRoutePointDetail(plan, point)}
                </p>
              </div>
            </li>
          )
        })}
      </ol>

      <p className="mt-5 text-sm text-muted-foreground">{formatRoutePlanFooter(plan)}</p>
      {plan.status === 'DRAFT' ? (
        <Link
          to="/route-plans/$routePlanId/edit"
          params={{ routePlanId: plan.id }}
          className="mt-3 w-fit text-sm font-medium text-primary hover:underline"
        >
          Edytuj trasę
        </Link>
      ) : null}
    </section>
  )
}
