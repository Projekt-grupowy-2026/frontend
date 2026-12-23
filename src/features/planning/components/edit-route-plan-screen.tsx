import { Link, useNavigate } from '@tanstack/react-router'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRoutePlan } from '../hooks/use-route-plan'
import { useUpdateRoutePlan } from '../hooks/use-update-route-plan'
import { routePlanLoadErrorMessage } from '../utils/assign-driver-error'
import type { RoutePlanFormValues } from '../utils/route-plan-form-schema'
import { toRoutePlanFormValues } from '../utils/to-route-plan-form-values'
import { toRoutePlanRequest } from '../utils/to-route-plan-request'
import { RoutePlanForm, type RoutePlanFormNextStep } from './route-plan-form'
import { RoutePlansError } from './route-plans-error'

type EditRoutePlanScreenProps = {
  routePlanId: string
}

export function EditRoutePlanScreen({ routePlanId }: EditRoutePlanScreenProps) {
  const navigate = useNavigate()
  const routePlanQuery = useRoutePlan(routePlanId)
  const updateRoutePlan = useUpdateRoutePlan(routePlanId)
  const assignLink = {
    to: '/route-plans/$routePlanId/assign' as const,
    params: { routePlanId },
  }

  function handleSubmit(values: RoutePlanFormValues, nextStep: RoutePlanFormNextStep) {
    updateRoutePlan.mutate(toRoutePlanRequest(values), {
      onSuccess: () => {
        if (nextStep === 'assign') {
          void navigate(assignLink)
          return
        }
        void navigate({ to: '/route-plans' })
      },
    })
  }

  if (routePlanQuery.status === 'pending') {
    return (
      <div role="status" aria-live="polite" className="flex flex-1 flex-col gap-6">
        <p className="sr-only">Ładowanie trasy do edycji</p>
        <div className="h-10 w-48 animate-pulse rounded bg-muted" />
        <div className="h-80 animate-pulse rounded-xl bg-muted" />
      </div>
    )
  }

  if (routePlanQuery.status === 'error') {
    return (
      <RoutePlansError
        title="Nie udało się wczytać trasy"
        message={routePlanLoadErrorMessage(routePlanQuery.error)}
        onRetry={() => {
          void routePlanQuery.refetch()
        }}
      />
    )
  }

  if (routePlanQuery.data.status !== 'DRAFT') {
    return (
      <section className="rounded-xl border border-border bg-card px-5 py-6">
        <h1 className="text-2xl font-bold text-foreground">Edytuj trasę</h1>
        <p className="mt-2 text-muted-foreground">
          Przydzielonej trasy nie można już zmieniać.
        </p>
        <Link
          to="/route-plans"
          className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'mt-4')}
        >
          Wróć do listy
        </Link>
      </section>
    )
  }

  return (
    <RoutePlanForm
      title="Edytuj trasę"
      defaultValues={toRoutePlanFormValues(routePlanQuery.data)}
      backLink={assignLink}
      cancelLink={assignLink}
      isSaving={updateRoutePlan.isPending}
      saveFailed={updateRoutePlan.isError}
      onSubmit={handleSubmit}
    />
  )
}
