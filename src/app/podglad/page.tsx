import type { Metadata } from "next";
import { Suspense } from "react";

import { Mark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = { title: "Podgląd strony", robots: { index: false } };

export default function PreviewPage({ searchParams }: PageProps<"/podglad">) {
  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-16">
      <form action="/api/podglad" method="post" className="w-full max-w-sm">
        <Mark className="mx-auto w-20" />
        <h1 className="mt-6 text-center text-[2rem] leading-tight font-normal text-ink">Podgląd strony</h1>
        <p className="mt-3 text-center text-ink-soft">Pełna strona nie jest jeszcze publiczna. Wpisz hasło, aby ją zobaczyć.</p>
        <Label htmlFor="haslo" className="mt-8 text-[0.9375rem]">
          Hasło
        </Label>
        <Input id="haslo" name="haslo" type="password" required autoComplete="current-password" className="mt-2 h-12 rounded-sm bg-card px-4 text-base" />
        <Suspense>
          <WrongPassword searchParams={searchParams} />
        </Suspense>
        <Button type="submit" size="xl" className="mt-6 w-full">
          Pokaż stronę
        </Button>
      </form>
    </main>
  );
}

async function WrongPassword({ searchParams }: Pick<PageProps<"/podglad">, "searchParams">) {
  const { blad } = await searchParams;
  return blad ? (
    <p role="alert" className="mt-3 text-[0.9375rem] text-destructive">
      Hasło jest nieprawidłowe. Spróbuj jeszcze raz.
    </p>
  ) : null;
}
