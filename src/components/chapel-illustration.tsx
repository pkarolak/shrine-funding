function lancet(x0: number, x1: number, springY: number, bottomY: number) {
  const w = x1 - x0;
  const cx = (x0 + x1) / 2;
  const apex = springY - w * 0.866;
  return `M${x0} ${bottomY} V${springY} A${w} ${w} 0 0 1 ${cx} ${apex} A${w} ${w} 0 0 1 ${x1} ${springY} V${bottomY} Z`;
}

export function ChapelIllustration({
  className,
  progress = 1,
}: {
  className?: string;
  progress?: number;
}) {
  const fillTop = 500 - 410 * Math.min(Math.max(progress, 0), 1);
  return (
    <svg viewBox="0 0 400 520" className={className} role="img" aria-label="Wizualizacja kaplicy Matki Bożej Gietrzwałdzkiej">
      <defs>
        <pattern id="ch-brick" width="24" height="12" patternUnits="userSpaceOnUse">
          <rect width="24" height="12" fill="#9c3b2a" />
          <path d="M0 0.5 H24 M0 6.5 H24 M12 0 V6 M0.5 6 V12" stroke="#6e2a1e" strokeOpacity="0.55" strokeWidth="1" />
        </pattern>
        <pattern id="ch-brick-ghost" width="24" height="12" patternUnits="userSpaceOnUse">
          <rect width="24" height="12" fill="#fffcf5" fillOpacity="0.06" />
          <path d="M0 0.5 H24 M0 6.5 H24 M12 0 V6 M0.5 6 V12" stroke="#e6c77a" strokeOpacity="0.35" strokeWidth="0.8" />
        </pattern>
        <radialGradient id="ch-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#e6c77a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#e6c77a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ch-door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0d68e" />
          <stop offset="100%" stopColor="#c2973f" />
        </linearGradient>
        <linearGradient id="ch-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0d68e" />
          <stop offset="60%" stopColor="#3d5f9e" />
          <stop offset="100%" stopColor="#1e3a6e" />
        </linearGradient>
        <clipPath id="ch-built">
          <rect x="0" y={fillTop} width="400" height="520" />
        </clipPath>
        <g id="ch-body">
          <path d="M200 20 L214 92 H186 Z" />
          <rect x="186" y="92" width="28" height="40" />
          <path d="M60 236 L200 96 L340 236 V500 H60 Z" />
          <rect x="46" y="250" width="22" height="250" />
          <rect x="332" y="250" width="22" height="250" />
        </g>
      </defs>

      <circle cx="200" cy="300" r="230" fill="url(#ch-glow)" className="animate-glow" />

      <use href="#ch-body" fill="url(#ch-brick-ghost)" stroke="#e6c77a" strokeOpacity="0.5" strokeDasharray="4 4" />
      <g clipPath="url(#ch-built)">
        <use href="#ch-body" fill="url(#ch-brick)" stroke="#6e2a1e" strokeWidth="1.5" />
        <path d="M60 236 L200 96 L340 236" fill="none" stroke="#c2973f" strokeWidth="5" />
        <path d="M46 250 l11 -14 l11 14 M332 250 l11 -14 l11 14" fill="#8a6620" />
        <path d="M186 92 H214" stroke="#c2973f" strokeWidth="3" />
      </g>

      <path d="M200 0 V24 M191 9 H209" stroke="#e6c77a" strokeWidth="3" strokeLinecap="round" />

      <circle cx="200" cy="232" r="44" fill="url(#ch-glass)" stroke="#e6c77a" strokeWidth="4" />
      {Array.from({ length: 8 }, (_, i) => (
        <line
          key={i}
          x1="200"
          y1="232"
          x2={200 + Math.cos((i * Math.PI) / 4) * 44}
          y2={232 + Math.sin((i * Math.PI) / 4) * 44}
          stroke="#e6c77a"
          strokeWidth="2"
        />
      ))}
      <circle cx="200" cy="232" r="14" fill="#0f1e3d" stroke="#e6c77a" strokeWidth="2" />

      <path d={lancet(96, 124, 320, 410)} fill="url(#ch-glass)" stroke="#e6c77a" strokeWidth="3" />
      <path d={lancet(276, 304, 320, 410)} fill="url(#ch-glass)" stroke="#e6c77a" strokeWidth="3" />

      <path d={lancet(150, 250, 420, 500)} fill="#6e2a1e" stroke="#c2973f" strokeWidth="5" />
      <path d={lancet(162, 238, 424, 500)} fill="url(#ch-door)" />
      <path d="M200 362 V500" stroke="#8a6620" strokeWidth="2" />
      <path d="M200 400 v26 M190 410 h20" stroke="#fffcf5" strokeWidth="3" strokeLinecap="round" />

      <rect x="30" y="500" width="340" height="10" rx="2" fill="#5e564b" fillOpacity="0.6" />
    </svg>
  );
}
