import { useQuery } from '@tanstack/react-query'
import { ApiError } from '@/lib/api-client'
import { fetchTrip, fetchTripRouteSummaries, fetchTrips } from '../api/trips'

export const TRIP_REFRESH_INTERVAL_MS = 10_000
const MAX_RETRIES = 3

export function isTripNotFound(error: unknown) {
  return error instanceof ApiError && (error.status === 404 || error.status === 400)
}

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
    retry: (failureCount, error) => !isTripNotFound(error) && failureCount < MAX_RETRIES,
    refetchInterval: (query) => (isTripNotFound(query.state.error) ? false : TRIP_REFRESH_INTERVAL_MS),
  })
}

export function useTripRouteSummaries() {
  return useQuery({
    queryKey: ['route-plans', 'summaries'],
    queryFn: async () => (await fetchTripRouteSummaries()).items,
    refetchInterval: TRIP_REFRESH_INTERVAL_MS,
  })
}
