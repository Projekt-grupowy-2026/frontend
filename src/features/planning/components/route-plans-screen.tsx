import { Link } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRoutePlans, type RoutePlansDemoState } from '../hooks/use-route-plans'
import { RoutePlanList } from './route-plan-list'
import { RoutePlansEmpty } from './route-plans-empty'
import { RoutePlansError } from './route-plans-error'
import { RoutePlansLoading } from './route-plans-loading'

type RoutePlansScreenProps = {
  demo?: RoutePlansDemoState
}

export function RoutePlansScreen({ demo }: RoutePlansScreenProps) {
  const { status, data, error, refetch } = useRoutePlans(demo)

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <PageHeader title="Plany tras" description="Lista planów tras dyspozytora." />
        <Link
          to="/route-plans/new"
          className={cn(buttonVariants({ size: 'lg' }), 'w-full shrink-0 sm:w-auto')}
        >
          <PlusIcon aria-hidden data-icon="inline-start" />
          Nowa trasa
        </Link>
      </div>

      {status === 'pending' ? <RoutePlansLoading /> : null}
      {status === 'error' ? (
        <RoutePlansError message={error.message} onRetry={refetch} />
      ) : null}
      {status === 'success' && data.length === 0 ? <RoutePlansEmpty /> : null}
      {status === 'success' && data.length > 0 ? <RoutePlanList plans={data} /> : null}
    </div>
  )
}
