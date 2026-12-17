import { AppBrand } from './app-brand'

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center bg-sidebar px-4 md:hidden">
      <AppBrand compact />
    </header>
  )
}
