# Giełda talentów — projekt

Data: 2026-12-28
Status: do przejrzenia. Część 3 wersji docelowej, robiona przed newsletterem.

## Cel

Każdy dorosły może sam zgłosić talent na stronie, bez zakładania konta. Oferta pojawia się publicznie dopiero po
zatwierdzeniu przez moderatora. Zainteresowany pisze przez formularz, a po usłudze wpłaca datek z kodem talentu.

## Decyzje

- Moderacja odbywa się w panelu Sanity (`/studio`): szkic → poprawki → „Publikuj”.
- Kontakt do autora i zapytania są tylko w arkuszu Google. Nie trafiają na stronę ani do Sanity.
- Zapytania dostaje autor **i** koordynator.
- Zgłaszają tylko dorośli. Talent dziecka zgłasza rodzic i podaje swój kontakt; danych dziecka nie zbieramy.
- Autor może dołączyć jedno zdjęcie.
- **Zdjęcie czeka na moderację poza Sanity.** Pliki w Sanity są publiczne od chwili wgrania, a w publicznym datasecie
  można je znaleźć przez API. Dlatego zdjęcie trafia do prywatnego folderu na Dysku Google i w załączniku do moderatora,
  a on wgrywa je do szkicu. Kosztuje to jeden ruch, ale nic niezatwierdzonego nie jest publiczne.

## Zgłoszenie talentu: `/talenty/dodaj`

| Pole | Zasady |
|---|---|
| Co oferujesz? | wymagane, 5–80 znaków |
| Kategoria | wymagana, jedna z siedmiu szerokich z przykładami, w tym „Inne”; moderator może ją zmienić w panelu |
| Opis | wymagany, 20–1500 znaków |
| Sugerowany datek (zł) | wymagany, liczba całkowita 1–5000 |
| Za co? | wymagane, do 40 znaków, np. „za godzinę” |
| Jak często? | „jednorazowo” albo „wielokrotnie” |
| Gdzie? | wymagane, do 60 znaków, np. „Morasko i okolice” |
| Zdjęcie | opcjonalne, jedno; przeglądarka zmniejsza je do 1600 px i zapisuje jako JPEG, co usuwa też lokalizację |
| Imię, nazwisko, e-mail | wymagane |
| Telefon | opcjonalny |
| Mam ukończone 18 lat | wymagane |
| Zgoda na przetwarzanie danych | wymagana |
| Zgoda na publikację opisu, zdjęcia, imienia i pierwszej litery nazwiska | wymagana |

Przy zdjęciu: „Dodaj zdjęcie, do którego masz prawa. Osoby na nim muszą się zgodzić na publikację.”
Po wysłaniu: „Dziękujemy. Moderator sprawdzi zgłoszenie, a gdy je opublikuje, dostaniesz e-mail.”

## Moderacja

1. Skrypt zapisuje wiersz w zakładce „Talenty”, nadaje kolejny kod (`TAL-001`) i tworzy szkic w Sanity.
2. Moderator (`NOTIFY_EMAILS`) od razu dostaje maila z całą treścią, zdjęciem i linkiem do szkicu.
3. W panelu, w pozycji „Talenty”, poprawia tekst, w razie potrzeby wgrywa zdjęcie z opisem i klika „Publikuj”.
4. Strona pokazuje talent, a autor dostaje jednorazowo maila z linkiem do oferty.

Odrzucenie: moderator usuwa szkic i odpisuje autorowi, odpowiadając na maila o zgłoszeniu (`Reply-To` to adres autora).

W panelu są pola oferty z tabeli powyżej, podpis autora („Anna K.”, do zmiany), kod (tylko do odczytu), „Zebrano dzięki
talentowi (zł)” do ręcznego wpisania i przełącznik „Wstrzymaj”, który zdejmuje ofertę ze strony bez usuwania.

## Skorzystanie z talentu

Na stronie talentu „Chcę skorzystać” otwiera formularz: imię, e-mail, telefon (opcjonalny), wiadomość, zgoda na
przekazanie danych autorowi i koordynatorowi.

- Skrypt zapisuje wiersz w zakładce „Zapytania”.
- Autor i koordynator dostają maila z wiadomością. Odpowiedź autora idzie prosto do zainteresowanego.
- W mailu jest link `/wplac?kod=TAL-001&kwota=…` do przekazania po usłudze.
- Zainteresowany widzi na ekranie potwierdzenie i ten sam link.

Tekst „Twoje dane trafią tylko do autora” zmieniamy, bo widzi je też koordynator.

## Co widzi odwiedzający

- **`/talenty`:** katalog z filtrem i przyciskiem „Zgłoś swój talent”; pusta giełda zachowuje obecne zaproszenie.
- **`/talenty/[kod]`:** opis, podpis autora, okolica, sugerowany datek, zdjęcie, jeśli jest.
- **Strona główna:** karuzela przy co najmniej jednym talencie.
- **`/dolacz` po starcie pełnej strony:** wybór „Giełda talentów” prowadzi do `/talenty/dodaj`. W trybie zapowiedzi
  formularz zostaje bez zmian.
- W trybie zapowiedzi giełda jest dostępna tylko w podglądzie na hasło.

## Budowa

| Element | Odpowiedzialność |
|---|---|
| `src/lib/talent.ts` | typ, kategorie, walidacja zgłoszenia i zapytania |
| `src/lib/sheet.ts` | jedno miejsce wysyłki do skryptu; korzysta z niego też obecny formularz |
| `src/sanity/schema/talent.ts` | pola i walidacja w panelu |
| `src/lib/content.ts` | `getTalents()`, `getTalent(kod)`, tag `talent` |
| `src/app/(site)/talenty/dodaj` | strona, formularz i akcja serwerowa |
| `src/components/talent-contact.tsx` | formularz zapytania podłączony do akcji |
| `src/app/api/sanity/revalidate` | typ `talent`: odświeża giełdę i zgłasza skryptowi publikację |
| `docs/zgloszenia/apps-script.gs` | rodzaje `talent`, `inquiry`, `published`; brak rodzaju oznacza obecne zgłoszenie |

**Przepływ:** formularz → akcja serwerowa → skrypt Google → arkusz, Dysk, szkic w Sanity, mail. Szkic tworzy skrypt,
więc token zapisu Sanity jest tylko w jego właściwościach, nie na Vercelu.

**Webhook Sanity:** ten sam co teraz, z filtrem rozszerzonym o `talent` i projekcją `{_type, code, paused}`.

**Rozmiar:** limit akcji serwerowej rośnie z 1 do 2 MB. Serwer sprawdza, że plik jest JPEG-iem i ma najwyżej 1,5 MB.

## Błędy

- Wiersz w arkuszu powstaje pierwszy. Gdy zawiedzie szkic, zdjęcie albo mail, zgłoszenie zostaje, a mail do moderatora
  mówi, czego brakuje.
- Gdy nie uda się zapisać wiersza, osoba widzi błąd i adres kontaktowy, a formularz zachowuje tekst.
- Dzienne podsumowanie wymienia też nowe talenty i zapytania, więc nic nie ginie po wyczerpaniu limitu maili.
- Mail „oferta jest na stronie” wychodzi raz; datę zapisujemy w arkuszu. Kolejne poprawki go nie powtarzają.
- Zapytanie do oferty wstrzymanej lub usuniętej jest odrzucane z krótkim wyjaśnieniem.
- Boty: ukryte pole i minimalny czas wypełniania, jak w obecnym formularzu.

## Testy

- Vitest: walidacja obu formularzy, zdjęcie zbyt duże lub w złym formacie, webhook dla `talent`, puste i wstrzymane oferty.
- Skrypt Google uruchamiany w Vitest z atrapami arkusza, Dysku, poczty i Sanity: kody, awaria szkicu, jednorazowy mail,
  stare zgłoszenia bez zmian.
- Build w trybie zapowiedzi i pełnym; wygląd na telefonie i komputerze.
- Na produkcji w podglądzie: pełna droga od zgłoszenia do zapytania na testowym talencie.

## Kryteria odbioru

1. Talent zgłoszony z telefonu nie jest publiczny, dopóki moderator nie kliknie „Publikuj”.
2. Po publikacji oferta jest na stronie w ciągu minuty, a autor dostaje jednego maila.
3. Zapytanie dociera do autora i koordynatora i jest w arkuszu.
4. E-mail, telefon i pełne nazwisko autora nie występują w kodzie strony ani w publicznym API Sanity.
5. Landing i obecny formularz działają jak dotąd.

## Poza zakresem

Konta autorów, samodzielna edycja oferty, kalendarz terminów, oceny, płatności online, automatyczne przypisywanie wpłat.

## Przed publicznym startem

- Nowa klauzula prywatności: talenty, zapytania, publikacja, zdjęcia na Dysku, Sanity jako dostawca; nowa wersja zgody.
- Rozstrzygnięta sprawa umowy powierzenia z Google i uzupełniony e-mail inspektora ochrony danych.
- Zgoda proboszcza na zasady giełdy, w tym talenty dzieci zgłaszane przez rodziców.
- Osoby, które zaznaczyły „Giełda talentów” na landingu, dostają od koordynatora link do nowego formularza.

## Po stronie użytkownika przy wdrożeniu

Podłączone Sanity, token zapisu Sanity we właściwościach skryptu, nowa wersja skryptu z dodatkową zgodą na Dysk
i połączenia zewnętrzne, zmiana filtra i projekcji webhooka.
