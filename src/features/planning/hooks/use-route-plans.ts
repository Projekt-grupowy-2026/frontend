import { SAMPLE_ROUTE_LIST_ROWS } from '../api/sample-route-plans'
import type { RouteListRow } from '../types/route-list-row'

export type RoutePlansDemoState = 'loading' | 'error' | 'empty'

type RoutePlansResult =
  | { status: 'pending'; data: undefined; error: null; refetch: () => void }
  | { status: 'error'; data: undefined; error: Error; refetch: () => void }
  | { status: 'success'; data: RouteListRow[]; error: null; refetch: () => void }

/**
 * Na razie zwraca dane przykładowe (albo stany demo z ?demo=).
 * Po podłączeniu API: useQuery + GET /api/v1/routes.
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

  return { status: 'success', data: SAMPLE_ROUTE_LIST_ROWS, error: null, refetch }
}
