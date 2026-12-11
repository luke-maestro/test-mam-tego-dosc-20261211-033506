Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /tmp/przebieg-rozmowy-mh5nrgx8/grupa-1/kopia/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /tmp/przebieg-rozmowy-mh5nrgx8/grupa-1/kopia/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

# Dziennik biegów

Strona dla jednej biegaczki na telefonie: wpisuje datę, dystans i czas biegu, a widzi tempo na kilometr i sumę kilometrów tygodnia. Bez kont, bez serwera aplikacji i bez bazy: biegi zostają w pamięci przeglądarki telefonu. Zwykła strona HTML, CSS i JavaScript z `public/index.html`, bez budowania. Opis: `context/foundation/prd.md`, technologia: `context/foundation/tech-stack.md`.

## Wygląd

brak

## Uruchomienie lokalne

`npm run uruchom`

Sprawdza Node.js 24 lub nowszy i stronę w `public/`, nie ma lokalnych usług ani plików dostępów, słucha na porcie ze zmiennej `PORT` (domyślnie 4173) i adresie ze zmiennej `HOST` (domyślnie tylko 127.0.0.1). Gdy port zajął inny program albo inna kopia aplikacji z innego folderu, wypisuje gotowe polecenie, które go zwalnia, i polecenie z wolnym portem.

## Testy w CI

Testy ekranów w Chromium (komputer 1280×800 i telefon 390×844) przygotowują same zależności i przeglądarkę, a serwer plików startują sobie na porcie testów 4174 (zmienna `TEST_PORT`). Kolejne kawałki dopisują tu swoje testy; testy kroków poprzednich kawałków zostają.

`npm run test:ci`

## Usługi testów

Brak: testy nie potrzebują usług lokalnych (aplikacja jest bez bazy). Usługę dopisuje kawałek, który jej potrzebuje, linią `- <nazwa>: `<obraz z tagiem>` · <ZMIENNA>=<wartość>`.

## Verify

Run `npm run verify` before every commit that changes a file outside `context/`; a commit of only files in `context/` runs no check. When the command installs the dependencies and the commit does not change the lock file of the dependencies, run only its part without the install. It runs lint, typecheck, tests and a secret scan of the git history and exits non-zero if anything fails.

Last passing run (2026-12-11):

```
ℹ pass 4
ℹ fail 0
INF no leaks found
```
