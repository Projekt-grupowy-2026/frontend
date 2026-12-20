import { Link } from '@tanstack/react-router'
import { formatTripDateTime } from '../utils/format-trip'
import type { TripRow } from '../utils/trip-rows'
import { TripStatusBadge } from './trip-status-badge'

function TripTime({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-1.5">
      <dt className="text-muted-foreground">{label}:</dt>
      <dd>{value}</dd>
    </div>
  )
}

export function TripCard({ row }: { row: TripRow }) {
  const { trip, route } = row

  return (
    <article className="flex flex-col gap-2.5 rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="font-semibold">{route?.name ?? 'Nieznana trasa'}</h3>
          {route ? (
            <p className="text-[13px] text-muted-foreground">
              {route.startPointName} → {route.endPointName}
            </p>
          ) : null}
        </div>
        <TripStatusBadge status={trip.status} />
      </div>
      <dl className="flex flex-col gap-1 text-[13px]">
        <TripTime
          label="Plan"
          value={route?.plannedStartAt ? formatTripDateTime(route.plannedStartAt) : 'bez godziny'}
        />
        {trip.startedAt ? <TripTime label="Start" value={formatTripDateTime(trip.startedAt)} /> : null}
        {trip.completedAt ? (
          <TripTime label="Koniec" value={formatTripDateTime(trip.completedAt)} />
        ) : null}
      </dl>
      <Link
        to="/trips/$tripId"
        params={{ tripId: trip.id }}
        aria-label={route ? `Szczegóły przejazdu ${route.name}` : undefined}
        className="inline-flex min-h-11 w-fit items-center text-[13px] font-semibold text-primary hover:underline"
      >
        Szczegóły przejazdu
      </Link>
    </article>
  )
}
