# Kapliczka Matki Bożej Gietrzwałdzkiej — Parafia Morasko

Pokazowa wersja (MVP) serwisu zbiórki na przydrożną kapliczkę z kopią obrazu Matki Bożej Gietrzwałdzkiej
przy parafii pw. Ścięcia św. Jana Chrzciciela w Poznaniu-Morasku, na 150-lecie objawień w Gietrzwałdzie
(1877–2027).

To wersja do zaprezentowania koncepcji: nie ma bazy danych ani CMS-a. Treści i kwoty są przykładowe
(`src/lib/data.ts`), a to, co użytkownik „doda” (talenty, logowanie), zapisuje się tylko w `localStorage`
przeglądarki. Specyfikację wersji docelowej opisuje
`docs/superpowers/specs/2026-12-14-kaplica-gietrzwaldzka-design.md` (zmiany z 14.12 na jej początku).

## Co jest w środku

| Ścieżka | Co pokazuje |
|---|---|
| `/` | Strona główna: obraz Matki Bożej, postęp zbiórki, historia „Od Gietrzwałdu do Moraska” (sekcja przypięta przy przewijaniu), czym będzie kapliczka i na co idą pieniądze, dwie drogi pomocy, talenty, postępy |
| `/gietrzwald` | Historia objawień w siedmiu datach (tekst roboczy do weryfikacji) |
| `/talenty`, `/talenty/[kod]` | Katalog talentów z filtrami i wyszukiwarką, karta talentu z formularzem kontaktu |
| `/talenty/dodaj` | Symulowane logowanie linkiem e-mail i zgłoszenie talentu do moderacji |
| `/wplac` | Wybór kwoty, dane do przelewu z kopiowaniem, kod QR (standard polskich banków), link do zrzutki, miejsce na BLIK |
| `/postepy` | Wpisy o postępach z etapami |
| `/panel` | Podgląd panelu administratora: moderacja talentów, newsletter, rozliczenie zbiórki |

Numer konta to prawdziwy rachunek parafii. Link do zrzutki w `src/lib/data.ts` nadal prowadzi na stronę główną zrzutka.pl.

Zdjęcia pochodzą z Wikimedia Commons (autorzy i licencje w stopce strony). Kapliczka na zdjęciach to kapliczka
MB Swarzewskiej w Wejherowie, pokazana poglądowo.

## Uruchomienie

Wymagany Node.js 22.12+.

```bash
npm install
npm run dev
```

Serwer startuje pod adresem http://127.0.0.1:4317.

Inne polecenia: `npm run build` (build produkcyjny), `npm run lint`.

## Technologia

Next.js 16 (App Router, TypeScript), Tailwind CSS 4, shadcn/ui (Base UI), lucide-react, qrcode.
Kroje: Inter Tight (nagłówki) i Inter (tekst) przez `next/font/google`, a złote frazy w nagłówkach (`script`) kursywą Antykwy Półtawskiego w cyfrowej wersji GUST (`src/fonts/antykwa-poltawskiego/`, licencja GUST Font License; plik OTF osadzony bez zmian). Cyfry i daty idą w Inter Tight (`figure`), bo kursywą Półtawskiego czytają się słabo. Kolory: kość słoniowa, królewski granat i antyczne złoto. Malowane sklepienie z gwiazdami (`stars`, `stars-light` w `globals.css`) nigdy nie leży bezpośrednio pod tekstem: w sekcjach na całą szerokość treść stoi w boxie `plaque` (pełne tło, podwójna złota ramka). Znak (kapliczka z sylwetką Matki Bożej Gietrzwałdzkiej) i logo są w `src/components/brand.tsx`, ryciny w `public/images/ryciny/`.
