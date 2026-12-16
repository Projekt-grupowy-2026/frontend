# Architektura aplikacji webowej

Kod jest podzielony **według funkcji biznesowych** (feature-based). Układ wzorujemy na [bulletproof-react](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md), najczęściej stosowanym wzorcu struktury aplikacji React.

Cele:

- kod jednej funkcji leży w jednym miejscu,
- kilka osób może pracować równolegle i nie wchodzić sobie w drogę,
- zależności między częściami aplikacji się nie plączą.

## 1. Struktura katalogów

```
src/
├─ app/          spina aplikację: główny komponent, później router i providery
├─ features/     funkcje biznesowe, każda w swoim folderze
├─ components/   wspólne komponenty (w ui/ komponenty z shadcn/ui)
├─ hooks/        wspólne hooki
├─ lib/          skonfigurowane biblioteki (np. klient HTTP)
├─ config/       zmienne środowiskowe i stałe
├─ types/        wspólne typy
├─ utils/        wspólne funkcje pomocnicze
├─ assets/       obrazy, fonty
├─ index.css     style globalne i tokeny Tailwinda
└─ main.tsx      punkt wejścia aplikacji
```

Folderów nie zakładamy z góry. Folder powstaje razem z pierwszym plikiem, który do niego trafia.

Foldery `components/`, `hooks/`, `lib/`, `config/`, `types/` i `utils/` to **kod wspólny**: nie zna funkcji biznesowych i może być użyty w dowolnym miejscu aplikacji.

## 2. Folder funkcji

Każda funkcja w `src/features/<nazwa>/` może mieć własne podfoldery, ale tylko te, których potrzebuje:

```
src/features/planning/
├─ api/          zapytania do backendu dotyczące tej funkcji
├─ components/   komponenty tej funkcji
├─ hooks/        hooki tej funkcji
├─ types/        typy tej funkcji
└─ utils/        funkcje pomocnicze tej funkcji
```

Planowane funkcje (nazwy mogą się jeszcze zmienić):

| Funkcja | Zakres |
|---|---|
| `planning` | plany tras, odcinki, postoje, przydział kierowcy |
| `monitoring` | mapa pojazdów, statusy przejazdów, ETA i opóźnienia |
| `auth` | logowanie |

## 3. Zasady zależności

Importy idą w jedną stronę: **kod wspólny → `features/` → `app/`**.

| Kod w folderze | Może importować z |
|---|---|
| `app/` | wszystkich folderów |
| `features/<nazwa>/` | kodu wspólnego i własnego folderu |
| kod wspólny | tylko kodu wspólnego |

Wynikają z tego trzy zasady:

1. **Kod wspólny nie importuje z `features/` ani z `app/`.** Inaczej np. wspólny przycisk zależałby od planowania tras.
2. **Funkcja nie importuje innej funkcji.** Jeśli dwie funkcje potrzebują tego samego, przenosimy to do kodu wspólnego. Ekran, który łączy kilka funkcji, składamy w `app/`.
3. **Wewnątrz funkcji używamy importów względnych** (`./components/route-form`), a spoza niej skrótu `@/` (`@/components/ui/button`).

Zasady 1 i 2 sprawdza Oxlint (`pnpm lint`, konfiguracja w [`.oxlintrc.json`](../.oxlintrc.json)). Nie wyłapie importu między funkcjami zapisanego ścieżką względną (`../monitoring/...`), więc takie przypadki sprawdzamy w review.

## 4. Skrót `@/`

`@/` oznacza folder `src/`, np. `@/components/ui/button` to `src/components/ui/button.tsx`. Skrót jest ustawiony w trzech miejscach: w [`vite.config.ts`](../vite.config.ts) (dla budowania), w [`tsconfig.app.json`](../tsconfig.app.json) (dla sprawdzania typów) i w [`tsconfig.json`](../tsconfig.json) (dla komendy `shadcn`).

## 5. Komponenty UI (shadcn/ui)

Podstawowe komponenty (przycisk, pole, lista wyboru, okno dialogowe, tabela) bierzemy z [shadcn/ui](https://ui.shadcn.com). Dlaczego ta biblioteka, opisuje [ADR 0001](adr/0001-biblioteki-aplikacji.md).

```
pnpm shadcn add button
```

Komenda kopiuje kod komponentu do `src/components/ui/button.tsx`. Od tej chwili to nasz kod, a importujemy go przez `@/components/ui/button`.

1. **Komponenty dodajemy komendą, a nie kopiujemy ze strony.** Komenda bierze wersję zgodną z naszą konfiguracją w [`components.json`](../components.json) (styl `base-nova`, komponenty na Base UI, ikony lucide-react) i poprawia ścieżki importów.
2. **Kolory pochodzą z naszych tokenów** w [`src/index.css`](../src/index.css). Klasy takie jak `bg-primary` czy `border-input` od razu dają kolory z makiet, więc komponentów nie trzeba przerabiać.
3. **Komponenty w `components/ui/` wolno zmieniać**, jeśli wygląd ma się zgadzać z makietą. Zmianę opisujemy w PR.
4. **Po każdym `shadcn add` sprawdzamy `git diff`.** Komenda czasem doinstalowuje paczki albo dopisuje style do `src/index.css`.
5. **Nie uruchamiamy `shadcn init`.** Projekt jest już skonfigurowany, a `init` nadpisałby nasze tokeny.

Komponenty złożone z kilku podstawowych trzymamy obok: wspólne (np. układ panelu) w `src/components/`, a potrzebne tylko jednej funkcji w jej folderze `components/`.

## 6. Nazewnictwo

| Co | Zasada | Przykład |
|---|---|---|
| Pliki i foldery | małe litery z myślnikami | `route-form.tsx`, `route-plans/` |
| Komponenty | PascalCase | `RouteForm` |
| Hooki | zaczynają się od `use` | `useRoutePlans` w pliku `use-route-plans.ts` |
| Eksporty | nazwane, bez `export default` | `export function RouteForm()` |
| Testy | obok testowanego pliku | `route-form.test.tsx` |

Nazwy plików piszemy małymi literami także dlatego, że Windows nie rozróżnia wielkości liter, a Linux (CI) tak. Plik `App.tsx` importowany jako `app` działa na Windowsie, ale nie przejdzie builda.

## 7. Dodawanie nowej funkcji

1. Utwórz folder `src/features/<nazwa>/`.
2. Dodaj w nim tylko potrzebne podfoldery (`components/`, `api/` itd.).
3. To, co przydaje się poza funkcją, przenieś do kodu wspólnego.
4. Ekran z funkcją podłącz w `app/`.
5. Przed commitem uruchom `pnpm lint` i `pnpm build`.
