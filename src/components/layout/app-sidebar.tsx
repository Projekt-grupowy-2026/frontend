import { Link } from '@tanstack/react-router'
import { AppBrand } from './app-brand'
import { BackendStatus } from './backend-status'
import { NAV_ITEMS } from './nav-items'
import { SidebarUser } from './sidebar-user'

export function AppSidebar() {
  return (
    <nav
      aria-label="Menu główne"
      className="sticky top-0 hidden h-dvh w-58 shrink-0 flex-col gap-6 bg-sidebar px-4 py-6 md:flex"
    >
      <div className="px-2">
        <AppBrand />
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
      <div className="mt-auto flex flex-col gap-3">
        <BackendStatus />
        <SidebarUser />
      </div>
    </nav>
  )
}
