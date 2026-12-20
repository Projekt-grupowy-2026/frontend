import { useState } from 'react'
import { useWatch, type UseFormReturn } from 'react-hook-form'
import type { GeoPoint } from '@/types/geo'
import { getRouteFormPoints, getTotalStopMinutes } from '../utils/route-form-points'
import type { RoutePlanFormInput, RoutePlanFormValues } from '../utils/route-plan-form-schema'

type RoutePlanForm = UseFormReturn<RoutePlanFormInput, unknown, RoutePlanFormValues>

export function useRoutePointPicker(form: RoutePlanForm, stopKeys: string[]) {
  const [start, stops, end] = useWatch({ control: form.control, name: ['start', 'stops', 'end'] })
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const { isSubmitted } = form.formState

  const points = getRouteFormPoints({ start, stops, end }, stopKeys)
  const activePoint =
    points.find((point) => point.key === selectedKey) ??
    points.find((point) => point.location === null) ??
    null

  function pickLocation(location: GeoPoint) {
    if (!activePoint) return
    form.setValue(`${activePoint.path}.location`, location, {
      shouldDirty: true,
      shouldValidate: isSubmitted,
    })
    setSelectedKey(null)
  }

  return {
    points,
    activePoint,
    totalStopMinutes: getTotalStopMinutes(stops),
    selectPoint: setSelectedKey,
    pickLocation,
  }
}
