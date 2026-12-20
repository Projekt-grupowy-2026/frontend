import type { GeoPoint } from '@/types/geo'

export type LngLat = [longitude: number, latitude: number]

export function toLngLat(location: GeoPoint): LngLat {
  return [location.longitude, location.latitude]
}

export function getBounds(locations: GeoPoint[]): [LngLat, LngLat] {
  const longitudes = locations.map((location) => location.longitude)
  const latitudes = locations.map((location) => location.latitude)

  return [
    [Math.min(...longitudes), Math.min(...latitudes)],
    [Math.max(...longitudes), Math.max(...latitudes)],
  ]
}
