# Status prac – frontend

**Ostatnia aktualizacja:** 2026-12-23

## Podsumowanie

Prace nad frontendem ruszyły 04.12.2026, około dwóch tygodni po planowanym starcie.

| Etap | Termin wg planu | Stan |
|---|---|---|
| 1. Uzgodnienie podstaw i prototypy techniczne | 19.11-26.11 | zrobiony |
| 2. Szkielety aplikacji i pierwsza komunikacja | 26.11-03.12 | zrobiony |
| 3. Tworzenie, zapisywanie i przydzielanie trasy | 03.12-10.12 | zrobiony |
| 4. Rozpoczęcie i zakończenie przejazdu | 10.12-17.12 | zrobiony |
| 5. GPS, prędkość i mapa monitoringu | 17.12-24.12 | nierozpoczęty |
| 6. Postoje, aktywny etap i orientacyjne ETA | 24.12-31.12 | nierozpoczęty |
| 7. Test pełnego scenariusza i naprawa błędów | 31.12-07.01 | nierozpoczęty |
| 8. Stabilizacja, odbiór i demonstracja | 07.01-14.01 | nierozpoczęty |

## Czego potrzebujemy od innych zespołów

- **Mobile:** logowanie przez Keycloak i połączenie z prawdziwym API, bo aplikacja działa teraz na danych przykładowych. Od tego zależy odbiór etapów 3 i 4.
- **Backend:** przesyłanie i odczyt lokalizacji do etapu 5 (backend [#14](https://github.com/Projekt-grupowy-2026/backend/issues/14), [#15](https://github.com/Projekt-grupowy-2026/backend/issues/15)) oraz postoje i ETA do etapu 6 (backend [#16](https://github.com/Projekt-grupowy-2026/backend/issues/16), [#17](https://github.com/Projekt-grupowy-2026/backend/issues/17)).

## Etap 1 – zadania frontendu

- [x] Makiety widoków: lista tras, formularz trasy, przydział kierowcy, mapa monitorowania, szczegóły przejazdu, wersja na telefon ([makiety](https://claude.ai/artifact/Cq6gkDH4a83APLQ2RYWYTz)) (09.12).
- [x] Wybór biblioteki map: MapLibre GL JS z kafelkami OpenFreeMap, [ADR 0001](adr/0001-biblioteki-aplikacji.md) (04.12).
- [x] Prototyp mapy: punkty A–B–C i znacznik pojazdu na danych przykładowych, w `src/features/monitoring/` (16.12).
- [x] Uzgodnienie z backendem pól danych do formularzy i widoków: widoki opieramy na kontrakcie API (backend [#5](https://github.com/Projekt-grupowy-2026/backend/issues/5)). Braki zgłoszone backendowi: kierowca w trasie i monitoringu, nazwa trasy i plan następnego punktu w monitoringu, planowane godziny przyjazdu przy punktach (19.12).

## Etap 2 – zadania frontendu

- [x] Projekt webowy: Vite, React, TypeScript, Oxlint, pnpm (04.12).
- [x] Układ folderów i zasady importów, opisane w [architektura.md](architektura.md) (04.12).
- [x] Tailwind CSS z kolorami i fontem z makiet oraz konfiguracja shadcn/ui (16.12).
- [x] Nawigacja i podstawowy układ panelu dyspozytora: menu boczne, wersja na telefon i ekrany z makiet jako puste strony (TanStack Router, [ADR 0001](adr/0001-biblioteki-aplikacji.md)) (17.12).
- [x] Logowanie przez Keycloak: przekierowanie na stronę logowania, token w zapytaniach do API, imię, rola i wylogowanie w menu ([ADR 0002](adr/0002-logowanie-keycloak.md)) (18.12).
- [x] Wywołanie testowego endpointu serwera: wskaźnik w menu bocznym pokazuje, czy backend działa (`/actuator/health`, TanStack Query) (18.12).
- [x] Wyświetlenie listy tras na danych przykładowych (`RoutePlan` z kontraktu listRoutes), ze stanami ładowania, błędu i pustej listy, w `src/features/planning/` (18.12).

## Etap 3 – zadania frontendu

- [x] Formularz trasy: nazwa, data i godzina startu, uporządkowane punkty wskazywane na mapie, postoje z rodzajem i czasem, w `src/features/planning/`. Godzin przy punktach nie ma, bo API ich nie przyjmuje (zgłoszone backendowi) (20.12).
- [x] Zapis trasy przez API: `POST /api/v1/routes` (backend [#10](https://github.com/Projekt-grupowy-2026/backend/issues/10)) (20.12).
- [x] Lista utworzonych planów z API zamiast danych przykładowych (`GET /api/v1/routes`, [#19](https://github.com/Projekt-grupowy-2026/frontend/issues/19)) (23.12).
- [x] Wybór kierowcy i przypisanie mu planu trasy (`GET /api/v1/routes/{id}`, `GET /api/v1/drivers`, `POST /api/v1/routes/{id}/assignments`, backend [#11](https://github.com/Projekt-grupowy-2026/backend/issues/11)) (23.12).

## Etap 4 – zadania frontendu

- [x] Lista przydzielonych i realizowanych przejazdów z informacją o statusie: ekran „Monitoring” z filtrem, w `src/features/monitoring/` (20.12).
- [x] Aktualizacje statusu pobierane z API oraz szczegóły wybranego przejazdu: odświeżanie co 10 s, ekran szczegółów pod `/trips/:id` (20.12).

**Warunek przejścia:** zmiana w telefonie pojawia się w panelu dyspozytora.

## Etap 5 – zadania frontendu

- [ ] Mapa wybranego przejazdu z markerem ostatniej otrzymanej lokalizacji.
- [ ] Prędkość, czas aktualizacji i jednoznaczny stan „udostępnianie wyłączone / brak aktualnych danych”.
- [ ] Automatyczne odświeżanie danych przez proste odpytywanie API.

**Warunek przejścia:** po wyłączeniu udostępniania nowe lokalizacje nie są wysyłane, a widok webowy wskazuje brak aktualnego śledzenia.

## Etap 6 – zadania frontendu

- [ ] Aktywny odcinek lub postój, status jego realizacji i orientacyjne ETA do kolejnego punktu.
- [ ] Aktualizacja ekranu po zgłoszeniu postoju lub zmianie ETA, z wyraźnym oznaczeniem, że czas jest szacunkowy.

**Warunek przejścia:** zdarzenie postoju zmienia status widoczny w webie, a ETA jest obliczane bez błędów blokujących działanie.

## Etap 7 – zadania frontendu

- [ ] Test tworzenia, przydzielania i monitoringu trasy na prawdziwych danych API.
- [ ] Obsługa pustych list, błędów zapisu, braku lokalizacji i nieaktualnych danych.
- [ ] Sprawdzenie, że kierowca nie ma dostępu do funkcji dyspozytora w interfejsie.

**Warunek przejścia:** można powtórzyć demonstrację bez ręcznej poprawy danych w bazie podczas testu.

## Etap 8 – zadania frontendu

- [ ] Uporządkowane formularze, komunikaty i widok monitorowania, bez błędów krytycznych.
- [ ] Przebieg prezentacji w panelu dyspozytora.

**Warunek ukończenia:** pełna demonstracja przebiega od utworzenia planu do zakończenia przejazdu, obejmuje GPS, podstawowe postoje, ETA i kontrolę dostępu.

## Jak aktualizować ten plik

- Po każdym zmergowanym pull requeście i przed każdym odbiorem etapu.
- Commit: `docs: update status`.
