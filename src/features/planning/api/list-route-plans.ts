import { apiGet } from '@/lib/api-client'
import type { RoutePlan, RoutePlanListResponse } from '../types/route-plan'

const PAGE_SIZE = 100

export async function listRoutePlans(): Promise<RoutePlan[]> {
  const first = await apiGet<RoutePlanListResponse>(`/api/v1/routes?page=0&size=${PAGE_SIZE}`)
  const items = [...first.items]
  const totalPages = Math.ceil(first.totalItems / PAGE_SIZE)

  for (let page = 1; page < totalPages; page += 1) {
    const next = await apiGet<RoutePlanListResponse>(
      `/api/v1/routes?page=${page}&size=${PAGE_SIZE}`,
    )
    items.push(...next.items)
  }

  return items
}
