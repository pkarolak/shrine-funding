import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon } from "lucide-react";

import { Cta } from "@/components/cta";
import { CmsPhoto, PostBody, PostGallery } from "@/components/post-content";
import { ProgressSignup } from "@/components/progress-signup";
import { getPost, getPosts } from "@/lib/content";
import { milestoneDate } from "@/lib/milestone";
import { baseOpenGraph } from "@/lib/site";
import { photoUrl } from "@/sanity/image";

/* Cache Components rejects an empty list; the placeholder ends in notFound() */
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.length > 0 ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "brak-wpisow" }];
}

export async function generateMetadata({ params }: PageProps<"/postepy/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Wpis" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/postepy/${slug}` },
    openGraph: { ...baseOpenGraph, title: post.title, description: post.excerpt, images: [{ url: photoUrl(post.cover, 1200, 630), width: 1200, height: 630, alt: post.cover.alt }] },
  };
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
  const post = await getPost(slug);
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
            <time dateTime={post.date}>{milestoneDate(post)}</time>
          </p>
          <h1 className="mt-6 font-normal text-[2.5rem] leading-[1.04] text-ink sm:text-[3.5rem]">
            {post.title}
          </h1>
        </header>
        <div className="relative mx-auto mt-12 aspect-[16/9] max-w-5xl overflow-hidden bg-sand">
          <CmsPhoto photo={post.cover} fill preload sizes="(min-width: 1024px) 64rem, 92vw" className="object-cover" />
        </div>
        <PostBody body={post.body} />
        <PostGallery photos={post.gallery} />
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
