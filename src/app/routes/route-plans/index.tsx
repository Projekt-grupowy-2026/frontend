import { createFileRoute } from '@tanstack/react-router'
import { RoutePlansScreen } from '@/features/planning/components/route-plans-screen'

export const Route = createFileRoute('/route-plans/')({
  component: RoutePlansScreen,
})
