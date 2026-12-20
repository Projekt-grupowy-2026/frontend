import type { ReactNode } from 'react'
import { Layer, Map, Source } from '@vis.gl/react-maplibre'
import '@/lib/maplibre'
import type { GeoPoint } from '@/types/geo'
import { getBounds, toLngLat } from '@/utils/geo'
import { RoutePointMarker, type RoutePointMarkerTone } from './route-point-marker'

const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'

export type RouteMapPoint = {
  id: string
  label: string
  name: string
  location: GeoPoint
  tone: RoutePointMarkerTone
}

type RouteMapProps = {
  points: RouteMapPoint[]
  children?: ReactNode
}

export function RouteMap({ points, children }: RouteMapProps) {
  const locations = points.map((point) => point.location)
  const routeLine = {
    type: 'Feature' as const,
    properties: {},
    geometry: { type: 'LineString' as const, coordinates: locations.map(toLngLat) },
  }

  return (
    <Map
      initialViewState={{ bounds: getBounds(locations), fitBoundsOptions: { padding: 80 } }}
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
      {points.map((point) => (
        <RoutePointMarker
          key={point.id}
          location={point.location}
          label={point.label}
          name={point.name}
          tone={point.tone}
        />
      ))}
      {children}
    </Map>
  )
}
