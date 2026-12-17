import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'

export const Route = createFileRoute('/route-plans/$routePlanId/assign')({
  component: AssignDriverPage,
})

function AssignDriverPage() {
  const { routePlanId } = Route.useParams()

  return (
    <PageHeader
      title="Przydziel kierowcę"
      description={`Plan trasy ${routePlanId}. Tu pojawi się lista kierowców.`}
    />
  )
}
