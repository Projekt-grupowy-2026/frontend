import type { GeoPoint, RoutePlan } from '../types/route-plan'

const EARTH_MEAN_RADIUS_METERS = 6_371_008.8

function haversineDistanceMeters(from: GeoPoint, to: GeoPoint) {
  const lat1 = (from.latitude * Math.PI) / 180
  const lat2 = (to.latitude * Math.PI) / 180
  const deltaLat = lat2 - lat1
  const deltaLon = ((to.longitude - from.longitude) * Math.PI) / 180
  const sinHalfLat = Math.sin(deltaLat / 2)
  const sinHalfLon = Math.sin(deltaLon / 2)
  const a =
    sinHalfLat * sinHalfLat + Math.cos(lat1) * Math.cos(lat2) * sinHalfLon * sinHalfLon
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)))
  return Math.round(EARTH_MEAN_RADIUS_METERS * c * 100) / 100
}

export function getRouteDistanceMeters(plan: RoutePlan) {
  const points = plan.points.slice().sort((a, b) => a.sequence - b.sequence)
  if (points.length < 2) return null

  let meters = 0
  for (let index = 1; index < points.length; index += 1) {
    meters += haversineDistanceMeters(points[index - 1].location, points[index].location)
  }

  return meters
}

export function formatRouteDistanceKm(plan: RoutePlan) {
  const meters = getRouteDistanceMeters(plan)
  if (meters === null) return null
  return `${Math.round(meters / 1000)} km`
}
