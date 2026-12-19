import type { RouteListDisplayStatus } from './route-list-row'

export type RoutePlansFiltersState = {
  query: string
  status: 'ALL' | RouteListDisplayStatus
  day: string
}
