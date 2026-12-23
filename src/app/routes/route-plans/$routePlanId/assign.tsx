import { createFileRoute } from '@tanstack/react-router'
import { AssignDriverScreen } from '@/features/planning/components/assign-driver-screen'

export const Route = createFileRoute('/route-plans/$routePlanId/assign')({
  component: AssignDriverPage,
})

function AssignDriverPage() {
  const { routePlanId } = Route.useParams()
  return <AssignDriverScreen routePlanId={routePlanId} />
}
