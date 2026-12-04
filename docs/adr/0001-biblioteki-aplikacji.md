# ADR 0001: Biblioteki aplikacji webowej

- **Status:** zaakceptowana
- **Data:** 2026-12-04

## Kontekst

Podstawowy stack jest ustalony w [README](../../README.md#stack-technologiczny): React 19, TypeScript 7, Vite 8, Oxlint i pnpm. Aplikacja jest SPA za logowaniem przez Keycloak, a dane i logikę biznesową trzyma backend.

Do etapów 1-3 planu MVP potrzebujemy bibliotek do nawigacji między ekranami, stylów i komponentów, pobierania danych z API, formularzy i mapy. Potrzebujemy też sposobu na udawanie API, dopóki backend nie wystawi endpointów.

## Decyzja

| Obszar | Biblioteka | Wersja bazowa (2026-12-04) | Instalujemy w |
|---|---|---|---|
| Routing | TanStack Router | 1.x | etap 2 |
| Style | Tailwind CSS | 4.x | etap 2 |
| Komponenty UI | shadcn/ui z ikonami lucide-react | — | etap 2 |
| Zapytania HTTP | wbudowany `fetch` | — | etap 2 |
| Pobieranie i cache danych | TanStack Query | 5.x | etap 2 |
| Formularze i walidacja | React Hook Form + Zod | 7.x, 4.x | etap 3 |
| Mapa | MapLibre GL JS + `@vis.gl/react-maplibre`, kafelki OpenFreeMap | 6.x, 8.x | etap 1 (prototyp) |
| Udawanie API | MSW | 3.x | etap 3 |
| Testy | Vitest + Testing Library | 5.x, 16.x | etap 7 |

## Uzasadnienie

- **TanStack Router.** Przełącza ekrany bez przeładowania strony. Każdy ekran to plik w `src/app/routes/`. TypeScript sprawdza linki i parametry w adresie (np. filtry listy tras), więc literówka w ścieżce jest błędem kompilacji, a nie pustą stroną.
- **Tailwind CSS.** Style piszemy klasami bezpośrednio w JSX (`className="bg-primary p-4"`). Kolory i inne wartości definiujemy raz jako tokeny w bloku `@theme`, a domyślną paletę Tailwinda wyłączamy. Dzięki temu w kodzie da się użyć tylko naszych kolorów.
- **shadcn/ui.** Gotowe, dostępne komponenty (przyciski, tabele, formularze, okna dialogowe). Nie instaluje się ich jako zależności, tylko kopiuje do `src/components/ui/` poleceniem `pnpm dlx shadcn add <komponent>`. To nasz kod, więc możemy go zmieniać. Działa na Tailwindzie i ma gotowy zestaw tokenów (`primary`, `muted`, `destructive` itd.), w którym podmieniamy kolory na nasze.
- **`fetch` + TanStack Query.** `fetch` jest wbudowany w przeglądarkę i wysyła zapytania. TanStack Query zapamiętuje wyniki, obsługuje stan ładowania i błędy oraz odświeża dane co kilka sekund. Tego potrzebujemy w etapie 5, gdzie plan przewiduje „proste odpytywanie API” o pozycję pojazdu.
- **React Hook Form + Zod.** Zod opisuje, jakie dane są poprawne (np. „nazwa trasy jest wymagana”), a React Hook Form obsługuje pola formularza i komunikaty o błędach. Formularz trasy ma listę punktów i postojów, które można dodawać, usuwać i przestawiać. Do tego służy `useFieldArray`.
- **MapLibre GL JS + OpenFreeMap.** Darmowa mapa bez klucza API i bez podawania karty kredytowej. Rysuje mapę wektorowo, więc działa płynnie przy wielu pojazdach. Punkty trasy i pozycje pojazdów dodajemy jako warstwy w formacie GeoJSON.
- **MSW.** Przechwytuje zapytania wysyłane przez aplikację i zwraca przykładowe dane, jakby odpowiadał backend. Pozwala zrobić formularz i listę tras, zanim backend wystawi endpointy. Gdy endpointy będą gotowe, wyłączamy go i aplikacja rozmawia z prawdziwym serwerem bez zmian w kodzie.
- **Vitest + Testing Library.** Vitest to standardowy program do testów przy Vite i korzysta z tej samej konfiguracji. Testing Library sprawdza komponenty tak, jak używa ich użytkownik (klika, wpisuje, widzi tekst).

Wszystkie biblioteki są zgodne z React 19, Vite 8 i TypeScript 7 (sprawdzone 2026-12-04).

## Konsekwencje

- Biblioteki instalujemy dopiero na etapie, w którym są potrzebne, każdą grupę na osobnej gałęzi (np. `chore/ui-setup` dla Tailwinda i shadcn/ui).
- Kolorów i rozmiarów wpisanych ręcznie (np. `bg-[#ff0000]`) Tailwind nie zablokuje, więc wyłapujemy je w review.
- Narzędzie do generowania kodu z kontraktu API (np. Orval) wybierzemy, gdy backend opublikuje kontrakt w formacie OpenAPI ([backend #5](https://github.com/Projekt-grupowy-2026/backend/issues/5)).
- Jeśli backend wybierze do wyznaczania tras serwis, który wymaga własnej mapy (np. Google), wrócimy do decyzji o mapie.
- Globalnego stanu (Redux, Zustand) nie dodajemy, dopóki nie okaże się potrzebny. Dane z serwera trzyma TanStack Query, a filtry trafiają do adresu strony.
- Zmianę którejś z tych decyzji opisujemy w nowym ADR.

## Odrzucone opcje

- **React Router.** Najpopularniejszy router i dobry wybór, ale słabiej sprawdza typy linków i parametrów niż TanStack Router. TanStack Router tworzy też spójny zestaw z TanStack Query.
- **Mantine, MUI.** Kompletne biblioteki komponentów z własnym systemem stylów. Obok Tailwinda dublowałyby się, a ich komponentów nie zmienia się tak łatwo jak kodu z shadcn/ui.
- **Axios.** Dodatkowa zależność. `fetch` jest wbudowany, a obsługę ładowania i błędów daje TanStack Query.
- **Redux.** Zbyt rozbudowany na MVP, bo dane z serwera trzyma TanStack Query.
- **Formik.** Rzadziej rozwijany niż React Hook Form.
- **Leaflet.** Prosta biblioteka map, ale domyślnie korzysta z kafelków obrazkowych i jest mniej płynna przy wielu pojazdach.
- **Google Maps.** Wymaga konta rozliczeniowego z kartą kredytową, a plan nie przewiduje ETA z danymi o korkach.
- **Jest.** Przy Vite wymaga osobnej konfiguracji, a Vitest korzysta z konfiguracji Vite.
