import type { RoutePlan } from './route-plan'

/**
 * Status widoczny na makiecie listy.
 * RoutePlan z API ma tylko DRAFT | ASSIGNED — reszta to stan przejazdu (na razie w danych przykładowych).
 */
export type RouteListDisplayStatus = 'IN_PROGRESS' | 'ASSIGNED' | 'DRAFT' | 'COMPLETED'

export type RouteListDriver = {
  name: string
  initials: string
}

export type RouteListNextPoint = {
  name: string
  detail: string
  delayMinutes?: number
}

/** Wiersz listy: RoutePlan + pola tylko do makiety (kierowca / następny punkt). */
export type RouteListRow = {
  plan: RoutePlan
  displayStatus: RouteListDisplayStatus
  driver: RouteListDriver | null
  nextPoint: RouteListNextPoint
}
