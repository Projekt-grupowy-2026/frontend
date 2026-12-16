import { Marker } from '@vis.gl/react-maplibre'
import type { GeoPoint } from '../types/route-point'

type VehicleMarkerProps = {
  position: GeoPoint
  driverName: string
}

export function VehicleMarker({ position, driverName }: VehicleMarkerProps) {
  return (
    <Marker longitude={position.longitude} latitude={position.latitude}>
      <span
        title={driverName}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 40,
          height: 40,
          boxSizing: 'border-box',
          borderRadius: '50%',
          border: '3px solid #FFFFFF',
          background: '#1E1F22',
          boxShadow: '0 2px 6px rgba(17, 24, 39, 0.3)',
        }}
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#7DB3FF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7" />
          <circle cx="7" cy="17" r="1.5" />
          <circle cx="17" cy="17" r="1.5" />
        </svg>
      </span>
    </Marker>
  )
}
