import type { Metadata } from "next";

import { Milestones } from "@/components/milestones";
import { ProgressSignup } from "@/components/newsletter-form";
import { PageIntro } from "@/components/page-intro";
import { PostCard } from "@/components/post-card";
import { posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Postępy",
  description: "Wieści o kapliczce Matki Bożej Gietrzwałdzkiej na Morasku.",
};

export default function ProgressPage() {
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
        <div className="container-page grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
        <div className="container-page mt-20">
          <ProgressSignup />
        </div>
      </section>
    </>
  );
}
