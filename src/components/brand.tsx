import { cn } from "@/lib/utils";

/* crowned Marian monogram from the initiative's leaflet */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="16 4 88 108"
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <g className="fill-gilt" fillRule="evenodd">
        <path d="M41.5 47 C40.5 39 38 32 35 26.5 C41 30 45 34 47.5 38 C49 33 50.5 30 52 27.5 C54 31 56.5 33 60 34 C63.5 33 66 31 68 27.5 C69.5 30 71 33 72.5 38 C75 34 79 30 85 26.5 C82 32 79.5 39 78.5 47 Z M60 37.5 L62 41 L60 44.5 L58 41 Z" />
        <path d="M41.2 46 H78.8 A1.2 1.2 0 0 1 80 47.2 V50.3 A1.2 1.2 0 0 1 78.8 51.5 H41.2 A1.2 1.2 0 0 1 40 50.3 V47.2 A1.2 1.2 0 0 1 41.2 46 Z M48.9 48.75 A1.1 1.1 0 1 0 51.1 48.75 A1.1 1.1 0 1 0 48.9 48.75 Z M58.6 48.75 A1.4 1.4 0 1 0 61.4 48.75 A1.4 1.4 0 1 0 58.6 48.75 Z M68.9 48.75 A1.1 1.1 0 1 0 71.1 48.75 A1.1 1.1 0 1 0 68.9 48.75 Z" />
        <circle cx="35" cy="25.5" r="2.4" />
        <circle cx="85" cy="25.5" r="2.4" />
        <circle cx="52" cy="26.5" r="2" />
        <circle cx="68" cy="26.5" r="2" />
        <circle cx="60" cy="19" r="3" />
      </g>
      <path
        d="M60 34 V21 M60 6.5 V16 M56.5 10 H63.5"
        fill="none"
        className="stroke-gilt"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <g className="fill-royal">
        <path d="M44.5 58.5 C47.5 59 49.5 61 49.5 64 C49.5 77 47 90 41 100 L39 99 C43 89 44.5 76 44.5 58.5 Z" />
        <path d="M44.5 58.5 C47 58 49 59 50.5 61.5 C55 74 59 90 61.5 105.5 L59 105.5 C56 92 51 75 44.5 58.5 Z" />
        <path d="M75.5 58.5 C72.5 59 70.5 61 70.5 64 C70.5 77 73 90 79 100 L81 99 C77 89 75.5 76 75.5 58.5 Z" />
      </g>
      <g
        fill="none"
        className="stroke-royal"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M37 63.5 C38.5 58.5 42 57 45 58.6" />
        <path d="M83 63.5 C81.5 58.5 78 57 75 58.6" />
        <path d="M60.2 105 C63 90 67 73 74 59.5" />
        <path d="M40 99.5 C36 106 27 109 22.5 104 C18.5 99.5 22 93.5 27.5 95 C31 96.5 30.5 101 27.5 101.5" />
        <path d="M80 99.5 C84 106 93 109 97.5 104 C101.5 99.5 98 93.5 92.5 95 C89 96.5 89.5 101 92.5 101.5" />
      </g>
    </svg>
  );
}

/* eight-pointed star from the painted vault */
export function Star({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4Z" />
      <path
        d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4Z"
        transform="translate(10 10) rotate(45) scale(0.6) translate(-10 -10)"
      />
    </svg>
  );
}

export function Logo({
  className,
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <Mark className="-my-1 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[1.0625rem] font-medium tracking-[-0.02em] whitespace-nowrap",
            inverse ? "text-paper" : "text-ink",
          )}
        >
          Kapliczka{" "}
          <span
            className={cn(
              "script script-inline",
              inverse ? "text-gilt-light" : "text-clay",
            )}
          >
            Gietrzwałdzka
          </span>
        </span>
        <span
          className={cn(
            "mt-1 text-[0.625rem] font-semibold tracking-[0.14em] uppercase",
            inverse ? "text-clay-light" : "text-clay",
          )}
        >
          Morasko · 1877–2027
        </span>
      </span>
    </span>
  );
}

export function Etching({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={cn("pointer-events-none select-none", className)}
      loading="lazy"
    />
  );
}
