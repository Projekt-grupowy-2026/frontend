# Zasady pracy z repozytorium

Jak nazywamy gałęzie, commity i pull requesty oraz jak zmiana trafia do `main`.

## 1. Droga zmiany

1. Zaczynasz od aktualnego `main` i zakładasz gałąź:
   ```
   git switch main
   git pull
   git switch -c feat/route-list
   ```
2. Robisz zmianę w kilku małych commitach.
3. Przed wypchnięciem uruchamiasz `pnpm lint` i `pnpm build`.
4. Wypychasz gałąź (`git push -u origin feat/route-list`) i zakładasz PR do `main`.
5. Druga osoba przegląda zmiany i daje approve.
6. Autor merguje PR opcją „Create a merge commit” i usuwa gałąź.

Na `main` nie da się nic wypchnąć bezpośrednio. Ruleset wymaga PR-a i jednego approve.

## 2. Gałęzie

Format: `<typ>/<krótki-opis>`. Typ jak w commitach (sekcja 3), opis po angielsku, małymi literami, słowa oddzielone myślnikami.

Przykłady: `feat/app-layout`, `chore/ui-setup`, `docs/update-status`.

## 3. Commity

Stosujemy [Conventional Commits](https://www.conventionalcommits.org/pl/v1.0.0/):

```
<typ>(<zakres>): <opis>
```

- Opis po angielsku, małymi literami, w trybie rozkazującym („add”, nie „added”), bez kropki na końcu, do ok. 70 znaków.
- Zakres jest opcjonalny. Podajemy go, gdy zmiana dotyczy jednej funkcji z `src/features/`: `planning`, `monitoring` albo `auth`.

| Typ | Kiedy | Przykład |
|---|---|---|
| `feat` | nowa rzecz widoczna dla użytkownika | `feat: add mobile navigation` |
| `fix` | naprawa błędu | `fix(planning): keep stop order after removing a stop` |
| `refactor` | zmiana kodu bez zmiany działania | `refactor: move App component to src/app` |
| `chore` | biblioteki, konfiguracja, narzędzia | `chore: add tanstack query` |
| `ci` | GitHub Actions | `ci: run lint and build on pull requests` |
| `docs` | tylko dokumentacja | `docs: update status` |
| `test` | tylko testy | `test(planning): cover route form validation` |

Zasady:

- Jeden commit to jedna logiczna zmiana. Po każdym commicie aplikacja się buduje.
- Instalacja biblioteki to zwykle osobny commit (`chore: add msw`), a kod, który jej używa, następny.
- Pliki dodajemy po nazwie (`git add src/features/planning`), a nie wszystko naraz, żeby do commita nie trafiło nic przypadkowego.

## 4. Pull requesty

### Tytuł

Ten sam format co commit, ale opisuje cały PR, np. `feat: add routing and dispatcher layout`. Jeśli PR ma jeden commit, tytuł jest taki sam jak commit.

### Opis

Po polsku. Przy zakładaniu PR-a GitHub wstawia szablon z [.github/pull_request_template.md](../.github/pull_request_template.md).

- **Co się zmienia** (zawsze): najważniejsze zmiany w punktach, krótko, z nazwami plików lub folderów tam, gdzie to pomaga.
- **Jak sprawdzić** (opcjonalnie): kroki, po których reviewer zobaczy efekt, gdy nie jest oczywiste, jak to zrobić: komendy, adres strony, czego szukać na ekranie.
- **Na później** (opcjonalnie): czego celowo nie ma w tym PR-ze i kiedy dojdzie.
- `Closes #<numer>` na końcu, jeśli PR zamyka issue. GitHub zamknie je po merge'u.

Przykłady: [#9](https://github.com/Projekt-grupowy-2026/frontend/pull/9), [#10](https://github.com/Projekt-grupowy-2026/frontend/pull/10).

### Ustawienia

- **Reviewer:** druga osoba z frontendu.
- **Milestone:** etap, do którego należy zadanie, np. Stage 2.
- **Label:** jeden typ z tabeli, a do tego moduł, jeśli PR dotyczy jednej funkcji.

| Label | Kiedy |
|---|---|
| `feature` | nowa funkcja albo ekran |
| `improvement` | coś działa, ale ma działać lepiej |
| `bug` | naprawa błędu |
| `infra` | build, CI, konfiguracja, narzędzia deweloperskie (np. MSW) |
| `documentation` | tylko dokumentacja |
| `design` | makiety, kolory, tokeny |
| `decision` | nowy ADR |
| `accessibility` | bariera dla osób z niepełnosprawnościami |
| `security` | uprawnienia i dostęp do danych |
| `module:planning`, `module:monitoring`, `module:auth` | dodatkowo, gdy PR dotyczy jednej funkcji |

### Przegląd i merge

- Reviewer przegląda zmiany i, jeśli PR ma sekcję „Jak sprawdzić”, przechodzi jej kroki. Potem daje approve albo zostawia komentarze.
- Poprawki po uwagach to nowe commity na tej samej gałęzi, bez force pusha.
- Merguje autor, dopiero po approve.
- Gdy PR ma konflikt z `main`, na swojej gałęzi robisz `git fetch` i `git merge origin/main`, rozwiązujesz konflikty, commitujesz i wypychasz.

## 5. Status prac

Gdy PR kończy zadanie z [status.md](status.md), odhacz je w tym samym PR-ze ostatnim commitem `docs: update status`.
