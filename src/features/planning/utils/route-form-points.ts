import type { GeoPoint } from '@/types/geo'
import { pointLetter } from '@/utils/point-letter'
import type { RoutePlanFormInput } from './route-plan-form-schema'

export type RouteFormPointPath = 'start' | 'end' | `stops.${number}`

export type RouteFormPoint = {
  key: string
  path: RouteFormPointPath
  letter: string
  tone: 'endpoint' | 'stop'
  name: string
  location: GeoPoint | null
}

type RouteFormPointsInput = Pick<RoutePlanFormInput, 'start' | 'stops' | 'end'>

export function getRouteFormPoints(
  { start, stops, end }: RouteFormPointsInput,
  stopKeys: string[],
): RouteFormPoint[] {
  return [
    {
      key: 'start',
      path: 'start',
      letter: pointLetter(0),
      tone: 'endpoint',
      name: start.name,
      location: start.location,
    },
    ...stops.map((stop, index) => ({
      key: stopKeys[index] ?? `stop-${index}`,
      path: `stops.${index}` as const,
      letter: pointLetter(index + 1),
      tone: 'stop' as const,
      name: stop.name,
      location: stop.location,
    })),
    {
      key: 'end',
      path: 'end',
      letter: pointLetter(stops.length + 1),
      tone: 'endpoint',
      name: end.name,
      location: end.location,
    },
  ]
}

export function getTotalStopMinutes(stops: RouteFormPointsInput['stops']) {
  return stops.reduce(
    (total, stop) => total + (Number.isFinite(stop.durationMinutes) ? stop.durationMinutes : 0),
    0,
  )
}
