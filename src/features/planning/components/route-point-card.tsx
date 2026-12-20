import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { FieldError } from '@/components/ui/field'
import { cn } from '@/lib/utils'
import type { GeoPoint } from '../types/route-plan'

type RoutePointCardProps = {
  letter: string
  title: string
  tone: 'endpoint' | 'stop'
  location: GeoPoint | null
  locationError?: string
  isPicking: boolean
  onPickOnMap: () => void
  actions?: ReactNode
  children: ReactNode
}

function formatLocation(location: GeoPoint) {
  return `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`
}

export function RoutePointCard({
  letter,
  title,
  tone,
  location,
  locationError,
  isPicking,
  onPickOnMap,
  actions,
  children,
}: RoutePointCardProps) {
  return (
    <li
      className={cn(
        'flex gap-3 rounded-lg border p-4 transition-colors',
        isPicking && 'border-primary ring-1 ring-primary',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'mt-2 flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold',
          tone === 'endpoint' ? 'bg-foreground text-white' : 'bg-highlight text-highlight-foreground',
        )}
      >
        {letter}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-h-11 flex-wrap items-center gap-x-3">
            <strong className="font-semibold">{title}</strong>
            <span className="text-[13px] text-muted-foreground">
              {location ? formatLocation(location) : 'Miejsce niewskazane'}
            </span>
            <Button
              type="button"
              variant="link"
              aria-label={`Wskaż na mapie punkt ${letter}`}
              onClick={onPickOnMap}
              className="h-11 px-0 text-[13px] font-semibold"
            >
              Wskaż na mapie
            </Button>
          </div>
          {actions}
        </div>
        {locationError ? <FieldError>{locationError}</FieldError> : null}
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </li>
  )
}
