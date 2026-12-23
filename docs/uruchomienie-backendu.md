# Uruchomienie backendu lokalnie

Frontend do działania potrzebuje backendu: Keycloak odpowiada za logowanie, a serwer API za dane. Ta instrukcja to skrót pod Windows i pracę nad frontendem. Pełny opis jest w [README backendu](https://github.com/Projekt-grupowy-2026/backend#uruchomienie-lokalne-runbook).

Backend składa się z trzech części:

- PostgreSQL, czyli baza danych (w Dockerze),
- Keycloak, czyli serwer logowania (w Dockerze),
- serwer API w Spring Boot (uruchamiany przez Gradle).

## Przygotowanie (raz)

1. Zainstaluj i uruchom [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2. Zainstaluj JDK 25:

   ```powershell
   winget install EclipseAdoptium.Temurin.25.JDK
   ```

   Otwórz nowy terminal i sprawdź, czy `java -version` pokazuje wersję 25.

3. Sklonuj backend obok frontendu, tak żeby oba katalogi leżały w tym samym folderze:

   ```powershell
   cd ..
   git clone -c core.autocrlf=false https://github.com/Projekt-grupowy-2026/backend.git
   ```

   Opcja `core.autocrlf=false` jest ważna na Windowsie. Bez niej git zamieni końce linii w skryptach bazy na windowsowe i PostgreSQL nie wystartuje. Jeśli backend masz już sklonowany bez tej opcji, zobacz [poprawkę końców linii](#poprawka-końców-linii).

## Uruchomienie

W katalogu backendu, w PowerShellu:

1. Uruchom bazę i Keycloaka:

   ```powershell
   docker compose up -d --build --wait
   ```

   Za pierwszym razem trwa to kilka minut, bo Docker pobiera obrazy. Kontenery działają w tle, także po zamknięciu terminala.

2. Uruchom serwer API:

   ```powershell
   .\gradlew.bat bootRun "--args=--spring.profiles.active=local"
   ```

   Profil `local` włącza Swagger UI. Przy starcie w logach widać `The following 1 profile is active: "local"`. Serwer działa, gdy pojawi się `Started LogisticsApplication`. Pasek Gradle zatrzymuje się wtedy na około 80% i tak ma być. Terminal zostaje zajęty, dopóki serwer działa.

3. W drugim terminalu, w katalogu frontendu, uruchom `pnpm dev` i wejdź na http://localhost:5173. Wskaźnik w panelu bocznym powinien pokazać „Serwer dostępny”.

## Adresy

| Co | Adres | Uwagi |
|---|---|---|
| Frontend | http://localhost:5173 | Vite przekazuje `/api` i `/actuator` do serwera API |
| Serwer API | http://localhost:8080 | `/actuator/health` działa bez logowania |
| Swagger UI | http://localhost:8080/swagger-ui.html | lista endpointów i ich pól, tylko z profilem `local` |
| Keycloak | http://localhost:8280 | konsola admina: `admin` / `admin` |

Konta testowe mają hasło takie samo jak nazwa użytkownika:

| Konto | Rola |
|---|---|
| `dispatcher1` | dyspozytor |
| `driver1`, `driver2` | kierowca |
| `client1`, `client2` | klient |

## Zatrzymanie

- Serwer API: `Ctrl+C` w terminalu z `bootRun`.
- Baza i Keycloak: `docker compose stop`. Dane zostają, a następny start jest szybki.
- Reset wszystkiego: `docker compose down -v`. Usuwa bazę i realm Keycloaka, które przy następnym `up` tworzą się od nowa.

## Aktualizacja backendu

Żeby uruchomić najnowszą wersję backendu, w jego katalogu wykonaj:

```powershell
git checkout main
git pull
docker compose up -d --build --wait
.\gradlew.bat bootRun "--args=--spring.profiles.active=local"
```

| Komenda | Co robi |
|---|---|
| `git checkout main`, `git pull` | pobiera najnowszy kod backendu |
| `docker compose up -d --build --wait` | aktualizuje bazę i Keycloaka, jeśli backend je zmienił |
| `bootRun` | uruchamia serwer z nowym kodem, nowe tabele dodają się do bazy same, a dane zostają |

Jeśli backend zmienił konta w Keycloaku albo `bootRun` kończy się błędem Flyway lub walidacji schematu, przed `bootRun` wyczyść bazę: `docker compose down -v`, a potem znowu `docker compose up -d --build --wait`. Reset usuwa wszystkie dane, a lista kierowców jest pusta, dopóki kierowcy nie zalogują się choć raz.

## Najczęstsze problemy

| Objaw | Co zrobić |
|---|---|
| `docker compose` zwraca błąd połączenia z Dockerem | Uruchom Docker Desktop i poczekaj, aż wystartuje. |
| Port `5432` jest zajęty, np. przez PostgreSQL zainstalowany w Windowsie | Utwórz w katalogu backendu plik `.env` z linią `POSTGRES_PORT=5433`. Ten plik jest w `.gitignore`. |
| PostgreSQL nie startuje, w logach jest `bash\r` albo `$'\r'` | Zrób [poprawkę końców linii](#poprawka-końców-linii). |
| Serwer API kończy start błędem walidacji schematu | Baza jest ze starszej wersji backendu. Wykonaj `docker compose down -v` i uruchom wszystko ponownie. |
| Swagger zwraca 401 | Serwer działa bez profilu `local`. Zatrzymaj go i uruchom komendą z punktu 2 uruchomienia. Ustawienie samej zmiennej `SPRING_PROFILES_ACTIVE` w terminalu może nie zadziałać. |
| Gradle zgłasza brak Javy 25 | Zainstaluj JDK 25 (punkt 2 przygotowania) i otwórz nowy terminal. |
| Frontend pokazuje „Serwer niedostępny” | Nie działa serwer API. Sprawdź terminal z `bootRun`. |
| Frontend pokazuje „Nie udało się zalogować” | Nie działa Keycloak. Sprawdź `docker compose ps` i w razie potrzeby uruchom kontenery. |

### Poprawka końców linii

Jeśli backend jest sklonowany bez `core.autocrlf=false`, w katalogu backendu wykonaj:

```powershell
git config core.autocrlf false
Remove-Item docker/postgres/init/*.sh
git checkout -- docker/postgres/init
docker compose down -v
docker compose up -d --build --wait
```

Skrypty bazy wrócą z uniksowymi końcami linii, a `down -v` usunie bazę utworzoną z błędem, żeby utworzyła się od nowa.
