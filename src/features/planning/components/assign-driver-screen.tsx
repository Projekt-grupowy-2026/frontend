import { useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAssignRouteDriver } from '../hooks/use-assign-route-driver'
import { useDrivers } from '../hooks/use-drivers'
import { useRoutePlan } from '../hooks/use-route-plan'
import {
  assignDriverErrorMessage,
  routePlanLoadErrorMessage,
} from '../utils/assign-driver-error'
import { driverInitials } from '../utils/driver-initials'
import {
  formatRoutePointsPath,
  formatRouteStartDate,
  formatRouteStartTime,
} from '../utils/format-route-plan'
import { RoutePlanStatusBadge } from './route-plan-status-badge'
import { RoutePlansError } from './route-plans-error'

type AssignDriverScreenProps = {
  routePlanId: string
}

export function AssignDriverScreen({ routePlanId }: AssignDriverScreenProps) {
  const navigate = useNavigate()
  const routePlanQuery = useRoutePlan(routePlanId)
  const driversQuery = useDrivers()
  const assignDriver = useAssignRouteDriver(routePlanId)
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null)

  const isLoading = routePlanQuery.status === 'pending' || driversQuery.status === 'pending'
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
        <p className="text-muted-foreground">Wybierz kierowcę, który pojedzie tą trasą.</p>
      </div>

      {isLoading ? (
        <div role="status" aria-live="polite" className="rounded-xl border border-border bg-card px-6 py-10">
          <p className="sr-only">Ładowanie przydziału kierowcy</p>
          <div className="h-5 w-48 animate-pulse rounded bg-muted" />
          <div className="mt-4 space-y-3">
            <div className="h-14 animate-pulse rounded-lg bg-muted" />
            <div className="h-14 animate-pulse rounded-lg bg-muted" />
            <div className="h-14 animate-pulse rounded-lg bg-muted" />
          </div>
        </div>
      ) : null}

      {!isLoading && loadError ? (
        <RoutePlansError
          title="Nie udało się wczytać przydziału"
          message={routePlanLoadErrorMessage(loadError)}
          onRetry={() => {
            void routePlanQuery.refetch()
            void driversQuery.refetch()
          }}
        />
      ) : null}

      {!isLoading && !loadError && routePlanQuery.data ? (
        <>
          <section className="rounded-xl border border-border bg-card px-5 py-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold text-foreground">
                  {routePlanQuery.data.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatRoutePointsPath(routePlanQuery.data.points)}
                </p>
              </div>
              <RoutePlanStatusBadge status={routePlanQuery.data.status} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Start {formatRouteStartDate(routePlanQuery.data.plannedStartAt)},{' '}
              {formatRouteStartTime(routePlanQuery.data.plannedStartAt)}
            </p>
          </section>

          {routePlanQuery.data.status === 'ASSIGNED' ? (
            <div className="rounded-xl border border-border bg-card px-5 py-6">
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
            </div>
          ) : (
            <section className="flex flex-col gap-4">
              <h2 className="text-base font-semibold text-foreground">Kierowcy</h2>

              {driversQuery.data && driversQuery.data.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border bg-card px-5 py-8">
                  <p className="font-medium text-foreground">Brak dostępnych kierowców</p>
                  <p className="mt-1 max-w-lg text-muted-foreground">
                    Lista uzupełnia się, gdy kierowca pierwszy raz zaloguje się w aplikacji. Potem
                    odśwież ten ekran.
                  </p>
                </div>
              ) : null}

              {driversQuery.data && driversQuery.data.length > 0 ? (
                <ul className="overflow-hidden rounded-xl border border-border bg-card">
                  {driversQuery.data.map((driver) => {
                    const selected = selectedDriverId === driver.id

                    return (
                      <li key={driver.id} className="border-b border-border last:border-b-0">
                        <label
                          className={cn(
                            'flex cursor-pointer items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted/40',
                            selected && 'bg-accent',
                          )}
                        >
                          <input
                            type="radio"
                            name="driver"
                            value={driver.id}
                            checked={selected}
                            onChange={() => setSelectedDriverId(driver.id)}
                            className="size-4 accent-primary"
                          />
                          <span
                            aria-hidden
                            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground"
                          >
                            {driverInitials(driver.displayName)}
                          </span>
                          <span className="font-medium text-foreground">{driver.displayName}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              ) : null}

              {assignDriver.isError ? (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-destructive"
                >
                  {assignDriverErrorMessage(assignDriver.error)}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-2">
                <Link
                  to="/route-plans"
                  className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-4')}
                >
                  Anuluj
                </Link>
                <Button
                  type="button"
                  size="lg"
                  className="h-11 px-4 font-semibold"
                  disabled={!selectedDriverId || assignDriver.isPending || !driversQuery.data?.length}
                  onClick={handleAssign}
                >
                  {assignDriver.isPending ? 'Przydzielanie…' : 'Przydziel kierowcę'}
                </Button>
              </div>
            </section>
          )}
        </>
      ) : null}
    </div>
  )
}
