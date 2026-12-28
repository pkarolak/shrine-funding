# Kapliczka Matki Bożej Gietrzwałdzkiej — Parafia Morasko

Strona zbiórki na przydrożną kapliczkę z figurą Matki Bożej Gietrzwałdzkiej Królowej Polski
przy parafii pw. Ścięcia św. Jana Chrzciciela w Poznaniu-Morasku, na 150-lecie objawień w Gietrzwałdzie
(1877–2027).

Do startu pełnej strony publicznie widać tylko landing z zapisami (`SITE_MODE=zapowiedz`).

- [Panel parafii, podgląd z hasłem i start strony](docs/panel/README.md)
- [Zgłoszenia z formularza i potwierdzenia mailowe](docs/zgloszenia/README.md)

## Co jest w środku

| Ścieżka | Co pokazuje |
|---|---|
| `/` | Landing z zapisami albo, po starcie i w podglądzie, strona główna |
| `/pomoc`, `/dolacz` | Formularz zapisów (`/pomoc` jest w kodzie QR na ulotce) |
| `/gietrzwald` | Historia objawień w siedmiu datach (tekst roboczy do weryfikacji) |
| `/postepy`, `/postepy/[slug]` | Kamienie milowe budowy z panelu |
| `/talenty`, `/talenty/[kod]` | Giełda talentów i karta talentu z zapytaniem do autora |
| `/talenty/dodaj` | Zgłoszenie talentu; publikuje moderator w panelu |
| `/wplac` | Wybór kwoty, dane do przelewu i kod QR (standard polskich banków) |
| `/podglad` | Wejście do pełnej strony przed startem, na hasło |
| `/studio` | Panel parafii (Sanity) |

Zdjęcia pochodzą z Wikimedia Commons (autorzy i licencje w stopce strony).

## Uruchomienie

Wymagany Node.js 22.12+.

```bash
npm install
npm run dev
```

Serwer startuje pod adresem http://127.0.0.1:4317.

Inne polecenia: `npm run build` (build produkcyjny), `npm test`, `npm run lint`. Zmienne środowiskowe opisuje `.env.example`.

## Technologia

Next.js 16 (App Router, TypeScript), Sanity, Tailwind CSS 4, shadcn/ui (Base UI), lucide-react, qrcode.
Kroje: Inter Tight (nagłówki) i Inter (tekst) przez `next/font/google`, a złote frazy w nagłówkach (`script`) kursywą Antykwy Półtawskiego w cyfrowej wersji GUST (`src/fonts/antykwa-poltawskiego/`, licencja GUST Font License; plik OTF osadzony bez zmian). Cyfry i daty idą w Inter Tight (`figure`), bo kursywą Półtawskiego czytają się słabo. Kolory: kość słoniowa, królewski granat i antyczne złoto. Malowane sklepienie z gwiazdami (`stars`, `stars-light` w `globals.css`) nigdy nie leży bezpośrednio pod tekstem: w sekcjach na całą szerokość treść stoi w boxie `plaque` (pełne tło, podwójna złota ramka). Znak (kapliczka z sylwetką Matki Bożej Gietrzwałdzkiej) i logo są w `src/components/brand.tsx`, ryciny w `public/images/ryciny/`.
