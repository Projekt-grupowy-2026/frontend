import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  return (
    <main className="flex min-h-screen flex-col px-10 py-8">
      <Outlet />
    </main>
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
