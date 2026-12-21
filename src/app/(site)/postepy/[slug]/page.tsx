import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon } from "lucide-react";

import { Cta } from "@/components/cta";
import { ProgressSignup } from "@/components/newsletter-form";
import { formatDate, posts } from "@/lib/data";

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
    <Suspense fallback={<div className="h-[60vh] animate-pulse bg-sand/60" />}>
      <PostDetails params={params} />
    </Suspense>
  );
}

async function PostDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="pt-10 pb-24 lg:pt-14 lg:pb-32">
      <div className="container-page">
        <Link href="/postepy" className="group inline-flex items-center gap-2 text-[0.9375rem] text-muted-ink hover:text-ink">
          <ArrowLeftIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="link-draw pb-0.5">Wszystkie wpisy</span>
        </Link>
        <header className="mx-auto mt-10 max-w-3xl animate-enter">
          <p className="eyebrow">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.milestone && ` · ${post.milestone}`}
          </p>
          <h1 className="mt-6 font-normal text-[2.5rem] leading-[1.04] text-ink sm:text-[3.5rem]">
            {post.title}
          </h1>
        </header>
        <div className="archival relative mx-auto mt-12 aspect-[16/9] max-w-5xl">
          <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 1024px) 64rem, 92vw" className="object-cover" />
        </div>
        <div className="mx-auto mt-12 max-w-2xl space-y-5 text-[1.1875rem] leading-[1.7] text-ink-soft">
          {post.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mx-auto mt-16 max-w-2xl border-t border-line pt-10">
          <p className="font-medium text-[1.75rem] leading-tight text-ink">Pomóż nam dojść do kolejnego kroku</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Cta href="/wplac">Wpłać datek</Cta>
            <Cta href="/talenty" variant="outline">
              Skorzystaj z talentu
            </Cta>
          </div>
        </div>
        <ProgressSignup className="mx-auto mt-16 max-w-5xl" />
      </div>
    </article>
  );
}
