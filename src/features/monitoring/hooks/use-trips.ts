import { useQuery } from '@tanstack/react-query'
import { fetchTrip, fetchTripRouteSummaries, fetchTrips } from '../api/trips'

export const TRIP_REFRESH_INTERVAL_MS = 10_000

export function useTrips() {
  return useQuery({
    queryKey: ['trips', 'list'],
    queryFn: async () => (await fetchTrips()).items,
    refetchInterval: TRIP_REFRESH_INTERVAL_MS,
  })
}

export function useTrip(tripId: string) {
  return useQuery({
    queryKey: ['trips', 'detail', tripId],
    queryFn: () => fetchTrip(tripId),
    refetchInterval: TRIP_REFRESH_INTERVAL_MS,
  })
}

export function useTripRouteSummaries() {
  return useQuery({
    queryKey: ['route-plans', 'summaries'],
    queryFn: async () => (await fetchTripRouteSummaries()).items,
    refetchInterval: TRIP_REFRESH_INTERVAL_MS,
  })
}
