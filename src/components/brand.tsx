import { cn } from "@/lib/utils";

function star(cx: number, cy: number, outer: number, inner: number) {
  return Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

const rays = [50, 62, 74].flatMap((deg) => [deg, -deg]).map((deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  const p = (r: number) => [60 + r * Math.cos(a), 132 + r * Math.sin(a)] as const;
  return { from: p(46), to: p(66) };
});

export function Monogram({ className, ornate = false }: { className?: string; ornate?: boolean }) {
  return (
    <svg viewBox={ornate ? "-12 0 144 150" : "14 0 92 150"} className={cn("h-auto", className)} aria-hidden="true">
      {ornate &&
        rays.map(({ from, to }, i) => (
          <g key={i} className="text-gilt">
            <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.6 1.6" />
            <circle cx={to[0]} cy={to[1]} r="1.8" fill="currentColor" />
          </g>
        ))}
      <g transform="translate(0 8)" className="fill-gilt">
        <path d="M36 34 L32 16 L39 24 L46 11 L53 20 L60 6 L67 20 L74 11 L81 24 L88 16 L84 34 Z" />
        {[32, 46, 74, 88].map((x) => (
          <circle key={x} cx={x} cy={x === 32 || x === 88 ? 15 : 10} r="2" />
        ))}
        <path d="M60 -4 V7 M56.2 -0.5 H63.8" className="stroke-gilt" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <rect x="34" y="33" width="52" height="5.5" rx="1.2" />
        {[42, 51, 60, 69, 78].map((x) => (
          <circle key={x} cx={x} cy="35.75" r="1" className="fill-paper" />
        ))}
      </g>
      {ornate && (
        <g className="fill-gilt stroke-gilt" strokeLinecap="round">
          <path d="M60 110 V80" strokeWidth="2.2" fill="none" />
          <path d="M60 66 C55 72 55 78 60 82 C65 78 65 72 60 66 Z" stroke="none" />
          <path d="M60 92 C54 88 48 84 48 77 C48 72 53 71 55 75" strokeWidth="1.8" fill="none" />
          <path d="M60 92 C66 88 72 84 72 77 C72 72 67 71 65 75" strokeWidth="1.8" fill="none" />
          <rect x="55" y="85" width="10" height="3" rx="1" stroke="none" />
        </g>
      )}
      {[1, -1].map((dir) => (
        <g
          key={dir}
          transform={dir === -1 ? "translate(120 0) scale(-1 1)" : undefined}
          className="stroke-marian"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M37 58 C33 74 31 96 31 112" strokeWidth="8" />
          <path d="M37 58 C36 49 26 45 20 51 C15 56 18 64 25 62" strokeWidth="4" />
          <circle cx="25" cy="61" r="3.4" className="fill-marian" stroke="none" />
          <path d="M31 112 C31 121 20 124 15 118 C11 113 15 107 21 109" strokeWidth="4" />
          <circle cx="21" cy="109.5" r="3.4" className="fill-marian" stroke="none" />
          <path d="M38 57 C46 76 53 96 60 116" strokeWidth="4.5" />
        </g>
      ))}
      <polygon points={star(60, 136, 10, 3.6)} className="fill-gilt" />
    </svg>
  );
}

export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <Monogram className="w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-serif text-[1.1875rem] font-semibold tracking-[0.04em]", inverse ? "text-paper" : "text-ink")}>
          Kapliczka Gietrzwałdzka
        </span>
        <span className={cn("mt-1.5 font-serif text-[0.6875rem] font-bold tracking-[0.26em] uppercase [font-variant-numeric:lining-nums]", inverse ? "text-clay-light" : "text-clay")}>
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
