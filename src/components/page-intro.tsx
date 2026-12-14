import { cn } from "@/lib/utils";

export function PageIntro({
  eyebrow,
  title,
  accent,
  lead,
  children,
  className,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  accent?: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border-b border-line pt-16 pb-14 sm:pt-20 lg:pt-28 lg:pb-20", className)}>
      <div className="container-page animate-enter">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-[2.5rem] leading-[1.08] font-light text-ink sm:text-[3.5rem] xl:text-[4rem]">
          {title}
          {accent && <span className="script mt-1 block text-[3.75rem] text-clay sm:text-[5rem]">{accent}</span>}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg text-ink-soft">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
