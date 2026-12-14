import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon, MapPinIcon, RepeatIcon, UserIcon } from "lucide-react";

import { OrnamentDivider } from "@/components/ornaments";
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
    <Suspense fallback={<div className="h-[60vh] animate-pulse stained-glass opacity-60" />}>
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

  return (
    <>
      <section className="stained-glass py-12 text-ivory">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link href="/talenty" className="inline-flex items-center gap-2 text-sm text-gold-light hover:underline">
            <ArrowLeftIcon className="size-4" /> Wszystkie talenty
          </Link>
          <div className="mt-6 flex items-start gap-5">
            <span className="hidden size-16 shrink-0 items-center justify-center rounded-full border border-gold-light/50 bg-lapis-deep text-gold-light sm:flex">
              <Icon className="size-8" />
            </span>
            <div>
              <p className="font-display text-xs tracking-[0.25em] text-gold-light uppercase">
                {talent.category} · {talent.code}
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl">{talent.title}</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_20rem]">
        <div className="space-y-4 text-lg text-ink/85">
          {talent.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="mt-6 grid gap-3 text-base sm:grid-cols-3">
            <li className="flex items-center gap-2"><UserIcon className="size-5 text-gold-deep" /> {talent.author}</li>
            <li className="flex items-center gap-2"><MapPinIcon className="size-5 text-gold-deep" /> {talent.area}</li>
            <li className="flex items-center gap-2">
              <RepeatIcon className="size-5 text-gold-deep" />
              {talent.form}
              {talent.spots ? ` (${talent.spots})` : ""}
            </li>
          </ul>
        </div>
        <aside className="h-fit rounded-b-lg border border-gold/40 bg-card p-6 pt-10 text-center arch-top-sm md:sticky md:top-24">
          <p className="text-sm tracking-wider text-muted-foreground uppercase">Sugerowana cegiełka</p>
          <p className="mt-1 font-display text-4xl text-brick">{formatPLN(talent.suggested)}</p>
          <p className="text-muted-foreground">{talent.unit}</p>
          <div className="mt-6">
            <TalentContact talent={talent} />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Ten talent przyniósł już <strong className="text-lapis-deep">{formatPLN(talent.raised)}</strong> na
            kaplicę.
          </p>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <OrnamentDivider className="mb-10" />
        <h2 className="mb-6 text-center text-2xl text-lapis-deep">Zobacz też</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((t) => (
            <TalentCard key={t.code} talent={t} />
          ))}
        </div>
      </section>
    </>
  );
}
