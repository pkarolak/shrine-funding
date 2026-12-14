import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon } from "lucide-react";

import { categoryIcons, TalentCard } from "@/components/talent-card";
import { TalentContact } from "@/components/talent-contact";
import { formatPLN, talents } from "@/lib/data";

export function generateStaticParams() {
  return talents.map((t) => ({ kod: t.code }));
}

export async function generateMetadata({ params }: PageProps<"/talenty/[kod]">): Promise<Metadata> {
  const { kod } = await params;
  const talent = talents.find((t) => t.code === kod);
  return { title: talent?.title ?? "Talent" };
}

export default function TalentPage({ params }: PageProps<"/talenty/[kod]">) {
  return (
    <Suspense fallback={<div className="h-[60vh] animate-pulse bg-surface/60" />}>
      <TalentDetails params={params} />
    </Suspense>
  );
}

async function TalentDetails({ params }: { params: Promise<{ kod: string }> }) {
  const { kod } = await params;
  const talent = talents.find((t) => t.code === kod);
  if (!talent) notFound();
  const Icon = categoryIcons[talent.category];
  const related = talents.filter((t) => t.code !== talent.code && t.category === talent.category).slice(0, 3);
  const others = related.length ? related : talents.filter((t) => t.code !== talent.code).slice(0, 3);
  const facts = [
    { label: "Autor", value: talent.author },
    { label: "Gdzie", value: talent.area },
    { label: "Forma", value: `${talent.form}${talent.spots ? ` (${talent.spots} miejsc)` : ""}` },
  ];

  return (
    <>
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="container-page">
          <Link href="/talenty" className="group inline-flex items-center gap-2 text-[0.9375rem] text-muted-ink hover:text-ink">
            <ArrowLeftIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span className="link-draw pb-0.5">Wszystkie talenty</span>
          </Link>
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-0">
            <div className="animate-enter lg:col-span-7">
              <p className="eyebrow inline-flex items-center gap-2">
                <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                {talent.category} · {talent.code}
              </p>
              <h1 className="mt-6 font-display text-[2.5rem] leading-[1.04] tracking-[-0.02em] text-ink sm:text-[3.5rem]">
                {talent.title}
              </h1>
              <div className="mt-8 max-w-2xl space-y-4 text-lg text-ink-soft">
                {talent.description.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <dl className="mt-10 grid max-w-2xl sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.label} className="border-t border-line py-4 sm:pr-6">
                    <dt className="text-[0.8125rem] text-muted-ink">{f.label}</dt>
                    <dd className="mt-1 text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <aside className="h-fit rounded-xl border border-line bg-card p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9">
              <p className="text-[0.8125rem] text-muted-ink">Sugerowany datek</p>
              <p className="mt-2 font-display text-[3rem] leading-none text-ink">{formatPLN(talent.suggested)}</p>
              <p className="mt-2 text-muted-ink">{talent.unit}</p>
              <div className="mt-8">
                <TalentContact talent={talent} />
              </div>
              <p className="mt-5 border-t border-line pt-4 text-sm text-muted-ink">
                Ten talent przyniósł już <strong className="font-medium text-ink">{formatPLN(talent.raised)}</strong> na
                kapliczkę.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page">
          <h2 className="font-display text-[2.25rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.75rem]">
            Zobacz też
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((t) => (
              <TalentCard key={t.code} talent={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
