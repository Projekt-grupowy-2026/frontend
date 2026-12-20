import { apiPost } from '@/lib/api-client'
import type { RoutePlan } from '../types/route-plan'
import type { RoutePlanRequest } from '../types/route-plan-request'

export function createRoutePlan(request: RoutePlanRequest) {
  return apiPost<RoutePlan>('/api/v1/routes', request)
}
