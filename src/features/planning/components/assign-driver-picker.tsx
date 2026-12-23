import { Link } from '@tanstack/react-router'
import { UserCheckIcon } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import type { Driver, RoutePlan } from '../types/route-plan'
import {
  availableOnlyLabel,
  driverAvailabilityLabel,
  getDriverAvailability,
  type DriverAvailability,
} from '../utils/driver-availability'
import { driverInitials } from '../utils/driver-initials'

type AssignDriverPickerProps = {
  plan: RoutePlan
  drivers: Driver[]
  routes: RoutePlan[]
  showAvailability: boolean
  query: string
  availableOnly: boolean
  selectedDriverId: string | null
  isSaving: boolean
  errorMessage: string | null
  onQueryChange: (query: string) => void
  onAvailableOnlyChange: (availableOnly: boolean) => void
  onSelect: (driverId: string) => void
  onAssign: () => void
}

function AvailabilityBadge({ availability }: { availability: DriverAvailability }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium',
        availability.kind === 'collision'
          ? 'bg-warning text-warning-foreground'
          : 'bg-success text-success-foreground',
      )}
    >
      {driverAvailabilityLabel(availability)}
    </span>
  )
}

export function AssignDriverPicker({
  plan,
  drivers,
  routes,
  showAvailability,
  query,
  availableOnly,
  selectedDriverId,
  isSaving,
  errorMessage,
  onQueryChange,
  onAvailableOnlyChange,
  onSelect,
  onAssign,
}: AssignDriverPickerProps) {
  const normalizedQuery = query.trim().toLowerCase()
  const driversWithAvailability = drivers.map((driver) => ({
    driver,
    availability: getDriverAvailability(driver, plan, routes),
  }))
  const visibleDrivers = driversWithAvailability.filter(({ driver, availability }) => {
    if (availableOnly && availability.kind !== 'available') return false
    if (!normalizedQuery) return true
    return driver.displayName.toLowerCase().includes(normalizedQuery)
  })
  return (
    <section className="flex min-h-[28rem] flex-col rounded-xl border border-border bg-card px-5 py-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-foreground">Kierowcy</h2>
        {showAvailability ? (
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(event) => onAvailableOnlyChange(event.target.checked)}
              className="size-4 rounded border-input accent-primary"
            />
            {availableOnlyLabel(plan)}
          </label>
        ) : null}
      </div>

      <label className="mt-4 flex flex-col gap-1.5">
        <span className="text-sm text-muted-foreground">Szukaj kierowcy</span>
        <Input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Imię lub nazwisko"
        />
      </label>

      {drivers.length === 0 ? (
        <div className="mt-4 rounded-lg border border-dashed border-border px-4 py-8">
          <p className="font-medium text-foreground">Brak dostępnych kierowców</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Lista uzupełnia się, gdy kierowca pierwszy raz zaloguje się w aplikacji. Potem odśwież ten
            ekran.
          </p>
        </div>
      ) : null}

      {drivers.length > 0 && visibleDrivers.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">Brak kierowców dla tego wyszukiwania.</p>
      ) : null}

      {visibleDrivers.length > 0 ? (
        <ul className="mt-4 flex flex-1 flex-col gap-2">
          {visibleDrivers.map(({ driver, availability }) => {
            const selected = selectedDriverId === driver.id

            return (
              <li key={driver.id}>
                <button
                  type="button"
                  onClick={() => onSelect(driver.id)}
                  aria-pressed={selected}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors',
                    selected
                      ? 'border-primary bg-accent ring-1 ring-primary'
                      : 'border-border hover:bg-muted/40',
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                      selected
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground',
                    )}
                  >
                    {driverInitials(driver.displayName)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-foreground">{driver.displayName}</span>
                    {showAvailability && availability.detail ? (
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {availability.detail}
                      </span>
                    ) : null}
                  </span>
                  {showAvailability ? <AvailabilityBadge availability={availability} /> : null}
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="flex-1" />
      )}

      {errorMessage ? (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <Link
          to="/route-plans"
          className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'h-11 px-4')}
        >
          Anuluj
        </Link>
        <Button
          type="button"
          size="lg"
          className="h-11 px-4 font-semibold"
          disabled={!selectedDriverId || isSaving || drivers.length === 0}
          onClick={onAssign}
        >
          <UserCheckIcon aria-hidden data-icon="inline-start" />
          {isSaving ? 'Przydzielanie…' : 'Przydziel trasę'}
        </Button>
      </div>
    </section>
  )
}
