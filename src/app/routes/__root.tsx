import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { MobileHeader } from '@/components/layout/mobile-header'
import { MobileTabBar } from '@/components/layout/mobile-tab-bar'
import { PageHeader } from '@/components/page-header'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <MobileHeader />
      <AppSidebar />
      <main className="flex min-w-0 flex-1 flex-col px-4 pt-4 pb-6 md:px-10 md:py-8">
        <Outlet />
      </main>
      <MobileTabBar />
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <PageHeader title="Nie ma takiej strony" description="Adres jest nieprawidłowy albo strona została usunięta." />
      <Link to="/route-plans" className="font-semibold text-primary hover:underline">
        Wróć do listy tras
      </Link>
    </div>
  )
}
