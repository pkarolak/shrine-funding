# Giełda talentów — plan

**Goal:** zgłoszenie talentu bez konta, moderacja w Sanity, zapytania do autora i koordynatora.

**Spec:** `docs/superpowers/specs/2026-12-28-gielda-talentow-design.md`

**Architecture:** akcje serwerowe sprawdzają formularze i przekazują je przez `src/lib/sheet.ts` do skryptu Google.
Skrypt zapisuje arkusz i zdjęcie na Dysku, tworzy szkic w Sanity i wysyła maile. Strony czytają opublikowane talenty
przez `src/lib/content.ts`, a webhook Sanity odświeża je i zgłasza skryptowi publikację.

**Gałąź:** `gielda-talentow`, do `main` dopiero po zgodzie użytkownika.

## Ograniczenia

- Obecny formularz i skrypt działają bez zmian: zgłoszenie bez `kind` to zapis z landingu.
- E-mail, telefon i nazwisko autora nie trafiają do Sanity ani na stronę.
- Talenty powstają tylko z formularza, bo bez wiersza w arkuszu nie ma kontaktu do autora. W panelu nie da się ich dodać.
- `cacheComponents`: `generateStaticParams` nie może zwrócić pustej listy. Bez `npx prettier`.

## Zadania

- [ ] **1. Skrypt Google** — `docs/zgloszenia/apps-script.gs`: `talent`, `inquiry`, `published`, wspólny szablon maila,
  podsumowanie z talentami i zapytaniami, ponawianie nieudanych szkiców. Testy z atrapami: `docs/zgloszenia/apps-script.test.ts`.
- [ ] **2. Logika** — `src/lib/form.ts` (czyszczenie pól), `src/lib/sheet.ts` (`sendToSheet`, `isBot`),
  `src/lib/talent.ts` (`parseTalent`, `parseInquiry`, `readPhoto`), z testami; `dolacz/actions.ts` korzysta z `sheet.ts`.
- [ ] **3. Panel i treści** — `src/sanity/schema/talent.ts`, menu „Talenty”, `getTalents()`, `getTalent(kod)`,
  webhook dla `talent` (`published` do skryptu; błąd skryptu daje 502, więc Sanity ponowi próbę).
- [ ] **4. Formularze** — `/talenty/dodaj`, zmniejszanie zdjęcia w przeglądarce, „Chcę skorzystać”, wspólne pola formularzy.
- [ ] **5. Strony** — katalog, karuzela, strona talentu, `/wplac?kod=`, sitemap, `/dolacz` po starcie pełnej strony.
- [ ] **6. Weryfikacja** — testy, typy, lint, build w obu trybach, pełna droga na atrapach skryptu i Sanity, zrzuty ekranu
  na telefonie i komputerze, instrukcje w `docs/`, przegląd całej gałęzi.
