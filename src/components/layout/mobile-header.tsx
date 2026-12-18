import { AppBrand } from './app-brand'
import { MobileAccountMenu } from './mobile-account-menu'

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between gap-3 bg-sidebar pr-1.5 pl-4 md:hidden">
      <AppBrand compact />
      <MobileAccountMenu />
    </header>
  )
}
