# Dziennik biegów

Prosta strona do zapisywania biegów na telefonie: po biegu wpisujesz datę, dystans i czas, a aplikacja pokazuje tempo na kilometr i sumę kilometrów tygodnia (od poniedziałku do niedzieli). Bez kont i bez logowania; biegi zostają w pamięci przeglądarki telefonu.

Strona to zwykły HTML, CSS i JavaScript w `public/index.html`, bez budowania i bez bazy.

## Uruchomienie lokalne

`npm run uruchom`

Wymaga Node.js 24 lub nowszego (wersja z `mise.toml`: `mise install`). Strona działa pod adresem `http://127.0.0.1:4173/`; port zmienia zmienna `PORT`, a adres zmienna `HOST`. Gdy port zajmuje inny program, polecenie wypisuje, jak go zwolnić albo ominąć.

## Sprawdzenie i testy

- `npm run verify`: instaluje zależności z `package-lock.json`, sprawdza składnię, uruchamia testy rachunków i skanuje historię gita pod kątem sekretów (wymaga `gitleaks`).
- `npm run test:ci`: testy ekranów w Chromium (Playwright) w dwóch rozdzielczościach, komputera 1280×800 i telefonu 390×844.
