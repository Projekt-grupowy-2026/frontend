import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'

export const Route = createFileRoute('/route-plans/')({
  component: RoutePlansPage,
})

function RoutePlansPage() {
  return <PageHeader title="Plany tras" description="Tu pojawi się lista planów tras." />
}
