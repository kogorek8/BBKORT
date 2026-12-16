# OG SPOT / BBKORT – plan startu

Stan na 16 grudnia 2026. Dokument dla dwóch osób: Ty (teren, testy boisk, twarz projektu) i Twoja partnerka (social media i marketing).

Czytaj po kolei. Każda część kończy się tym, co macie zrobić.

---

## Część 1. Gdzie jesteśmy

### Co jest zbudowane i przetestowane
| Obszar | Co działa |
|---|---|
| Mapa | Zdjęcia lotnicze Geoportalu, boiska do kosza i piłki, filtr sportu, filtr OG SPOT, teren drużyn |
| Boiska | Karta OG SPOT (100 pkt w 8 obszarach, znak od 75), opinie graczy, zgłaszanie usterek, dodawanie brakujących boisk |
| Granie | „Gramy?” (otwarte gry), meldunek „gram teraz” z powiadomieniem dla drużyny, która rządzi boiskiem |
| Drużyny | Zakładanie, dołączanie za zgodą obu stron, tabela, wyzwania o boisko, akceptacja admina, walkower po 48 h |
| Zawodnicy | Karta kolekcjonerska ze zdjęciem, OVR liczony wg pozycji, 6 pasków ustawianych przez admina, statystyki po meczu |
| Gra | OG Coins, sklep, dropy, misje dnia, poziomy, 10 odznak, 4 sezony |
| Admin | Panel: akceptacje, skille, zdjęcia, boiska, moderatorzy, aktualności, nagrody |
| Języki | Polski i angielski |

Wszystko powyżej przeszło testy w wersji pokazowej i na kopii bazy danych.

### Co dziś nie działa albo nie jest sprawdzone
| Sprawa | Stan |
|---|---|
| Baza danych (Supabase) | **Uśpiona** – sprawdzone dziś, nie odpowiada. Bez niej nie działa logowanie ani żadne dane |
| Aktualizacja bazy | Niewykonana – brakuje tabel monet, dropów, meldunków, zdjęć |
| Stały adres | Brak. GitHub Pages niewłączony, WordPress niewgrany. Podgląd tylko przez githack |
| Import boisk z OpenStreetMap | Nigdy nie uruchomiony na prawdziwych danych |
| Prawdziwy iPhone / Safari | Testowane tylko w przeglądarce ustawionej jak iPhone |
| Prawdziwi użytkownicy | Jedno konto (BBKORT), zero drużyn, zero boisk |

### Czego brakuje do publicznego startu
**Musi być przed startem**
1. Regulamin i polityka prywatności (RODO), zgody dla niepełnoletnich.
2. Usuwanie konta przez użytkownika i zgłaszanie niewłaściwych treści.
3. Własna poczta do maili (potwierdzenie konta, reset hasła) i włączone potwierdzanie e-maila.
4. Stały adres pod własną domeną.
5. Baza, która nie zasypia (plan płatny albo codzienne „budzenie”) i kopie zapasowe.
6. Boiska Rzeszowa na mapie i co najmniej 5 kart OG SPOT.

**Bardzo pomoże w pierwszych tygodniach**
7. Przycisk „Udostępnij kartę / boisko” jako grafika do relacji.
8. Kod QR na boisku prowadzący do karty boiska.
9. Powiadomienia na telefon.
10. Proste liczniki dla Was: nowi użytkownicy, meldunki, gry w tygodniu.

**Może poczekać**
11. Sklepy App Store i Google Play.
12. Nazwane dzielnice zamiast siatki stref.

---

## Część 2. Start techniczny krok po kroku

Kolejność ma znaczenie. Kroki 1–4 zrobisz jednego wieczoru.

### Krok 1. Obudź bazę (5 min)
1. supabase.com/dashboard → zaloguj się → projekt **BBKORT**.
2. Kliknij **Restore project** i poczekaj, aż status będzie aktywny.

*Po co:* w bazie są konta, drużyny, boiska i wyniki. Darmowy plan usypia ją po tygodniu bez ruchu.

### Krok 2. Zaktualizuj bazę (2 min)
SQL Editor → + New → przy Run ustaw **Database** → wklej → Run:
```sql
do $$ begin execute (select content from extensions.http_get('https://raw.githubusercontent.com/kogorek8/BBKORT/claude/bbkort-web-app-30zfsx/supabase/aktualizacja-bez-komentarzy.sql')); end $$;
```
Wynik: „BBKORT migracja 5 OK”.

*Po co:* dodaje do bazy wszystko, co powstało po jej założeniu.

### Krok 3. Włącz stały adres (2 min)
github.com/kogorek8/BBKORT → Settings → Pages → **Deploy from a branch** → gałąź `claude/bbkort-web-app-30zfsx`, folder `/docs` → Save.

Po 2 minutach aplikacja jest pod `https://kogorek8.github.io/BBKORT/`.

*Po co:* githack to serwis do podglądu. Pokazuje planszę ostrzegawczą i potrafi podać starą wersję.

### Krok 4. Pierwsze dane (20 min)
1. Zaloguj się jako BBKORT. Jeśli na ekranie Start nie ma żółtego komunikatu o aktualizacji, krok 2 się udał.
2. Panel → Boiska → „Rzeszów” → **Importuj miasto**. Zapisz, ile boisk się dodało.
3. Profil → Edytuj profil → Dodaj zdjęcie → Ustaw skille (Twoja karta).
4. Drużyny → Załóż drużynę.
5. Mapa → stuknij boisko → Dodaj kartę OG SPOT (na próbę, potem ją poprawisz po prawdziwej wizycie).

Po tym kroku napisz mi, co nie zadziałało. To będzie pierwszy test na prawdziwym telefonie.

### Krok 5. Własna domena (jeden wieczór)
Dwie drogi:
- **WordPress** (basketchallenge3x3.com): wgraj `wordpress/bbkort-wordpress.zip` jako wtyczkę, wstaw `[bbkort]` na stronie.
- **Subdomena** (np. `app.twojadomena.pl`): wymagana, jeśli kiedyś chcecie sklepy z aplikacjami.

Do decyzji: pod jaką nazwą i domeną występuje projekt (OG SPOT, BBKORT, Basket Challenge). Jedna nazwa wszędzie.

### Krok 6. Poczta i bezpieczeństwo kont (jeden wieczór)
Supabase → Authentication:
- **SMTP Settings:** podłącz własną skrzynkę (z hostingu albo Brevo / Resend, mają darmowe plany).
- **Confirm email:** włącz.
- **URL Configuration:** wpisz docelowy adres aplikacji.
- **Emails → Templates:** maile po polsku.

### Krok 7. Baza, która nie zasypia
Do wyboru: plan Supabase Pro (ok. 25 USD miesięcznie, zawiera kopie zapasowe) albo darmowe codzienne „budzenie”, które mogę dodać do repozytorium. Na start publiczny polecam plan płatny.

### Krok 8. Dokumenty prawne
Regulamin, polityka prywatności, zgoda rodzica dla osób poniżej 16 lat, zgody na wizerunek w filmach. Przygotuję projekty; powinien je przejrzeć prawnik.

### Krok 9. Test zamknięty (2–3 tygodnie)
10–20 znajomych z Rzeszowa, 3–4 drużyny, jedna osoba jako sędzia. Rozgrywacie prawdziwe wyzwania i gry. Zapisujecie wszystko, co niejasne.

Dopiero po tym kroku start publiczny.

---

## Część 3. Co pokazują podobne projekty na świecie

Sprawdziłem je w sieci 16 grudnia 2026. Liczby pochodzą od samych firm lub ze sklepów z aplikacjami.

| Projekt | Co robi | Wniosek dla nas |
|---|---|---|
| **Courts of the World** | Mapa ok. 60 000 boisk do kosza, filtry (oświetlenie, hala), opinie, meldunki, dodawanie boisk | Sama mapa i opinie już istnieją na świecie. Nie wygramy „większą mapą”. Wygrywamy wiarygodną oceną i lokalną grą |
| **InfiniteHoops** | Stałe gry cykliczne, deklaracja „będę / nie będę / nie wiem”, wiadomości | Brakuje nam gier cyklicznych („każdy wtorek 18:00”) i szybkiej deklaracji obecności |
| **Ballertag, Hoops** | Liczba graczy na boisku na żywo | To samo co nasz meldunek. Działa tylko przy gęstości: jedno miasto, dużo ludzi |
| **Claim Your Court** | Gry „na podwórku” w 4 sportach, poziomy, rankingi, odznaki | Najbliższy odpowiednik w USA. Potwierdza kierunek; u nas dochodzą drużyny, teren i sprawdzone boiska |
| **NBA: King of the Court** (2011) | Gra, w której zostawało się „królem” wirtualnych boisk w realnych miejscach | Pomysł „króla boiska” już był, z licencją NBA. Nie znalazłem śladów, by działała dziś. Wirtualne panowanie bez prawdziwych meczów nie wystarcza; u nas mecz jest prawdziwy i zatwierdzony |
| **Playarena** (Polska) | Darmowe amatorskie ligi piłkarskie „szóstek” w ok. 90 miastach, na orlikach | Polacy chcą tabel i statystyk w amatorskim sporcie. W piłce nożnej to mocny gracz, więc nie zaczynamy od piłki |
| **Korteo, Meet and Play** (Polska) | Szukanie ludzi do gry w wielu sportach, otwarte gry, grupy | „Znajdź ludzi do gry” już w Polsce jest. To nie może być nasza jedyna obietnica |
| **SportiSpot** (Polska) | Ogólnopolska baza obiektów sportowych | Katalog bez oceny jakości i bez społeczności |
| **Strava – Local Legends** | Tytuł dla osoby, która w ostatnich 90 dniach była na odcinku najczęściej, nie najszybciej. Trzeba wracać, żeby go utrzymać | Dajmy drugi tytuł obok „króla”: „Legenda boiska” dla najczęściej meldującego się gracza w 90 dni. Nagradza zwykłych graczy, nie tylko najlepszych |
| **Pokémon GO** | Po hucznym starcie stracił co najmniej jedną trzecią dziennych graczy w kilka tygodni. Wróciły ich przebudowane areny (trzeba wracać, żeby utrzymać) i wspólne rajdy. Trzymały ich lokalne grupy graczy | Nie róbmy głośnego startu, zanim produkt ma głębię. Budujmy grupy lokalne. Zadania wspólne dla drużyn działają lepiej niż samotne |
| **Turf** (Szwecja) | Przejmowanie stref GPS. Runda trwa miesiąc, potem wszystko się zeruje. Raz w roku zlot graczy w jednym mieście. Gracze zgłaszają nowe strefy, społeczność funduje nagrody | Zerowanie co rundę daje nowym szansę. Rozważmy zerowanie tabeli sezonu. Coroczny finał na żywo w jednym mieście |
| **Playtomic** (padel) | Rośnie przez kluby: daje im narzędzie do rezerwacji, a graczom „otwarte mecze” z obcymi. Podaje ponad 4,7 mln graczy i 6000 klubów. Na nowe rynki wchodzi przez umowy z kilkoma znanymi klubami | Stroną „podaży” są u nas zarządcy boisk: gminy, MOSiR-y, szkoły. Do każdego nowego miasta wchodzimy przez 2–3 partnerów na miejscu |

### Trzy błędy, które te projekty popełniły, i jak ich uniknąć
1. **Pusta mapa w nowym mieście.** Katalogi boisk mają tysiące punktów i nikogo na nich. *Rozwiązanie:* jedno miasto, aż będzie żyło. Nowe miasto tylko z ambasadorem i partnerem na miejscu.
2. **Start większy niż produkt.** Pokémon GO stracił ludzi, bo po pierwszym zachwycie nie było co robić. *Rozwiązanie:* test zamknięty przed startem, sezon ruszający w dniu startu, dropy co tydzień.
3. **Nagradzanie tylko najlepszych.** Rankingi zniechęcają średnich graczy. *Rozwiązanie:* nagrody za regularność (meldunki, serie dni, „Legenda boiska”), nie tylko za wygrane.

---

## Część 4. Czym się wyróżniamy

1. **Boiska sprawdzone metodą.** Nikt z wymienionych nie mierzy boisk i nie daje jawnej oceny 100 punktów. To jest też treść do social mediów.
2. **Jedna osoba łączy teren, treści i aplikację.** Konkurencja to albo aplikacje bez twarzy, albo twórcy bez aplikacji.
3. **Drużyny, tabela i walka o teren** z wynikiem zatwierdzonym przez człowieka.
4. **Korzyść dla zarządcy boiska:** lista usterek, liczba graczy, zalecenia. To otwiera drogę do gmin i grantów.

Jedno zdanie do używania wszędzie: **„Sprawdzamy boiska i łączymy ludzi, którzy chcą na nich grać.”**

---

## Część 5. Plan social mediów

### Podział ról
| Kto | Co |
|---|---|
| Ty | Wizyty na boiskach, testy, występ przed kamerą, akceptacje w aplikacji, rozmowy z zarządcami |
| Partnerka | Strategia i kalendarz, montaż i publikacja, opisy, odpowiedzi na komentarze i wiadomości, współprace, raport tygodniowy |

### Kanały i ich zadania
| Kanał | Zadanie | Rytm |
|---|---|---|
| Instagram | Główna wizytówka: krótkie filmy, karuzele z oceną boiska, relacje z dnia | 3 filmy + 1 karuzela tygodniowo, relacje codziennie w sezonie |
| TikTok | Zasięg poza Rzeszów | Te same filmy co na Instagramie |
| Facebook | Grupa lokalna „Kosz w Rzeszowie”: umawianie gier, zgłoszenia boisk | 3 posty tygodniowo + moderacja grupy |
| YouTube | Pełne testy boisk (4–7 min) i Shorts | 2 filmy miesięcznie |
| Grupa na komunikatorze (WhatsApp lub Messenger) | Pierwszych 50 graczy, szybkie „kto dziś gra” | Codziennie |
| Aplikacja | Miejsce, do którego prowadzi każdy materiał | — |

### Cztery filary treści
1. **Test boiska** (ocena /100, zrzut piłki, werdykt OG SPOT).
2. **Ludzie** (karta zawodnika, drużyna tygodnia, wyzwanie o boisko).
3. **Zmiana** (naprawiamy boisko: przed i po, dropy).
4. **Kulisy** (jak powstaje projekt, liczby, potknięcia).

### Kalendarz

**Tygodnie −8 do −5 (styczeń): budowanie ciekawości**
- Profile założone, jedna nazwa, jedno zdanie opisu, link do strony z zapisem na listę oczekujących.
- 8 materiałów: kim jesteśmy, jak oceniamy boisko, sprzęt, „które boisko w Rzeszowie jest najgorsze?” (głosowanie).
- Zbieranie zgłoszeń boisk formularzem.

**Tygodnie −4 do −1 (luty): test zamknięty na oczach widzów**
- Pierwsze 3 wizyty kalibracyjne jako seria.
- Pierwsze karty zawodników z testów (odsłonięcie OVR).
- Zapowiedź: pierwszych 100 kont dostaje odznakę **OG Founder** (jest już w aplikacji).
- Rozmowy z 2–3 lokalnymi partnerami (sklep sportowy, klub, MOSiR).

**Tydzień 0 (marzec, początek „Wiosennego Otwarcia”): start**
- Otwarte spotkanie na najlepszym boisku: gry, pomiary na żywo, zakładanie drużyn na miejscu.
- Pierwszy drop tego samego dnia.
- Film „Otwieramy aplikację” i codzienne relacje przez 7 dni.
- Informacja do lokalnych mediów.

**Tygodnie 1–12 (wiosna): rytm**
- Co tydzień: 1 test boiska, 1 materiał o ludziach, 1 drop albo naprawa.
- Co miesiąc: podsumowanie tabeli, drużyna miesiąca, jedno otwarte spotkanie.
- Raz na sezon: finał na żywo.

### Co mierzyć co tydzień
Nowe konta, meldunki, rozegrane gry, liczba drużyn, zgłoszone boiska, zapisane i udostępnione filmy. Liczba obserwujących jest na końcu tej listy.

---

## Część 6. Polska, potem Europa

Zasada: następny etap zaczyna się dopiero po spełnieniu warunku poprzedniego.

| Etap | Kiedy | Co | Warunek przejścia dalej |
|---|---|---|---|
| 0. Fundament | grudzień – luty | Kroki techniczne, dokumenty, test zamknięty, profile | 20 testerów, 4 drużyny, 5 kart OG SPOT, brak błędów blokujących |
| 1. Rzeszów | marzec – czerwiec | Start, sezon wiosenny, 20 boisk sprawdzonych | 300 kont, 15 drużyn, 10 gier tygodniowo bez Waszego udziału, 1 partner płacący lub rzeczowy |
| 2. Podkarpacie | lipiec – wrzesień | Miasta regionu, liga letnia, finał | 2 miasta żyjące bez Was na miejscu |
| 3. Trzy miasta | 2028, wiosna | Kraków, Lublin lub Warszawa – przez ambasadorów | W każdym mieście ambasador, partner i 100 aktywnych kont w 2 miesiące |
| 4. Polska | 2028–2029 | Program ambasadorów, sklepy z aplikacjami, partner ogólnopolski | Koszty pokryte z partnerstw |
| 5. Europa | po Polsce | Jedno miasto za granicą na próbę | Powtarzalny przepis na nowe miasto |

### Przepis na nowe miasto
1. Ambasador na miejscu (gracz z lokalnego środowiska) z uprawnieniami sędziego.
2. Import boisk i 5 kart OG SPOT w pierwszym miesiącu (wizyta zespołu).
3. Partner lokalny i jedno otwarte spotkanie.
4. Grupa lokalna i pierwszy drop.

### Europa – co już jest, a czego trzeba
- **Jest:** wersja angielska, import boisk z OpenStreetMap działa dla całego świata, te same przepisy RODO w całej UE.
- **Trzeba:** zdjęcia satelitarne poza Polską (jest Esri, słabsze niż Geoportal), kolejne języki, lokalni ambasadorzy, znak OG SPOT sprawdzany przez kogoś na miejscu.
- **Pierwsze miasta do rozważenia:** te z żywym streetballem i podobną skalą, np. Praga, Wilno, Berlin. Do potwierdzenia rozeznaniem na miejscu.

---

## Część 7. Czego będziecie potrzebować

| Obszar | Co |
|---|---|
| Ludzie | Wy dwoje, 1–2 sędziów, drugi zawodnik do testów, z czasem ambasadorzy miast, prawnik na jedną konsultację |
| Sprzęt | Telefon, statyw, mikrofon, miarka, manometr, stała piłka, naklejki z kodem QR, kilka metalowych siatek |
| Koszty stałe | Baza danych ok. 25 USD/mies., domena i hosting (macie), poczta (darmowa na start) |
| Koszty zmienne | Nagrody i dropy, dojazdy, druk naklejek |
| Formalnie | Kto jest właścicielem projektu i danych (osoba, firma, stowarzyszenie), konto do rozliczeń z partnerami |
| Technicznie | Punkty 1–10 z części 1 |

---

## Część 8. Co muszę wiedzieć, żeby napisać biznesplan

Odpowiedz krótko, w punktach. Tam, gdzie nie wiesz, napisz „nie wiem” – to też informacja.

**Ludzie i forma**
1. Kto formalnie prowadzi projekt: Ty, firma, stowarzyszenie (w starym planie pojawia się AWSiS)?
2. Jaka jest rola „Tomka” i „Konrada” z poprzedniego biznesplanu? Czy to nadal ten sam zespół?
3. Ile godzin tygodniowo macie Ty i partnerka?

**Pieniądze**
4. Ile możecie wyłożyć na start i ile miesięcznie przez pierwszy rok?
5. Czy projekt ma na siebie zarabiać, czy na razie tylko nie przynosić strat? W jakim czasie?
6. Czy są już rozmowy z jakimkolwiek partnerem albo sponsorem?

**Zakres**
7. Jedna nazwa: OG SPOT, BBKORT czy Basket Challenge 3x3? Jaka domena?
8. Start tylko z koszykówką, czy od razu z piłką nożną?
9. Czy 20 wizyt na boiskach w sezonie (jak w starym planie) jest nadal realne?
10. Od ilu lat ma być aplikacja?

**Rynek**
11. Ilu znasz aktywnych graczy i drużyn w Rzeszowie, których możesz zaprosić w pierwszym miesiącu?
12. Czy masz kontakt do kogoś w urzędzie miasta, MOSiR-ze albo szkołach?
13. Czy masz już jakiekolwiek profile w mediach społecznościowych i ilu mają obserwujących?

**Cel**
14. Co uznasz za sukces po 12 miesiącach: liczba użytkowników, przychód, liczba miast?
15. Czy szukacie inwestora lub grantu, czy chcecie rosnąć z własnych środków?

---

## Źródła
- [Courts of the World – App Store](https://apps.apple.com/us/app/id388836156)
- [InfiniteHoops – App Store](https://apps.apple.com/us/app/infinitehoops/id468962723)
- [Ballertag – App Store](https://apps.apple.com/us/app/ballertag/id1167169353?ls=1)
- [Hoops – App Store](https://apps.apple.com/us/app/hoops/id6762341237)
- [Claim Your Court – App Store](https://apps.apple.com/us/app/id6762640974)
- [NBA: King of the Court – Kotaku](https://kotaku.com/augmented-reality-nba-app-makes-you-the-king-of-someone-5864360)
- [Playarena](https://playarena.pl/)
- [Korteo](https://korteo.pl/)
- [Meet and Play](https://meet-and-play.com/)
- [SportiSpot](https://sportispot.com/)
- [Strava Local Legends – pomoc Strava](https://support.strava.com/hc/en-us/articles/360043099552-Local-Legends)
- [Strava Local Legends – BikeRadar](https://www.bikeradar.com/news/strava-local-legend/)
- [Pokémon GO – The Conversation](https://theconversation.com/what-went-wrong-with-pokemon-go-three-lessons-from-its-plummeting-player-numbers-67135)
- [Pokémon GO – Amplitude](https://amplitude.com/blog/pokemon-go-lost-players-won-game)
- [Pokémon GO po roku – PocketGamer.biz](https://www.pocketgamer.biz/one-year-on-how-pokemon-go-has-proved-its-more-than-just-a-fad)
- [Pokémon GO po roku – Mind the Product](https://www.mindtheproduct.com/pokemon-go-one-year)
- [Turf – Wikipedia](https://en.wikipedia.org/wiki/Turf_(video_game))
- [Turf – wiki gry](https://wiki.turfgame.com/en/wiki/Turf)
- [Playtomic – Fast Company](https://fastcompany.com/91526714/playtomic-padel-app-dating)
- [Playtomic w USA – komunikat](https://padel-22.prowly.com/352241-playtomic-expands-in-to-key-padel-territories-in-the-united-states-with-strategic-partnership-with-10by20-fort-lauderdale-cube-padel-houston-i95-miami-and-padel39-austin)
