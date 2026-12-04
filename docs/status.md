# Status prac – frontend

**Ostatnia aktualizacja:** 2026-12-04

## Podsumowanie

Prace nad frontendem ruszyły 04.12.2026, około dwóch tygodni po planowanym starcie.

| Etap | Termin wg planu | Stan |
|---|---|---|
| 1. Uzgodnienie podstaw i prototypy techniczne | 19.11-26.11 | w trakcie, opóźniony |
| 2. Szkielety aplikacji i pierwsza komunikacja | 26.11-03.12 | w trakcie, opóźniony |
| 3. Tworzenie, zapisywanie i przydzielanie trasy | 03.12-10.12 | nierozpoczęty |
| 4. Rozpoczęcie i zakończenie przejazdu | 10.12-17.12 | nierozpoczęty |
| 5. GPS, prędkość i mapa monitoringu | 17.12-24.12 | nierozpoczęty |
| 6. Postoje, aktywny etap i orientacyjne ETA | 24.12-31.12 | nierozpoczęty |
| 7. Test pełnego scenariusza i naprawa błędów | 31.12-07.01 | nierozpoczęty |
| 8. Stabilizacja, odbiór i demonstracja | 07.01-14.01 | nierozpoczęty |

## Etap 1 – zadania frontendu

- [ ] Makiety widoków: lista tras, formularz tworzenia trasy, przydział kierowcy, mapa monitorowania.
- [ ] Wybór biblioteki map i prototyp: punkty A–B–C i znacznik pojazdu na danych przykładowych.
- [ ] Uzgodnienie z backendem pól danych do formularzy i widoków (zależy od kontraktu API, backend [#5](https://github.com/Projekt-grupowy-2026/backend/issues/5)).

## Etap 2 – zadania frontendu

- [x] Projekt webowy: Vite, React, TypeScript, Oxlint, pnpm (04.12).
- [x] Układ folderów i zasady importów, opisane w [architektura.md](architektura.md) (04.12).
- [ ] Nawigacja i podstawowy układ panelu dyspozytora (wymaga wyboru biblioteki routingu).
- [ ] Ekran logowania przez Keycloak (zależy od backendu, [#8](https://github.com/Projekt-grupowy-2026/backend/issues/8)).
- [ ] Wywołanie testowego endpointu serwera (zależy od backendu, [#9](https://github.com/Projekt-grupowy-2026/backend/issues/9)).
- [ ] Wyświetlenie listy tras lub danych przykładowych z API.

## Etap 3 – zadania frontendu

- [ ] Formularz trasy: nazwa, uporządkowane punkty, planowane czasy, postoje.
- [ ] Zapis trasy przez API i lista utworzonych planów (zależy od backendu, [#10](https://github.com/Projekt-grupowy-2026/backend/issues/10)).
- [ ] Wybór kierowcy i przypisanie mu planu trasy (zależy od backendu, [#11](https://github.com/Projekt-grupowy-2026/backend/issues/11)).

## Jak aktualizować ten plik

- Po każdym zmergowanym pull requeście i przed każdym odbiorem etapu.
- Commit: `docs: update status`.
