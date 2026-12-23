import { cn } from '@/lib/utils'
import { TRIP_REFRESH_INTERVAL_MS } from '../hooks/use-trips'
import { formatClockTime } from '../utils/format-trip'

const REFRESH_SECONDS = TRIP_REFRESH_INTERVAL_MS / 1000

type RefreshInfoProps = {
  updatedAt: number
  failed: boolean
  className?: string
}

export function RefreshInfo({ updatedAt, failed, className }: RefreshInfoProps) {
  if (failed && updatedAt > 0) {
    return (
      <p role="alert" className={cn('text-destructive', className)}>
        Nie udało się odświeżyć danych. Widzisz stan z {formatClockTime(updatedAt)}.
      </p>
    )
  }

  return (
    <p className={cn('text-muted-foreground', className)}>
      Dane odświeżane co {REFRESH_SECONDS} s
      {updatedAt > 0 ? `, ostatnio o ${formatClockTime(updatedAt)}` : ''}.
    </p>
  )
}
