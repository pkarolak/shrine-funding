import Link from "next/link";

import { RoseWindow } from "@/components/ornaments";
import { formatDate, type Post } from "@/lib/data";
import { cn } from "@/lib/utils";

const toneClass: Record<Post["tone"], string> = {
  lapis: "stained-glass",
  brick: "brick-bg",
  gold: "bg-[linear-gradient(160deg,#8a6620,#c2973f_55%,#e6c77a)]",
};

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/postepy/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-gold/30 bg-card transition-all hover:-translate-y-1 hover:border-gold focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div className={cn("relative flex h-40 items-center justify-center overflow-hidden", toneClass[post.tone])}>
        <RoseWindow className="size-28 opacity-90 transition-transform duration-700 group-hover:rotate-[30deg]" />
        {post.milestone && (
          <span className="absolute top-3 left-3 rounded-full bg-lapis-deep/80 px-3 py-1 font-display text-[0.7rem] tracking-widest text-gold-light uppercase">
            {post.milestone}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <time dateTime={post.date} className="text-sm text-gold-deep">
          {formatDate(post.date)}
        </time>
        <h3 className="mt-1 font-display text-lg leading-snug text-lapis-deep">{post.title}</h3>
        <p className="mt-2 line-clamp-3 text-[0.95rem] text-muted-foreground">{post.excerpt}</p>
        <span className="mt-auto pt-4 font-display text-sm tracking-wider text-lapis group-hover:text-brick">
          Czytaj dalej →
        </span>
      </div>
    </Link>
  );
}
