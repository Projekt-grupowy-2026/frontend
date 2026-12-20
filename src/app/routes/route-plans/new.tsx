import { createFileRoute } from '@tanstack/react-router'
import { NewRoutePlanScreen } from '@/features/planning/components/new-route-plan-screen'

export const Route = createFileRoute('/route-plans/new')({
  component: NewRoutePlanScreen,
})
