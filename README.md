# Kaplica Matki Bożej Gietrzwałdzkiej — Parafia Morasko

Pokazowa wersja (MVP) serwisu zbiórki na budowę kaplicy Matki Bożej Gietrzwałdzkiej przy parafii
pw. Ścięcia św. Jana Chrzciciela w Poznaniu-Morasku, na 150-lecie objawień w Gietrzwałdzie (1877–2027).

To wersja do zaprezentowania koncepcji: nie ma bazy danych ani CMS-a. Treści i kwoty są przykładowe
(`src/lib/data.ts`), a to, co użytkownik „doda” (cegiełki, talenty, logowanie), zapisuje się tylko
w `localStorage` przeglądarki. Pełną specyfikację wersji docelowej opisuje
`docs/superpowers/specs/2026-12-14-kaplica-gietrzwaldzka-design.md`.

## Co jest w środku

| Ścieżka | Co pokazuje |
|---|---|
| `/` | Strona główna: hasło kampanii, kaplica „rosnąca” wraz ze zbiórką, licznik do jubileuszu, pasek postępu, trzy sposoby pomocy, talenty, kamienie milowe, wpisy |
| `/gietrzwald` | Historia objawień jako oś czasu (tekst roboczy do weryfikacji) |
| `/cegielki` | Wirtualny mur cegiełek z podpisami i intencjami + formularz dodania cegiełki |
| `/talenty`, `/talenty/[kod]` | Katalog talentów z filtrami i wyszukiwarką, karta talentu z formularzem kontaktu |
| `/talenty/dodaj` | Symulowane logowanie linkiem e-mail i zgłoszenie talentu do moderacji |
| `/wplac` | Wybór kwoty, dane do przelewu z kopiowaniem, kod QR (standard polskich banków), link do zrzutki, miejsce na BLIK |
| `/postepy` | Kronika budowy (blog) z kamieniami milowymi |
| `/panel` | Podgląd panelu administratora: moderacja talentów, potwierdzanie wpłat, newsletter |

Numer konta i link do zrzutki są fikcyjne — do podmiany w `src/lib/data.ts`.

## Uruchomienie

Wymagany Node.js 20+.

```bash
npm install
npm run dev
```

Serwer startuje pod adresem http://127.0.0.1:4317.

Inne polecenia: `npm run build` (build produkcyjny), `npm run lint`.

## Technologia

Next.js 16 (App Router, TypeScript), Tailwind CSS 4, shadcn/ui (Base UI), lucide-react, qrcode.
Kroje: Cinzel, EB Garamond, Cormorant Garamond (Google Fonts przez `next/font`).
