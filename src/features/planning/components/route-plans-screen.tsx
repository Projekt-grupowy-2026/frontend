import { useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRoutePlans, type RoutePlansDemoState } from '../hooks/use-route-plans'
import type { RoutePlansFiltersState } from '../types/route-plans-filters'
import { filterRouteListRows } from '../utils/filter-route-list'
import { formatRouteListSummary } from '../utils/route-list-summary'
import { RoutePlanList } from './route-plan-list'
import { RoutePlansEmpty } from './route-plans-empty'
import { RoutePlansError } from './route-plans-error'
import { RoutePlansFilters } from './route-plans-filters'
import { RoutePlansLoading } from './route-plans-loading'

type RoutePlansScreenProps = {
  demo?: RoutePlansDemoState
}

const INITIAL_FILTERS: RoutePlansFiltersState = {
  query: '',
  status: 'ALL',
  day: '2026-12-12',
}

export function RoutePlansScreen({ demo }: RoutePlansScreenProps) {
  const { status, data, error, refetch } = useRoutePlans(demo)
  const [filters, setFilters] = useState<RoutePlansFiltersState>(INITIAL_FILTERS)

  const filteredRows = useMemo(
    () => (data ? filterRouteListRows(data, filters) : []),
    [data, filters],
  )

  const summary =
    status === 'success' && data.length > 0
      ? formatRouteListSummary(data)
      : 'Lista planów tras dyspozytora'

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
        <RoutePlansError message={error.message} onRetry={refetch} />
      ) : null}
      {status === 'success' && filteredRows.length === 0 ? <RoutePlansEmpty /> : null}
      {status === 'success' && filteredRows.length > 0 ? (
        <>
          <RoutePlanList rows={filteredRows} />
          <p className="text-xs text-muted-foreground">
            Pokazano {filteredRows.length} z {data.length} tras.
          </p>
        </>
      ) : null}
    </div>
  )
}
