import type { Metadata } from "next";

import { Milestones } from "@/components/milestones";
import { ProgressSignup } from "@/components/progress-signup";
import { PageIntro } from "@/components/page-intro";
import { NoPosts, PostCard } from "@/components/post-card";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Postępy",
  description: "Wieści o kapliczce Matki Bożej Gietrzwałdzkiej na Morasku.",
};

export default async function ProgressPage() {
  const posts = await getPosts();
  return (
    <>
      <PageIntro
        eyebrow="Postępy"
        title={
          <>
            Wieści <span className="script script-inline text-clay">o kapliczce</span>
          </>
        }
        lead="Co się wydarzyło, co przed nami i komu dziękujemy."
      >
        <Milestones className="mt-12" />
      </PageIntro>
      <section className="py-14 lg:py-20">
        <div className="container-page">
          {posts.length > 0 ? (
            <div className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <NoPosts />
          )}
        </div>
        <div className="container-page mt-20">
          <ProgressSignup />
        </div>
      </section>
    </>
  );
}
