import type { RoutePlan } from '../types/route-plan'
import { formatMinutes } from './format-minutes'

function parseTime(value: string | null) {
  if (!value) return null
  const time = new Date(value).getTime()
  return Number.isNaN(time) ? null : time
}

export function getRouteDrivingMinutes(plan: RoutePlan) {
  const start = parseTime(plan.plannedStartAt)
  const end = parseTime(plan.plannedEndAt)
  if (start === null || end === null || end < start) return null

  const stopSeconds = plan.points
    .filter((point) => point.pointType === 'STOP')
    .reduce((sum, point) => sum + (point.plannedDurationSeconds ?? 0), 0)
  const drivingMs = end - start - stopSeconds * 1000
  if (drivingMs < 0) return null

  return Math.round(drivingMs / 60_000)
}

export function formatRouteDrivingTime(plan: RoutePlan) {
  const minutes = getRouteDrivingMinutes(plan)
  if (minutes === null) return null
  return `${formatMinutes(minutes)} jazdy`
}
