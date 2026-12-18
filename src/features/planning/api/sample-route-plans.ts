import type { RouteListRow } from '../types/route-list-row'
import type { RoutePlan } from '../types/route-plan'

function plan(partial: RoutePlan): RoutePlan {
  return partial
}

/** 5 przykładowych wierszy jak na makiecie „Plany tras” (RoutePlan + pola UI). */
export const SAMPLE_ROUTE_LIST_ROWS: RouteListRow[] = [
  {
    plan: plan({
      id: '8b6a5a38-25de-4e88-bf52-0a0a9e3f2a11',
      name: 'Port – magazyny',
      status: 'ASSIGNED',
      plannedStartAt: '2026-12-12T07:00:00Z',
      startPointName: 'Port',
      endPointName: 'Port',
      plannedEndAt: '2026-12-12T12:00:00Z',
      createdAt: '2026-12-10T08:00:00Z',
      updatedAt: '2026-12-12T08:10:00Z',
      points: [
        {
          id: 'a1a1a1a1-a1a1-4a1a-8a1a-a1a1a1a1a1a1',
          sequence: 1,
          pointType: 'START',
          name: 'Port',
          location: { latitude: 54.5328, longitude: 18.5502 },
        },
        {
          id: 'b2b2b2b2-b2b2-4b2b-8b2b-b2b2b2b2b2b2',
          sequence: 2,
          pointType: 'STOP',
          name: 'Magazyn 1',
          location: { latitude: 54.3721, longitude: 18.631 },
          stopType: 'UNLOADING',
          plannedDurationSeconds: 1800,
        },
        {
          id: 'c3c3c3c3-c3c3-4c3c-8c3c-c3c3c3c3c3c3',
          sequence: 3,
          pointType: 'STOP',
          name: 'Magazyn 2',
          location: { latitude: 54.352, longitude: 18.594 },
          stopType: 'UNLOADING',
          plannedDurationSeconds: 1800,
        },
        {
          id: 'd4d4d4d4-d4d4-4d4d-8d4d-d4d4d4d4d4d4',
          sequence: 4,
          pointType: 'END',
          name: 'Port',
          location: { latitude: 54.5328, longitude: 18.5502 },
        },
      ],
    }),
    displayStatus: 'IN_PROGRESS',
    driver: { name: 'Jan Kowalski', initials: 'JK' },
    nextPoint: { name: 'Magazyn 2', detail: 'ETA 10:45', delayMinutes: 15 },
  },
  {
    plan: plan({
      id: '9c7b6b49-36ef-5f99-af63-1b1b0f4a3b22',
      name: 'Gdańsk – Gdynia express',
      status: 'ASSIGNED',
      plannedStartAt: '2026-12-12T09:30:00Z',
      startPointName: 'Gdańsk depot',
      endPointName: 'Gdynia terminal',
      plannedEndAt: '2026-12-12T11:00:00Z',
      createdAt: '2026-12-11T10:00:00Z',
      updatedAt: '2026-12-11T16:00:00Z',
      points: [
        {
          id: 'e5e5e5e5-e5e5-4e5e-8e5e-e5e5e5e5e5e5',
          sequence: 1,
          pointType: 'START',
          name: 'Gdańsk depot',
          location: { latitude: 54.352, longitude: 18.6466 },
        },
        {
          id: 'f6f6f6f6-f6f6-4f6f-8f6f-f6f6f6f6f6f6',
          sequence: 2,
          pointType: 'END',
          name: 'Gdynia terminal',
          location: { latitude: 54.5189, longitude: 18.5305 },
        },
      ],
    }),
    displayStatus: 'ASSIGNED',
    driver: { name: 'Anna Nowak', initials: 'AN' },
    nextPoint: { name: 'Gdańsk depot', detail: 'start 09:30' },
  },
  {
    plan: plan({
      id: '0d8c7c5a-47fa-6a00-ad74-2c2c1a5b4c33',
      name: 'Trójmiasto nocna',
      status: 'DRAFT',
      plannedStartAt: '2026-12-12T22:00:00Z',
      startPointName: 'Sopot',
      endPointName: 'Gdańsk',
      plannedEndAt: null,
      createdAt: '2026-12-12T11:45:00Z',
      updatedAt: '2026-12-12T11:45:00Z',
      points: [
        {
          id: 'a7a7a7a7-a7a7-4a7a-8a7a-a7a7a7a7a7a7',
          sequence: 1,
          pointType: 'START',
          name: 'Sopot baza',
          location: { latitude: 54.4416, longitude: 18.5601 },
        },
        {
          id: 'b8b8b8b8-b8b8-4b8b-8b8b-b8b8b8b8b8b8',
          sequence: 2,
          pointType: 'STOP',
          name: 'Gdynia hub',
          location: { latitude: 54.5189, longitude: 18.5305 },
          stopType: 'LOADING',
          plannedDurationSeconds: 2400,
        },
        {
          id: 'c9c9c9c9-c9c9-4c9c-8c9c-c9c9c9c9c9c9',
          sequence: 3,
          pointType: 'END',
          name: 'Gdańsk centrum',
          location: { latitude: 54.352, longitude: 18.6466 },
        },
      ],
    }),
    displayStatus: 'DRAFT',
    driver: null,
    nextPoint: { name: '—', detail: 'czeka na kierowcę' },
  },
  {
    plan: plan({
      id: '1e9d8d6b-58ab-7b11-be85-3d3d2b6c5d44',
      name: 'Port – Centrum',
      status: 'ASSIGNED',
      plannedStartAt: '2026-12-12T06:15:00Z',
      startPointName: 'Port',
      endPointName: 'Centrum',
      plannedEndAt: '2026-12-12T08:00:00Z',
      createdAt: '2026-12-09T09:00:00Z',
      updatedAt: '2026-12-12T08:00:00Z',
      points: [
        {
          id: 'd0d0d0d0-d0d0-4d0d-8d0d-d0d0d0d0d0d0',
          sequence: 1,
          pointType: 'START',
          name: 'Port',
          location: { latitude: 54.5328, longitude: 18.5502 },
        },
        {
          id: 'e1e1e1e1-e1e1-4e1e-8e1e-e1e1e1e1e1e1',
          sequence: 2,
          pointType: 'END',
          name: 'Centrum',
          location: { latitude: 54.352, longitude: 18.6466 },
        },
      ],
    }),
    displayStatus: 'IN_PROGRESS',
    driver: { name: 'Piotr Wiśniewski', initials: 'PW' },
    nextPoint: { name: 'Centrum', detail: 'ETA 08:05', delayMinutes: 5 },
  },
  {
    plan: plan({
      id: '2f0e9e7c-69bc-8c22-cf96-4e4e3c7d6e55',
      name: 'Magazyn – lotnisko',
      status: 'ASSIGNED',
      plannedStartAt: '2026-12-12T14:00:00Z',
      startPointName: 'Magazyn 1',
      endPointName: 'Lotnisko',
      plannedEndAt: '2026-12-12T16:42:00Z',
      createdAt: '2026-12-08T12:00:00Z',
      updatedAt: '2026-12-12T16:42:00Z',
      points: [
        {
          id: 'f2f2f2f2-f2f2-4f2f-8f2f-f2f2f2f2f2f2',
          sequence: 1,
          pointType: 'START',
          name: 'Magazyn 1',
          location: { latitude: 54.3721, longitude: 18.631 },
        },
        {
          id: 'a3a3a3a3-a3a3-4a3a-8a3a-a3a3a3a3a3a3',
          sequence: 2,
          pointType: 'END',
          name: 'Lotnisko',
          location: { latitude: 54.3776, longitude: 18.4662 },
        },
      ],
    }),
    displayStatus: 'COMPLETED',
    driver: { name: 'Marta Zielińska', initials: 'MZ' },
    nextPoint: { name: 'Lotnisko', detail: 'dojechał 17:42' },
  },
]

/** Same RoutePlan objects — do późniejszego podpięcia pod listRoutes. */
export const SAMPLE_ROUTE_PLANS: RoutePlan[] = SAMPLE_ROUTE_LIST_ROWS.map((row) => row.plan)
