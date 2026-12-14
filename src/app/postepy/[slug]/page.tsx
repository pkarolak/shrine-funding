import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon } from "lucide-react";

import { OrnamentDivider } from "@/components/ornaments";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, posts } from "@/lib/data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/postepy/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title ?? "Wpis", description: post?.excerpt };
}

export default function PostPage({ params }: PageProps<"/postepy/[slug]">) {
  return (
    <Suspense fallback={<div className="h-[60vh] animate-pulse stained-glass opacity-60" />}>
      <PostDetails params={params} />
    </Suspense>
  );
}

async function PostDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <header className="stained-glass py-14 text-ivory">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link href="/postepy" className="inline-flex items-center gap-2 text-sm text-gold-light hover:underline">
            <ArrowLeftIcon className="size-4" /> Kronika budowy
          </Link>
          <p className="mt-6 font-display text-xs tracking-[0.25em] text-gold-light uppercase">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.milestone && ` · ${post.milestone}`}
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl">{post.title}</h1>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="space-y-5 text-xl leading-relaxed text-ink/90">
          {post.body.map((p, i) => (
            <p
              key={i}
              className={cn(
                i === 0 &&
                  "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-brick",
              )}
            >
              {p}
            </p>
          ))}
        </div>
        <OrnamentDivider className="my-12" />
        <div className="rounded-lg border border-gold/40 bg-card p-6 text-center">
          <p className="font-display text-xl text-lapis-deep">Pomóż nam dojść do kolejnego etapu</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/wplac" className={cn(buttonVariants({ variant: "gold", size: "xl" }), "font-display uppercase")}>
              Wpłać datek
            </Link>
            <Link href="/cegielki" className={cn(buttonVariants({ variant: "outline", size: "xl" }), "font-display uppercase")}>
              Kup cegiełkę
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
