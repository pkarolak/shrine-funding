import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CarIcon,
  ChefHatIcon,
  FlowerIcon,
  HammerIcon,
  MusicIcon,
  ScissorsIcon,
  type LucideIcon,
} from "lucide-react";

import { formatPLN, type Talent, type TalentCategory } from "@/lib/data";

export const categoryIcons: Record<TalentCategory, LucideIcon> = {
  Ogród: FlowerIcon,
  Nauka: BookOpenIcon,
  Rękodzieło: ScissorsIcon,
  "Pomoc w domu": HammerIcon,
  Muzyka: MusicIcon,
  Kuchnia: ChefHatIcon,
  Transport: CarIcon,
};

export function TalentCard({ talent }: { talent: Talent }) {
  const Icon = categoryIcons[talent.category];
  return (
    <Link
      href={`/talenty/${talent.code}`}
      className="group flex h-full flex-col rounded-xl border border-line bg-card p-6 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-sm text-muted-ink">
          <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
          {talent.category}
        </span>
        <span className="text-xs tracking-[0.06em] text-muted-ink tabular-nums">{talent.code}</span>
      </div>
      <h3 className="mt-5 font-display text-[1.625rem] leading-[1.12] tracking-[-0.01em] text-ink">{talent.title}</h3>
      <p className="mt-3 line-clamp-3 text-[0.9375rem] text-muted-ink">{talent.summary}</p>
      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <p className="text-sm text-muted-ink">
          <span className="block text-[1.0625rem] font-medium text-ink">{formatPLN(talent.suggested)}</span>
          {talent.unit}
        </p>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-harbour group-hover:bg-harbour group-hover:text-white">
          <ArrowRightIcon className="size-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
