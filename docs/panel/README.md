# Panel parafii (Sanity) i podgląd strony

Panel działa pod adresem `https://kapliczkamorasko.pl/studio`. Dodaje się w nim kamienie milowe budowy i stan zbiórki,
a także zatwierdza talenty.
Dopóki Sanity nie jest podłączone, strona działa i pokazuje puste stany.

## 1. Podgląd pełnej strony przed startem

Publicznie widać tylko landing (`SITE_MODE=zapowiedz`). Pełną stronę otwiera hasło:

1. Vercel → Settings → Environment Variables: `PREVIEW_PASSWORD`, środowisko Production, typ Secret.
   Hasło ma być długie, np. cztery przypadkowe słowa. Nie używaj hasła z innych kont.
2. Deployments → ostatni deployment → Redeploy.
3. Wejdź na `https://kapliczkamorasko.pl/podglad` i wpisz hasło. Podgląd działa w tej przeglądarce przez 30 dni.

„Wyjdź” na górnym pasku wraca do landingu. Zmiana hasła (i Redeploy) wylogowuje wszystkich. Bez `PREVIEW_PASSWORD`
podgląd jest wyłączony. Dane na stronie są prawdziwe: numer konta należy do parafii, a formularz zapisu trafia do arkusza.

## 2. Podłączenie Sanity (raz)

1. Załóż konto na [sanity.io](https://www.sanity.io) adresem `kapliczkamorasko@gmail.com` i utwórz projekt „Kapliczka”
   z datasetem `production` (publicznym). Skopiuj **Project ID**.
2. W projekcie: API → CORS origins → dodaj `https://kapliczkamorasko.pl` z zaznaczonym **Allow credentials**.
   Do pracy lokalnej dodaj tak samo `http://localhost:4317`.
3. API → Webhooks → Create webhook:
   - URL: `https://kapliczkamorasko.pl/api/sanity/revalidate`
   - Dataset: `production`
   - Trigger on: Create, Update, Delete
   - Filter: `_type in ["milestone", "campaign", "talent"]`
   - Projection: `{_type, code, paused}`
   - HTTP method: POST
   - Drafts i versions: wyłączone
   - Secret: długi losowy ciąg
4. Vercel → Environment Variables (Production), potem Redeploy:

| Nazwa | Wartość | Typ |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Project ID | Config |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` | Config |
| `SANITY_REVALIDATE_SECRET` | ten sam ciąg co w webhooku | Secret |

5. Zaloguj się na `/studio`, opublikuj próbny kamień milowy i sprawdź `/postepy`. Zmiana powinna być widoczna
   po kilku sekundach. Jeśli nie, zajrzyj do historii prób webhooka w Sanity: 401 oznacza różne sekrety.
   Bez webhooka strona odświeża treści mniej więcej co godzinę.

W bezpłatnym planie każda zaproszona osoba jest administratorem albo tylko czyta, dlatego zapraszaj tylko redaktorów.
Dataset jest publiczny: opublikowane treści może odczytać każdy, szkiców nie. **Nie wpisuj do panelu danych kontaktowych.**

## 3. Dodawanie kamienia milowego

Treści → Kamienie milowe → nowy dokument.

- **Planowany**: wystarczy tytuł, adres („Generuj”) i data. Pojawi się na osi etapów, bez własnej strony.
- **Zrobiony**: dodaj też zdjęcie główne, zapowiedź i treść. Wpis dostanie stronę i miejsce na liście.
- Gdy etap się zakończy, otwórz ten sam dokument i zmień status, zamiast tworzyć drugi.
- **Data przybliżona** pokazuje sam miesiąc. **Pokaż na osi etapów** wyłącz przy zwykłych wieściach.

Sprawdzony układ treści: co zrobiliśmy, kto pomógł, co dalej. Zanim opublikujesz zdjęcie lub nazwisko, zapytaj o zgodę.

Stan zbiórki zmienia się w Treści → Zbiórka: cel, zebrana kwota, dzień i lista kosztów.

## 4. Zatwierdzanie talentów

Talenty przychodzą z formularza `/talenty/dodaj`. Podłączenie opisuje [instrukcja skryptu](../zgloszenia/README.md#5-giełda-talentów).

1. Po zgłoszeniu przychodzi mail z treścią, kontaktem do autora, zdjęciem w załączniku i przyciskiem „Otwórz szkic w panelu”.
2. Popraw tekst i kategorię, zwłaszcza gdy autor wybrał „Inne”. Usuń z opisu telefon, adres i nazwisko, jeśli je wpisał.
3. Obejrzyj zdjęcie i wgraj je do szkicu z krótkim opisem. **Plik w panelu jest publiczny od razu**, także przed
   publikacją, więc nie wgrywaj zdjęć, których nie chcesz pokazać.
4. „Publikuj”. Oferta pojawia się na stronie, a autor dostaje jednego maila z linkiem.

- **Odrzucenie:** usuń szkic i odpowiedz na maila o zgłoszeniu. Odpowiedź trafi do autora.
- **Przerwa:** włącz „Wstrzymaj ofertę” i opublikuj. Oferta zniknie ze strony, ale zostanie w panelu.
- **Wpłaty:** gdy na koncie pojawi się przelew z kodem `TAL-…` w tytule, dodaj kwotę w polu „Zebrano dzięki talentowi”.
- **Osoba bez internetu:** wypełnij za nią formularz na stronie, za jej zgodą. W panelu nie da się dodać talentu,
  bo bez formularza nie ma dokąd wysłać zapytań.

## 5. Start pełnej strony

Vercel → Environment Variables → usuń `SITE_MODE` → Redeploy. Pasek podglądu zniknie. Powrót do landingu:
dodaj `SITE_MODE=zapowiedz` i zrób Redeploy.
