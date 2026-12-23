import { apiGet } from '@/lib/api-client'
import type { RoutePlan } from '../types/route-plan'

export function getRoutePlan(routePlanId: string) {
  return apiGet<RoutePlan>(`/api/v1/routes/${routePlanId}`)
}
