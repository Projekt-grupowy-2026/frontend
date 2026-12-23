import type { RoutePlanStatus } from './route-plan'

export type RoutePlansFiltersState = {
  query: string
  status: 'ALL' | RoutePlanStatus
  day: string
}
