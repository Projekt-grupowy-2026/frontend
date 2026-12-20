import type { StopType } from '../types/route-plan'

export const STOP_TYPES = ['UNLOADING', 'LOADING', 'DRIVER_BREAK', 'OTHER'] as const satisfies readonly StopType[]

export const STOP_TYPE_LABELS: Record<StopType, string> = {
  UNLOADING: 'Rozładunek',
  LOADING: 'Załadunek',
  DRIVER_BREAK: 'Przerwa kierowcy',
  OTHER: 'Inny postój',
}
