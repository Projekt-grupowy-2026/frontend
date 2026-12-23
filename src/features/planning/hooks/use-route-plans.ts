import { useQuery } from '@tanstack/react-query'
import { listRoutePlans } from '../api/list-route-plans'

export function useRoutePlans() {
  return useQuery({
    queryKey: ['route-plans'],
    queryFn: listRoutePlans,
  })
}
