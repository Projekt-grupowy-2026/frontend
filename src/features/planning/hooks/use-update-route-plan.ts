import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateRoutePlan } from '../api/update-route-plan'
import type { RoutePlanRequest } from '../types/route-plan-request'

export function useUpdateRoutePlan(routePlanId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: RoutePlanRequest) => updateRoutePlan(routePlanId, request),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['route-plans'] })
      void queryClient.invalidateQueries({ queryKey: ['route-plan', routePlanId] })
    },
  })
}
