---
project: dziennik-biegow
researched_at: 2026-12-11
recommended_platform: Cloudflare Workers (statyczne zasoby, plan darmowy)
---

## Recommendation

**Run on Cloudflare Workers with static assets (free plan).**

Aplikacja to zwykła strona bez serwera i bez bazy, więc hosting ma tylko wydać pliki pod stałym adresem i dać podgląd gałęzi. Cloudflare robi to całkowicie z linii poleceń (wdrożenie, wersja bez włączenia, cofnięcie), żądania do plików statycznych są darmowe i bez limitu, a dokumentacja Cloudflare kieruje nowe strony statyczne i wdrożenia z linii poleceń na statyczne zasoby Workers, a nie na Pages. Wskazówka `cloudflare-pages` w `tech-stack.md` zostaje więc zastąpiona tym samym dostawcą w nowszej odmianie; Pages jest rezerwą u tego samego dostawcy, gdyby podglądy gałęzi okazały się niedostępne.

**Cost:** 0 zł miesięcznie przy jednej użytkowniczce (żądania do plików statycznych: darmowe i bez limitu; plan Free: 20 000 plików i 25 MiB na plik, aplikacja ma kilka plików). Konto Cloudflare jest darmowe i jest potrzebne dopiero do pierwszego „Wdrażamy”; przed szkieletem żadne konto nie jest potrzebne, bo aplikacja uruchamia się i przechodzi testy lokalnie na prostym serwerze plików. Płatny plan Workers (5 USD miesięcznie) nie jest potrzebny; gdy właściciel go odmówi, nic się nie zmienia.

## Hosting criteria

- **Podgląd gałęzi i kto go otworzy**: Cloudflare tworzy podgląd gałęzi poleceniem `npx wrangler preview` (adres `<nazwa-podglądu>-<nazwa-workera>.<subdomena>.workers.dev`; wymaga Wranglera 4.135.0 lub nowszego) albo wersją z aliasem `npx wrangler versions upload --preview-alias <alias>`. Domyślnie adres jest publiczny; otworzy go właścicielka i Factory z linku, a w podglądzie nie ma żadnych danych biegaczki, bo biegi leżą w przeglądarce odwiedzającego. Podglądy robi Factory poleceniem, a nie integracja Cloudflare z repo (patrz Risk Register). · source: https://developers.cloudflare.com/workers/previews/
- **Ochrona podglądu i produkcji**: Cloudflare Access chroni podglądy (tylko podglądy, jeden Worker albo cały ruch) i wymaga włączonego Zero Trust na koncie; szybkie reguły to „członek konta Cloudflare” i „domena e-mail”, pojedynczy zaproszony e-mail nie jest na liście szybkich opcji (nie potwierdzone, czy zwykła reguła zaawansowana to dopuszcza). Produkcja zostaje publiczna z założenia: „bez kont i bez logowania” wyklucza logowanie przed otwarciem aplikacji, a strona nie ma danych do ochrony. · source: https://developers.cloudflare.com/workers/configuration/cloudflare-access/
- **Wersja produkcyjna zbudowana bez włączenia**: `npx wrangler versions upload` wysyła wersję i zwraca jej adres, a produkcja dalej pokazuje poprzednią wersję, dopóki nie ma wdrożenia (`npx wrangler deploy` albo `npx wrangler versions deploy`). Strona bez budowania jest więc „zbudowana” przy wysłaniu, a włączana osobno. · source: https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/ oraz https://developers.cloudflare.com/workers/wrangler/commands/general/
- **Osobna baza podglądu**: nie dotyczy, aplikacja nie ma bazy. Biegi leżą w pamięci przeglądarki przypisanej do adresu strony, więc podgląd (inny adres niż produkcja) ma własną, osobną pamięć i nie miesza się z biegami z produkcji (zachowanie przeglądarek, nie funkcja Cloudflare). · source: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API (nie czytane w tym kroku; zasada znana przeglądarkom, do sprawdzenia testem w kawałku, który włącza zapis biegów)
- **Darmowy zapas, gdy właściciel odmówi płatnego planu**: plan Free wystarcza: żądania do plików statycznych są „free and unlimited”, limity plików 20 000 i 25 MiB na plik, Workers Free daje 100 000 żądań dziennie tylko dla dynamicznych, a aplikacja ich nie ma. Cloudflare Access ma plan darmowy, ale liczby darmowych miejsc nie potwierdziłem w źródle (najgorszy przypadek: ochrona podglądu może wymagać płatnego planu, wtedy podglądy zostają publiczne i bez danych). · source: https://developers.cloudflare.com/workers/platform/pricing/ oraz https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ oraz https://www.cloudflare.com/plans/zero-trust-services/

## Operational Story

- **Preview deploys**: Factory wysyła podgląd gałęzi poleceniem `npx wrangler preview` (albo `npx wrangler versions upload --preview-alias <gałąź>`) z komputera, na którym buduje, kluczem z `## Dostępy`. Integracja Cloudflare z repo (Workers Builds) nie jest podłączona, więc żadna gałąź nie publikuje się sama. Adres podglądu dostaje właścicielka w wiadomości; podgląd w trakcie budowy idzie też prywatną siecią Factory (krok przygotowania posiedzenia).
- **Secrets**: jedyne sekrety to token API Cloudflare i identyfikator konta, trzymane jako sekrety repozytorium na GitHubie (zapisuje je polecenie `gh secret set` czytające wartość z wejścia, uruchamiane przez autopilota na posiedzeniu dostępów); aplikacja nie ma własnych sekretów ani zmiennych. Token ma zakres tylko do edycji Workerów tego konta; rotacja: nowy token w panelu Cloudflare i ponowne wpisanie sekretu, robi właścicielka na posiedzeniu dostępów.
- **Rollback**: `npx wrangler rollback` (bez parametrów wraca do wersji poprzedniej; można podać identyfikator wersji z `npx wrangler versions list`). Czas: kilka sekund, nowe wdrożenie z całym ruchem na wybranej wersji. Dane: aplikacja nie ma danych po stronie serwera, więc cofnięcie nie ma skutku dla zapisanych biegów. Można wrócić tylko do 100 ostatnich wersji. Składnię `rollback` odczytano z podsumowania strony poleceń, a nie z całej strony: do potwierdzenia przy pierwszym „Wdrażamy”.
- **Approval**: człowiek zakłada konto Cloudflare, tworzy token i zatwierdza dodanie pliku `.github/workflows/` (chroniony plik); wdrożenie na produkcję robi workflow po wysłaniu gałęzi głównej bez udziału człowieka; podglądy i cofnięcie może robić agent bez pytania (cofnięcie wraca do poprzedniej wersji kodu); rotację tokena i usunięcie projektu robi człowiek.
- **Logs**: strona jest statyczna, bez kodu serwera, więc nie ma dziennika wykonania. Dzienniki budowy i wdrożenia to dziennik przebiegu workflow: `gh run list` i `gh run view <id> --log`; listę wersji pokazuje `npx wrangler versions list`. (`npx wrangler tail` pokazuje żądania do kodu Workera; przy samych plikach statycznych nie ma czego pokazać.)

## Wdrożenie

Pola do `## Wdrożenie` w `CLAUDE.md` aplikacji, które zapisze sesja główna po zgodzie człowieka na posiedzeniu dostępów (wartości w nawiasach ostrych znane dopiero po założeniu konta):

- workflow: `.github/workflows/deploy.yml` (uruchamiany tylko wysłaniem gałęzi głównej `main`, `on.push.branches: [main]`)
- krok wdrożenia: `Wdróż na Cloudflare` (`npx wrangler deploy`)
- narzędzia z sekretami: `npx wrangler deploy`
- sekret: `gh secret set CLOUDFLARE_API_TOKEN` < dostęp „token API Cloudflare”; `gh secret set CLOUDFLARE_ACCOUNT_ID` < dostęp „identyfikator konta Cloudflare”
- cofnięcie: `npx wrangler rollback`
- adres: `https://dziennik-biegow.<subdomena-konta>.workers.dev` (subdomenę konta ustala Cloudflare przy zakładaniu konta)
- punkt zdrowia: ten sam adres, odpowiedź 200 na stronie głównej
- kopia: brak (aplikacja nie ma danych po stronie hostingu)
- przywrócenie: brak
- przeniesienie: brak
- porównanie: brak
- publikacja: osobna produkcja na Cloudflare; bez pola `miejsce kopii`, bo aplikacja nie trzyma danych na serwerze

## Polecenia na serwerze

- brak

## Sprawy odłożone

- Status funkcji podglądów gałęzi (`wrangler preview`, wymaga Wranglera 4.135.0 lub nowszego): strony dokumentacji z 2026-11-30 nie podają etykiety GA ani beta. Sprawdzone 2026-12-11. Kiedy wrócić: przy pierwszym „Wdrażamy”, przed wysłaniem pierwszego podglądu; gdy polecenie nie działa, podgląd robi `npx wrangler versions upload --preview-alias <gałąź>`, a w ostateczności Cloudflare Pages (`npx wrangler pages deploy <folder> --branch=<gałąź>`).
- Liczba darmowych miejsc Cloudflare Access (ochrona podglądów) nie jest potwierdzona w źródle. Kiedy wrócić: na posiedzeniu dostępów, przy zakładaniu konta; do tego czasu podglądy są publiczne, ale bez żadnych danych biegaczki.
- Składnia `wrangler rollback` i `wrangler deploy` bez pliku wejściowego (sama konfiguracja z `assets.directory`) pochodzi z podsumowania stron dokumentacji, nie z pełnego tekstu. Kiedy wrócić: kawałek, który dodaje plik konfiguracji Wranglera, sprawdza je poleceniem `npx wrangler deploy --dry-run` w projekcie.

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Podgląd i produkcja są publiczne pod adresem `workers.dev`; ktokolwiek zna adres, widzi stronę | M | L | W stronie nie ma danych biegaczki (leżą w przeglądarce odwiedzającego) ani sekretów; adresów podglądów nikt nie rozsyła; ochronę podglądów włącza Cloudflare Access, gdy plan ją daje |
| Integracja Cloudflare z repo (Workers Builds) opublikowałaby inną gałąź niż główna wbrew wymaganiom wersji próbnej | L | H | Nie podłączać integracji Cloudflare z repo; „Enable Preview Builds” zostaje wyłączone, publikuje tylko workflow na `main`; sprawdzić przy zakładaniu konta |
| Funkcja podglądów (`wrangler preview`) to nowy mechanizm bez etykiety GA w dokumentacji | M | L | Rezerwa: `wrangler versions upload --preview-alias`, a potem Pages; patrz Sprawy odłożone |
| Dryf wersji Wranglera: podglądy wymagają 4.135.0+, a nowe wersje zmieniają konfigurację | M | M | Przypiąć dokładną wersję `wrangler` w `devDependencies` i `package-lock.json`; aktualizować świadomie osobnym kawałkiem |
| Wyciek tokena API Cloudflare ze zbyt szerokim zakresem | L | H | Token ograniczony do edycji Workerów jednego konta; trzymany tylko jako sekret repozytorium; blokada zapisu sekretów w zabezpieczeniach projektu; rotacja na posiedzeniu dostępów |
| Utrata biegów, bo leżą tylko w przeglądarce telefonu (wyczyszczenie danych strony, zmiana telefonu) | M | M | Ograniczenie zapisane w PRD i w opisie „Co zbuduję”; hosting tu nic nie zmienia; ewentualny eksport to osobny kawałek poza opisem |
| Zmiana adresu produkcji (inna subdomena konta) rozłącza zapisane biegi, bo pamięć przeglądarki jest przypisana do adresu | L | H | Ustalić adres produkcji raz, przy założeniu konta; nie zmieniać nazwy Workera ani subdomeny po pierwszym wdrożeniu; domena własna tylko świadomą zmianą z przeniesieniem biegów |
| Plik workflow jest chronionym plikiem, więc agent nie doda go bez zgody człowieka | H | L | Zgoda na plik `.github/workflows/deploy.yml` w pytaniu o dostępy przy pierwszym „Wdrażamy” |
| Cloudflare rozwija Workers kosztem Pages: kierunek dokumentacji może się zmienić | L | L | Strona statyczna bez budowania przenosi się między Workers i Pages w kilka minut; patrz Sprawy odłożone |

## Getting Started

1. Przed kontem: szkielet (strona prototypu w folderze `public/`) uruchamia się i przechodzi testy lokalnie na prostym serwerze plików (port 4173) i w Playwright 1.65.0; Cloudflare nie jest do tego potrzebny.
2. Dodać `wrangler` jako zależność deweloperską z dokładną wersją 4.x nie niższą niż 4.135.0 (Node 24 z `mise.toml` jest wspierany: Wrangler wspiera wersje Current, Active i Maintenance) i plik `wrangler.jsonc` z samymi polami `name`, `compatibility_date` (2026-12-11 lub późniejsza) i `assets.directory: "./public"`, bez `main` (bez skryptu Workera żądanie bez pliku zwraca 404). Sprawdzić `npx wrangler deploy --dry-run`; to zadanie kawałka, który wprowadza wdrożenie.
3. Na posiedzeniu dostępów: właścicielka zakłada darmowe konto Cloudflare, tworzy token API (edycja Workerów) i podaje go autopilotowi, który zapisuje `CLOUDFLARE_API_TOKEN` i `CLOUDFLARE_ACCOUNT_ID` jako sekrety repozytorium; zgoda na plik `.github/workflows/deploy.yml`.
4. Workflow `deploy.yml` uruchamiany wysłaniem `main` wykonuje `npm ci` i `npx wrangler deploy`. Cloudflare Pages ma osobne polecenie (`wrangler pages deploy`); dla Workers nie używać go ani `wrangler pages`.
5. Podgląd gałęzi: `npx wrangler preview` (albo `npx wrangler versions upload --preview-alias <gałąź>`); cofnięcie: `npx wrangler rollback`. Sprawdzić składnię przy pierwszym wdrożeniu (Sprawy odłożone).
