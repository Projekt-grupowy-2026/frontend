import type { RoutePlansFiltersState } from '../types/route-plans-filters'
import { routeListStatusLabel } from '../utils/format-route-plan'

export type { RoutePlansFiltersState }

type RoutePlansFiltersProps = {
  value: RoutePlansFiltersState
  onChange: (next: RoutePlansFiltersState) => void
}

const STATUS_OPTIONS: Array<RoutePlansFiltersState['status']> = [
  'ALL',
  'IN_PROGRESS',
  'ASSIGNED',
  'DRAFT',
  'COMPLETED',
]

const fieldClassName =
  'h-10 w-full rounded-lg border border-input bg-card px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

export function RoutePlansFilters({ value, onChange }: RoutePlansFiltersProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(10rem,0.7fr)_minmax(10rem,0.7fr)]">
      <label className="flex min-w-0 flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Szukaj</span>
        <input
          type="search"
          value={value.query}
          onChange={(event) => onChange({ ...value, query: event.target.value })}
          placeholder="Nazwa trasy, punkt lub kierowca"
          className={fieldClassName}
        />
      </label>

      <label className="flex min-w-0 flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Status</span>
        <select
          value={value.status}
          onChange={(event) =>
            onChange({ ...value, status: event.target.value as RoutePlansFiltersState['status'] })
          }
          className={fieldClassName}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option === 'ALL' ? 'Wszystkie' : routeListStatusLabel(option)}
            </option>
          ))}
        </select>
      </label>

      <label className="flex min-w-0 flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Dzień</span>
        <input
          type="date"
          value={value.day}
          onChange={(event) => onChange({ ...value, day: event.target.value })}
          className={fieldClassName}
        />
      </label>
    </div>
  )
}
