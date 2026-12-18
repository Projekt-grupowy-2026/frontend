import { SAMPLE_ROUTE_PLANS } from '../api/sample-route-plans'
import type { RoutePlan } from '../types/route-plan'

export type RoutePlansDemoState = 'loading' | 'error' | 'empty'

type RoutePlansResult =
  | { status: 'pending'; data: undefined; error: null; refetch: () => void }
  | { status: 'error'; data: undefined; error: Error; refetch: () => void }
  | { status: 'success'; data: RoutePlan[]; error: null; refetch: () => void }

/**
 * Na razie zwraca dane przykładowe (albo stany demo z ?demo=).
 * Po podłączeniu logowania zamienimy to na useQuery + GET /api/v1/routes.
 */
export function useRoutePlans(demo?: RoutePlansDemoState): RoutePlansResult {
  const refetch = () => undefined

  if (demo === 'loading') {
    return { status: 'pending', data: undefined, error: null, refetch }
  }

  if (demo === 'error') {
    return {
      status: 'error',
      data: undefined,
      error: new Error('Nie udało się pobrać listy planów tras.'),
      refetch,
    }
  }

  if (demo === 'empty') {
    return { status: 'success', data: [], error: null, refetch }
  }

  return { status: 'success', data: SAMPLE_ROUTE_PLANS, error: null, refetch }
}
