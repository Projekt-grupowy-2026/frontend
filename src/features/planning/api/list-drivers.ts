import { apiGet } from '@/lib/api-client'
import type { Driver } from '../types/route-plan'

export function listDrivers() {
  return apiGet<Driver[]>('/api/v1/drivers')
}
