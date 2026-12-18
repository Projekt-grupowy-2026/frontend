import { createFileRoute } from '@tanstack/react-router'
import { RoutePlansScreen } from '@/features/planning/components/route-plans-screen'
import type { RoutePlansDemoState } from '@/features/planning/hooks/use-route-plans'

type RoutePlansSearch = {
  demo?: RoutePlansDemoState
}

export const Route = createFileRoute('/route-plans/')({
  validateSearch: (search: Record<string, unknown>): RoutePlansSearch => {
    const demo = search.demo
    if (demo === 'loading' || demo === 'error' || demo === 'empty') {
      return { demo }
    }
    return {}
  },
  component: RoutePlansPage,
})

function RoutePlansPage() {
  const { demo } = Route.useSearch()
  return <RoutePlansScreen demo={demo} />
}
