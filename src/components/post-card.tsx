import Image from "next/image";
import Link from "next/link";

import { formatDate, type Post } from "@/lib/data";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/postepy/${post.slug}`}
      className="group flex h-full flex-col transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface group-focus-visible:ring-3 group-focus-visible:ring-ring/40">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-5 text-sm text-muted-ink">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.milestone && <> · {post.milestone}</>}
      </p>
      <h3 className="mt-2 font-display text-[1.75rem] leading-[1.1] tracking-[-0.01em] text-ink">
        <span className="link-draw pb-0.5 group-hover:bg-[length:100%_1px]">{post.title}</span>
      </h3>
      <p className="mt-3 line-clamp-3 text-[0.9375rem] text-muted-ink">{post.excerpt}</p>
    </Link>
  );
}

export function PostRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/postepy/${post.slug}`}
      className="group grid gap-2 border-t border-line py-7 sm:grid-cols-[10rem_1fr] sm:gap-8 focus-visible:outline-none"
    >
      <p className="text-sm text-muted-ink">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <div>
        <h3 className="font-display text-[1.75rem] leading-[1.1] tracking-[-0.01em] text-ink">
          <span className="link-draw pb-0.5 group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]">{post.title}</span>
        </h3>
        <p className="mt-2 max-w-2xl text-[0.9375rem] text-muted-ink">{post.excerpt}</p>
      </div>
    </Link>
  );
}
