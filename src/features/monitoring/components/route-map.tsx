import { Layer, Map, Source } from '@vis.gl/react-maplibre'
import '@/lib/maplibre'
import type { GeoPoint, RoutePoint } from '../types/route-point'
import { getPointLabels, getRouteBounds, toLngLat } from '../utils/route-points'
import { RoutePointMarker } from './route-point-marker'
import { VehicleMarker } from './vehicle-marker'

const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'

type RouteMapProps = {
  points: RoutePoint[]
  vehicle?: {
    position: GeoPoint
    driverName: string
  }
}

export function RouteMap({ points, vehicle }: RouteMapProps) {
  const labels = getPointLabels(points)
  const routeLine = {
    type: 'Feature' as const,
    properties: {},
    geometry: { type: 'LineString' as const, coordinates: points.map(toLngLat) },
  }

  return (
    <Map
      initialViewState={{ bounds: getRouteBounds(points), fitBoundsOptions: { padding: 80 } }}
      mapStyle={MAP_STYLE_URL}
      style={{ width: '100%', height: '100%' }}
    >
      <Source id="route" type="geojson" data={routeLine}>
        <Layer
          id="route-line"
          type="line"
          layout={{ 'line-join': 'round', 'line-cap': 'round' }}
          paint={{ 'line-color': '#2B6FD6', 'line-width': 4 }}
        />
      </Source>
      {points.map((point, index) => (
        <RoutePointMarker key={point.id} point={point} label={labels[index]} />
      ))}
      {vehicle && <VehicleMarker position={vehicle.position} driverName={vehicle.driverName} />}
    </Map>
  )
}
