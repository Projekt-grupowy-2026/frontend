import { useId } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { ChevronDownIcon, ChevronUpIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import type { RoutePlanFormInput, RoutePlanFormValues } from '../utils/route-plan-form-schema'
import { STOP_TYPE_LABELS, STOP_TYPES } from '../utils/stop-types'
import { RoutePointCard } from './route-point-card'

type RouteStopFieldsProps = {
  index: number
  letter: string
  isFirst: boolean
  isLast: boolean
  isPicking: boolean
  onPickOnMap: () => void
  onMoveUp: () => void
  onMoveDown: () => void
  onRemove: () => void
}

export function RouteStopFields({
  index,
  letter,
  isFirst,
  isLast,
  isPicking,
  onPickOnMap,
  onMoveUp,
  onMoveDown,
  onRemove,
}: RouteStopFieldsProps) {
  const id = useId()
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<RoutePlanFormInput, unknown, RoutePlanFormValues>()
  const location = useWatch({ control, name: `stops.${index}.location` })
  const stopErrors = errors.stops?.[index]

  const actions = (
    <div className="flex gap-1">
      <Button
        type="button"
        variant="outline"
        className="size-11"
        aria-label={`Przenieś postój ${letter} wyżej`}
        disabled={isFirst}
        onClick={onMoveUp}
      >
        <ChevronUpIcon aria-hidden />
      </Button>
      <Button
        type="button"
        variant="outline"
        className="size-11"
        aria-label={`Przenieś postój ${letter} niżej`}
        disabled={isLast}
        onClick={onMoveDown}
      >
        <ChevronDownIcon aria-hidden />
      </Button>
      <Button
        type="button"
        variant="outline"
        className="size-11 text-destructive hover:text-destructive"
        aria-label={`Usuń postój ${letter}`}
        onClick={onRemove}
      >
        <Trash2Icon aria-hidden />
      </Button>
    </div>
  )

  return (
    <RoutePointCard
      letter={letter}
      title="Postój"
      tone="stop"
      location={location}
      locationError={stopErrors?.location?.message}
      isPicking={isPicking}
      onPickOnMap={onPickOnMap}
      actions={actions}
    >
      <Field data-invalid={Boolean(stopErrors?.name)} className="flex-[3_1_10rem]">
        <FieldLabel htmlFor={`${id}-name`}>Nazwa punktu</FieldLabel>
        <Input
          id={`${id}-name`}
          aria-invalid={Boolean(stopErrors?.name)}
          {...register(`stops.${index}.name`)}
        />
        <FieldError>{stopErrors?.name?.message}</FieldError>
      </Field>
      <Field data-invalid={Boolean(stopErrors?.stopType)} className="flex-[2_1_9rem]">
        <FieldLabel htmlFor={`${id}-type`}>Rodzaj postoju</FieldLabel>
        <NativeSelect
          id={`${id}-type`}
          className="w-full"
          aria-invalid={Boolean(stopErrors?.stopType)}
          {...register(`stops.${index}.stopType`)}
        >
          {STOP_TYPES.map((stopType) => (
            <NativeSelectOption key={stopType} value={stopType}>
              {STOP_TYPE_LABELS[stopType]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        <FieldError>{stopErrors?.stopType?.message}</FieldError>
      </Field>
      <Field data-invalid={Boolean(stopErrors?.durationMinutes)} className="flex-[1_1_7rem]">
        <FieldLabel htmlFor={`${id}-duration`}>Czas [min]</FieldLabel>
        <Input
          id={`${id}-duration`}
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          aria-invalid={Boolean(stopErrors?.durationMinutes)}
          {...register(`stops.${index}.durationMinutes`, { valueAsNumber: true })}
        />
        <FieldError>{stopErrors?.durationMinutes?.message}</FieldError>
      </Field>
    </RoutePointCard>
  )
}
