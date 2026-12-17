import { useEffect, useState } from 'react'
import type { RoutePoint } from '../types/route-point'
import { getPositionAlongRoute } from '../utils/route-points'

const UPDATE_INTERVAL_MS = 1000
const PROGRESS_PER_UPDATE = 0.01
const START_PROGRESS = 0.4

export function useSampleVehiclePosition(points: RoutePoint[]) {
  const [progress, setProgress] = useState(START_PROGRESS)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setProgress((current) => (current + PROGRESS_PER_UPDATE) % 1)
    }, UPDATE_INTERVAL_MS)

    return () => window.clearInterval(intervalId)
  }, [])

  return getPositionAlongRoute(points, progress)
}
