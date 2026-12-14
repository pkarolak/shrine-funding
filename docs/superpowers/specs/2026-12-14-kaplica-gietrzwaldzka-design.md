# Kaplica Matki Bożej Gietrzwałdzkiej na Morasku — specyfikacja serwisu

Data: 2026-12-14
Status: wersja docelowa — do realizacji po akceptacji MVP przez proboszcza.
Obecnie zbudowane jest MVP pokazowe (bez bazy i CMS-a, dane przykładowe, formularze symulowane) — patrz README.

> **Zmiany z 14.12.2026 — mają pierwszeństwo przed resztą dokumentu:**
>
> 1. **Kapliczka, nie kaplica.** Powstaje przydrożna kapliczka (figurka albo kopia obrazu w kapliczce
>    na słupie lub we wnęce), a nie budynek, do którego się wchodzi. Serwis nie może sugerować budowy
>    budynku: żadnych etapów typu pozwolenie na budowę, kamień węgielny, mury; wszędzie „kapliczka”.
>    Cel zbiórki ok. 45 000 zł (kopia obrazu, kapliczka od rzemieślnika, oświetlenie, zieleń i ławka).
> 2. **Bez cegiełek.** Mur cegiełek (`/cegielki`) i „cegiełki” jako forma wpłaty zostają wycofane, może
>    wrócą później. Zostają dwie drogi: „Wpłać datek” i „Podziel się talentem” (za talent wpłaca się datek).
>    Panel nie potrzebuje więc potwierdzania cegiełek.
> 3. **Kierunek wizualny.** Wyrazisty, „archiwalny” styl w duchu friendswithfrassati.com zamiast
>    neogotyckich ornamentów i złota oraz zamiast pierwszej, zbyt generycznej wersji: tło w kolorze
>    szarego beżu i piasku, terakota, brąz i śliwka; Figtree (lekkie nagłówki), Cormorant Garamond
>    (rozstrzelone kapitaliki i cytaty) oraz Allura (odręczne słowa-akcenty); fotografie w sepii
>    z ziarnem, ryciny (kapliczka, różaniec, klon, świeca), wisząca odznaka-logo, obrotowa pieczęć
>    „150 lat objawień”, wielkie hasło „Gietrzwałd / do Moraska 1877” między liniami. Kolorowy jest
>    tylko obraz Matki Bożej, mocny akcent strony głównej.
> 4. **Kierunek „królewski”.** Wyżej pozycjonowana odsłona stylu z punktu 3: kość słoniowa, królewski
>    granat i antyczne złoto zamiast terakoty; nagłówki i kursywne akcenty w Cormorant Garamond;
>    kanciaste przyciski z wersalikami; granatowe sekcje i nagłówki podstron z subtelnym wzorem
>    ośmioramiennych gwiazd; logo to monogram maryjny (korona, „M”, gwiazda). Bez obrotowej pieczęci,
>    a w hero tylko obraz Matki Bożej i prosty komunikat „Brakuje nam jeszcze X zł”.

## 1. Cel

Jeden serwis pod jednym adresem, który promuje budowę kaplicy Matki Bożej
Gietrzwałdzkiej przy parafii pw. Ścięcia św. Jana Chrzciciela na Morasku
(Poznań) z okazji 150-lecia objawień w Gietrzwałdzie (27.06–16.09.1877 →
jubileusz 2027) i zbiera na nią środki: datki, symboliczne cegiełki oraz
cegiełki za „talenty” (usługi oferowane przez parafian).

Kryterium sukcesu: parafianin w ciągu minuty z telefonu (a) dowiaduje się, o co
chodzi, (b) wpłaca datek lub wybiera talent, (c) zapisuje się do newslettera.

## 2. Zakres (pierwsze wydanie)

W zakresie:
- strona główna, historia objawień, mur cegiełek, katalog talentów, wpłata
  datku, blog „Postępy prac”, newsletter, panel administracyjny,
- logowanie parafian (do zgłaszania talentów) i ról administracyjnych,
- RODO: polityka prywatności, zgody, podwójne potwierdzenie zapisu.

Poza zakresem (później): bramka płatności BLIK/karta (projekt przewiduje
miejsce na nią), własna domena, wielojęzyczność, aplikacja mobilna.

## 3. Mapa serwisu

| Ścieżka | Strona |
|---|---|
| `/` | Strona główna |
| `/gietrzwald` | Historia objawień |
| `/cegielki` | Mur cegiełek + formularz „Dodaj cegiełkę” |
| `/talenty` | Katalog talentów (filtry) |
| `/talenty/[kod]` | Karta talentu + formularz kontaktu |
| `/talenty/dodaj` | Zgłoszenie talentu (wymaga logowania) |
| `/wplac` | Wpłata datku |
| `/postepy` | Lista wpisów bloga |
| `/postepy/[slug]` | Wpis |
| `/newsletter/potwierdz`, `/newsletter/wypisz` | Obsługa zapisu |
| `/logowanie`, `/moje-konto` | Logowanie linkiem e-mail, moje zgłoszenia |
| `/polityka-prywatnosci` | RODO |
| `/admin/*` | Panel (tylko role admin/redaktor) |

## 4. Funkcje

### 4.1 Strona główna
Hero z wizualizacją kaplicy i hasłem kampanii, licznik dni do jubileuszu
(27.06.2027), pasek postępu „zebrano X z Y zł”, trzy ścieżki pomocy (Wpłać /
Kup cegiełkę / Zaoferuj talent), wyróżnione talenty, 3 najnowsze wpisy,
skrót historii objawień z odnośnikiem, zapis do newslettera.

### 4.2 Historia objawień
Statyczna treść w formie osi czasu: 27.06.1877 pierwsze objawienie (Justyna
Szafryńska, Barbara Samulowska), orędzie „Odmawiajcie różaniec”, objawienia w
języku polskim w czasie zaborów i Kulturkampfu, zakończenie 16.09.1877,
uznanie przez Kościół w 1977 r., bazylika i sanktuarium dziś. Teksty
przygotuję jako wersję roboczą do weryfikacji przez parafię.

### 4.3 Wpłata datku (`/wplac`)
- Szybkie kwoty 50 / 100 / 200 / 500 zł + własna kwota.
- Po wyborze: numer konta, odbiorca, tytuł przelewu, przycisk „kopiuj” przy
  każdym polu, kod QR w standardzie polskich aplikacji bankowych (format ZBP,
  z kwotą i tytułem).
- Przycisk do zbiórki w serwisie zewnętrznym (zrzutka.pl lub podobny) — adres
  ustawiany w panelu; przycisk ukryty, gdy adres pusty.
- Miejsce na przyszłą bramkę BLIK (komponent wyłączony flagą).

### 4.4 Mur cegiełek (`/cegielki`)
- Darczyńca wypełnia formularz: kwota (cegiełka 50 / 100 / 250 / 1000 zł —
  różne rozmiary/kolory na murze), podpis (imię, rodzina, „anonimowo”),
  opcjonalna intencja (do 140 znaków), e-mail (opcjonalny, do podziękowania).
- Dostaje kod `CEG-0001` do tytułu przelewu i ten sam ekran co w 4.3.
- Cegiełka ma status `oczekuje` → administrator po zaksięgowaniu oznacza
  `potwierdzona` → pojawia się na murze. Odrzucone/nieopłacone po 30 dniach
  znikają z listy oczekujących (bez usuwania danych do decyzji admina).
- Mur: siatka w kształcie ostrołukowej fasady kaplicy, wypełniająca się w
  miarę postępu; po najechaniu/kliknięciu — podpis i intencja.

### 4.5 Talenty
- Katalog: kafelki z kategorią (Ogród, Nauka i korepetycje, Rękodzieło,
  Pomoc w domu, Muzyka, Transport, Inne), sugerowaną cegiełką, formą
  (jednorazowo / wielokrotnie / limit miejsc), dzielnicą/obszarem.
  Filtry po kategorii, wyszukiwarka tekstowa.
- Karta talentu: opis, autor (imię + inicjał nazwiska), kod `TAL-042`,
  formularz kontaktu „Chcę skorzystać” (imię, e-mail/telefon, wiadomość) —
  wiadomość trafia mailem do autora; dane autora nie są publiczne.
- Instrukcja: po wykonaniu usługi korzystający wpłaca cegiełkę przelewem z
  kodem talentu w tytule (ten sam ekran co 4.3, z wypełnionym tytułem).
- Zgłoszenie: tylko zalogowany użytkownik; status `do moderacji` →
  `opublikowany` / `odrzucony` (z powodem wysłanym mailem) / `zakończony`.
  Autor widzi swoje zgłoszenia w `/moje-konto` i może je zakończyć.
- Administrator może ręcznie przypisać wpłaty do talentu → licznik „ten
  talent przyniósł już X zł”.

### 4.6 Postępy prac (blog)
Wpisy z tytułem, okładką, treścią (edytor Markdown z podglądem), datą,
opcjonalnym kamieniem milowym (np. „Pozwolenie na budowę”). Kamienie milowe
składają się w oś postępu na stronie głównej. Kanał RSS.

### 4.7 Newsletter
- Formularz (e-mail + zgoda) w stopce i na stronie głównej; podwójne
  potwierdzenie (link w mailu), link wypisu w każdej wiadomości.
- W panelu: lista subskrybentów, eksport CSV, redagowanie i wysyłka
  wiadomości. Szablon „podsumowanie” automatycznie wstawia stan zbiórki,
  ostatnie wpisy i nowe talenty oraz przycisk „Wesprzyj dalej”.
- Wysyłka przez Brevo (API). Bez klucza — tryb testowy: wiadomości zapisywane
  w bazie i widoczne w panelu, nic nie wychodzi.

### 4.8 Konta i logowanie
- Logowanie linkiem wysyłanym e-mailem (bez haseł), Auth.js. W trybie
  testowym link pokazuje się w logach serwera i w panelu.
- Role: `uzytkownik` (zgłasza talenty), `redaktor` (blog, moderacja),
  `admin` (wszystko + ustawienia + role). Pierwszy admin z zmiennej
  środowiskowej `ADMIN_EMAILS`.

### 4.9 Panel administracyjny (`/admin`)
- Pulpit: stan zbiórki, liczba oczekujących cegiełek i talentów.
- Zbiórka: kwota docelowa, ręczne wpisy wpływów (taca, zrzutka, gotówka —
  źródło + kwota + data), potwierdzanie cegiełek, przypisanie wpłat do talentów.
  Pasek postępu = suma potwierdzonych cegiełek + wpisów ręcznych.
- Talenty: kolejka moderacji, edycja, zmiana statusu.
- Blog: CRUD wpisów, wgrywanie zdjęć.
- Newsletter: jak w 4.7.
- Ustawienia: dane konta bankowego, odbiorca, link zrzutki, data jubileuszu,
  teksty strony głównej, role użytkowników.

## 5. Styl wizualny

> Pierwotna propozycja poniżej została zastąpiona kierunkiem z punktu 3 aktualizacji na górze.

Inspiracja: bazylika w Gietrzwałdzie — gotycka bryła z czerwonej cegły,
barokowo-renesansowe, złocone wnętrze, kult maryjny.

- Paleta: lapis `#1E3A6E` (główny), granat nocny `#0F1E3D`, złoto barokowe
  `#C2973F` (akcenty, ornamenty — nie na drobny tekst), pergamin `#F7F1E4`
  (tło), kość słoniowa `#FFFCF5` (karty), cegła `#9C3B2A` (akcent), grafit
  `#2A2723` (tekst).
- Typografia: Cinzel (nagłówki, kapitała), Cormorant Garamond (duże cytaty),
  EB Garamond (tekst), inicjały iluminowane oszczędnie w historii objawień.
- Motywy: ostrołuk jako maska zdjęć i górna krawędź kart, maswerk/rozeta jako
  subtelny wzór SVG w tle sekcji, barokowe złote separatory, witrażowa
  poświata (gradient lapis → złoto) w hero i na stronie objawień, wieniec 12
  gwiazd, monogram maryjny w logotypie.
- Nowoczesność: dużo światła, czytelny rytm, delikatne animacje przy
  przewijaniu (wyłączane przy `prefers-reduced-motion`), mobile-first,
  kontrast WCAG AA, przyciski min. 44 px, większa bazowa wielkość tekstu
  (18 px) z myślą o starszych parafianach.
- Całkowite odejście od wyglądu obecnej strony parafii.

## 6. Architektura techniczna

- Next.js (App Router, TypeScript), Tailwind CSS, shadcn/ui.
- Postgres + Drizzle ORM; migracje w repozytorium; dane przykładowe (seed)
  do podglądu.
- Auth.js (provider e-mail) z sesjami w bazie.
- Wysyłka maili: Brevo; adapter z trybem testowym.
- Zdjęcia: przechowywane w bazie/obiektowym magazynie w zależności od
  dostępnego hostingu (decyzja przy wdrożeniu; interfejs `storage` ukrywa
  szczegóły).
- Kod QR przelewu generowany po stronie serwera.
- Ochrona formularzy: walidacja zod, limit zapytań, pole-pułapka na boty,
  odrzucanie żądań zmieniających stan z `Sec-Fetch-Site` innym niż
  `same-origin`/`none`.

### Model danych (skrót)

- `users` (id, email, imię, rola, utworzono) + tabele Auth.js
- `talents` (id, kod, autor_id, tytuł, opis, kategoria, sugerowana_kwota,
  forma, obszar, status, powód_odrzucenia, zebrano, daty)
- `talent_inquiries` (id, talent_id, imię, kontakt, wiadomość, data)
- `bricks` (id, kod, kwota, podpis, intencja, email, status, data_potwierdzenia)
- `donation_entries` (id, źródło, kwota, data, notatka, talent_id?)
- `posts` (id, slug, tytuł, okładka, treść_md, kamień_milowy, opublikowano)
- `subscribers` (id, email, status, token, zgoda_data, wypisano)
- `campaigns` (id, temat, treść, wysłano, liczba_odbiorców)
- `settings` (klucz, wartość) — konto bankowe, cel, link zrzutki itp.

## 7. Stany i błędy

Każda lista ma stan pusty z zachętą (np. „Bądź pierwszym, który zaoferuje
talent”), stan ładowania (szkielety) i błąd z możliwością ponowienia.
Formularze pokazują błędy przy polach, po polsku. Brak konfiguracji konta
bankowego → ekran wpłaty pokazuje informację „Dane do przelewu wkrótce”.

## 8. Testy

- Jednostkowe (Vitest): generator kodu QR i kodów CEG/TAL, wyliczanie postępu,
  walidacje formularzy, przejścia statusów talentów/cegiełek.
- E2E (Playwright, mobile + desktop): wpłata (kopiowanie, QR), dodanie
  cegiełki → potwierdzenie w panelu → widoczna na murze, logowanie →
  zgłoszenie talentu → moderacja → publikacja → kontakt, zapis do newslettera
  z potwierdzeniem, publikacja wpisu.

## 9. Kolejność realizacji

1. Fundament: projekt, baza, system wizualny (tokeny, kroje, ornamenty), układ
   strony, nawigacja, stopka.
2. Strona główna i historia objawień (treści robocze).
3. Wpłata datku + ustawienia konta/zrzutki.
4. Logowanie i role, szkielet panelu.
5. Mur cegiełek + potwierdzanie w panelu + pasek postępu.
6. Talenty: zgłoszenie, moderacja, katalog, kontakt.
7. Blog i kamienie milowe.
8. Newsletter z podsumowaniem.
9. RODO, SEO/podglądy linków, testy E2E, README, publikacja.

Po każdym etapie: commit, działający podgląd.

## 10. Do dostarczenia przez parafię

Numer konta (najlepiej wydzielone subkonto) i nazwa odbiorcy, kwota docelowa,
link do zrzutki, zgoda proboszcza/kurii na zbiórkę online, wizualizacja
kaplicy i zdjęcia, weryfikacja tekstów o objawieniach, administrator danych
osobowych do polityki prywatności, lista osób do panelu. Do tego czasu
serwis działa na danych przykładowych.
