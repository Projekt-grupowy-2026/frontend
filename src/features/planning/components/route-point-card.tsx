import type { ReactNode } from 'react'
import { FieldError } from '@/components/ui/field'
import { cn } from '@/lib/utils'
import type { GeoPoint } from '../types/route-plan'

type RoutePointCardProps = {
  letter: string
  title: string
  tone: 'endpoint' | 'stop'
  location: GeoPoint | null
  locationError?: string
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
  actions,
  children,
}: RoutePointCardProps) {
  return (
    <li className="flex gap-3 rounded-lg border p-4">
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
          </div>
          {actions}
        </div>
        {locationError ? <FieldError>{locationError}</FieldError> : null}
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </li>
  )
}
