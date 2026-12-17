import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'

export const Route = createFileRoute('/route-plans/new')({
  component: NewRoutePlanPage,
})

function NewRoutePlanPage() {
  return <PageHeader title="Nowa trasa" description="Tu pojawi się formularz trasy." />
}
