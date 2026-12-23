import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function BackToMonitoring() {
  return (
    <Link
      to="/monitoring"
      className="inline-flex w-fit items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground"
    >
      <ArrowLeftIcon aria-hidden className="size-3.5" />
      Monitoring
    </Link>
  )
}

export function TripDetailsLoading() {
  return (
    <div role="status" className="flex flex-col gap-6">
      <span className="sr-only">Ładowanie przejazdu</span>
      <div className="flex flex-col gap-2">
        <div className="h-3 w-20 animate-pulse rounded bg-muted" />
        <div className="h-7 w-72 animate-pulse rounded bg-muted" />
        <div className="h-4 w-56 animate-pulse rounded bg-muted" />
      </div>
      <div className="h-64 animate-pulse rounded-xl bg-muted" />
    </div>
  )
}

export function TripDetailsNotFound() {
  return (
    <div className="flex flex-col gap-4">
      <BackToMonitoring />
      <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed bg-card p-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold">Nie ma takiego przejazdu</h1>
          <p className="text-muted-foreground">Adres jest nieprawidłowy albo przejazd został usunięty.</p>
        </div>
        <Link to="/monitoring" className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-4 font-semibold')}>
          Wróć do monitoringu
        </Link>
      </div>
    </div>
  )
}

export function TripDetailsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col gap-4">
      <BackToMonitoring />
      <div
        role="alert"
        className="flex flex-col items-start gap-3 rounded-xl border border-destructive/30 bg-card p-6"
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold">Nie udało się wczytać przejazdu</h1>
          <p className="text-muted-foreground">Sprawdź, czy działa serwer, i spróbuj ponownie.</p>
        </div>
        <Button type="button" variant="outline" onClick={onRetry} className="h-11 px-4 font-semibold">
          Spróbuj ponownie
        </Button>
      </div>
    </div>
  )
}
