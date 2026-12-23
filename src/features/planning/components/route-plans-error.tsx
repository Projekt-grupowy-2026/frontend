import { Button } from '@/components/ui/button'

type RoutePlansErrorProps = {
  message: string
  title?: string
  onRetry?: () => void
}

export function RoutePlansError({
  message,
  title = 'Nie udało się wczytać listy',
  onRetry,
}: RoutePlansErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-xl border border-destructive/30 bg-card px-6 py-8"
    >
      <div className="space-y-1">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        <p className="text-muted-foreground">{message}</p>
      </div>
      {onRetry ? (
        <Button type="button" variant="outline" size="lg" onClick={onRetry}>
          Spróbuj ponownie
        </Button>
      ) : null}
    </div>
  )
}
