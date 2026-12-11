---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
context_type: greenfield
product_type: web-app
target_scale: { users: small, qps: "pojedyncze wpisy dziennie", data_volume: "setki wpisów" }
---

# PRD: Dziennik biegów

Źródło treści: zaakceptowany opis „Co zbuduję” (`context/foundation/co-zbuduje.md`). Wygląd i ekrany pierwszej wersji: prototyp zaakceptowany przez właścicielkę (`context/foundation/prototyp/prototyp.html`, sha256: `004151ef17b9fa058697498c40199a3350781594f95ed2215961897377c893c2`, zapis w `context/foundation/prototyp/akceptacja.md`).

## Vision & Problem Statement

Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”. Notatka ma tylko dystans i czas, więc nie zna tempa biegu, a suma tygodnia wychodzi źle, bo biegi sumuje ręcznie. Biega cztery razy w tygodniu i co tydzień traci na to czas.

Cel: biegaczka wpisuje tylko datę, dystans i czas, a aplikacja pokazuje tempo na kilometr i sumę kilometrów tygodnia, więc nie liczy ich już ręcznie i nie może pomylić sumy. Istniejące rozwiązania nie wystarczają: arkusz w telefonie jest za mały i formuła rozjeżdża się przy wpisywaniu, a Strava chce zegarka i konta, podczas gdy biegaczka chce wpisać trzy liczby. Dotychczasowe biegi zostają w notatkach telefonu; aplikacja zaczyna od pustej listy.

## User & Persona

Jedna biegaczka na swoim telefonie. Biega sama, cztery razy w tygodniu, i wpisuje bieg zaraz po jego zakończeniu; w niedzielę sprawdza sumę tygodnia.

## Success Criteria

### Primary

- Po wpisaniu daty, dystansu i czasu bieg pojawia się na liście z poprawnym tempem na kilometr (bieg 5,2 km w 28:36 pokazuje 5:30 min/km).
- Suma kilometrów tygodnia jest zawsze równa sumie dystansów biegów z tego tygodnia (biegi 5,2 km, 8 km i 10,3 km dają 23,5 km).

### Secondary

- Aplikacja wygląda jak Strava: ciemne tło i duże liczby.

### Guardrails

- Żadne dane biegaczki nie opuszczają jej telefonu; nikt inny nie ogląda jej biegów.
- Aplikacja nie wymaga konta ani logowania.
- Każdy ekran jest używalny na telefonie (390×844) i na komputerze (1280×800), bez przewijania w poziomie.

### Scenariusz pierwszej wersji

Aplikacja ma ekrany oglądane w przeglądarce, więc Factory sprawdza każdy krok testem w przeglądarce w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844. W obu sprawdza układ: bez przewijania w poziomie, elementy kroku widoczne i klikalne. Żaden krok nie zależy od usługi z zewnątrz ani od danych niewidocznych w aplikacji, więc nie ma zdań „Na żywo” ani „Wyjątek”.

1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km. Odpowiedź: tak albo nie.
   - Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km; w obu rozdzielczościach nie ma przewijania w poziomie, a pola daty, dystansu i czasu, przycisk zapisu i wiersz listy są widoczne i klikalne.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia. Odpowiedź: tak albo nie.
   - Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km; w obu rozdzielczościach nie ma przewijania w poziomie, a suma tygodnia i pola wpisu są widoczne i klikalne.

## User Stories

### US-01: Biegaczka wpisuje bieg i widzi tempo

- **Given** biegaczka po biegu otwiera aplikację na telefonie
- **When** wpisuje datę, dystans 5,2 km i czas 28:36
- **Then** widzi bieg na liście z tempem 5:30 min/km

### US-02: Biegaczka widzi sumę tygodnia

- **Given** biegaczka ma wpisane biegi z bieżącego tygodnia
- **When** w niedzielę otwiera aplikację
- **Then** widzi sumę kilometrów tego tygodnia (np. 5,2 km, 8 km i 10,3 km daje 23,5 km)

## Functional Requirements

Ekrany, ich stany i wygląd: prototyp wskazany na początku pliku (ciemne tło, duże liczby, jeden ekran z kartą tygodnia, formularzem nowego biegu i listą biegów).

- FR-001: Biegaczka może wpisać bieg: datę, dystans i czas. Priority: must-have
- FR-002: Biegaczka widzi każdy bieg na liście (dystans, data, czas) z tempem na kilometr w min/km (np. 5:30). Priority: must-have
- FR-003: Biegaczka widzi sumę kilometrów bieżącego tygodnia, liczoną od poniedziałku do niedzieli, w km z jednym miejscem po przecinku (np. 23,5 km). Priority: must-have
- FR-004: Biegaczka widzi czytelny komunikat, gdy data, dystans albo czas są puste lub niepoprawne, i bieg nie zostaje zapisany. Priority: must-have
- FR-005: Przy pustej liście biegaczka widzi informację, że nie ma biegów, i zaproszenie do wpisania pierwszego. Priority: must-have
- FR-006: Wpisane biegi zostają na jej telefonie po zamknięciu i ponownym otwarciu aplikacji. Priority: must-have

## Non-Functional Requirements

- Żadne dane biegaczki nie opuszczają jej telefonu.
- Aplikacja działa bez konta, logowania, zegarka i kosztów.
- Aplikacja jest użyteczna na ekranie telefonu 390×844 i komputera 1280×800, bez przewijania w poziomie.
- Aplikacja nie może pomylić sumy tygodnia: suma równa się sumie dystansów biegów z tygodnia.

## Business Logic

Tempo biegu to czas podzielony przez dystans, a suma tygodnia to suma dystansów biegów z tygodnia od poniedziałku do niedzieli.

Wejście: data, dystans (km) i czas wpisane przez biegaczkę. Wynik: tempo każdego biegu w min/km oraz suma kilometrów bieżącego tygodnia z jednym miejscem po przecinku. Biegaczka widzi je na jednym ekranie, zaraz po zapisie biegu.

## Access Control

Single user; no auth; data lives on-device only. Biegi są zapisane tylko na telefonie, na którym je wpisano: na innym telefonie albo po wyczyszczeniu danych przeglądarki ich nie będzie, a biegaczka, która zmieni telefon, zaczyna od pustej listy.

## Non-Goals

- Konta i logowanie: „Bez kont i bez logowania.” — poza pierwszą wersją z woli właścicielki.

## Open Questions

None.
