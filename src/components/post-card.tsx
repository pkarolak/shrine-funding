import Link from "next/link";

import { CmsPhoto } from "@/components/post-content";
import type { MilestoneCard } from "@/lib/content";
import { milestoneDate } from "@/lib/milestone";
import { cn } from "@/lib/utils";

export function PostCard({ post }: { post: MilestoneCard }) {
  return (
    <Link
      href={`/postepy/${post.slug}`}
      className="group flex h-full flex-col transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand group-focus-visible:ring-3 group-focus-visible:ring-ring/40">
        {post.cover && (
          <CmsPhoto
            photo={post.cover}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
      </div>
      <p className="mt-5 text-sm text-muted-ink">
        <time dateTime={post.date}>{milestoneDate(post)}</time>
      </p>
      <h3 className="mt-2 font-medium text-[1.75rem] leading-[1.1] text-ink">
        <span className="link-draw pb-0.5 group-hover:bg-[length:100%_1px]">{post.title}</span>
      </h3>
      <p className="mt-3 line-clamp-3 text-[0.9375rem] text-muted-ink">{post.excerpt}</p>
    </Link>
  );
}

export function NoPosts({ className }: { className?: string }) {
  return <p className={cn("max-w-xl text-lg text-ink-soft", className)}>Pierwszy wpis pojawi się, gdy ruszą prace.</p>;
}
