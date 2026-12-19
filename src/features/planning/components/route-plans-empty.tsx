import { Link } from '@tanstack/react-router'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function RoutePlansEmpty() {
  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-border bg-card px-6 py-12">
      <div className="space-y-1">
        <h2 className="text-base font-semibold text-foreground">Brak planów tras</h2>
        <p className="max-w-md text-muted-foreground">
          Nie ma jeszcze żadnego planu. Dodaj pierwszą trasę, żeby pojawiła się na tej liście.
        </p>
      </div>
      <Link to="/route-plans/new" className={cn(buttonVariants({ size: 'lg' }))}>
        + Nowa trasa
      </Link>
    </div>
  )
}
