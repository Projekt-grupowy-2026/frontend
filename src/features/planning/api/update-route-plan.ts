import { apiPut } from '@/lib/api-client'
import type { RoutePlan } from '../types/route-plan'
import type { RoutePlanRequest } from '../types/route-plan-request'

export function updateRoutePlan(routePlanId: string, request: RoutePlanRequest) {
  return apiPut<RoutePlan>(`/api/v1/routes/${routePlanId}`, request)
}
