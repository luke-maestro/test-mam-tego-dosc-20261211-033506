---
starter_id: prototyp
project_name: dziennik-biegow
hints:
  language_family: js
  team_size: solo
  deployment_target: cloudflare-pages
  ci_provider: github-actions
  ci_default_flow: auto-deploy-on-merge
  bootstrapper_confidence: best-effort
  path_taken: standard
  quality_override: false
  self_check_answers: null
  has_auth: false
  has_payments: false
  has_realtime: false
  has_ai: false
  has_background_jobs: false
---

## Why this stack

Dziennik biegów to jeden ekran dla jednej biegaczki na telefonie: formularz z trzema polami, dwa proste rachunki (tempo i suma tygodnia) i lista, bez kont, bez serwera i bez bazy, a biegi zostają w pamięci przeglądarki telefonu. Taką aplikację w całości pokrywa zwykła strona HTML, CSS i JavaScript bez budowania, czyli technologia zaakceptowanego prototypu, więc zostaję przy niej i szkieletem jest strona prototypu przeniesiona bez zmian wyglądu; framework, serwer albo baza dodałyby części, których PRD nie potrzebuje. Wygląd (ciemne tło, duże liczby, pomarańczowy akcent) da się zbudować własnym CSS ze zmiennymi motywu, tak jak w prototypie, więc biblioteka wyglądu nie jest potrzebna. Rachunki testuje wbudowany test Node.js, a ekrany Playwright, bo kryteria PRD wymagają sprawdzenia układu na telefonie 390×844 i na komputerze 1280×800.

## Narzędzie testów przeglądarkowych

Playwright w wersji 1.65.0 (pakiet projektu ma tę samą wersję 1.65.0, klient w JavaScripcie, tak jak język projektu), uruchamiany wprost, bez docker run, w kontenerze projektu z obrazu factory-projekt:v1.65.0-1, zbudowanego z obrazu mcr.microsoft.com/playwright:v1.65.0-noble@sha256:6e3fb709361521eb27161606e6da6d2674e5e89fa16516cb37d6fdd91372273d (Chromium tej wersji, node z npm, python3 i pip); bez roota. Kroki scenariusza pierwszej wersji (2 kroki, więc aplikacja jest mała) test przechodzi w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844, bez względu na urządzenia z opisu. W obu sprawdza układ: bez przewijania w poziomie, elementy kroku widoczne i klikalne.

## Testy bez przeglądarki

Wbudowany test Node.js (`node:test`) dla rachunków: tempo na kilometr i suma tygodnia od poniedziałku do niedzieli.

## Usługi zewnętrzne

Brak: aplikacja nie potrzebuje żadnej usługi zewnętrznej ani konta, a dane nie opuszczają telefonu.
