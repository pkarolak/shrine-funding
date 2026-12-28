# Zgłoszenia, talenty i zapytania → arkusz Google

Formularz na `/dolacz` wysyła zgłoszenie do server action Next.js, a ta przekazuje je z serwera do
skryptu Google Apps Script podpiętego do arkusza zgłoszeń. Przeglądarka nie zna ani adresu skryptu,
ani klucza, więc nikt nie dopisze wierszy z pominięciem formularza.

## 1. Arkusz i skrypt (konto Google projektu)

1. Załóż osobne konto Google dla projektu, np. `kapliczkamorasko@gmail.com` (nie używaj prywatnego), i przekaż parafii dostęp
   do niego. Zalogowany na to konto utwórz nowy arkusz, np. „Kapliczka – zgłoszenia”.
2. W arkuszu: **Rozszerzenia → Apps Script**. Usuń przykładowy kod i wklej zawartość `apps-script.gs`.
3. **Ustawienia projektu** (ikona zębatki) → **Właściwości skryptu** → dodaj:
   - `SECRET` – długi losowy ciąg, np. wynik `openssl rand -hex 32`,
   - `SEND_CONFIRMATION` – `tak`, jeśli zgłaszający ma dostać e-mail z podziękowaniem
     (limit dla zwykłego konta Gmail to 100 odbiorców dziennie),
   - `FROM_EMAIL` – `kontakt@kapliczkamorasko.pl`, adres nadawcy (najpierw dodaj go w Gmailu, patrz niżej; bez tego
     wiadomości wychodzą z adresu Gmail i łatwo trafiają do spamu),
   - `REPLY_TO` – `kontakt@kapliczkamorasko.pl` (odpowiedzi na potwierdzenia trafiają tam, a nie na Gmail projektu),
   - `NOTIFY_EMAILS` – adresy koordynatorów po przecinku (dzienne podsumowanie, talenty do sprawdzenia, zapytania),
   - `SANITY_PROJECT_ID` i `SANITY_TOKEN` – potrzebne dla giełdy talentów, patrz punkt 5,
   - `DIGEST_ROW` – ustawia automatycznie `dailyDigest`; ręcznie zmieniasz tylko w razie potrzeby (patrz uwaga poniżej).
4. **Wdróż → Nowe wdrożenie → Aplikacja internetowa**:
   - Wykonaj jako: **Ja** (obok widać adres zalogowanego konta; ma to być konto projektu),
   - Kto ma dostęp: **Każdy**.
   Zatwierdź uprawnienia i skopiuj adres aplikacji (kończy się na `/exec`).
5. **Wyzwalacze** (ikona budzika) → **Dodaj wyzwalacz** → funkcja `dailyDigest`, źródło: według czasu,
   codziennie, 19:00–20:00. Przy pierwszym uruchomieniu zatwierdź uprawnienia.
   Pierwsze uruchomienie `dailyDigest` wyśle wszystkie istniejące wiersze, jeśli w arkuszu są już zgłoszenia (albo ustaw wcześniej `DIGEST_ROW` na numer ostatniego wiersza).
6. Test: w edytorze wybierz funkcję `testSignup` → **Uruchom**. Wymaga `SEND_CONFIRMATION` = `tak` i ustawionego `REPLY_TO`; w przeciwnym razie zatrzyma się z komunikatem błędu. W arkuszu pojawi się wiersz „Test Testowy”,
   a na `REPLY_TO` przyjdzie potwierdzenie z numerem konta. Usuń ten wiersz.

Jeśli usuwacie wiersze (np. na prośbę o usunięcie danych), podsumowanie może pominąć zgłoszenia z tego dnia.
W razie wątpliwości ustaw `DIGEST_ROW` na numer ostatniego wiersza, który już omówiliście.

Przy pierwszym zgłoszeniu skrypt sam utworzy zakładkę „Zgłoszenia” z nagłówkami.

### Wysyłka z adresu kontakt@

1. Gmail projektu → **Ustawienia → Zobacz wszystkie ustawienia → Konta i importowanie → Wyślij pocztę jako →
   Dodaj inny adres e-mail**: `kontakt@kapliczkamorasko.pl`.
2. Serwer SMTP `serwer2647289.hosting-home.pl`, port `465`, SSL, nazwa użytkownika `kontakt@kapliczkamorasko.pl`,
   hasło do skrzynki w home.pl.
3. Potwierdź adres linkiem lub kodem, który przyjdzie na `kontakt@`.
4. Dodaj właściwość `FROM_EMAIL`, uruchom `testSignup` (zatwierdź nowe uprawnienie do Gmaila), a potem wdróż nową
   wersję skryptu.
5. W DNS dodaj DMARC: TXT, host `_dmarc`, wartość `v=DMARC1; p=none; rua=mailto:kontakt@kapliczkamorasko.pl`.

Po zmianie hasła do skrzynki zaktualizuj je też w Gmailu, inaczej potwierdzenia przestaną wychodzić.

## 2. Zmienne środowiskowe na Vercelu

**Project → Settings → Environment Variables**:

| Zmienna | Wartość |
|---|---|
| `SIGNUP_WEBHOOK_URL` | adres aplikacji Apps Script (`…/exec`) |
| `SIGNUP_WEBHOOK_SECRET` | ten sam ciąg co `SECRET` w skrypcie |
| `SITE_MODE` | `zapowiedz` – publikuje tylko landing; usuń, gdy ruszy pełna strona |

Po zmianie zmiennych zrób ponowne wdrożenie (Redeploy). Lokalnie te same zmienne trafiają do `.env.local`
(wzór w `.env.example`). Bez `SIGNUP_WEBHOOK_URL` w trybie deweloperskim zgłoszenia tylko lądują w konsoli.

## 3. Dostęp dla proboszcza i koordynatorów

Udostępnij arkusz (**Udostępnij**) konkretnym osobom z rolą „Edytujący” albo „Przeglądający”. Nie włączaj
dostępu „Każdy, kto ma link”. Kolumny Budowa, Giełda talentów, Wieści i Pomoc finansowa mają wartość TAK,
więc łatwo filtrować (**Dane → Utwórz filtr**).

## 4. Ochrona danych

- Klauzula informacyjna jest pod `/prywatnosc`. Uzupełnij adres inspektora ochrony danych i daj ją do
  sprawdzenia parafii. Po każdej zmianie treści zgód lub klauzuli podbij `consentVersion` w `src/lib/signup.ts`;
  wersja zapisuje się przy każdym zgłoszeniu.
- Prośby o usunięcie danych obsługujecie, kasując wiersz w arkuszu.
- Dane należy usunąć po zakończeniu prac, najpóźniej 31 grudnia 2027 r. (tak mówi klauzula).
- Formularz odrzuca boty ukrytym polem i minimalnym czasem wypełnienia. Jeśli spam się pojawi, można dodać
  Cloudflare Turnstile.

## 5. Giełda talentów

Ten sam skrypt przyjmuje talenty i zapytania. Najpierw podłącz panel według `docs/panel/README.md`. Potem:

1. Sanity → API → Tokens → **Add API token**: nazwa „Skrypt Google”, rola **Editor**. Skopiuj token, pokazuje się tylko raz.
2. Apps Script → Właściwości skryptu: `SANITY_PROJECT_ID` = identyfikator projektu, `SANITY_TOKEN` = token.
   Tokenu nie dodawaj na Vercelu i nikomu nie wysyłaj: pozwala zmieniać treści w panelu.
3. Wklej nową zawartość `apps-script.gs`, uruchom `testTalent` i zatwierdź nowe uprawnienia (Dysk i połączenia z zewnętrzną
   usługą). Na `NOTIFY_EMAILS` przyjdzie mail z linkiem do szkicu „Test”. Usuń szkic w panelu i wiersz w zakładce „Talenty”.
4. **Wdróż → Zarządzaj wdrożeniami → edytuj → Wersja: nowa**.
5. W webhooku Sanity ustaw filtr `_type in ["milestone", "campaign", "talent"]` i projekcję `{_type, code, paused}`.

Skrypt tworzy zakładki „Talenty” i „Zapytania” oraz prywatny folder „Kapliczka – zdjęcia talentów” na Dysku. Folderu nie
udostępniaj linkiem. Zakładki „Talenty” nie zmieniaj ręcznie poza poprawą kontaktu do autora: po kodzie skrypt szuka adresata zapytań.

Każdy talent to 1 mail dla każdego koordynatora i 1 dla autora, a każde zapytanie to 1 dla autora i 1 dla każdego
koordynatora. Wszystko mieści się w limicie 100 odbiorców dziennie. Po jego wyczerpaniu zgłoszenia nadal zapisują się
w arkuszu i trafiają do dziennego podsumowania.

Prośba o usunięcie danych autora: skasuj talent w panelu, wiersz w „Talenty”, jego zapytania i zdjęcie z Dysku.

## Zmiana skryptu

Po edycji kodu w Apps Script: **Wdróż → Zarządzaj wdrożeniami → edytuj → Wersja: nowa**. Adres `/exec`
zostaje ten sam.
