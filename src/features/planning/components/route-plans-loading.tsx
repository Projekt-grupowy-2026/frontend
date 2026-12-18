export function RoutePlansLoading() {
  return (
    <div role="status" aria-live="polite" className="overflow-hidden rounded-xl border bg-card">
      <p className="sr-only">Ładowanie planów tras</p>
      <ul className="divide-y divide-border">
        {Array.from({ length: 3 }, (_, index) => (
          <li key={index} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1 space-y-3">
              <div className="h-5 w-48 max-w-full animate-pulse rounded-md bg-muted" />
              <div className="h-4 w-72 max-w-full animate-pulse rounded-md bg-muted" />
              <div className="h-3 w-56 max-w-full animate-pulse rounded-md bg-muted" />
            </div>
            <div className="h-9 w-full animate-pulse rounded-lg bg-muted sm:w-24" />
          </li>
        ))}
      </ul>
    </div>
  )
}
