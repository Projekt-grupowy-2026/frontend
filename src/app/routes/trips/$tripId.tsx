import { createFileRoute } from '@tanstack/react-router'
import { TripDetailsScreen } from '@/features/monitoring/components/trip-details-screen'

export const Route = createFileRoute('/trips/$tripId')({
  component: TripDetailsPage,
})

function TripDetailsPage() {
  const { tripId } = Route.useParams()

  return <TripDetailsScreen tripId={tripId} />
}
