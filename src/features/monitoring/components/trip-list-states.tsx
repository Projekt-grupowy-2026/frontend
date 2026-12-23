import { Link } from '@tanstack/react-router'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function TripListLoading() {
  return (
    <div role="status" className="flex flex-col gap-3">
      <span className="sr-only">Ładowanie przejazdów</span>
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-2">
              <div className="h-4 w-40 animate-pulse rounded bg-muted" />
              <div className="h-3 w-52 animate-pulse rounded bg-muted" />
            </div>
            <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
          </div>
          <div className="h-3 w-32 animate-pulse rounded bg-muted" />
          <div className="h-3 w-28 animate-pulse rounded bg-muted" />
        </div>
      ))}
    </div>
  )
}

export function TripListError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-xl border border-destructive/30 bg-card p-6"
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">Nie udało się wczytać przejazdów</h3>
        <p className="text-muted-foreground">Sprawdź, czy działa serwer, i spróbuj ponownie.</p>
      </div>
      <Button type="button" variant="outline" onClick={onRetry} className="h-11 px-4 font-semibold">
        Spróbuj ponownie
      </Button>
    </div>
  )
}

export function TripListEmpty() {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed bg-card p-6">
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">Brak przejazdów</h3>
        <p className="text-muted-foreground">
          Przejazd pojawia się tutaj, gdy przydzielisz trasę kierowcy.
        </p>
      </div>
      <Link to="/route-plans" className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-4 font-semibold')}>
        Przejdź do planów tras
      </Link>
    </div>
  )
}

export function TripListFilteredEmpty({ onShowAll }: { onShowAll: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed bg-card p-6">
      <p className="text-muted-foreground">Brak przejazdów w tym widoku.</p>
      <Button type="button" variant="outline" onClick={onShowAll} className="h-11 px-4 font-semibold">
        Pokaż wszystkie
      </Button>
    </div>
  )
}
