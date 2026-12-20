import { RouteMap } from '@/components/map/route-map'
import { SAMPLE_ROUTE_POINTS } from '../api/sample-route'
import { useSampleVehiclePosition } from '../hooks/use-sample-vehicle-position'
import { toRouteMapPoints } from '../utils/route-points'
import { VehicleMarker } from './vehicle-marker'

const SAMPLE_MAP_POINTS = toRouteMapPoints(SAMPLE_ROUTE_POINTS)

export function SampleTripMap() {
  const vehiclePosition = useSampleVehiclePosition(SAMPLE_ROUTE_POINTS)

  return (
    <RouteMap points={SAMPLE_MAP_POINTS}>
      {vehiclePosition ? <VehicleMarker position={vehiclePosition} driverName="Jan Kowalski" /> : null}
    </RouteMap>
  )
}
