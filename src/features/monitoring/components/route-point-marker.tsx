import { Marker } from '@vis.gl/react-maplibre'
import type { RoutePoint } from '../types/route-point'

type RoutePointMarkerProps = {
  point: RoutePoint
  label: string
}

export function RoutePointMarker({ point, label }: RoutePointMarkerProps) {
  const isStop = point.pointType === 'STOP'

  return (
    <Marker longitude={point.location.longitude} latitude={point.location.latitude}>
      <span
        title={point.name}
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
