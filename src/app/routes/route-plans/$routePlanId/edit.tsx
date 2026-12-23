import { createFileRoute } from '@tanstack/react-router'
import { EditRoutePlanScreen } from '@/features/planning/components/edit-route-plan-screen'

export const Route = createFileRoute('/route-plans/$routePlanId/edit')({
  component: EditRoutePlanPage,
})

function EditRoutePlanPage() {
  const { routePlanId } = Route.useParams()
  return <EditRoutePlanScreen routePlanId={routePlanId} />
}
