import { Marker } from '@vis.gl/react-maplibre'
import type { GeoPoint } from '@/types/geo'

export type RoutePointMarkerTone = 'endpoint' | 'stop'

type RoutePointMarkerProps = {
  location: GeoPoint
  label: string
  name: string
  tone: RoutePointMarkerTone
}

export function RoutePointMarker({ location, label, name, tone }: RoutePointMarkerProps) {
  const isStop = tone === 'stop'

  return (
    <Marker longitude={location.longitude} latitude={location.latitude}>
      <span
        title={name}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 28,
          height: 28,
          boxSizing: 'border-box',
          borderRadius: '50%',
          border: '2px solid #FFFFFF',
          background: isStop ? '#7DB3FF' : '#111827',
          color: isStop ? '#0B1F3A' : '#FFFFFF',
          font: '700 13px Inter, system-ui, sans-serif',
        }}
      >
        {label}
      </span>
    </Marker>
  )
}
