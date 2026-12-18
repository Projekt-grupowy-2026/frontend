import type { RouteListRow } from '../types/route-list-row'
import { RoutePlanListItem } from './route-plan-list-item'

type RoutePlanListProps = {
  rows: RouteListRow[]
}

export function RoutePlanList({ rows }: RoutePlanListProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/50 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <th scope="col" className="px-4 py-3 font-medium">
              Trasa
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Start
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Kierowca
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Następny punkt
            </th>
            <th scope="col" className="w-10 px-3 py-3">
              <span className="sr-only">Szczegóły</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <RoutePlanListItem key={row.plan.id} row={row} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
