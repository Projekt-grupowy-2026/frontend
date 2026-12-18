import type { RoutePlan } from '../types/route-plan'
import { RoutePlanListItem } from './route-plan-list-item'

type RoutePlanListProps = {
  plans: RoutePlan[]
}

export function RoutePlanList({ plans }: RoutePlanListProps) {
  return (
    <ul className="overflow-hidden rounded-xl border bg-card">
      {plans.map((plan) => (
        <RoutePlanListItem key={plan.id} plan={plan} />
      ))}
    </ul>
  )
}
