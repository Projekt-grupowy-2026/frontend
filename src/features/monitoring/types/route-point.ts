export type RoutePointType = 'START' | 'STOP' | 'END'

export type GeoPoint = {
  latitude: number
  longitude: number
}

export type RoutePoint = {
  id: string
  sequence: number
  pointType: RoutePointType
  name: string
  location: GeoPoint
}
