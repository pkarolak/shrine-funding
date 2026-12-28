# Panel parafii i historia kapliczki — plan

**Goal:** panel Sanity pod `/studio` i strony kamieni milowych, które startują puste.

**Spec:** `docs/superpowers/specs/2026-12-28-panel-i-historia-kapliczki-design.md`

**Architecture:** Studio osadzone w aplikacji Next. Strony czytają treści tylko przez `src/lib/content.ts`
(`"use cache"` + tagi), a podpisany webhook Sanity odświeża tagi. Czysta logika (kolejność, daty, procent) jest
w `src/lib/milestone.ts` i ma testy bez sieci.

**Gałąź:** `panel-i-historia` (podgląd na Vercelu), do `main` dopiero po akceptacji.

## Ograniczenia

- `SITE_MODE=zapowiedz`: publicznie nadal tylko landing, a dodatkowo `/studio` i `/api/sanity/revalidate`.
- Bez `NEXT_PUBLIC_SANITY_PROJECT_ID` wszystko się buduje i zwraca puste dane.
- `cacheComponents`: `generateStaticParams` nie może zwrócić pustej listy.
- Teksty po polsku, zero danych przykładowych, bez `npx prettier`.

## Zadania

- [ ] **1. Logika kamieni** — `src/lib/milestone.ts` z testami:
  `timeline(ms)` (włączona oś, od najstarszego), `published(ms)` (zrobione, od najnowszego),
  `milestoneDate({ date, approximate })`, `progress({ goal, raised })` → `{ percent, missing }`.
- [ ] **2. Schemat i Studio** — `src/sanity/env.ts`, `src/sanity/schema/{milestone,campaign}.ts`, `src/sanity/config.ts`,
  `src/app/studio/[[...tool]]/{page,studio}.tsx`; test walidacji zależnej od statusu.
- [ ] **3. Odczyt treści** — `src/sanity/client.ts`, `src/lib/content.ts`:
  `getMilestones()`, `getPosts()`, `getPost(slug)`, `getCampaign()`; bez projektu puste wyniki (test).
- [ ] **4. Webhook i routing** — `src/app/api/sanity/revalidate/route.ts` (401 bez podpisu, test z prawdziwym HMAC),
  `src/proxy.ts` przepuszcza panel i webhook (test).
- [ ] **5. Strony** — oś, karty, strona wpisu z treścią i galerią, pasek zbiórki, koszty, puste stany, sitemap z wpisami.
- [ ] **6. Porządki** — usunięcie danych i ekranów pokazowych według specyfikacji.
- [ ] **7. Weryfikacja** — testy, typy, lint; build pusty i z wpisem (podstawione API), w obu trybach; zrzuty ekranu
  na komputerze i telefonie; przegląd całej gałęzi.
- [ ] **8. Uruchomienie z użytkownikiem** — projekt Sanity, adresy CORS, webhook, zmienne na Vercelu
  (instrukcja: `docs/panel/README.md`).
