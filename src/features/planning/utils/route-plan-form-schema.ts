import { z } from 'zod'
import { STOP_TYPES } from './stop-types'

const MAX_NAME_LENGTH = 200
const MAX_STOP_MINUTES = 24 * 60

const pointNameSchema = z
  .string()
  .trim()
  .min(1, 'Podaj nazwę punktu')
  .max(MAX_NAME_LENGTH, `Nazwa może mieć najwyżej ${MAX_NAME_LENGTH} znaków`)

const locationSchema = z
  .object({ latitude: z.number(), longitude: z.number() })
  .nullable()
  .transform((location, context) => {
    if (location === null) {
      context.addIssue({ code: 'custom', message: 'Wskaż punkt na mapie' })
      return z.NEVER
    }
    return location
  })

const endpointSchema = z.object({
  name: pointNameSchema,
  location: locationSchema,
})

const stopSchema = z.object({
  name: pointNameSchema,
  location: locationSchema,
  stopType: z.enum(STOP_TYPES),
  durationMinutes: z
    .number({ error: 'Podaj czas postoju' })
    .int('Podaj czas w pełnych minutach')
    .min(1, 'Postój trwa co najmniej 1 minutę')
    .max(MAX_STOP_MINUTES, 'Postój może trwać najwyżej 24 godziny'),
})

export const routePlanFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Podaj nazwę trasy')
    .max(MAX_NAME_LENGTH, `Nazwa może mieć najwyżej ${MAX_NAME_LENGTH} znaków`),
  plannedStartAt: z.string().min(1, 'Podaj datę i godzinę startu'),
  start: endpointSchema,
  stops: z.array(stopSchema),
  end: endpointSchema,
})

export type RoutePlanFormInput = z.input<typeof routePlanFormSchema>
export type RoutePlanFormValues = z.output<typeof routePlanFormSchema>
export type RouteStopFormInput = RoutePlanFormInput['stops'][number]

export const EMPTY_ROUTE_PLAN_FORM: RoutePlanFormInput = {
  name: '',
  plannedStartAt: '',
  start: { name: '', location: null },
  stops: [],
  end: { name: '', location: null },
}

export function createEmptyStop(): RouteStopFormInput {
  return { name: '', location: null, stopType: 'UNLOADING', durationMinutes: 30 }
}
