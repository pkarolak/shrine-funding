import { PortableText, type PortableTextBlock, type PortableTextComponents } from "next-sanity";
import { Image, type ImageProps } from "next-sanity/image";

import type { CmsImage } from "@/lib/content";
import { dataset, projectId } from "@/sanity/env";

export function CmsPhoto({ photo, ...props }: { photo: CmsImage } & Omit<ImageProps, "src" | "alt" | "projectId" | "dataset">) {
  return <Image src={photo} alt={photo.alt} projectId={projectId} dataset={dataset} {...props} />;
}

function Figure({ photo, sizes, className }: { photo: CmsImage; sizes: string; className?: string }) {
  return (
    <figure className={className}>
      <CmsPhoto photo={photo} sizes={sizes} className="h-auto w-full bg-sand" />
      {photo.caption && <figcaption className="mt-2 text-sm text-muted-ink">{photo.caption}</figcaption>}
    </figure>
  );
}

const components: PortableTextComponents = {
  types: { image: ({ value }) => value.asset && <Figure photo={value} sizes="(min-width: 768px) 42rem, 92vw" className="py-4" /> },
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2 className="pt-5 text-[1.75rem] leading-tight font-medium text-ink">{children}</h2>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-2 pl-6 marker:text-clay">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-2 pl-6 marker:text-clay">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    link: ({ children, value }) => (
      <a href={value?.href} className="text-ink underline decoration-clay underline-offset-4 hover:text-clay">
        {children}
      </a>
    ),
  },
};

export function PostBody({ body }: { body: PortableTextBlock[] }) {
  return (
    <div className="mx-auto mt-12 max-w-2xl space-y-5 text-[1.1875rem] leading-[1.7] text-ink-soft">
      <PortableText value={body} components={components} />
    </div>
  );
}

export function PostGallery({ photos }: { photos: CmsImage[] }) {
  if (photos.length === 0) return null;
  return (
    <section aria-label="Galeria" className="mx-auto mt-16 max-w-5xl gap-5 sm:columns-2">
      {photos.map((photo, i) => (
        <div key={i} className="mb-5 break-inside-avoid">
          <Figure photo={photo} sizes="(min-width: 1024px) 32rem, (min-width: 640px) 45vw, 92vw" />
        </div>
      ))}
    </section>
  );
}
