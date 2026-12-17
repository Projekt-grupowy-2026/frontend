import { Link } from '@tanstack/react-router'
import { NAV_ITEMS } from './nav-items'

export function AppSidebar() {
  return (
    <nav
      aria-label="Menu główne"
      className="sticky top-0 flex h-screen w-58 shrink-0 flex-col gap-6 bg-sidebar px-4 py-6"
    >
      <div className="flex items-center gap-2.5 px-2">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-dashed border-sidebar-border bg-sidebar-accent text-xs text-sidebar-muted-foreground">
          Logo
        </div>
        <span className="text-[15px] leading-tight font-bold text-sidebar-accent-foreground">Panel dyspozytora</span>
      </div>
      <ul className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <Link
              to={to}
              className="group flex min-h-11 items-center gap-2.5 rounded-md px-3 font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-semibold aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:inset-ring aria-[current=page]:inset-ring-sidebar-border"
            >
              <Icon aria-hidden className="size-4.5 group-aria-[current=page]:text-sidebar-primary" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
