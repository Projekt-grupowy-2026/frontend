import { useRef } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon, PlusIcon, UserCheckIcon } from 'lucide-react'
import { FormProvider, useFieldArray, useForm } from 'react-hook-form'
import { Button, buttonVariants } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { scrollIntoViewIfNeeded } from '@/utils/scroll'
import { useRoutePointPicker } from '../hooks/use-route-point-picker'
import { pointLetter } from '../utils/point-letter'
import {
  createEmptyStop,
  EMPTY_ROUTE_PLAN_FORM,
  routePlanFormSchema,
  type RoutePlanFormInput,
  type RoutePlanFormValues,
} from '../utils/route-plan-form-schema'
import { RouteEndpointFields } from './route-endpoint-fields'
import { RoutePlanMapPanel } from './route-plan-map-panel'
import { RouteStopFields } from './route-stop-fields'

export type RoutePlanFormNextStep = 'list' | 'assign'

type RoutePlanFormLink =
  | { to: '/route-plans' }
  | { to: '/route-plans/$routePlanId/assign'; params: { routePlanId: string } }

type RoutePlanFormProps = {
  isSaving: boolean
  saveFailed: boolean
  onSubmit: (values: RoutePlanFormValues, nextStep: RoutePlanFormNextStep) => void
  title?: string
  defaultValues?: RoutePlanFormInput
  backLink?: RoutePlanFormLink
  cancelLink?: RoutePlanFormLink
}

export function RoutePlanForm({
  isSaving,
  saveFailed,
  onSubmit,
  title = 'Nowa trasa',
  defaultValues = EMPTY_ROUTE_PLAN_FORM,
  backLink = { to: '/route-plans' },
  cancelLink = { to: '/route-plans' },
}: RoutePlanFormProps) {
  const form = useForm<RoutePlanFormInput, unknown, RoutePlanFormValues>({
    resolver: zodResolver(routePlanFormSchema),
    defaultValues,
  })
  const stops = useFieldArray({ control: form.control, name: 'stops' })
  const picker = useRoutePointPicker(
    form,
    stops.fields.map((field) => field.id),
  )
  const mapPanelRef = useRef<HTMLElement>(null)
  const { errors } = form.formState

  function handlePickOnMap(pointKey: string) {
    picker.selectPoint(pointKey)
    scrollIntoViewIfNeeded(mapPanelRef.current)
  }

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit((values) => onSubmit(values, 'list'))}
        className="flex flex-1 flex-col gap-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <Link
              {...backLink}
              className="inline-flex w-fit items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground"
            >
              <ArrowLeftIcon aria-hidden className="size-3.5" />
              {backLink.to === '/route-plans' ? 'Plany tras' : 'Przydziel kierowcę'}
            </Link>
            <h1 className="text-2xl font-bold">{title}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link {...cancelLink} className={cn(buttonVariants({ variant: 'ghost' }), 'h-11 px-4')}>
              Anuluj
            </Link>
            <Button
              type="submit"
              variant="outline"
              disabled={isSaving}
              className="h-11 px-4 font-semibold"
            >
              Zapisz szkic
            </Button>
            <Button
              type="button"
              disabled={isSaving}
              onClick={form.handleSubmit((values) => onSubmit(values, 'assign'))}
              className="h-11 px-4 font-semibold"
            >
              <UserCheckIcon aria-hidden data-icon="inline-start" />
              Zapisz i przydziel kierowcę
            </Button>
          </div>
        </div>

        {saveFailed ? (
          <div
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-destructive"
          >
            Nie udało się zapisać trasy. Sprawdź, czy działa serwer, i spróbuj ponownie.
          </div>
        ) : null}

        <div className="grid gap-6 xl:grid-cols-2 xl:items-start">
          <div className="flex min-w-0 flex-col gap-6">
            <section className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:p-6">
              <h2 className="text-base font-semibold">Dane podstawowe</h2>
              <div className="flex flex-wrap gap-3">
                <Field data-invalid={Boolean(errors.name)} className="flex-[2_1_14rem]">
                  <FieldLabel htmlFor="route-name">Nazwa trasy</FieldLabel>
                  <Input
                    id="route-name"
                    aria-invalid={Boolean(errors.name)}
                    {...form.register('name')}
                  />
                  <FieldError>{errors.name?.message}</FieldError>
                </Field>
                <Field data-invalid={Boolean(errors.plannedStartAt)} className="flex-[1_1_12rem]">
                  <FieldLabel htmlFor="route-planned-start">Start</FieldLabel>
                  <Input
                    id="route-planned-start"
                    type="datetime-local"
                    aria-invalid={Boolean(errors.plannedStartAt)}
                    {...form.register('plannedStartAt')}
                  />
                  <FieldError>{errors.plannedStartAt?.message}</FieldError>
                </Field>
              </div>
            </section>

            <section className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:p-6">
              <div className="flex flex-col gap-1">
                <h2 className="text-base font-semibold">Przebieg trasy</h2>
                <p className="text-muted-foreground">
                  Punkty wskazujesz na mapie. Kolejność na liście to kolejność przejazdu, postoje
                  przestawiasz strzałkami.
                </p>
              </div>
              <ol className="flex flex-col gap-3">
                <RouteEndpointFields
                  which="start"
                  letter={pointLetter(0)}
                  isPicking={picker.activePoint?.key === 'start'}
                  onPickOnMap={() => handlePickOnMap('start')}
                />
                {stops.fields.map((field, index) => (
                  <RouteStopFields
                    key={field.id}
                    index={index}
                    letter={pointLetter(index + 1)}
                    isFirst={index === 0}
                    isLast={index === stops.fields.length - 1}
                    isPicking={picker.activePoint?.key === field.id}
                    onPickOnMap={() => handlePickOnMap(field.id)}
                    onMoveUp={() => stops.move(index, index - 1)}
                    onMoveDown={() => stops.move(index, index + 1)}
                    onRemove={() => stops.remove(index)}
                  />
                ))}
                <RouteEndpointFields
                  which="end"
                  letter={pointLetter(stops.fields.length + 1)}
                  isPicking={picker.activePoint?.key === 'end'}
                  onPickOnMap={() => handlePickOnMap('end')}
                />
              </ol>
              <Button
                type="button"
                variant="outline"
                onClick={() => stops.append(createEmptyStop())}
                className="h-11 w-fit border-dashed border-muted-foreground/60 px-4 font-semibold text-primary hover:text-primary"
              >
                <PlusIcon aria-hidden data-icon="inline-start" />
                Dodaj postój
              </Button>
            </section>
          </div>

          <RoutePlanMapPanel
            ref={mapPanelRef}
            points={picker.points}
            activePoint={picker.activePoint}
            totalStopMinutes={picker.totalStopMinutes}
            onMapClick={picker.pickLocation}
            className="order-first xl:sticky xl:top-8 xl:order-none xl:h-[calc(100dvh-9rem)]"
          />
        </div>
      </form>
    </FormProvider>
  )
}
