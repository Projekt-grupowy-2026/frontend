import { createFileRoute } from '@tanstack/react-router'
import { SampleTripMap } from '@/features/monitoring/components/sample-trip-map'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="fixed inset-0">
      <SampleTripMap />
    </div>
  )
}
