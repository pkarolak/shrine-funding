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
        "relative isolate overflow-hidden border-b border-line-gilt bg-royal-deep pt-16 pb-14 text-paper sm:pt-20 lg:pt-24 lg:pb-20",
        "[&_.border-clay]:border-gilt [&_.border-line]:border-line-inverse [&_.text-clay]:text-gilt-light [&_.text-ink]:text-paper [&_.text-muted-ink]:text-paper/60",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="stars absolute inset-y-0 right-0 -z-10 hidden w-[24%] border-l border-line-gilt [--vault-shade:0.2] xl:block"
      />
      <div className="container-page animate-enter xl:pr-[calc(24vw-max(0px,(100vw-80rem)/2)+1.5rem)]">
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
    </section>
  );
}
