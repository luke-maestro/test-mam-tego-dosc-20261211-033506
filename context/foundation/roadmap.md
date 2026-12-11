---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
updated: 2026-12-11
prd_version: 1
---

# Roadmap: Dziennik biegów

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index.

Opis „Co zbuduję” nie ma części „Pierwsza wersja i następne kawałki”, więc roadmapa ma jedną pozycję: pierwszą wersję z opisu. Szkielet (strona z prototypu w `public/index.html`, serwer plików, testy rachunków i ekranów) jest już gotowy, więc nie ma fundamentów. Wdrożenie i wybór hostingu nie są pozycją roadmapy: pierwsze „Wdrażamy” robi je nad działającą aplikacją (patrz `context/foundation/infrastructure.md`). Nie ma wpisów w rejestrze ograniczeń, a audyt zależności nie wykazał luk, więc nic nie blokuje pozycji.

## At a glance

| ID   | Change ID       | Outcome (user can …)                                                                                              | Prerequisites | PRD refs                                                      | Status |
| ---- | --------------- | ----------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------- | ------ |
| S-01 | dziennik-biegow | wpisać bieg (data, dystans, czas) i zobaczyć go z tempem min/km oraz sumę kilometrów tygodnia, zapamiętane na telefonie | —             | US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006 | ready  |

## Foundations

Brak: szkielet z kroków startu zapewnia stronę, serwer plików, testy rachunków (`node:test`) i testy ekranów (Playwright, Chromium 1280×800 i 390×844).

## Slices

### S-01: Dziennik biegów — wpis biegu, tempo i suma tygodnia

- **Outcome:** user can wpisać datę, dystans i czas biegu i zobaczyć bieg na liście z tempem na kilometr (5,2 km w 28:36 daje 5:30 min/km), zobaczyć sumę kilometrów bieżącego tygodnia od poniedziałku do niedzieli (5,2 km, 8 km i 10,3 km daje 23,5 km), dostać czytelny komunikat przy pustych lub niepoprawnych polach, zobaczyć zaproszenie przy pustej liście i znaleźć swoje biegi po zamknięciu i ponownym otwarciu aplikacji. Ekran i wygląd: `context/foundation/prototyp/prototyp.html` (jeden ekran z kartą tygodnia, formularzem i listą; prototyp nie ma osobnych stanów w adresie `?state=`, więc pusta lista i komunikaty błędu są stanami tego samego ekranu). W zakresie sprawdzenia scenariusza z PRD: test w Chromium w rozdzielczościach 1280×800 i 390×844 dla kroku 1 (bieg 5,2 km w 28:36 z tempem 5:30) i kroku 2 (trzy biegi, suma 23,5 km), bez przewijania w poziomie, z polami i sumą widocznymi i klikalnymi; oraz test, że biegi przeżywają ponowne otwarcie strony pod tym samym adresem.
- **Change ID:** dziennik-biegow
- **Potrzebuje:** nic
- **PRD refs:** US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006
- **Prerequisites:** —
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:** —
- **Risk:** Jedyna pozycja i zarazem rdzeń przepływu (tempo i suma tygodnia to główne kryteria sukcesu); najgroźniejsze są błędy rachunków (przecinek dziesiętny, granice tygodnia w poniedziałek i niedzielę) i utrata biegów, gdy zapis w pamięci przeglądarki zawiedzie — oba pilnują testy. Pozycja kończy się wraz z PRD; wdrożenie i adres produkcji ustala dopiero pierwsze „Wdrażamy”.
- **Status:** ready

## Done

(Empty on first generation; `/archive` appends entries.)
