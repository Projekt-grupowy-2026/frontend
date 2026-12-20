import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createRoutePlan } from '../api/create-route-plan'

export function useCreateRoutePlan() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createRoutePlan,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['route-plans'] }),
  })
}
