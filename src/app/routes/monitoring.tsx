import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'
import { SampleTripMap } from '@/features/monitoring/components/sample-trip-map'

export const Route = createFileRoute('/monitoring')({
  component: MonitoringPage,
})

function MonitoringPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader title="Monitoring" description="Przykładowy przejazd na danych testowych." />
      <div className="relative min-h-96 flex-1 overflow-hidden rounded-xl border bg-card">
        <div className="absolute inset-0">
          <SampleTripMap />
        </div>
      </div>
    </div>
  )
}
