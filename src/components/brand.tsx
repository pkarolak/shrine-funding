import { useId } from "react";

import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  const id = `mark${useId().replace(/[^\w-]/g, "")}`;
  const niche = `${id}-niche`;
  const cut = `${id}-cut`;
  return (
    <svg viewBox="0 0 200 250" className={cn("h-auto", className)} aria-hidden="true">
      <defs>
        <clipPath id={niche}>
          <path d="M44 250 V118 A56 56 0 0 1 156 118 V250 Z" />
        </clipPath>
        <mask id={cut} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="250">
          <rect width="200" height="250" fill="#fff" />
          <g fill="#000" stroke="#000" strokeLinecap="round">
            <path d="M85 124 C86 113 102 110 107 120 C110 131 105 145 96 149 C88 147 84 135 85 124 Z" stroke="none" />
            <path d="M126 140 C128 133 138 134 139 141 C140 148 135 154 130 154 C125 152 124 146 126 140 Z" stroke="none" />
            <path d="M121 160 C128 156 138 157 143 162 C151 176 154 204 153 232 C140 236 124 236 114 234 C113 210 113 186 117 170" fill="none" strokeWidth="2.6" />
            <path d="M120 166 C113 168 107 166 103 162" fill="none" strokeWidth="2.2" />
            <path d="M118 175 C111 176 105 173 101 169" fill="none" strokeWidth="2.2" />
            <ellipse cx="100" cy="164" rx="3.2" ry="4.4" transform="rotate(-25 100 164)" stroke="none" />
            <path d="M60 212 C68 203 86 201 106 204 C109 205 108 209 104 209 L84 212 C74 213 64 215 60 212 Z" stroke="none" />
            <path d="M76 156 C72 174 66 190 58 204" fill="none" strokeWidth="2.2" />
          </g>
        </mask>
      </defs>

      <path d="M14 84 L100 26 L186 84" fill="none" className="stroke-royal" strokeWidth="7" />
      <path d="M100 2 V24 M92 10 H108" fill="none" className="stroke-gilt" strokeWidth="4" />
      <path d="M41 244 V118 A59 59 0 0 1 159 118 V244" fill="none" className="stroke-royal" strokeWidth="6" />

      <g clipPath={`url(#${niche})`}>
        <circle cx="97" cy="124" r="35" fill="none" className="stroke-gilt" strokeWidth="3.5" />
        <circle cx="133" cy="143" r="17" fill="none" className="stroke-gilt" strokeWidth="2.6" />
        <g mask={`url(#${cut})`}>
          <path
            d="M20 250 C26 222 40 200 56 178 C66 162 70 138 74 120 C78 104 88 96 98 96 C112 96 121 108 121 124 C121 140 119 152 123 160 C140 172 166 196 178 250 Z"
            className="fill-royal"
          />
          <circle cx="133" cy="143" r="11" className="fill-royal" />
          <path
            d="M81 156 C77 136 80 112 96 107 C112 104 118 124 113 146 C110 160 103 172 97 180 C90 172 84 166 81 156"
            fill="none"
            className="stroke-gilt"
            strokeWidth="3"
          />
          <path d="M94 188 C91 206 89 228 87 250 M100 188 C101 206 103 228 105 250" fill="none" className="stroke-gilt" strokeWidth="2.6" />
          <circle cx="97" cy="184" r="4" className="fill-gilt" />
          <rect x="125" y="198" width="12" height="17" className="fill-gilt" transform="rotate(-8 131 206)" />
        </g>
      </g>
      <path d="M30 244 H170" className="stroke-royal" strokeWidth="6" />
    </svg>
  );
}

/* eight-pointed star from the painted vault */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="currentColor">
      <path d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4Z" />
      <path d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4Z" transform="translate(10 10) rotate(45) scale(0.6) translate(-10 -10)" />
    </svg>
  );
}

export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <Mark className="-my-1 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-heading text-[1.0625rem] font-medium tracking-[-0.02em] whitespace-nowrap", inverse ? "text-paper" : "text-ink")}>
          Kapliczka <span className={cn("script script-inline", inverse ? "text-gilt-light" : "text-clay")}>Gietrzwałdzka</span>
        </span>
        <span className={cn("mt-1 text-[0.625rem] font-semibold tracking-[0.14em] uppercase", inverse ? "text-clay-light" : "text-clay")}>
          Morasko · 1877–2027
        </span>
      </span>
    </span>
  );
}

export function Etching({ src, alt, className }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={cn("pointer-events-none select-none", className)} loading="lazy" />;
}
