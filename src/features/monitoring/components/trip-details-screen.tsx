import { cn } from '@/lib/utils'
import { pointLetter } from '@/utils/point-letter'
import { isTripNotFound, useTrip } from '../hooks/use-trips'
import type { TripRoutePoint } from '../types/trip'
import { formatTripDateTime } from '../utils/format-trip'
import { describeTripPoint, sortTripPoints } from '../utils/trip-points'
import { RefreshInfo } from './refresh-info'
import {
  BackToMonitoring,
  TripDetailsError,
  TripDetailsLoading,
  TripDetailsNotFound,
} from './trip-details-states'
import { TripStatusBadge } from './trip-status-badge'

function formatTripTime(actual: string | null, planned: string | null) {
  const plannedText = planned ? `plan ${formatTripDateTime(planned)}` : null
  if (!actual) return plannedText ?? 'brak planu'
  return plannedText ? `${formatTripDateTime(actual)} (${plannedText})` : formatTripDateTime(actual)
}

function TripTimeRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b py-2.5 last:border-b-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  )
}

function TripPointRow({ point, letter }: { point: TripRoutePoint; letter: string }) {
  return (
    <li className="flex items-center gap-3 border-b py-3 last:border-b-0">
      <span
        aria-hidden
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold',
          point.pointType === 'STOP'
            ? 'bg-highlight text-highlight-foreground'
            : 'bg-foreground text-white',
        )}
      >
        {letter}
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="font-semibold">{point.name}</span>
        <span className="text-[13px] text-muted-foreground">{describeTripPoint(point)}</span>
      </div>
    </li>
  )
}

export function TripDetailsScreen({ tripId }: { tripId: string }) {
  const query = useTrip(tripId)

  if (query.isPending) return <TripDetailsLoading />
  if (!query.data) {
    return isTripNotFound(query.error) ? (
      <TripDetailsNotFound />
    ) : (
      <TripDetailsError onRetry={() => void query.refetch()} />
    )
  }

  const { trip, route } = query.data
  const points = sortTripPoints(route.points)

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <BackToMonitoring />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="text-2xl font-bold">{route.name}</h1>
          <TripStatusBadge status={trip.status} />
        </div>
        <p className="text-muted-foreground">
          {route.startPointName} → {route.endPointName}
        </p>
      </div>
      <div className="flex flex-wrap items-start gap-6">
        <section
          aria-labelledby="trip-points-heading"
          className="flex min-w-0 flex-[3_1_600px] flex-col gap-2 rounded-xl border bg-card p-4 sm:p-6"
        >
          <h2 id="trip-points-heading" className="text-base font-semibold">
            Punkty trasy
          </h2>
          <ol>
            {points.map((point, index) => (
              <TripPointRow key={point.id} point={point} letter={pointLetter(index)} />
            ))}
          </ol>
        </section>
        <aside
          aria-labelledby="trip-summary-heading"
          className="flex min-w-0 flex-[1_1_300px] flex-col gap-3 rounded-xl border bg-card p-4 sm:p-6"
        >
          <h2 id="trip-summary-heading" className="text-base font-semibold">
            Przejazd
          </h2>
          <dl>
            <TripTimeRow label="Start" value={formatTripTime(trip.startedAt, route.plannedStartAt)} />
            <TripTimeRow
              label="Koniec"
              value={formatTripTime(trip.completedAt, route.plannedEndAt)}
            />
          </dl>
          <RefreshInfo
            updatedAt={query.dataUpdatedAt}
            failed={query.isError}
            className="text-[13px]"
          />
        </aside>
      </div>
    </div>
  )
}
