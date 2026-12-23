import { useQuery } from '@tanstack/react-query'
import { listDrivers } from '../api/list-drivers'

export function useDrivers() {
  return useQuery({
    queryKey: ['drivers'],
    queryFn: listDrivers,
  })
}
