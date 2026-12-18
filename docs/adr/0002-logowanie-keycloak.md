# ADR 0002: Logowanie przez Keycloak

- **Status:** zaakceptowana
- **Data:** 2026-12-18

## Kontekst

Cały panel dyspozytora jest za logowaniem. Użytkowników, hasła i role trzyma Keycloak ([ADR 0001 backendu](https://github.com/Projekt-grupowy-2026/backend/blob/main/docs/adr/0001-stack-technologiczny.md)). Backend sprawdza tylko token: każde zapytanie do `/api/v1/...` musi mieć nagłówek `Authorization: Bearer <token>`.

Backend przygotował dla nas w Keycloaku klienta `frontend-web` w realmie `logistics`:

- klient publiczny (bez sekretu, bo kodu w przeglądarce nie da się ukryć);
- logowanie przez przekierowanie na stronę Keycloaka z PKCE (Authorization Code Flow);
- dozwolony powrót na `http://localhost:5173/*`;
- token dostępu ważny 5 minut, z rolą użytkownika (np. `dispatcher`) i imieniem i nazwiskiem.

Frontend musi więc: przekierować na logowanie, odebrać token po powrocie, dołączać go do zapytań, odświeżać go przed wygaśnięciem, pokazać, kto jest zalogowany, i umożliwić wylogowanie.

## Decyzja

| Obszar | Biblioteka | Wersja bazowa (2026-12-18) |
|---|---|---|
| Obsługa OpenID Connect | `oidc-client-ts` | 3.x |
| Integracja z Reactem | `react-oidc-context` | 3.x |

- Ekranem logowania jest strona Keycloaka. Nie budujemy własnego formularza z hasłem.
- Niezalogowany użytkownik od razu trafia na stronę logowania, bo aplikacja nie ma publicznych ekranów.
- Adres Keycloaka i nazwa klienta są w zmiennych środowiskowych (`VITE_OIDC_AUTHORITY`, `VITE_OIDC_CLIENT_ID`), bo na serwerze docelowym będą inne niż lokalnie.

## Uzasadnienie

- **`oidc-client-ts`.** Obsługuje standard OpenID Connect, którego używa Keycloak: przekierowanie z PKCE, odebranie tokenu, odświeżanie go w tle i wylogowanie. Nie jest związany z Keycloakiem, więc działa z każdym serwerem logowania zgodnym ze standardem.
- **`react-oidc-context`.** Cienka warstwa na `oidc-client-ts` od tych samych autorów. Daje hook `useAuth()`, z którego komponent odczytuje, czy użytkownik jest zalogowany, jego dane z tokenu i funkcje logowania i wylogowania.

Obie biblioteki są rozwijane i zgodne z React 19 (sprawdzone 2026-12-18).

## Konsekwencje

- Token trzymamy w `sessionStorage` (domyślnie w `oidc-client-ts`). Przeżywa odświeżenie strony i znika po zamknięciu karty. Kod uruchomiony na stronie mógłby go odczytać, dlatego nie wstawiamy do strony HTML z zewnątrz (np. `dangerouslySetInnerHTML`).
- Klient HTTP (`src/lib/api-client.ts`) dołącza token do każdego zapytania. Gdy backend odpowie 401, użytkownik loguje się ponownie.
- Imię, nazwisko i rolę do menu bocznego bierzemy z tokenu. Endpoint `/api/v1/me` nie zwraca imienia.
- Na serwer docelowy backend musi dopisać jego adres do dozwolonych adresów powrotu klienta `frontend-web`.
- Zmianę tej decyzji opisujemy w nowym ADR.

## Odrzucone opcje

- **`keycloak-js`.** Oficjalna biblioteka Keycloaka, rozwijana. Działa tylko z Keycloakiem, a gotowa wersja dla Reacta (`@react-keycloak/web`) nie ma wydania od 2020 roku. Hook i kontekst musielibyśmy napisać sami.
- **Własna obsługa PKCE i tokenów.** Łatwo popełnić błąd w kodzie, od którego zależy bezpieczeństwo, a gotowe biblioteki robią to samo.
- **Logowanie przez backend (BFF, token na serwerze, w przeglądarce tylko ciasteczko sesji).** Bezpieczniejsze, ale wymaga dodatkowej warstwy w backendzie, a backend jest ustawiony jako resource server sprawdzający JWT. Za duża zmiana na MVP.
