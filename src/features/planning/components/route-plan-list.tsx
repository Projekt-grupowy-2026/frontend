import type { RoutePlan } from '../types/route-plan'
import { RoutePlanListItem } from './route-plan-list-item'

type RoutePlanListProps = {
  plans: RoutePlan[]
}

export function RoutePlanList({ plans }: RoutePlanListProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/50 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <th scope="col" className="px-4 py-3 font-medium">
              Trasa
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Start
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Następny punkt
            </th>
            <th scope="col" className="w-10 px-3 py-3">
              <span className="sr-only">Szczegóły</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {plans.map((plan) => (
            <RoutePlanListItem key={plan.id} plan={plan} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
