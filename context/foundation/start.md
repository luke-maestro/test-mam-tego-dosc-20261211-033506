# Start projektu: dziennik-biegow

## Zgody

## Opis właściciela

> „Chcę prostą aplikację do zapisywania moich biegów.”
> „Niech się nazywa Dziennik biegów.”
> „Po biegu wpisuję datę, dystans i czas, a aplikacja pokazuje tempo na kilometr i ile przebiegłam w tym tygodniu.”
> „Biegam sama i wpisuję to na telefonie zaraz po biegu.”
> „Dziś zapisuję biegi w notatkach w telefonie i co niedzielę sumuję tydzień na kalkulatorze, często się mylę.”
> „Próbowałam Stravy, ale chce zegarka i konta, a ja chcę tylko wpisać trzy liczby.”
> „Bez kont i bez logowania.”
> „Ma wyglądać jak Strava: ciemne tło i duże liczby.”

Opis Maestro:

Nazwa: „Dziennik biegów”
Przykład: biegaczka po biegu wpisuje datę, dystans i czas i widzi tempo na kilometr, a w niedzielę widzi sumę kilometrów tygodnia.
Kto i na czym: jedna biegaczka na swoim telefonie, zaraz po biegu.
Co dziś boli: biegi w notatkach telefonu i suma tygodnia liczona na kalkulatorze, „często się mylę”.
Czego próbowałeś: Strava, która chce zegarka i konta.
Czego nie wolno: bez kont i bez logowania.

Pytania podważające i odpowiedzi człowieka:
- „Czy nie wystarczy arkusz w telefonie z formułą sumy?” — „Próbowałam, na telefonie arkusz jest za mały i formuła rozjeżdża się przy wpisywaniu.”
- „Jak często biegasz?” — „Cztery razy w tygodniu.”

**Problem.** Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Nie zna tempa biegu | Notatka ma tylko dystans i czas, a tempo trzeba liczyć ręcznie | „aplikacja pokazuje tempo na kilometr” | krok 1 |
| Suma tygodnia wychodzi źle | Biegi z notatek sumuje ręcznie na kalkulatorze | „co niedzielę sumuję tydzień na kalkulatorze, często się mylę” | krok 2 |

**Przykład.**
1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km.
   - Sprawdzenie: test wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia.
   - Sprawdzenie: test wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km.

**Po co w strategii.** Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie; aplikacja nie może pomylić sumy.

**Czego nie zbuduję.**
- Kont i logowania: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.

**Czego nie wiem.**
- nic

**Granice.** Biegi są tylko biegaczki; nikt inny ich nie ogląda.

**Kogo dotyczy.** Jedna biegaczka na swoim telefonie. Problem u użytkownika: tak — „co niedzielę sumuję tydzień na kalkulatorze, często się mylę”. Gdzie zmiana nie działa: plik — nie działa, bo biegi zostają w przeglądarce telefonu; baza lokalna — nie działa, bo aplikacja jest bez bazy; baza w usłudze zewnętrznej — nie działa, bo aplikacja jest bez bazy; komputer właściciela — nie działa, bo biegaczka wpisuje biegi na telefonie; serwer — działa; hosting — działa; sklep — nie działa, bo aplikacja nie idzie do sklepu z aplikacjami; strona — działa; terminal — nie działa, bo biegaczka nie używa terminala; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — działa; przejęta — nie działa, bo to nowa aplikacja, a nie przejęty projekt; laboratorium — nie działa, bo to aplikacja człowieka, a nie laboratorium.

## Pytania do człowieka

## Decyzje bez podstawy

## Wymagania komputera

## Sprawdzalność scenariusza

## Sprawdzenia przed posiedzeniem

## Do decyzji na posiedzeniu

## Akceptacja

## Zatrzymania autopilota

## Koszty kroków

## Pierwszy kawałek
