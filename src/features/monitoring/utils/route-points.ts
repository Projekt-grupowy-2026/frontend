import type { GeoPoint, RoutePoint } from '../types/route-point'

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

export function getPositionAlongRoute(points: RoutePoint[], progress: number): GeoPoint | null {
  if (points.length === 0) {
    return null
  }
  if (points.length === 1) {
    return points[0].location
  }

  const segmentCount = points.length - 1
  const scaledProgress = Math.min(Math.max(progress, 0), 1) * segmentCount
  const segmentIndex = Math.min(Math.floor(scaledProgress), segmentCount - 1)
  const fraction = scaledProgress - segmentIndex
  const from = points[segmentIndex].location
  const to = points[segmentIndex + 1].location

  return {
    latitude: from.latitude + (to.latitude - from.latitude) * fraction,
    longitude: from.longitude + (to.longitude - from.longitude) * fraction,
  }
}
