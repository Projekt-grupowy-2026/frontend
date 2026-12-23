/** Typ zgodny z RouteAssignment z backend `docs/api/openapi.yaml` (assignDriver). */

export type RouteAssignment = {
  id: string
  routeId: string
  driverParticipantId: string
  tripId: string
  assignedAt: string
}

export type AssignDriverRequest = {
  driverParticipantId: string
}
