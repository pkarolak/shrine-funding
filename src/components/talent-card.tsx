import Link from "next/link";
import {
  BookOpenIcon,
  CarIcon,
  ChefHatIcon,
  FlowerIcon,
  HammerIcon,
  MapPinIcon,
  MusicIcon,
  ScissorsIcon,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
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
      className="group relative flex h-full flex-col overflow-hidden rounded-b-lg border border-gold/30 bg-card arch-top-sm shadow-[0_10px_30px_-18px_rgb(15_30_61/0.45)] transition-all hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_40px_-18px_rgb(15_30_61/0.55)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div className="flex items-center justify-center bg-lapis pt-8 pb-5 tracery-bg-light arch-top-sm">
        <span className="flex size-14 items-center justify-center rounded-full border border-gold-light/50 bg-lapis-deep text-gold-light">
          <Icon className="size-7" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Badge variant="outline" className="border-gold/50 text-gold-deep">
            {talent.category}
          </Badge>
          <span className="font-display text-xs tracking-wider text-muted-foreground">{talent.code}</span>
        </div>
        <h3 className="font-display text-lg leading-snug text-lapis-deep group-hover:text-lapis">{talent.title}</h3>
        <p className="mt-2 line-clamp-3 text-[0.95rem] text-muted-foreground">{talent.summary}</p>
        <div className="mt-auto pt-4">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPinIcon className="size-4 text-gold-deep" />
            {talent.area} · {talent.author}
          </p>
          <p className="mt-2 border-t border-gold/20 pt-3">
            <span className="font-display text-xl text-brick">{formatPLN(talent.suggested)}</span>
            <span className="ml-1.5 text-sm text-muted-foreground">{talent.unit}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
