import { cn } from '@/lib/utils'

type AppBrandProps = {
  compact?: boolean
}

export function AppBrand({ compact = false }: AppBrandProps) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={cn(
          'flex shrink-0 items-center justify-center rounded-md border border-dashed border-sidebar-border bg-sidebar-accent text-xs text-sidebar-muted-foreground',
          compact ? 'size-8' : 'size-10',
        )}
      >
        Logo
      </div>
      <span className="text-[15px] leading-tight font-bold text-sidebar-accent-foreground">Panel dyspozytora</span>
    </div>
  )
}
