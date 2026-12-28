import Link from "next/link";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  ChefHatIcon,
  FlowerIcon,
  HandHelpingIcon,
  PartyPopperIcon,
  ScissorsIcon,
  SparklesIcon,
  type LucideIcon,
} from "lucide-react";

import { formatPLN } from "@/lib/data";
import type { Talent, TalentCategory } from "@/lib/talent";
import { cn } from "@/lib/utils";

export const categoryIcons: Record<TalentCategory, LucideIcon> = {
  "Dom i ogród": FlowerIcon,
  Kuchnia: ChefHatIcon,
  "Nauka i komputer": BookOpenIcon,
  Rękodzieło: ScissorsIcon,
  Uroczystości: PartyPopperIcon,
  "Pomoc na co dzień": HandHelpingIcon,
  Inne: SparklesIcon,
};

export const categoryTints: Record<TalentCategory, string> = {
  "Dom i ogród": "bg-[#e3e9d8] text-[#465a2f]",
  Kuchnia: "bg-[#f4e2cc] text-[#86511f]",
  "Nauka i komputer": "bg-[#dfe4f0] text-[#1f3468]",
  Rękodzieło: "bg-[#f1e0da] text-[#87463a]",
  Uroczystości: "bg-[#e5e0ee] text-[#4d3d77]",
  "Pomoc na co dzień": "bg-[#efe4cd] text-[#765521]",
  Inne: "bg-[#dfe5e7] text-[#3a4b55]",
};

export function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .replace(/[^\p{L}]/gu, "")
    .slice(0, 2)
    .toUpperCase();
}

export function CategoryBadge({ category, className }: { category: TalentCategory; className?: string }) {
  const Icon = categoryIcons[category];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8125rem] font-medium", categoryTints[category], className)}>
      <Icon className="size-3.5" strokeWidth={2} aria-hidden="true" />
      {category}
    </span>
  );
}

export function TalentCard({ talent }: { talent: Talent }) {
  const Icon = categoryIcons[talent.category];
  return (
    <Link
      href={`/talenty/${talent.code}`}
      className="group flex h-full min-w-0 flex-col rounded-3xl bg-card p-6 ring-1 ring-line/70 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(26_32_54/0.35)] focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
    >
      <div className="flex items-start justify-between gap-3">
        <span className={cn("flex size-12 items-center justify-center rounded-2xl", categoryTints[talent.category])}>
          <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="flex size-9 items-center justify-center rounded-full bg-ink/[0.05] text-ink transition-colors duration-300 group-hover:bg-royal group-hover:text-paper">
          <ArrowUpRightIcon className="size-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-6 text-[0.8125rem] font-medium text-muted-ink">{talent.category}</p>
      <h3 className="mt-1 text-[1.375rem] leading-[1.15] font-semibold text-ink">{talent.title}</h3>
      <p className="mt-3 line-clamp-2 text-[0.9375rem] leading-relaxed text-ink-soft">{talent.description}</p>
      <div className="mt-auto pt-6">
        <div className="flex items-center justify-between gap-4 border-t border-line/70 pt-5">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-royal text-[0.6875rem] font-semibold text-paper">
            {initials(talent.author)}
          </span>
          <span className="min-w-0 text-[0.8125rem] leading-tight">
            <span className="block truncate font-medium text-ink">{talent.author}</span>
            <span className="block truncate text-muted-ink">{talent.area}</span>
          </span>
        </span>
        <span className="shrink-0 text-right leading-tight">
          <span className="block text-[1.0625rem] font-semibold text-ink tabular-nums">{formatPLN(talent.suggested)}</span>
          <span className="block max-w-[9rem] truncate text-[0.75rem] text-muted-ink">{talent.unit}</span>
        </span>
        </div>
      </div>
    </Link>
  );
}
