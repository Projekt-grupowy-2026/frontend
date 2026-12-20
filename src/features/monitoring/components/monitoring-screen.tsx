import { useState } from 'react'
import { TRIP_REFRESH_INTERVAL_MS, useTripRouteSummaries, useTrips } from '../hooks/use-trips'
import { formatClockTime } from '../utils/format-trip'
import { toTripRows, type TripRow } from '../utils/trip-rows'
import {
  matchesTripFilter,
  TRIP_FILTERS,
  type TripFilter as TripFilterValue,
} from '../utils/trip-status'
import { SampleTripMap } from './sample-trip-map'
import { TripCard } from './trip-card'
import { TripFilter } from './trip-filter'
import {
  TripListEmpty,
  TripListError,
  TripListFilteredEmpty,
  TripListLoading,
} from './trip-list-states'

const REFRESH_SECONDS = TRIP_REFRESH_INTERVAL_MS / 1000

function countByFilter(rows: TripRow[]) {
  return Object.fromEntries(
    TRIP_FILTERS.map((filter) => [
      filter.value,
      rows.filter((row) => matchesTripFilter(row.trip.status, filter.value)).length,
    ]),
  ) as Record<TripFilterValue, number>
}

function RefreshInfo({ updatedAt, failed }: { updatedAt: number; failed: boolean }) {
  if (failed && updatedAt > 0) {
    return (
      <p role="alert" className="text-destructive">
        Nie udało się odświeżyć danych. Widzisz stan z {formatClockTime(updatedAt)}.
      </p>
    )
  }

  return (
    <p className="text-muted-foreground">
      Dane odświeżane co {REFRESH_SECONDS} s
      {updatedAt > 0 ? `, ostatnio o ${formatClockTime(updatedAt)}` : ''}.
    </p>
  )
}

export function MonitoringScreen() {
  const [filter, setFilter] = useState<TripFilterValue>('ACTIVE')
  const trips = useTrips()
  const routes = useTripRouteSummaries()

  const rows = trips.data ? toTripRows(trips.data, routes.data ?? []) : []
  const visibleRows = rows.filter((row) => matchesTripFilter(row.trip.status, filter))

  function retry() {
    void trips.refetch()
    void routes.refetch()
  }

  function renderList() {
    if (trips.isPending || routes.isPending) return <TripListLoading />
    if (!trips.data) return <TripListError onRetry={retry} />
    if (rows.length === 0) return <TripListEmpty />
    if (visibleRows.length === 0) return <TripListFilteredEmpty onShowAll={() => setFilter('ALL')} />

    return (
      <ul className="flex flex-col gap-3">
        {visibleRows.map((row) => (
          <li key={row.trip.id}>
            <TripCard row={row} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold">Monitoring</h1>
          <RefreshInfo updatedAt={trips.dataUpdatedAt} failed={trips.isError} />
        </div>
        <TripFilter value={filter} counts={countByFilter(rows)} onChange={setFilter} />
      </div>
      <div className="flex flex-1 flex-wrap items-start gap-6">
        <section
          aria-labelledby="trips-heading"
          className="flex min-w-0 flex-[1_1_340px] flex-col gap-3"
        >
          <h2 id="trips-heading" className="sr-only">
            Przejazdy
          </h2>
          {renderList()}
        </section>
        <div className="relative min-h-96 min-w-0 flex-[3_1_560px] self-stretch overflow-hidden rounded-xl border bg-card sm:min-h-160">
          <div className="absolute inset-0">
            <SampleTripMap />
          </div>
          <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-card px-2.5 py-1.5 text-xs text-foreground/80 shadow-sm">
            Mapa na przykładowych danych
          </span>
        </div>
      </div>
    </div>
  )
}
