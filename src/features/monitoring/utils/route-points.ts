import type { RoutePoint } from '../types/route-point'

export type LngLat = [longitude: number, latitude: number]

export function toLngLat(point: RoutePoint): LngLat {
  return [point.location.longitude, point.location.latitude]
}

export function getRouteBounds(points: RoutePoint[]): [LngLat, LngLat] {
  const longitudes = points.map((point) => point.location.longitude)
  const latitudes = points.map((point) => point.location.latitude)

  return [
    [Math.min(...longitudes), Math.min(...latitudes)],
    [Math.max(...longitudes), Math.max(...latitudes)],
  ]
}

export function getPointLabels(points: RoutePoint[]): string[] {
  let stopCount = 0

  return points.map((point) => {
    if (point.pointType !== 'STOP') {
      return 'A'
    }
    stopCount += 1
    return String.fromCharCode('A'.charCodeAt(0) + stopCount)
  })
}
