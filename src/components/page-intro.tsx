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
    <section
      className={cn(
        "stars border-b border-line-gilt py-10 text-paper [--vault-shade:0.2] sm:py-14 lg:py-20",
        "[&_.border-clay]:border-gilt [&_.border-line]:border-line-inverse [&_.text-clay]:text-gilt-light [&_.text-ink]:text-paper [&_.text-muted-ink]:text-paper/60",
        className,
      )}
    >
      <div className="container-page">
        <div className="plaque animate-enter max-w-4xl bg-royal-deep px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
          <p className="eyebrow text-gilt-light!">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-[2.5rem] leading-[1.08] font-normal sm:text-[3.5rem] xl:text-[4rem]">
            {title}
            {accent && (
              <>
                <br />
                <span className="script script-inline text-gilt-light">{accent}</span>
              </>
            )}
          </h1>
          {lead && <p className="mt-6 max-w-2xl text-lg text-paper/75">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
