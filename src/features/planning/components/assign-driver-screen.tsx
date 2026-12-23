import { useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAssignRouteDriver } from '../hooks/use-assign-route-driver'
import { useDrivers } from '../hooks/use-drivers'
import { useRoutePlan } from '../hooks/use-route-plan'
import { useRoutePlans } from '../hooks/use-route-plans'
import {
  assignDriverErrorMessage,
  routePlanLoadErrorMessage,
} from '../utils/assign-driver-error'
import { AssignDriverPicker } from './assign-driver-picker'
import { AssignRouteSummary } from './assign-route-summary'
import { RoutePlansError } from './route-plans-error'

type AssignDriverScreenProps = {
  routePlanId: string
}

export function AssignDriverScreen({ routePlanId }: AssignDriverScreenProps) {
  const navigate = useNavigate()
  const routePlanQuery = useRoutePlan(routePlanId)
  const driversQuery = useDrivers()
  const routePlansQuery = useRoutePlans()
  const assignDriver = useAssignRouteDriver(routePlanId)
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null)
  const [driverQuery, setDriverQuery] = useState('')
  const [availableOnly, setAvailableOnly] = useState(false)

  const isLoading =
    routePlanQuery.status === 'pending' ||
    driversQuery.status === 'pending' ||
    routePlansQuery.status === 'pending'
  const loadError = routePlanQuery.error ?? driversQuery.error

  function handleAssign() {
    if (!selectedDriverId) return

    assignDriver.mutate(selectedDriverId, {
      onSuccess: () => {
        void navigate({ to: '/route-plans' })
      },
    })
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Link
          to="/route-plans"
          className="inline-flex w-fit items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon aria-hidden className="size-3.5" />
          Plany tras
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Przydziel kierowcę</h1>
        <p className="text-muted-foreground">
          Po przydzieleniu kierowca zobaczy trasę w aplikacji mobilnej.
        </p>
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-live="polite"
          className="grid gap-4 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]"
        >
          <p className="sr-only">Ładowanie przydziału kierowcy</p>
          <div className="h-80 animate-pulse rounded-xl bg-muted" />
          <div className="h-80 animate-pulse rounded-xl bg-muted" />
        </div>
      ) : null}

      {!isLoading && loadError ? (
        <RoutePlansError
          title="Nie udało się wczytać przydziału"
          message={routePlanLoadErrorMessage(loadError)}
          onRetry={() => {
            void routePlanQuery.refetch()
            void driversQuery.refetch()
            void routePlansQuery.refetch()
          }}
        />
      ) : null}

      {!isLoading && !loadError && routePlanQuery.data ? (
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]">
          <AssignRouteSummary plan={routePlanQuery.data} />

          {routePlanQuery.data.status === 'ASSIGNED' ? (
            <section className="rounded-xl border border-border bg-card px-5 py-6">
              <h2 className="text-base font-semibold text-foreground">Trasa ma już kierowcę</h2>
              <p className="mt-1 text-muted-foreground">
                {routePlanQuery.data.driver
                  ? `Przydzielony kierowca: ${routePlanQuery.data.driver.displayName}.`
                  : 'Ten plan jest już przydzielony i nie można zmienić kierowcy.'}
              </p>
              <Link
                to="/route-plans"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'mt-4')}
              >
                Wróć do listy
              </Link>
            </section>
          ) : (
            <AssignDriverPicker
              plan={routePlanQuery.data}
              drivers={driversQuery.data ?? []}
              routes={routePlansQuery.data ?? []}
              showAvailability={routePlansQuery.status === 'success'}
              query={driverQuery}
              availableOnly={availableOnly}
              selectedDriverId={selectedDriverId}
              isSaving={assignDriver.isPending}
              errorMessage={
                assignDriver.isError ? assignDriverErrorMessage(assignDriver.error) : null
              }
              onQueryChange={setDriverQuery}
              onAvailableOnlyChange={setAvailableOnly}
              onSelect={setSelectedDriverId}
              onAssign={handleAssign}
            />
          )}
        </div>
      ) : null}
    </div>
  )
}
