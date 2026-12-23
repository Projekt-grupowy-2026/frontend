import type { RoutePlan, RoutePoint } from '../types/route-plan'
import type { RoutePlanFormInput } from './route-plan-form-schema'

function pad(value: number) {
  return String(value).padStart(2, '0')
}

export function toDatetimeLocalValue(value: string | null) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function sortedPoints(plan: RoutePlan) {
  return plan.points.slice().sort((a, b) => a.sequence - b.sequence)
}

function toStopFormValue(point: RoutePoint): RoutePlanFormInput['stops'][number] {
  return {
    name: point.name,
    location: point.location,
    stopType: point.stopType ?? 'UNLOADING',
    durationMinutes: Math.max(1, Math.round((point.plannedDurationSeconds ?? 1800) / 60)),
  }
}

export function toRoutePlanFormValues(plan: RoutePlan): RoutePlanFormInput {
  const points = sortedPoints(plan)
  const start = points.find((point) => point.pointType === 'START') ?? points[0]
  const end = [...points].reverse().find((point) => point.pointType === 'END') ?? points.at(-1)

  return {
    name: plan.name,
    plannedStartAt: toDatetimeLocalValue(plan.plannedStartAt),
    start: {
      name: start?.name ?? plan.startPointName,
      location: start?.location ?? null,
    },
    stops: points.filter((point) => point.pointType === 'STOP').map(toStopFormValue),
    end: {
      name: end?.name ?? plan.endPointName,
      location: end?.location ?? null,
    },
  }
}
