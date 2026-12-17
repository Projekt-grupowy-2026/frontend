import { Link } from '@tanstack/react-router'
import { NAV_ITEMS } from './nav-items'

export function MobileTabBar() {
  return (
    <nav aria-label="Menu główne" className="sticky bottom-0 z-10 flex h-16 shrink-0 border-t bg-card md:hidden">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          className="group flex flex-1 flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current=page]:font-semibold aria-[current=page]:text-primary"
        >
          <span className="flex h-7 w-14 items-center justify-center rounded-full group-aria-[current=page]:bg-accent">
            <Icon aria-hidden className="size-5" />
          </span>
          {label}
        </Link>
      ))}
    </nav>
  )
}
