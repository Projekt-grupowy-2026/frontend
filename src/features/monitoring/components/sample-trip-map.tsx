import { SAMPLE_ROUTE_POINTS } from '../api/sample-route'
import { useSampleVehiclePosition } from '../hooks/use-sample-vehicle-position'
import { RouteMap } from './route-map'

export function SampleTripMap() {
  const vehiclePosition = useSampleVehiclePosition(SAMPLE_ROUTE_POINTS)

  return (
    <RouteMap
      points={SAMPLE_ROUTE_POINTS}
      vehicle={vehiclePosition ? { position: vehiclePosition, driverName: 'Jan Kowalski' } : undefined}
    />
  )
}
