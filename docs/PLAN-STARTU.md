# OG SPOT / BBKORT – plan startu

Stan na 16 grudnia 2026. Dokument dla dwóch osób: Ty (teren, testy boisk, twarz projektu) i Twoja partnerka (social media i marketing).

Czytaj po kolei. Części 1–8: stan, start, konkurencja, wyróżniki, social media, etapy, potrzeby, pytania. Część 9: codzienne użycie. Część 10: zarabianie. Część 11: zima i cały rok z aplikacją.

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

**Zarabianie** (pytania 16–18 w części 10)

---

## Część 9. Codzienne użycie: żeby drużyny nie mogły się bez nas obejść

### Z kim naprawdę konkurujemy
Nie z innymi aplikacjami sportowymi, tylko z **grupą na WhatsAppie lub Messengerze**. Tam dziś drużyny ustalają, kto przychodzi, gdzie grają i kto ile płaci. Aplikacje do zarządzania drużynami (Spond, Heja, TeamSnap) wygrywają właśnie tymi trzema rzeczami: kalendarzem, potwierdzaniem obecności i zbieraniem pieniędzy.

Żeby kapitan przeniósł drużynę do nas, musimy robić te trzy rzeczy wygodniej niż grupa na komunikatorze, a do tego dawać coś, czego komunikator nie da: tabelę, kartę zawodnika, wynik i teren.

### Funkcje do dobudowania (w kolejności)
| # | Funkcja | Jak działa | Dlaczego codziennie |
|---|---|---|---|
| 1 | **Kalendarz drużyny i obecność** | Trening lub mecz w kalendarzu, każdy stuka „Jestem / Nie ma mnie / Nie wiem”, przypomnienie 3 h przed | To pierwsze, co kapitan sprawdza każdego dnia |
| 2 | **„Brakuje nam ludzi”** | Gdy na wieczór zapisze się za mało osób, kapitan jednym przyciskiem wysyła zaproszenie do wolnych graczy w promieniu 2 km | Rozwiązuje najczęstszy problem amatorów: brak składu. Żaden komunikator tego nie zrobi |
| 3 | **Licznik wyniku na żywo** | Podczas meczu jedna osoba liczy punkty na telefonie; po meczu wynik i statystyki same idą do akceptacji | Koniec z przepisywaniem wyniku. Statystyki zbierają się same |
| 4 | **Kasa drużyny** | Składka na halę, koszulki, wpisowe; aplikacja pokazuje, kto zapłacił | Zimą drużyny wynajmują hale i dzielą koszty. To realny ból |
| 5 | **Gry cykliczne** | „Co wtorek 18:00 na Bulwarach” zakłada się raz | Nawyk tygodniowy |
| 6 | **Giełda zawodników** | „Szukam drużyny” i „Szukamy rozgrywającego” | Nowi gracze trafiają od razu do drużyn |
| 7 | **Grafika po meczu** | Wynik, MVP i karty zawodników jako gotowa grafika do relacji | Każdy mecz to darmowa reklama |
| 8 | **Hale na zimę** | Hale sportowe na mapie jako miejsca płatne, z rezerwacją u zarządcy | W Polsce boiska pod chmurką są puste od listopada do marca. Bez hal aplikacja umiera na zimę |
| 9 | **Powiadomienia na telefon** | Wyzwanie, gra, brakujący skład, wynik | Warunek działania punktów 1–5 |

**Zaczynamy od 1, 2 i 3.** Razem dają kapitanowi powód, żeby codziennie otwierać aplikację zamiast grupy na komunikatorze.

---

## Część 10. Zarabianie

### Zasada nadrzędna: nie sprzedajemy zwycięstwa
W amatorskiej rywalizacji wszystko stoi na zaufaniu. Jeśli bogatsza drużyna może kupić przewagę, tabela traci sens, a gracze odchodzą. Przykład z Pokémon GO: w 2023 roku podniesiono cenę zdalnych przepustek do rajdów prawie dwukrotnie i dodano dzienny limit. Gracze ostro zaprotestowali, a niezależne szacunki pokazały spadek przychodów w kolejnym miesiącu (sama firma tym szacunkom zaprzeczyła).

Sprzedajemy więc: **wygląd, wygodę, organizację, wydarzenia i usługi dla instytucji**. Nigdy punktów w tabeli ani wygranej.

### Kiedy co włączamy
Pieniądze od graczy mają sens dopiero przy dużej liczbie aktywnych drużyn. Na początku zarabiają partnerzy.

| Etap | Źródło | Kto płaci | Uwagi |
|---|---|---|---|
| **0–1 (start, Rzeszów)** | Partner sezonu | Firma | Logo na Starcie, nazwa ligi, nagrody. Główne źródło w 1. roku |
| | Sponsorowane dropy i nagrody | Firma | Sprzęt w zamian za widoczność |
| | Granty | Fundacje, programy publiczne | Zgodnie ze starym biznesplanem; tylko na działania dopuszczone umową |
| **1–2 (pierwsze miasta)** | Wygląd karty i drukowana karta kolekcjonerska | Gracz | Fizyczna karta z kodem QR, np. po dniu testów. Realny produkt, łatwy do sprzedania |
| | Drużyna Pro (abonament) | Drużyna | Kalendarz zaawansowany, statystyki sezonu, automatyczne grafiki, strona drużyny. Sprawdzić cenę testem, np. 19–29 zł miesięcznie na drużynę |
| | Wpisowe na turnieje i finały | Drużyna | Płatne wydarzenia na żywo |
| | Prowizja od kasy drużyny | Drużyna | Model Spond: aplikacja darmowa, niewielka opłata od wpłat |
| | Ułatwienia (np. rewanż – niżej) | Drużyna | Z limitami, żeby nie stały się kupowaniem wygranej |
| **2+ (skala)** | Program OG SPOT dla gmin | Samorząd, MOSiR | Audyt boiska, raport o użytkowaniu, lista usterek |
| | Rezerwacje hal | Gracz lub hala | Model Playtomic: opłata serwisowa od rezerwacji |
| | Sponsoring lig miejskich | Firma | Gdy jest kilka miast |
| | Sklep (koszulki, piłki, naklejki) | Gracz | Merch z marką OG SPOT |

### Przykład rachunku na 1. rok (tylko ilustracja)
Załóżmy Rzeszów: 30 drużyn, 300 graczy.
- 20% drużyn kupuje Drużynę Pro po 25 zł: 6 × 25 = **150 zł miesięcznie**.
- Dzień testów z drukiem 50 kart po 20 zł: **1000 zł jednorazowo**.

Pieniądze od graczy w pierwszym roku są więc symboliczne. Utrzymują projekt partnerzy i usługi dla instytucji. Przychody od graczy rosną dopiero razem z liczbą miast.

### Rewanż za opłatą – analiza Twojego pomysłu
**Pomysł:** drużyna, która przegrała boisko, może w ciągu 24 h zgłosić rewanż za opłatą.

**Plusy**
- Drama i gotowe treści („Rewanż o Bulwary!”).
- Przegrani nie odchodzą, tylko wracają do gry.
- Naturalne miejsce na zakup.

**Ryzyka**
- Bogata drużyna może wyzywać w kółko i męczyć króla. To kupowanie przewagi.
- Opłata w prawdziwych pieniądzach dla zwycięzcy zbliża się do przepisów o grach hazardowych.

**Propozycja zasad**
1. Rewanż zgłaszany do 24 h od zatwierdzenia wyniku, mecz w ciągu 7 dni.
2. **Jeden rewanż na parę drużyn na boisko w sezonie.**
3. Król musi przyjąć rewanż, ale w tym czasie inni nie mogą go wyzwać.
4. Jeśli król obroni się w rewanżu, dostaje **72 h ochrony** zamiast 24. To nagroda za ryzyko i przeciwwaga dla płacącego.
5. **Na start rewanż kosztuje OG Coins**, zebrane przez całą drużynę (wspólna kasa monet drużyny). Tak każdy zawodnik dokłada się graniem.
6. **Wersję płatną** (np. 9,99 zł) rozważamy dopiero po sezonie. Wtedy: ta sama cena dla wszystkich, ten sam limit, a z opłat nie wypłacamy pieniędzy zwycięzcom.

**Jak to sprawdzić w teście zamkniętym:**
- Okno zgłoszenia: porównać 12 h, 24 h i 48 h. Sprawdzić, przy którym oknie realne drużyny zdążają się zebrać i ile rewanżów faktycznie się odbywa.
- Mierzyć: liczbę rewanżów, skargi królów, czy przegrani zostają aktywni po porażce.

### Płatności – co trzeba załatwić
- **Forma prawna:** do sprzedaży potrzebna jest działalność, firma albo stowarzyszenie z działalnością gospodarczą.
- **Operator płatności:** Stripe albo Przelewy24 (BLIK, karty).
- **Sklepy z aplikacjami:** w aplikacji na iPhone'a cyfrowe dodatki (monety, ramki) trzeba sprzedawać przez Apple, który pobiera prowizję. Na stronie internetowej tego ograniczenia nie ma. Rzeczy fizyczne i wydarzenia można sprzedawać własnymi płatnościami.
- **Niepełnoletni:** zakupy tylko za zgodą rodzica albo od 18 lat.
- **Prawo konsumenckie i VAT:** do sprawdzenia z księgową i prawnikiem przed włączeniem płatności.

### Pytania do biznesplanu (dopisane do części 8)
16. Czy macie działalność, firmę lub stowarzyszenie, które może sprzedawać?
17. Czy sprzedaż drukowanych kart, koszulek i wpisowego na turnieje pasuje do Waszego wizerunku?
18. Czy jesteście gotowi na płatne funkcje w aplikacji w 2. roku?

---

## Część 11. Zima i cały rok z aplikacją

### Problem
Od listopada do marca boiska pod chmurką są puste. Jeśli aplikacja żyje tylko na boiskach, co roku traci ludzi na 4–5 miesięcy i wiosną zaczyna od zera. W Polsce zimowe ligi amatorskie istnieją (np. we Wrocławiu dwie ligi mają edycje zimowe, ale głównie piłkarskie), jednak w koszykówce są rozproszone i prowadzone przez pojedyncze kluby i stowarzyszenia, często na formularzach i w arkuszach.

**Pomysł na zimę:** zima to nie przerwa, tylko **okres przygotowań**: liga w hali, testy zawodników, budowanie składów.

### Sześć rozwiązań na zimę
| # | Rozwiązanie | Jak działa | Co daje |
|---|---|---|---|
| 1 | **Zimowa Liga Halowa OG SPOT** | Koszykówka 3x3 w hali (wystarczy pół boiska i jeden kosz, więc wynajem jest tani). 8–12 drużyn, kolejka raz w tygodniu w jednej hali, 4–6 meczów jednego dnia. Grudzień–luty sezon zasadniczy, marzec finały. Zapisy, terminarz, wyniki, statystyki, tabela i MVP kolejki w aplikacji. Wpisowe pokrywa halę | Najważniejsze: cotygodniowy powód, żeby otwierać aplikację. Pierwsze pieniądze od drużyn |
| 2 | **OG Combine – dzień testów** | Jak testy przed draftem NBA: rzuty z 5 pozycji, rzuty wolne, sprint, wyskok, tor z kozłowaniem. Wyniki przeliczane na paski skilli | Każdy gracz dostaje obiektywną kartę. Gotowe filmy. Sprzedaż drukowanych kart |
| 3 | **Okno transferowe i draft** | Zimą drużyny budują składy: giełda zawodników, „szukam drużyny”, wieczór draftu na żywo przed sezonem | Nowi gracze trafiają do drużyn, drużyny rosną przed wiosną |
| 4 | **Wyzwania tygodnia** | Zadanie do zrobienia gdziekolwiek, np. „100 rzutów wolnych”, z filmikiem do akceptacji. Ranking indywidualny i OG Coins. Tak działają comiesięczne wyzwania Stravy i Garmina, które utrzymują ludzi zimą | Aktywność niezależna od pogody i od drużyny |
| 5 | **Otwarte gry w hali** | Organizator rezerwuje halę, ustala cenę za osobę, gracze zapisują się i płacą w aplikacji | Rozwiązuje zimowy problem „gdzie zagrać”. Prowizja od wpłat |
| 6 | **Typer ligi** | Typowanie wyników Zimowej Ligi za darmowe punkty i odznaki. **Bez wpłat i bez nagród pieniężnych**, inaczej wchodzą przepisy o grach hazardowych | Kibice i rodziny też otwierają aplikację |

### Inne sporty
Aplikacja jest zbudowana tak, że dodanie sportu to dodanie: listy umiejętności, pozycji i rodzaju boiska. Zima to dobry moment na sporty halowe: **futsal, siatkówka, badminton, padel, tenis stołowy**.

Zasada: **nowy sport tylko z partnerem na miejscu** (klub, hala, organizator ligi). Sport bez ludzi to kolejna pusta mapa. Kolejność proponuję ustalić po rozmowach: tam, gdzie pierwszy partner się zgodzi, tam dodajemy.

### Rytm roku: żeby żyli z aplikacją jak z koszykówką
| Okres | W aplikacji | Na żywo |
|---|---|---|
| **Listopad** | Zapisy do Zimowej Ligi, okno transferowe | Wieczór draftu |
| **Grudzień – luty** | Zimowa Liga Halowa, wyzwania tygodnia, typer | OG Combine, kolejki ligi |
| **Marzec** | Finały ligi halowej, start „Wiosennego Otwarcia” | Finały + otwarcie boisk tego samego weekendu |
| **Kwiecień – maj** | Walka o teren, karty OG SPOT, „Gramy?” | Wizyty na boiskach |
| **Czerwiec – sierpień** | Letnia Liga Boisk, dropy, turnieje 3x3 | Otwarte spotkania |
| **Wrzesień – październik** | Finały Jesieni, Mistrz Roku | Finał roczny (zlot jak w szwedzkim Turfie) |

### Rytm tygodnia i dnia
- **Codziennie:** misja dnia, kto teraz gra, typer, obecność w kalendarzu drużyny.
- **Co tydzień:** mecz ligi albo wyzwanie o boisko, wyzwanie tygodnia, drop.
- **Co miesiąc:** drużyna i zawodnik miesiąca, ranking wyzwań.
- **Co sezon:** finały, nagrody, nowe odznaki.

### Co trzeba dobudować w aplikacji
1. **Moduł ligi:** zapisy drużyn, terminarz kolejek, tabela ligi, play-offy, MVP kolejki. Najważniejszy.
2. **Wyzwania tygodnia** z filmikiem i rankingiem.
3. **OG Combine:** wpisywanie wyników testów i przeliczanie ich na paski skilli.
4. **Hale** na mapie i płatne otwarte gry (wymaga płatności, patrz część 10).
5. **Typer** ligi.

### Realny plan na tę zimę
Jest połowa grudnia, więc pełna liga w tym sezonie jest mało realna. Proponuję:
- **Styczeń – luty 2027:** dwa wydarzenia próbne: jeden turniej halowy 3x3 i jeden OG Combine. Na nich zakładacie drużyny i karty zawodników.
- **Marzec 2027:** start na boiskach zgodnie z częścią 5.
- **Listopad 2027:** pierwsza pełna Zimowa Liga Halowa.

Najlepiej zrobić ligę **razem z istniejącym organizatorem lub MOSiR-em**, który ma halę. Wy dajecie aplikację, tabelę, karty i treści; oni halę i doświadczenie.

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
- [Spond – aplikacje drużynowe darmowe i płatne](https://www.spond.com/en-us/news-and-blog/free-vs-paid-sports-team-apps/)
- [Porównanie darmowych planów aplikacji klubowych – Hackceleration](https://hackceleration.com/labs/free/sports-club-management-software)
- [TeamSnap – ceny, G2](https://www.g2.com/products/teamsnap/pricing)
- [Pokémon GO – zmiana cen przepustek, TechCrunch](https://techcrunch.com/2023/03/30/pokemon-go-will-raise-the-price-of-remote-raid-passes)
- [Pokémon GO – spadek przychodów, VGC](https://videogameschronicle.com/news/pokemon-go-monthly-earnings-have-plummeted-to-their-lowest-in-five-years)
- [Niantic zaprzecza spadkowi przychodów – SI](https://www.si.com/esports/pokemon/niantic-denies-revenue-loss-after-remote-raid-pass-drama)
- [Playtomic – opłata serwisowa](https://playerhelp.playtomic.com/hc/en-gb/articles/19831779272337-Service-Fee)
- [Playtomic – model rozliczeń z klubami](https://helpmanager.playtomic.com/hc/en-gb/articles/50654517291537-Understanding-your-B2B-Commissions-how-they-re-calculated-invoiced-and-matched-to-your-payouts)
- [Wrocławskie ligi zimowe – wroclaw.pl](https://www.wroclaw.pl/sport/wroclawskie-ligi-pilkarskie-pro-i-wrocbal)
- [Liga Amatorska AZS 3x3 – AZS AWF Katowice](https://www.azs.awf.katowice.pl/wp-content/uploads/2025/09/25_lama_komunikat_organizacyjny_DZ.pdf)
- [Regulamin amatorskiej ligi ZALK – Zgierz](https://miasto.zgierz.pl/sites/default/files/pliki/sport/zalk_regulamin.pdf)
- [Strava – wyzwania](https://support.strava.com/hc/en-us/articles/216919177-Challenges)
- [Strava – wyzwania z aktywnościami w hali, Zwift Insider](https://zwiftinsider.com/strava-challenges-2/)
- [Garmin – comiesięczne odznaki](https://www.garmin.com/en-GB/blog/february-monthly-garmin-connect-badge-challenges/)
- [Playtomic w USA – komunikat](https://padel-22.prowly.com/352241-playtomic-expands-in-to-key-padel-territories-in-the-united-states-with-strategic-partnership-with-10by20-fort-lauderdale-cube-padel-houston-i95-miami-and-padel39-austin)
