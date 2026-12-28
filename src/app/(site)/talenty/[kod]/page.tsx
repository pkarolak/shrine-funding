import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon, MapPinIcon, RepeatIcon } from "lucide-react";

import { CategoryBadge, initials, TalentCard } from "@/components/talent-card";
import { TalentContact } from "@/components/talent-contact";
import { CmsPhoto } from "@/components/post-content";
import { getTalent, getTalents } from "@/lib/content";
import { formatPLN } from "@/lib/data";
import { repeatLabels } from "@/lib/talent";

/* Cache Components rejects an empty list; the placeholder ends in notFound() */
export async function generateStaticParams() {
  const talents = await getTalents();
  return talents.length > 0 ? talents.map((t) => ({ kod: t.code })) : [{ kod: "brak-talentow" }];
}

export async function generateMetadata({ params }: PageProps<"/talenty/[kod]">): Promise<Metadata> {
  const { kod } = await params;
  const talent = await getTalent(kod);
  return { title: talent?.title ?? "Talent", description: talent?.description.replace(/\s+/g, " ").slice(0, 155) };
}

export default function TalentPage({ params }: PageProps<"/talenty/[kod]">) {
  return (
    <Suspense fallback={<div className="h-[60vh] animate-pulse bg-sand/60" />}>
      <TalentDetails params={params} />
    </Suspense>
  );
}

async function TalentDetails({ params }: { params: Promise<{ kod: string }> }) {
  const { kod } = await params;
  const [talent, talents] = await Promise.all([getTalent(kod), getTalents()]);
  if (!talent) notFound();
  const related = talents.filter((t) => t.code !== talent.code && t.category === talent.category).slice(0, 3);
  const others = related.length ? related : talents.filter((t) => t.code !== talent.code).slice(0, 3);
  const facts = [
    { icon: MapPinIcon, label: "Gdzie", value: talent.area },
    { icon: RepeatIcon, label: "Jak często", value: repeatLabels[talent.repeat] },
  ];

  return (
    <>
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="container-page">
          <Link
            href="/talenty"
            className="group inline-flex h-9 items-center gap-2 rounded-full bg-ink/[0.04] pr-4 pl-3 text-[0.875rem] font-medium text-ink-soft transition-colors hover:bg-ink/[0.08] hover:text-ink"
          >
            <ArrowLeftIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            Wszystkie talenty
          </Link>
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-0">
            <div className="animate-enter lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryBadge category={talent.category} />
                <span className="rounded-full bg-ink/[0.04] px-3 py-1 text-[0.8125rem] font-medium text-muted-ink tabular-nums">
                  Kod {talent.code}
                </span>
              </div>
              <h1 className="mt-6 font-normal text-[2.5rem] leading-[1.04] text-ink sm:text-[3.5rem]">
                {talent.title}
              </h1>
              {talent.photo && <CmsPhoto photo={talent.photo} sizes="(min-width: 1024px) 42rem, 92vw" preload className="mt-8 h-auto w-full max-w-2xl bg-sand" />}
              <p className="mt-8 max-w-2xl text-lg whitespace-pre-line text-ink-soft">{talent.description}</p>
              <dl className="mt-10 grid max-w-xl gap-3 sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label} className="rounded-2xl bg-card p-4 ring-1 ring-line/70">
                    <dt className="flex items-center gap-1.5 text-[0.8125rem] text-muted-ink">
                      <f.icon className="size-3.5" aria-hidden="true" />
                      {f.label}
                    </dt>
                    <dd className="mt-1 font-medium text-ink first-letter:uppercase">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <aside className="h-fit rounded-3xl bg-card p-6 shadow-[0_24px_60px_-30px_rgb(26_32_54/0.35)] ring-1 ring-line/70 sm:p-8 lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-royal text-[0.875rem] font-semibold text-paper">
                  {initials(talent.author)}
                </span>
                <span className="leading-tight">
                  <span className="block font-semibold text-ink">{talent.author}</span>
                  <span className="block text-[0.875rem] text-muted-ink">{talent.area}</span>
                </span>
              </div>
              <p className="mt-6 border-t border-line/70 pt-6 text-[0.8125rem] text-muted-ink">Sugerowany datek</p>
              <p className="mt-1 font-heading text-[3rem] leading-none font-semibold tracking-[-0.04em] text-ink tabular-nums">
                {formatPLN(talent.suggested)}
              </p>
              <p className="mt-2 text-muted-ink">{talent.unit}</p>
              <div className="mt-8">
                <TalentContact talent={{ code: talent.code, title: talent.title, author: talent.author, suggested: talent.suggested }} />
              </div>
              {talent.raised > 0 && (
                <p className="mt-5 rounded-2xl bg-ink/[0.04] px-4 py-3 text-sm text-muted-ink">
                  Ten talent przyniósł już <strong className="font-medium text-ink">{formatPLN(talent.raised)}</strong> na
                  kapliczkę.
                </p>
              )}
            </aside>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line/70 py-20 lg:py-24">
          <div className="container-page">
            <h2 className="font-normal text-[2rem] leading-tight text-ink sm:text-[2.5rem]">
              Zobacz też
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((t) => (
                <TalentCard key={t.code} talent={t} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
