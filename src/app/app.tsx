import { SAMPLE_ROUTE_POINTS } from '@/features/monitoring/api/sample-route'
import { RouteMap } from '@/features/monitoring/components/route-map'

export function App() {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <RouteMap points={SAMPLE_ROUTE_POINTS} />
    </div>
  )
}
