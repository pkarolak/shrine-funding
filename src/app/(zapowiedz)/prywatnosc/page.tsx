import type { Metadata } from "next";
import Link from "next/link";

import { consentVersion, controller } from "@/lib/signup";

export const metadata: Metadata = {
  title: "Ochrona danych osobowych",
  description: "Klauzula informacyjna dla osób zgłaszających się do pomocy przy budowie kapliczki na Morasku.",
  alternates: { canonical: "/prywatnosc" },
};

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Administrator danych",
    body: (
      <>
        Administratorem Twoich danych jest {controller.name}, {controller.address}. Kontakt: {" "}
        <a href={`mailto:${controller.email}`}>{controller.email}</a>, tel. {controller.phone}.
      </>
    ),
  },
  {
    title: "Inspektor ochrony danych",
    body: (
      <>
        W sprawach ochrony danych możesz kontaktować się z inspektorem ochrony danych Archidiecezji Poznańskiej:{" "}
        <mark>[adres e-mail inspektora do uzupełnienia]</mark>.
      </>
    ),
  },
  {
    title: "Jakie dane i po co",
    body: (
      <>
        Przetwarzamy imię, nazwisko, adres e-mail, numer telefonu (jeśli go podasz), treść wiadomości (jeśli ją
        napiszesz) oraz informacje o zadeklarowanej pomocy. Używamy ich wyłącznie, żeby zorganizować budowę kapliczki Matki Bożej Gietrzwałdzkiej przy cmentarzu
        parafialnym na Morasku: skontaktować się z Tobą w sprawie prac, przygotować giełdę talentów, przekazać dane do
        wpłaty, jeśli zadeklarujesz pomoc finansową, i, jeśli się na to zapiszesz, wysyłać wieści o postępach.
      </>
    ),
  },
  {
    title: "Podstawa prawna",
    body: (
      <>
        Dane przetwarzamy na podstawie Twojej zgody, zgodnie z Dekretem ogólnym Konferencji Episkopatu Polski w sprawie
        ochrony osób fizycznych w związku z przetwarzaniem danych osobowych w Kościele katolickim z 13 marca 2018 r.,
        stosowanym na mocy art. 91 RODO. Podanie danych jest dobrowolne, ale bez nich nie przyjmiemy zgłoszenia.
      </>
    ),
  },
  {
    title: "Kto ma dostęp do danych",
    body: (
      <>
        Dostęp mają ksiądz proboszcz i koordynatorzy budowy kapliczki wyznaczeni przez parafię. Zgłoszenia są zapisywane
        w arkuszu Google należącym do parafii, a strona działa na serwerach Vercel. Obie firmy przetwarzają dane wyłącznie
        na nasze polecenie, na podstawie umów powierzenia, a przekazanie danych poza Europejski Obszar Gospodarczy
        odbywa się na podstawie standardowych klauzul umownych Komisji Europejskiej. Nie sprzedajemy ani nie udostępniamy
        danych innym podmiotom.
      </>
    ),
  },
  {
    title: "Jak długo",
    body: (
      <>
        Dane przechowujemy do zakończenia prac przy kapliczce, nie dłużej niż do 31 grudnia 2027 r., albo do wycofania
        zgody. Adres zapisany na wieści o postępach przechowujemy do czasu wypisania się.
      </>
    ),
  },
  {
    title: "Twoje prawa",
    body: (
      <>
        Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia
        oraz prawo do wycofania zgody w dowolnym momencie, bez wpływu na zgodność z prawem wcześniejszego przetwarzania.
        Wystarczy napisać na <a href={`mailto:${controller.email}`}>{controller.email}</a>. Przysługuje Ci też prawo
        wniesienia skargi do Kościelnego Inspektora Ochrony Danych (Skwer kard. Stefana Wyszyńskiego 6, 01-015 Warszawa,{" "}
        <a href="mailto:kiod@episkopat.pl">kiod@episkopat.pl</a>).
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">Ochrona danych osobowych</p>
      <h1 className="mt-5 text-[2.5rem] leading-[1.05] font-normal text-ink sm:text-[3.25rem]">
        Klauzula <span className="script script-inline text-clay">informacyjna</span>
      </h1>
      <p className="mt-6 text-lg text-ink-soft">
        Dotyczy osób, które przez formularz na tej stronie zgłaszają chęć pomocy przy budowie kapliczki, dołączenia do
        giełdy talentów albo otrzymywania wieści o postępach.
      </p>
      <div className="mt-12 space-y-10 [&_a]:text-clay [&_a]:underline [&_a]:underline-offset-2 [&_mark]:bg-gilt-light/50 [&_mark]:px-1">
        {sections.map((s) => (
          <section key={s.title} className="border-t border-line pt-6">
            <h2 className="text-xl font-medium text-ink">{s.title}</h2>
            <p className="mt-3 text-ink-soft">{s.body}</p>
          </section>
        ))}
      </div>
      <p className="mt-12 text-sm text-muted-ink">
        Wersja {consentVersion}.{" "}
        <Link href="/dolacz#zgloszenie" className="text-clay underline underline-offset-2">
          Wróć do formularza
        </Link>
      </p>
    </article>
  );
}
