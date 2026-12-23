import { createFileRoute } from '@tanstack/react-router'
import { MonitoringScreen } from '@/features/monitoring/components/monitoring-screen'

export const Route = createFileRoute('/monitoring')({
  component: MonitoringScreen,
})
