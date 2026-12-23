import { Button } from '@/components/ui/button'

type RoutePlansNoResultsProps = {
  onClearFilters: () => void
}

export function RoutePlansNoResults({ onClearFilters }: RoutePlansNoResultsProps) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-border bg-card px-6 py-12">
      <div className="space-y-1">
        <h2 className="text-base font-semibold text-foreground">Brak tras dla wybranych filtrów</h2>
        <p className="max-w-md text-muted-foreground">
          Żaden plan nie pasuje do wyszukiwania, statusu albo dnia. Wyczyść filtry, żeby zobaczyć pełną
          listę.
        </p>
      </div>
      <Button type="button" variant="outline" size="lg" onClick={onClearFilters}>
        Wyczyść filtry
      </Button>
    </div>
  )
}
