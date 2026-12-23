import { useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRoutePlans } from '../hooks/use-route-plans'
import type { RoutePlansFiltersState } from '../types/route-plans-filters'
import { filterRoutePlans } from '../utils/filter-route-list'
import { formatRouteListSummary } from '../utils/route-list-summary'
import { RoutePlanList } from './route-plan-list'
import { RoutePlansEmpty } from './route-plans-empty'
import { RoutePlansError } from './route-plans-error'
import { RoutePlansFilters } from './route-plans-filters'
import { RoutePlansLoading } from './route-plans-loading'
import { RoutePlansNoResults } from './route-plans-no-results'

const INITIAL_FILTERS: RoutePlansFiltersState = {
  query: '',
  status: 'ALL',
  day: '',
}

export function RoutePlansScreen() {
  const { status, data, error, refetch } = useRoutePlans()
  const [filters, setFilters] = useState<RoutePlansFiltersState>(INITIAL_FILTERS)

  const filteredPlans = useMemo(
    () => (data ? filterRoutePlans(data, filters) : []),
    [data, filters],
  )

  const summary =
    status === 'success' && data.length > 0
      ? formatRouteListSummary(data)
      : 'Lista planów tras dyspozytora'

  const errorMessage =
    error instanceof Error ? error.message : 'Nie udało się pobrać listy planów tras.'

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-foreground">Plany tras</h1>
          <p className="text-muted-foreground">{summary}</p>
        </div>
        <Link
          to="/route-plans/new"
          className={cn(buttonVariants({ size: 'lg' }), 'w-full shrink-0 sm:w-auto')}
        >
          <PlusIcon aria-hidden data-icon="inline-start" />
          Nowa trasa
        </Link>
      </div>

      {status !== 'pending' && status !== 'error' ? (
        <RoutePlansFilters value={filters} onChange={setFilters} />
      ) : null}

      {status === 'pending' ? <RoutePlansLoading /> : null}
      {status === 'error' ? (
        <RoutePlansError message={errorMessage} onRetry={() => void refetch()} />
      ) : null}
      {status === 'success' && data.length === 0 ? <RoutePlansEmpty /> : null}
      {status === 'success' && data.length > 0 && filteredPlans.length === 0 ? (
        <RoutePlansNoResults onClearFilters={() => setFilters(INITIAL_FILTERS)} />
      ) : null}
      {status === 'success' && filteredPlans.length > 0 ? (
        <>
          <RoutePlanList plans={filteredPlans} />
          <p className="text-xs text-muted-foreground">
            Pokazano {filteredPlans.length} z {data.length} tras.
          </p>
        </>
      ) : null}
    </div>
  )
}
