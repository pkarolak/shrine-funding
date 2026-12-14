import { cn } from "@/lib/utils";

export function PageIntro({
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border-b border-line pt-12 pb-14 sm:pt-16 lg:pt-20 lg:pb-20", className)}>
      <div className="container-page animate-enter">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl font-display text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3.5rem] xl:text-[4.5rem]">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg text-ink-soft">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
