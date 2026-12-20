import { useFormContext, useWatch } from 'react-hook-form'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import type { RoutePlanFormInput, RoutePlanFormValues } from '../utils/route-plan-form-schema'
import { RoutePointCard } from './route-point-card'

type RouteEndpointFieldsProps = {
  which: 'start' | 'end'
  letter: string
  isPicking: boolean
  onPickOnMap: () => void
}

const TITLES = {
  start: 'Punkt startowy',
  end: 'Punkt końcowy',
}

export function RouteEndpointFields({
  which,
  letter,
  isPicking,
  onPickOnMap,
}: RouteEndpointFieldsProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<RoutePlanFormInput, unknown, RoutePlanFormValues>()
  const location = useWatch({ control, name: `${which}.location` })
  const nameError = errors[which]?.name?.message
  const nameId = `route-${which}-name`

  return (
    <RoutePointCard
      letter={letter}
      title={TITLES[which]}
      tone="endpoint"
      location={location}
      locationError={errors[which]?.location?.message}
      isPicking={isPicking}
      onPickOnMap={onPickOnMap}
    >
      <Field data-invalid={Boolean(nameError)} className="flex-[3_1_16rem]">
        <FieldLabel htmlFor={nameId}>Nazwa punktu</FieldLabel>
        <Input id={nameId} aria-invalid={Boolean(nameError)} {...register(`${which}.name`)} />
        <FieldError>{nameError}</FieldError>
      </Field>
    </RoutePointCard>
  )
}
