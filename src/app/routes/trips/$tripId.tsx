import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'

export const Route = createFileRoute('/trips/$tripId')({
  component: TripDetailsPage,
})

function TripDetailsPage() {
  const { tripId } = Route.useParams()

  return (
    <PageHeader
      title="Szczegóły przejazdu"
      description={`Przejazd ${tripId}. Tu pojawią się etapy, postoje i ETA.`}
    />
  )
}
