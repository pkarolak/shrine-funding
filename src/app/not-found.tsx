import { Cta } from "@/components/cta";

export default function NotFound() {
  return (
    <section className="container-page flex flex-col items-start py-28 lg:py-40">
      <p className="eyebrow">Błąd 404</p>
      <h1 className="mt-6 font-medium text-[2.5rem] leading-[1.04] text-ink sm:text-[3.5rem]">
        Nie znaleźliśmy <span className="script text-[1.4em] leading-none text-clay">tej strony</span>
      </h1>
      <p className="mt-5 text-lg text-ink-soft">Być może wpis lub talent został już zakończony.</p>
      <Cta href="/" className="mt-10">
        Wróć na stronę główną
      </Cta>
    </section>
  );
}
