import { cn } from "@/lib/utils";

export function RoseWindow({ className }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="rw-glass" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0d68e" />
          <stop offset="45%" stopColor="#3d5f9e" />
          <stop offset="100%" stopColor="#1e3a6e" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="url(#rw-glass)" stroke="#c2973f" strokeWidth="3" />
      {petals.map((a, i) => (
        <g key={a} transform={`rotate(${a} 100 100)`}>
          <path
            d="M100 100 C 88 70, 88 30, 100 12 C 112 30, 112 70, 100 100 Z"
            fill={i % 3 === 0 ? "#9c3b2a" : i % 3 === 1 ? "#2c4f8f" : "#c2973f"}
            fillOpacity="0.75"
            stroke="#e6c77a"
            strokeWidth="1.5"
          />
          <circle cx="100" cy="22" r="5" fill="#fffcf5" fillOpacity="0.6" stroke="#e6c77a" />
        </g>
      ))}
      <circle cx="100" cy="100" r="30" fill="#0f1e3d" stroke="#e6c77a" strokeWidth="2" />
      <text
        x="100"
        y="113"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="38"
        fill="#e6c77a"
      >
        M
      </text>
    </svg>
  );
}

export function StarCrown({ className, arc = false }: { className?: string; arc?: boolean }) {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const angle = arc
      ? Math.PI + (Math.PI * (i + 0.5)) / 12
      : (Math.PI * 2 * i) / 12 - Math.PI / 2;
    return { x: 50 + Math.cos(angle) * 42, y: (arc ? 48 : 50) + Math.sin(angle) * 42 };
  });
  return (
    <svg viewBox={arc ? "0 0 100 52" : "0 0 100 100"} className={className} aria-hidden="true">
      {stars.map((s, i) => (
        <path
          key={i}
          transform={`translate(${s.x} ${s.y}) scale(0.32)`}
          d="M0 -12 L3.5 -3.5 L12 -3.7 L5.2 1.8 L7.6 10.5 L0 5.5 L-7.6 10.5 L-5.2 1.8 L-12 -3.7 L-3.5 -3.5 Z"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function OrnamentDivider({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "light";
}) {
  const color = tone === "gold" ? "#c2973f" : "#e6c77a";
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-16 sm:w-28" style={{ background: `linear-gradient(90deg, transparent, ${color})` }} />
      <svg viewBox="0 0 64 24" className="h-5 w-14" fill="none" stroke={color} strokeWidth="1.4">
        <path d="M2 12 C 12 12, 14 4, 22 6 C 26 7, 26 12, 22 12" />
        <path d="M62 12 C 52 12, 50 4, 42 6 C 38 7, 38 12, 42 12" />
        <path d="M2 12 C 12 12, 14 20, 22 18 C 26 17, 26 12, 22 12" />
        <path d="M62 12 C 52 12, 50 20, 42 18 C 38 17, 38 12, 42 12" />
        <path d="M32 3 L38 12 L32 21 L26 12 Z" fill={color} fillOpacity="0.35" />
      </svg>
      <span className="h-px w-16 sm:w-28" style={{ background: `linear-gradient(270deg, transparent, ${color})` }} />
    </div>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <path
        d="M4 54 V24 A 26 26 0 0 1 24 2 A 26 26 0 0 1 44 24 V54 Z"
        fill="#1e3a6e"
        stroke="#c2973f"
        strokeWidth="2"
      />
      <path
        d="M10 50 V26 A 20 20 0 0 1 24 8 A 20 20 0 0 1 38 26 V50"
        fill="none"
        stroke="#e6c77a"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <text x="24" y="42" textAnchor="middle" fontFamily="var(--font-display)" fontSize="22" fill="#e6c77a">
        M
      </text>
      <path d="M24 12 v8 M20 16 h8" stroke="#e6c77a" strokeWidth="1.6" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3 font-display text-xs tracking-[0.3em] uppercase",
            tone === "dark" ? "text-gold-deep" : "text-gold-light",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-3xl leading-tight sm:text-4xl",
          tone === "dark" ? "text-lapis-deep" : "text-ivory",
        )}
      >
        {title}
      </h2>
      <OrnamentDivider className="my-5" tone={tone === "dark" ? "gold" : "light"} />
      {lead && (
        <p className={cn("text-lg", tone === "dark" ? "text-muted-foreground" : "text-sky/90")}>{lead}</p>
      )}
    </div>
  );
}
