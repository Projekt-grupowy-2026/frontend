import { apiGet } from '@/lib/api-client'
import type { TripDetails, TripListResponse, TripRouteSummaryPage } from '../types/trip'

const MAX_ROUTE_PAGE_SIZE = 100

export function fetchTrips() {
  return apiGet<TripListResponse>('/api/v1/trips')
}

export function fetchTrip(tripId: string) {
  return apiGet<TripDetails>(`/api/v1/trips/${encodeURIComponent(tripId)}`)
}

export function fetchTripRouteSummaries() {
  return apiGet<TripRouteSummaryPage>(`/api/v1/routes?page=0&size=${MAX_ROUTE_PAGE_SIZE}`)
}
