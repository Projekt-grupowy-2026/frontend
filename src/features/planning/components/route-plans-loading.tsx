export function RoutePlansLoading() {
  return (
    <div role="status" aria-live="polite" className="overflow-hidden rounded-xl border border-border bg-card">
      <p className="sr-only">Ładowanie planów tras</p>
      <div className="border-b border-border bg-muted/50 px-4 py-3">
        <div className="h-3 w-full max-w-3xl animate-pulse rounded bg-muted" />
      </div>
      <ul>
        {Array.from({ length: 5 }, (_, index) => (
          <li
            key={index}
            className="grid grid-cols-[1.4fr_0.5fr_1fr_0.6fr_1fr] gap-4 border-b border-border px-4 py-4 last:border-b-0"
          >
            <div className="space-y-2">
              <div className="h-4 w-40 animate-pulse rounded bg-muted" />
              <div className="h-3 w-56 animate-pulse rounded bg-muted" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-12 animate-pulse rounded bg-muted" />
              <div className="h-3 w-10 animate-pulse rounded bg-muted" />
            </div>
            <div className="flex items-center gap-2">
              <div className="size-8 animate-pulse rounded-full bg-muted" />
              <div className="h-4 w-28 animate-pulse rounded bg-muted" />
            </div>
            <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
            <div className="space-y-2">
              <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              <div className="h-3 w-20 animate-pulse rounded bg-muted" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
