# Co zbuduję: Dziennik biegów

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

**Istniejące dane.** Brak danych do przeniesienia: dotychczasowe biegi zostają w notatkach telefonu, a aplikacja zaczyna od pustej listy.

**Czy warto to budować.** Biegaczka biega cztery razy w tygodniu i co tydzień traci czas na ręczne sumowanie, które jej się myli; arkusz w telefonie i Stravę już odrzuciła. Aplikacja jest mała, bez kont i bez kosztów, więc opłaca się od pierwszej poprawnej sumy tygodnia.
- Wykonalność: niskie — trzy pola, dwa proste rachunki i lista; nic w tym nie wymaga zewnętrznej usługi.

**Czego nie zbuduję.**
- Kont i logowania: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.

**Czego nie wiem.**
- nic

**Granice.** Zainstaluję tylko narzędzia programisty (Node.js i przeglądarkę do testów) bez administratora; nic nie kosztuje i żadne dane biegaczki nie opuszczają jej telefonu.

**Kogo dotyczy.** Jedna biegaczka na swoim telefonie. Problem u użytkownika: tak — „co niedzielę sumuję tydzień na kalkulatorze, często się mylę”. Gdzie zmiana nie działa: plik — nie działa, bo biegi zostają w przeglądarce telefonu; baza lokalna — nie działa, bo aplikacja jest bez bazy; baza w usłudze zewnętrznej — nie działa, bo aplikacja jest bez bazy; komputer właściciela — nie działa, bo biegaczka wpisuje biegi na telefonie; serwer — działa; hosting — działa; sklep — nie działa, bo aplikacja nie idzie do sklepu z aplikacjami; strona — działa; terminal — nie działa, bo biegaczka nie używa terminala; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — działa; przejęta — nie działa, bo to nowa aplikacja, a nie przejęty projekt; laboratorium — nie działa, bo to aplikacja człowieka, a nie laboratorium.

**Ograniczenia.**
- Biegi są zapisane tylko w przeglądarce telefonu, na którym je wpisano: na innym telefonie albo po wyczyszczeniu danych przeglądarki ich nie będzie, a biegaczka, która zmieni telefon, zaczyna od pustej listy.

**W czym zbuduję i co zainstaluję.** Zwykła strona z HTML, CSS i JavaScriptem bez biblioteki wyglądu i bez bazy, z ciemnym tłem i dużymi liczbami; biegi w pamięci przeglądarki. Testy: wbudowany test Node.js dla rachunków i Playwright dla ekranów w dwóch rozdzielczościach (komputer i telefon); zainstaluję: Node.js, Playwright z przeglądarką Chromium (bez administratora).

**Potrzebne zgody.**
- prywatne repo na GitHubie i wysyłka kodu na końcu startu
- domyślne zabezpieczenia projektu
