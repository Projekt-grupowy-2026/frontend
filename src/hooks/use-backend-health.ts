import { useQuery } from '@tanstack/react-query'
import { apiGet } from '@/lib/api-client'

type HealthResponse = {
  status: string
}

export function useBackendHealth() {
  return useQuery({
    queryKey: ['backend-health'],
    queryFn: () => apiGet<HealthResponse>('/actuator/health'),
    refetchInterval: 30_000,
    retry: false,
  })
}
