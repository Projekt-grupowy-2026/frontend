import type { RoutePlanRequest } from '../types/route-plan-request'
import type { RoutePlanFormValues } from './route-plan-form-schema'

export function toRoutePlanRequest(values: RoutePlanFormValues): RoutePlanRequest {
  return {
    name: values.name,
    plannedStartAt: new Date(values.plannedStartAt).toISOString(),
    points: [
      { pointType: 'START', name: values.start.name, location: values.start.location },
      ...values.stops.map((stop) => ({
        pointType: 'STOP' as const,
        name: stop.name,
        location: stop.location,
        stopType: stop.stopType,
        plannedDurationSeconds: stop.durationMinutes * 60,
      })),
      { pointType: 'END', name: values.end.name, location: values.end.location },
    ],
  }
}
