import { cn } from "@/lib/utils";

export function Emblem({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: "w-[7.5rem] h-[4.75rem]", md: "w-[9.5rem] h-[6rem]", lg: "w-[12rem] h-[7.75rem]" }[size];
  return (
    <span className={cn("relative block drop-shadow-[0_6px_10px_rgb(42_35_33/0.18)]", dims, className)}>
      <span className="absolute inset-0 badge-shape bg-mantle" />
      <span className="absolute inset-[4px] badge-shape bg-paper/25" />
      <span className="absolute inset-[5px] badge-shape bg-mantle" />
      <span className="relative flex h-[78%] flex-col items-center justify-center text-paper">
        <span className={cn("script leading-none", size === "sm" ? "text-[1.65rem]" : size === "md" ? "text-[2.1rem]" : "text-[2.7rem]")}>
          Kapliczka
        </span>
        <span
          className={cn(
            "mt-1 font-serif font-bold tracking-[0.22em] uppercase",
            size === "sm" ? "text-[0.5rem]" : size === "md" ? "text-[0.6rem]" : "text-[0.75rem]",
          )}
        >
          Morasko · 1877–2027
        </span>
      </span>
    </span>
  );
}

export function Seal({ className, tone = "ink" }: { className?: string; tone?: "ink" | "paper" }) {
  const text = "150 lat objawień · Gietrzwałd 1877 · Morasko 2027 · ";
  return (
    <span className={cn("relative block size-36", tone === "ink" ? "text-ink" : "text-paper", className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-serif text-[17px] font-bold tracking-[0.2em] uppercase">
          <textPath href="#seal-circle">{text.toUpperCase()}</textPath>
        </text>
      </svg>
      <span className="absolute inset-[30%] flex items-center justify-center rounded-full bg-clay text-paper">
        <svg viewBox="0 0 24 24" className="size-[45%]" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 2.5v19M7.5 7.5h9" strokeLinecap="round" />
        </svg>
      </span>
    </span>
  );
}

export function Etching({ src, alt, className }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={cn("pointer-events-none select-none", className)} loading="lazy" />;
}
