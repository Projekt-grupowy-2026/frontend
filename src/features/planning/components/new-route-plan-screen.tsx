import { useNavigate } from '@tanstack/react-router'
import { useCreateRoutePlan } from '../hooks/use-create-route-plan'
import type { RoutePlanFormValues } from '../utils/route-plan-form-schema'
import { toRoutePlanRequest } from '../utils/to-route-plan-request'
import { RoutePlanForm, type RoutePlanFormNextStep } from './route-plan-form'

export function NewRoutePlanScreen() {
  const navigate = useNavigate()
  const createRoutePlan = useCreateRoutePlan()

  function handleSubmit(values: RoutePlanFormValues, nextStep: RoutePlanFormNextStep) {
    createRoutePlan.mutate(toRoutePlanRequest(values), {
      onSuccess: (routePlan) => {
        if (nextStep === 'assign') {
          void navigate({
            to: '/route-plans/$routePlanId/assign',
            params: { routePlanId: routePlan.id },
          })
          return
        }
        void navigate({ to: '/route-plans' })
      },
    })
  }

  return (
    <RoutePlanForm
      isSaving={createRoutePlan.isPending}
      saveFailed={createRoutePlan.isError}
      onSubmit={handleSubmit}
    />
  )
}
