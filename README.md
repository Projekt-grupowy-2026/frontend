# frontend

Aplikacja webowa systemu logistycznego – interfejs dla **dyspozytora** oraz **klienta / odbiorcy dostawy**.

## Za co odpowiada

- Planowanie tras: tworzenie i edycja planów, odcinków i postojów.
- Przydzielanie tras kierowcom.
- Mapa pojazdów z aktualną lokalizacją.
- Podgląd statusów przejazdów, ETA i opóźnień.
- Panel klienta: status własnej dostawy i przewidywany czas przyjazdu.

## Powiązane repozytoria

- [backend](https://github.com/Projekt-grupowy-2026/backend) – serwer i API, z którego korzysta aplikacja.
- [mobile-app](https://github.com/Projekt-grupowy-2026/mobile-app) – aplikacja mobilna dla kierowcy.

## Uruchomienie lokalne

1. Uruchom backend według instrukcji w [jego repozytorium](https://github.com/Projekt-grupowy-2026/backend). Aplikacja loguje przez jego Keycloaka.
2. Zainstaluj zależności: `pnpm install`.
3. Skopiuj plik `.env.example` jako `.env`. Domyślne wartości pasują do lokalnego backendu.
4. Uruchom `pnpm dev` i wejdź na http://localhost:5173. Testowe konto dyspozytora: `dispatcher1`, hasło `dispatcher1`.

## Dokumentacja

- [Rola repozytorium w projekcie](docs/README.md)
- [Architektura aplikacji](docs/architektura.md)
- [Status prac](docs/status.md)
- [Zasady pracy: gałęzie, commity, pull requesty](docs/zasady-pracy.md)
- [ADR 0001: Biblioteki aplikacji](docs/adr/0001-biblioteki-aplikacji.md)
- [ADR 0002: Logowanie przez Keycloak](docs/adr/0002-logowanie-keycloak.md)

## Stack technologiczny

Aplikacja jest SPA (bez renderowania po stronie serwera): cały interfejs jest za logowaniem przez Keycloak, a dane i logikę biznesową trzyma backend.

| Obszar | Technologia |
|---|---|
| Język | TypeScript 7.0 |
| Biblioteka interfejsu | React 19 |
| Build i serwer deweloperski | Vite 8 |
| Linter | Oxlint |
| Środowisko uruchomieniowe | Node.js 26 LTS |
| Menedżer pakietów | pnpm 10 |
| Logowanie | Keycloak (OIDC) - ustalony w ADR 0001 backendu |

Wersje główne według stanu na 2026-12-04. Pozostałe biblioteki (routing, komponenty UI, mapa, komunikacja z API, testy) ustalimy w trakcie prac.
