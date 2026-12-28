# Panel parafii i historia kapliczki — projekt

Data: 2026-12-28
Status: do przejrzenia. Część 1 z 3 wersji docelowej (2: newsletter, 3: giełda talentów; każda dostanie osobną specyfikację).

## Cel

Koordynator dodaje w przeglądarce, także z telefonu, kolejne kamienie milowe budowy ze zdjęciami i aktualizuje stan
zbiórki. Strona startuje pusta, bez żadnych danych przykładowych. Publicznie nadal działa tylko landing
(`SITE_MODE=zapowiedz`), dopóki parafia nie zdecyduje o przełączeniu.

## Decyzje

- Panel: **Sanity** (darmowy plan), Studio osadzone w aplikacji pod `/studio`.
- W Sanity są wyłącznie treści publiczne. Dane kontaktowe zostają w arkuszu Google.
- Zbiór danych w darmowym planie jest publiczny, więc opublikowane treści można odczytać przez API. Szkice widzą tylko
  zalogowani redaktorzy.
- W darmowym planie każdy redaktor ma rolę administratora, dlatego zapraszamy tylko zaufane osoby.

## Co redaktor widzi w panelu

Dwie pozycje w menu, po polsku:

### „Kamienie milowe” (`milestone`)

| Pole | Zasady |
|---|---|
| Tytuł | wymagany, do 70 znaków |
| Adres strony (`slug`) | generowany z tytułu, unikalny, wymagany |
| Status | „planowany” albo „zrobiony”; domyślnie planowany |
| Data | wymagana |
| Data przybliżona | tak / nie; „tak” pokazuje sam miesiąc, np. „kwiecień 2027” |
| Pokaż na osi etapów | domyślnie tak; „nie” dla zwykłych wieści |
| Zdjęcie główne | wymagane przy statusie „zrobiony”, z opisem dla niewidomych i kadrowaniem |
| Zapowiedź | wymagana przy „zrobiony”, do 200 znaków; trafi też do newslettera |
| Treść | akapity, śródtytuły, listy, linki, zdjęcia z opisem i podpisem; wymagana przy „zrobiony” |
| Galeria | opcjonalna, zdjęcia z opisem |

Przy polach są krótkie podpowiedzi, które tworzą szablon wpisu: co zrobiono, kto pomógł, co dalej.

### „Zbiórka” (`campaign`, jeden dokument)

Cel, zebrana kwota, „stan na dzień” oraz lista kosztów (nazwa, kwota).

## Co widzi odwiedzający

- **Oś etapów** (strona główna i `/postepy`): kamienie z włączoną osią, od najstarszego. Zrobione są wyróżnione i prowadzą
  do swojej strony, planowane to sam tytuł i data.
- **`/postepy`:** karty zrobionych kamieni, od najnowszego.
- **`/postepy/[slug]`:** strona zrobionego kamienia. Dla planowanego lub nieistniejącego pojawia się „nie znaleziono” z `noindex` (Next z Cache Components wysyła przy tym status 200).
- **Strona główna:** trzy najnowsze wpisy, pasek zbiórki z dopiskiem „stan na …” i lista kosztów.
- **Zdjęcia z budowy w naturalnych kolorach**, bez sepii używanej dla zdjęć archiwalnych.

**Puste stany:** bez wpisów „Pierwszy wpis pojawi się, gdy ruszą prace.”; bez kamieni na osi oś się nie pokazuje;
bez dokumentu „Zbiórka” znikają pasek i lista kosztów.

## Porządki po wersji pokazowej

- Usuwamy przykładowe wpisy, etapy, talenty, kwoty i koszty z `src/lib/data.ts`. Zostają parafia, konto, formatowanie
  i źródła zdjęć.
- Usuwamy `/panel`, `/talenty/dodaj`, `demo-store.ts`, `admin-preview.tsx`, `add-talent-flow.tsx` oraz pasek
  „Wersja pokazowa”.
- `/wplac`: zostaje przelew i kod QR. Zakładki Zrzutka (link donikąd) i BLIK znikają.
- `/talenty`: pusty katalog z zaproszeniem do zgłoszenia talentu przez istniejący formularz `/dolacz`. Karuzela na stronie
  głównej ukryta przy zerowej liczbie talentów.
- Pokazowy formularz newslettera zastępuje przycisk do `/dolacz`, dopóki nie powstanie część 2.
- Strona `/gietrzwald` zachowuje notkę o weryfikacji tekstu przez duszpasterzy. Do usunięcia, gdy parafia go zatwierdzi.

## Budowa

| Element | Odpowiedzialność |
|---|---|
| `src/sanity/schema/*` | definicje `milestone` i `campaign`, walidacja, podpowiedzi |
| `sanity.config.ts`, `src/app/studio/[[...tool]]/page.tsx` | Studio z menu i językiem polskim, `noindex` |
| `src/sanity/client.ts` | klient tylko do odczytu opublikowanych treści |
| `src/lib/content.ts` | jedyne wejście dla stron: `getMilestones()`, `getPosts()`, `getPost(slug)`, `getCampaign()` |
| `src/app/api/sanity/revalidate/route.ts` | odbiera webhook, sprawdza podpis, odświeża cache |

Strony i komponenty nie znają Sanity, dostają gotowe typy z `content.ts`.

**Przepływ:** „Opublikuj” w Studio → webhook z podpisem → `revalidateTag(<typ>, { expire: 0 })` → następne wejście
pokazuje nową treść. Funkcje w `content.ts` używają `"use cache"`, `cacheTag` i `cacheLife("hours")`, więc przy zgubionym
webhooku treść i tak odświeży się później.

**Routing:** `src/proxy.ts` przepuszcza w trybie zapowiedzi także `/studio` i `/api/sanity/revalidate`. Dzięki temu parafia
wpisuje treści przed uruchomieniem pełnej strony.

**`generateStaticParams`:** Cache Components nie pozwala zwrócić pustej listy, więc bez wpisów zwracamy parametr zastępczy,
który kończy się na `notFound()`.

**Zmienne:** `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET`.

## Błędy

- Brak identyfikatora projektu: `content.ts` zwraca puste dane, więc landing buduje się także bez Sanity.
- Sanity nie odpowiada: strona pokazuje ostatnią zapisaną wersję. Przy wdrożeniu build się nie udaje, a na produkcji zostaje
  poprzednia wersja.
- Webhook bez poprawnego podpisu dostaje 401 i niczego nie odświeża.

## Testy

- Vitest: podział na oś i wpisy, kolejność, data przybliżona, procent zbiórki (także powyżej celu), puste dane, warunkowa
  walidacja pól, podpis webhooka, routing `/studio` i webhooka w trybie zapowiedzi.
- Build w trybie zapowiedzi i pełnym, z pustym zbiorem i z jednym wpisem.
- Ręcznie na wersji testowej: dodanie kamienia ze zdjęciem z telefonu.

## Kryteria odbioru

1. Kamień opublikowany z telefonu pojawia się na stronie w ciągu minuty.
2. Pusta strona wygląda na skończoną: bez dziur, martwych linków i danych przykładowych.
3. Landing działa jak dotąd, a pozostałe strony nadal przekierowują na `/`.

## Poza zakresem

Newsletter, zgłaszanie i moderacja talentów, płatności online, podgląd szkicu na stronie przed publikacją.

## Potrzebne od parafii

- Konto Sanity na adres projektu i lista osób z dostępem do panelu.
- Prawdziwe kwoty (cel, zebrano, koszty) i daty planowanych etapów.
