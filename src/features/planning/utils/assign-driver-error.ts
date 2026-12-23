import { ApiError } from '@/lib/api-client'

export function assignDriverErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 404) {
      return 'Nie znaleziono planu trasy albo wybranego kierowcy.'
    }
    if (error.status === 409) {
      return 'Ta trasa ma już przydzielonego kierowcę.'
    }
  }

  return 'Nie udało się przydzielić kierowcy. Spróbuj ponownie.'
}

export function routePlanLoadErrorMessage(error: unknown) {
  if (error instanceof ApiError && error.status === 404) {
    return 'Nie znaleziono planu trasy.'
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Nie udało się pobrać planu trasy.'
}
