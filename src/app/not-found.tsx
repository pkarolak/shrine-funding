import Link from "next/link";

import { RoseWindow } from "@/components/ornaments";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <RoseWindow className="size-28" />
      <h1 className="mt-8 text-3xl text-lapis-deep">Nie znaleźliśmy tej strony</h1>
      <p className="mt-3 text-lg text-muted-foreground">Być może wpis lub talent został już zakończony.</p>
      <Link href="/" className={cn(buttonVariants({ size: "xl" }), "mt-8 font-display uppercase")}>
        Wróć na stronę główną
      </Link>
    </section>
  );
}
