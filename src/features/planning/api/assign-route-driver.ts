import { apiPost } from '@/lib/api-client'
import type { AssignDriverRequest, RouteAssignment } from '../types/route-assignment'

export function assignRouteDriver(routePlanId: string, request: AssignDriverRequest) {
  return apiPost<RouteAssignment>(`/api/v1/routes/${routePlanId}/assignments`, request)
}
