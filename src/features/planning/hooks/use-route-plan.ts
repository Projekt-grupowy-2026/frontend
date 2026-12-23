import { useQuery } from '@tanstack/react-query'
import { getRoutePlan } from '../api/get-route-plan'

export function useRoutePlan(routePlanId: string) {
  return useQuery({
    queryKey: ['route-plan', routePlanId],
    queryFn: () => getRoutePlan(routePlanId),
  })
}
