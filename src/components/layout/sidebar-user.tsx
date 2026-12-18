import { useCurrentUser } from '@/hooks/use-current-user'

export function SidebarUser() {
  const { name, roleLabel, signOut } = useCurrentUser()

  return (
    <div className="flex items-center justify-between gap-2 border-t border-sidebar-border px-2 pt-3">
      <div className="flex min-w-0 flex-col">
        <span className="truncate font-semibold text-sidebar-accent-foreground">{name}</span>
        <span className="text-xs text-sidebar-muted-foreground">{roleLabel}</span>
      </div>
      <button
        type="button"
        onClick={signOut}
        className="min-h-11 shrink-0 rounded-md px-2 text-[13px] text-sidebar-foreground underline underline-offset-2 transition-colors hover:text-sidebar-accent-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring"
      >
        Wyloguj
      </button>
    </div>
  )
}
