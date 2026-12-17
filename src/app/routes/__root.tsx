import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { PageHeader } from '@/components/page-header'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex min-w-0 flex-1 flex-col px-10 py-8">
        <Outlet />
      </main>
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
