import type { ReactNode } from 'react'
import { Layer, Map, Source } from '@vis.gl/react-maplibre'
import '@/lib/maplibre'
import type { GeoPoint } from '@/types/geo'
import { getBounds, toLngLat } from '@/utils/geo'
import { RoutePointMarker, type RoutePointMarkerTone } from './route-point-marker'

const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'
const POLAND_VIEW = { longitude: 19.4, latitude: 52.1, zoom: 5 }

export type RouteMapPoint = {
  id: string
  label: string
  name: string
  location: GeoPoint
  tone: RoutePointMarkerTone
}

type RouteMapProps = {
  points: RouteMapPoint[]
  onMapClick?: (location: GeoPoint) => void
  children?: ReactNode
}

function getInitialViewState(locations: GeoPoint[]) {
  if (locations.length === 0) return POLAND_VIEW
  return { bounds: getBounds(locations), fitBoundsOptions: { padding: 80, maxZoom: 14 } }
}

export function RouteMap({ points, onMapClick, children }: RouteMapProps) {
  const locations = points.map((point) => point.location)
  const routeLine = {
    type: 'Feature' as const,
    properties: {},
    geometry: { type: 'LineString' as const, coordinates: locations.map(toLngLat) },
  }

  return (
    <Map
      initialViewState={getInitialViewState(locations)}
      mapStyle={MAP_STYLE_URL}
      style={{ width: '100%', height: '100%' }}
      cursor={onMapClick ? 'crosshair' : undefined}
      onClick={
        onMapClick
          ? (event) => onMapClick({ latitude: event.lngLat.lat, longitude: event.lngLat.lng })
          : undefined
      }
    >
      {locations.length >= 2 ? (
        <Source id="route" type="geojson" data={routeLine}>
          <Layer
            id="route-line"
            type="line"
            layout={{ 'line-join': 'round', 'line-cap': 'round' }}
            paint={{ 'line-color': '#2B6FD6', 'line-width': 4 }}
          />
        </Source>
      ) : null}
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
