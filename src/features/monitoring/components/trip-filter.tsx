import { Button } from '@/components/ui/button'
import { TRIP_FILTERS, type TripFilter as TripFilterValue } from '../utils/trip-status'

type TripFilterProps = {
  value: TripFilterValue
  counts: Record<TripFilterValue, number>
  onChange: (value: TripFilterValue) => void
}

export function TripFilter({ value, counts, onChange }: TripFilterProps) {
  return (
    <div role="group" aria-label="Pokaż przejazdy" className="flex flex-wrap gap-2">
      {TRIP_FILTERS.map((filter) => (
        <Button
          key={filter.value}
          type="button"
          variant="outline"
          aria-pressed={value === filter.value}
          onClick={() => onChange(filter.value)}
          className="h-11 gap-2 px-3.5 text-muted-foreground aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-foreground"
        >
          {filter.label}
          <span className="min-w-5 rounded-full bg-muted px-1.5 text-xs font-semibold text-foreground tabular-nums">
            {counts[filter.value]}
          </span>
        </Button>
      ))}
    </div>
  )
}
