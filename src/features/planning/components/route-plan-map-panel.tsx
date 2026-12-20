import { useId, type Ref } from 'react'
import { RouteMap, type RouteMapPoint } from '@/components/map/route-map'
import { cn } from '@/lib/utils'
import type { GeoPoint } from '@/types/geo'
import { formatMinutes } from '../utils/format-minutes'
import type { RouteFormPoint } from '../utils/route-form-points'

type RoutePlanMapPanelProps = {
  ref?: Ref<HTMLElement>
  points: RouteFormPoint[]
  activePoint: RouteFormPoint | null
  totalStopMinutes: number
  onMapClick: (location: GeoPoint) => void
  className?: string
}

function toMapPoints(points: RouteFormPoint[]): RouteMapPoint[] {
  return points.flatMap((point) =>
    point.location
      ? [
          {
            id: point.key,
            label: point.letter,
            name: point.name,
            location: point.location,
            tone: point.tone,
          },
        ]
      : [],
  )
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-lg bg-muted/60 p-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-lg font-bold">{value}</dd>
    </div>
  )
}

export function RoutePlanMapPanel({
  ref,
  points,
  activePoint,
  totalStopMinutes,
  onMapClick,
  className,
}: RoutePlanMapPanelProps) {
  const headingId = useId()
  const mapPoints = toMapPoints(points)
  const stopCount = points.filter((point) => point.tone === 'stop').length

  return (
    <section
      ref={ref}
      aria-labelledby={headingId}
      className={cn(
        'flex scroll-mt-18 flex-col gap-4 rounded-xl border bg-card p-4 sm:p-6 md:scroll-mt-8',
        className,
      )}
    >
      <h2 id={headingId} className="text-base font-semibold">
        Podgląd na mapie
      </h2>
      <div className="relative h-60 overflow-hidden rounded-lg bg-muted sm:h-80 xl:h-auto xl:min-h-0 xl:flex-1">
        <RouteMap points={mapPoints} onMapClick={activePoint ? onMapClick : undefined} />
        <p
          aria-live="polite"
          className="pointer-events-none absolute top-2.5 left-2.5 max-w-[calc(100%-1.25rem)] rounded-md bg-card px-2.5 py-1.5 text-xs text-foreground/80 shadow-sm"
        >
          {activePoint ? (
            <>
              <span className="pointer-coarse:hidden">Kliknij na mapie</span>
              <span className="hidden pointer-coarse:inline">Dotknij mapy</span>, aby wskazać punkt{' '}
              {activePoint.letter}
            </>
          ) : (
            'Aby przenieść punkt, wybierz „Wskaż na mapie” przy nim'
          )}
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-3">
        <StatTile label="Wskazane punkty" value={`${mapPoints.length} z ${points.length}`} />
        <StatTile
          label="Postoje"
          value={stopCount === 0 ? 'Brak' : `${stopCount} (${formatMinutes(totalStopMinutes)})`}
        />
      </dl>
    </section>
  )
}
