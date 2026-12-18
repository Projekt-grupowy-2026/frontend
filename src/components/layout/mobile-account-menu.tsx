import { LogOutIcon } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useCurrentUser } from '@/hooks/use-current-user'

export function MobileAccountMenu() {
  const { name, initials, roleLabel, signOut } = useCurrentUser()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Konto: ${name}`}
        className="group flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-sidebar-ring"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-sidebar-accent text-xs font-semibold text-sidebar-foreground inset-ring inset-ring-sidebar-border group-data-popup-open:text-sidebar-accent-foreground">
          {initials}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col px-2 py-1.5">
            <span className="text-sm font-semibold text-popover-foreground">{name}</span>
            <span className="font-normal">{roleLabel}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut} className="min-h-11 px-2">
          <LogOutIcon aria-hidden />
          Wyloguj
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
