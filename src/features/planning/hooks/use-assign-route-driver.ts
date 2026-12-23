import { useMutation, useQueryClient } from '@tanstack/react-query'
import { assignRouteDriver } from '../api/assign-route-driver'

export function useAssignRouteDriver(routePlanId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (driverParticipantId: string) =>
      assignRouteDriver(routePlanId, { driverParticipantId }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['route-plans'] })
      void queryClient.invalidateQueries({ queryKey: ['route-plan', routePlanId] })
    },
  })
}
