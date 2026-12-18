import { useBackendHealth } from '@/hooks/use-backend-health'
import { cn } from '@/lib/utils'

const STATES = {
  checking: { label: 'Sprawdzam serwer', dotClassName: 'bg-sidebar-muted-foreground' },
  up: { label: 'Serwer dostępny', dotClassName: 'bg-success' },
  down: { label: 'Serwer niedostępny', dotClassName: 'bg-destructive' },
}

export function BackendStatus() {
  const { status, data } = useBackendHealth()

  const isUp = status === 'success' && data.status === 'UP'
  const { label, dotClassName } = STATES[status === 'pending' ? 'checking' : isUp ? 'up' : 'down']

  return (
    <p role="status" className="flex items-center gap-2 px-3 text-xs text-sidebar-muted-foreground">
      <span aria-hidden className={cn('size-2 shrink-0 rounded-full', dotClassName)} />
      {label}
    </p>
  )
}
