"use client";

import { useEffect, useRef } from "react";

type Rgb = [number, number, number];

// [progress, zenith, middle, horizon]
const SKY: [number, string, string, string][] = [
  [0.0, "#060b20", "#0d1636", "#18234a"],
  [0.1, "#0d1636", "#262b58", "#4f4370"],
  [0.2, "#34447f", "#a77f98", "#f0ac78"],
  [0.32, "#6a93cd", "#b8cde5", "#f6e3c3"],
  [0.48, "#4a83cb", "#9cc1e7", "#e3eef6"],
  [0.62, "#5a7cbb", "#c2b2c3", "#f3c798"],
  [0.72, "#2c3570", "#7a4868", "#e47f4c"],
  [0.83, "#141c46", "#36295a", "#653f63"],
  [1.0, "#060b20", "#0d1636", "#18234a"],
];

const hex = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb;
const SKY_RGB = SKY.map(([p, ...c]) => [p, ...c.map(hex)] as [number, Rgb, Rgb, Rgb]);
const PAPER = hex("#f4efe6");
const INK = hex("#1a2036");
const GILT_LIGHT = hex("#dcc48f");
const CLAY_DEEP = hex("#6f5422");
const EARTH = hex("#04071a");

// drawn stars instead of the vault texture: its tile seams show once the sky rotates
const STARFIELD = (() => {
  let seed = 1877;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // eight slender leaf-shaped rays, each a little off, like the painted stars on the vault
  const stars = Array.from({ length: 90 }, () => {
    const size = 14 + rand() ** 2 * 12;
    const x = 14 + rand() * 972;
    const y = 14 + rand() * 972;
    const turn = rand() * 45;
    const rays = Array.from({ length: 8 }, (_, i) => {
      const length = 8.4 + rand() * 1.6;
      const angle = turn + i * 45 + (rand() - 0.5) * 12;
      return `<path transform="rotate(${angle.toFixed(1)})" d="M0 0Q-1.55 -${(length * 0.38).toFixed(2)} 0 -${length.toFixed(2)}Q1.55 -${(length * 0.38).toFixed(2)} 0 0Z"/>`;
    });
    const fill = rand() < 0.6 ? "#e0bb6c" : "#cfa458";
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(size / 20).toFixed(3)})" fill="${fill}" stroke="#7a5a26" stroke-width="0.35" stroke-opacity="0.6" opacity="${(0.7 + rand() * 0.3).toFixed(2)}">${rays.join("")}<circle r="1.2"/></g>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">${stars.join("")}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
})();

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as Rgb;
const css = (c: Rgb, a = 1) => `rgb(${c.map(Math.round).join(" ")} / ${a})`;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const luminance = ([r, g, b]: Rgb) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

// the top edge of the ground path below, sampled so walkers can stand on it
const GROUND_PATH = "M0 168C220 140 470 146 720 156S1190 182 1440 146V240H0Z";
const GROUND_EDGE = (() => {
  const curves = [
    [0, 168, 220, 140, 470, 146, 720, 156],
    [720, 156, 970, 166, 1190, 182, 1440, 146],
  ];
  const bez = (a: number, b: number, c: number, d: number, t: number) =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
  return curves.flatMap(([x0, y0, x1, y1, x2, y2, x3, y3]) =>
    Array.from({ length: 33 }, (_, i) => [bez(x0, x1, x2, x3, i / 32), bez(y0, y1, y2, y3, i / 32)]),
  );
})();

type Stage = { width: number; height: number; walker: number };

// height of the ground edge above the stage bottom, in px; mirrors the svg's xMidYMax slice
function groundAt(x: number, { width, height }: Stage) {
  const scale = Math.max(width / 1440, (height * 0.24) / 240);
  const vx = Math.min(1440, Math.max(0, (x - (width - 1440 * scale) / 2) / scale));
  let i = 1;
  while (i < GROUND_EDGE.length - 1 && GROUND_EDGE[i][0] < vx) i++;
  const [ax, ay] = GROUND_EDGE[i - 1];
  const [bx, by] = GROUND_EDGE[i];
  return (240 - (ay + ((by - ay) * (vx - ax)) / (bx - ax || 1))) * scale;
}

// x along the road in px, plus how fast the walker is moving (0..1) for the stride
function walk(p: number, stop: number, stage: Stage): [number, number] {
  const start = -stage.walker;
  const end = stage.width + stage.walker;
  if (p < 0.55) {
    const t = clamp01((p - 0.4) / 0.15);
    return [start + (stop - start) * (1 - (1 - t) ** 2), p > 0.4 ? 2 * (1 - t) : 0];
  }
  if (p < 0.63) return [stop, 0];
  const t = clamp01((p - 0.63) / 0.14);
  return [stop + (end - stop) * t * t, p < 0.77 ? 2 * t : 0];
}

function paintWalkers(s: CSSStyleDeclaration, p: number, stage: Stage) {
  const shrine = Math.min(272, Math.max(144, stage.height * 0.26));
  const front = stage.width * 0.7 - shrine * 0.17 - stage.walker * 0.2;
  [front, front - stage.walker * 0.42].forEach((stop, i) => {
    const [x, speed] = walk(p, stop, stage);
    const stride = Math.sin((x / (stage.walker * 0.4)) * Math.PI + i * 1.3) * 26 * Math.min(1, speed);
    s.setProperty(`--w${i}-x`, `${x.toFixed(1)}px`);
    s.setProperty(`--w${i}-y`, `${groundAt(x, stage).toFixed(1)}px`);
    s.setProperty(`--w${i}-leg`, `${stride.toFixed(1)}deg`);
  });
  s.setProperty("--bow", `${(18 * smooth(0.55, 0.58, p) * (1 - smooth(0.6, 0.63, p))).toFixed(1)}deg`);
}

function paintBirds(s: CSSStyleDeclaration, p: number) {
  // a flock crosses the morning sky and heads back at dusk
  const out = clamp01((p - 0.26) / 0.22);
  const home = clamp01((p - 0.64) / 0.16);
  const flying = p > 0.26 && p < 0.48 ? out : p > 0.64 && p < 0.8 ? 1 - home : -1;
  s.setProperty("--birds-o", flying < 0 ? "0" : "1");
  if (flying < 0) return;
  s.setProperty("--birds-dir", p < 0.5 ? "1" : "-1");
  s.setProperty("--birds-x", `${(-12 + 124 * flying).toFixed(2)}%`);
  s.setProperty("--birds-y", `${(9 + 2 * Math.sin(flying * 6)).toFixed(2)}%`);
  // 1 is wings raised, below 0 the downstroke
  s.setProperty("--flap-a", (0.2 + 0.8 * Math.sin(p * 900)).toFixed(3));
  s.setProperty("--flap-b", (0.2 + 0.8 * Math.sin(p * 900 + 2)).toFixed(3));
}

function paint(el: HTMLElement, p: number, stage: Stage) {
  let i = 1;
  while (i < SKY_RGB.length - 1 && SKY_RGB[i][0] < p) i++;
  const [p0, ...a] = SKY_RGB[i - 1];
  const [p1, ...b] = SKY_RGB[i];
  const t = smooth(0, 1, (p - p0) / (p1 - p0));
  const [zenith, middle, horizon] = [0, 1, 2].map((k) => mix(a[k], b[k], t));

  const day = smooth(0.43, 0.5, luminance(middle));
  const night = 1 - smooth(0.08, 0.2, p) + smooth(0.74, 0.9, p);

  // the sun rises at 0.13 and sets at 0.75; outside that it sits below the ground line
  const angle = Math.PI * Math.min(1.08, Math.max(-0.08, (p - 0.13) / 0.62));
  const altitude = Math.sin(angle);

  const s = el.style;
  s.setProperty("--zenith", css(zenith));
  s.setProperty("--middle", css(middle));
  s.setProperty("--horizon", css(horizon));
  s.setProperty("--earth", css(mix(horizon, EARTH, 0.84)));
  s.setProperty("--fg", css(mix(PAPER, INK, day)));
  s.setProperty("--accent", css(mix(GILT_LIGHT, CLAY_DEEP, day)));
  s.setProperty("--night", night.toFixed(3));
  s.setProperty("--sun-x", `${(50 - 44 * Math.cos(angle)).toFixed(2)}%`);
  s.setProperty("--sun-y", `${(86 - 76 * altitude).toFixed(2)}%`);
  s.setProperty("--sun-o", smooth(-0.22, 0.04, altitude).toFixed(3));
  s.setProperty("--sun", css(mix(hex("#ff9a5c"), hex("#fff6dc"), clamp01(altitude * 1.6))));
  s.setProperty("--spin", `${(p * 40 - 20).toFixed(2)}deg`);
  s.setProperty("--zoom", (0.94 + 0.1 * smooth(0, 1, p)).toFixed(4));
  paintWalkers(s, p, stage);
  paintBirds(s, p);
}

const BIRDS: [number, number, "a" | "b"][] = [
  [0, 0, "a"],
  [-2.2, 1.1, "b"],
  [-1.6, -1.3, "b"],
  [-4.1, 2.3, "a"],
  [-3.6, -0.2, "a"],
];

function Walker({ n, coat }: { n: 0 | 1; coat: string }) {
  const leg = `var(--w${n}-leg)`;
  return (
    <svg
      viewBox="0 0 44 100"
      className="absolute bottom-[calc(var(--y)-0.15rem)] left-(--x) h-[calc(clamp(9rem,26svh,17rem)*0.5)] -translate-x-1/2 overflow-visible fill-(--earth)"
      style={{ "--x": `var(--w${n}-x)`, "--y": `var(--w${n}-y)` } as React.CSSProperties}
    >
      <rect x="19.5" y="22" width="5" height="30" rx="2.5" className="origin-[22px_24px]" style={{ rotate: `calc(${leg} * 0.8)` }} />
      <rect x="18.5" y="54" width="6.5" height="44" rx="3" className="origin-[22px_58px]" style={{ rotate: leg }} />
      <rect x="18.5" y="54" width="6.5" height="44" rx="3" className="origin-[22px_58px]" style={{ rotate: `calc(${leg} * -1)` }} />
      <path d={coat} />
      <circle cx="23" cy="10" r="7" className="origin-[22px_19px] rotate-(--bow)" />
      <rect x="19.5" y="22" width="5" height="30" rx="2.5" className="origin-[22px_24px]" style={{ rotate: `calc(${leg} * -0.8)` }} />
    </svg>
  );
}

export function QuoteDay() {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const stageEl = stageRef.current;
    if (!el || !stageEl) return;
    const measure = (): Stage => ({
      width: stageEl.clientWidth,
      height: stageEl.clientHeight,
      walker: Math.min(272, Math.max(144, stageEl.clientHeight * 0.26)) * 0.5,
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(el, 0.97, measure());
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      paint(el, travel > 0 ? clamp01(-rect.top / travel) : 1, measure());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={ref}
      // starting values live in classes, not the style prop: paint() owns the inline style and a re-render must not reset it
      className="relative h-svh [--accent:#dcc48f] [--earth:#05091d] [--fg:#f4efe6] [--horizon:#18234a] [--middle:#0d1636] [--night:1] [--spin:-20deg] [--sun-o:0] [--sun-x:6%] [--sun-y:90%] [--sun:#ff9a5c] [--zenith:#060b20] [--zoom:0.94] [--birds-o:0] [--birds-x:-20%] [--birds-y:24%] [--birds-dir:1] [--flap-a:1] [--flap-b:1] [--w0-x:-50vw] [--w1-x:-50vw] [--w0-y:0px] [--w1-y:0px] [--w0-leg:0deg] [--w1-leg:0deg] [--bow:0deg] motion-safe:h-[320svh]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-svh overflow-hidden bg-[linear-gradient(to_bottom,var(--zenith),var(--middle)_58%,var(--horizon)_82%)]"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute top-full left-1/2 size-[260vmax] -translate-1/2 rotate-(--spin) opacity-(--night)">
            <div className="size-full bg-size-[1000px]" style={{ backgroundImage: STARFIELD }} />
          </div>
          <div className="absolute top-(--sun-y) left-(--sun-x) size-[clamp(5rem,13vmin,9rem)] -translate-1/2 rounded-full bg-(--sun) opacity-(--sun-o) shadow-[0_0_80px_30px_var(--sun),0_0_240px_120px_color-mix(in_srgb,var(--sun)_35%,transparent)]" />
          <svg
            viewBox="-60 0 120 240"
            className="absolute bottom-[3svh] left-[70%] h-[clamp(9rem,26svh,17rem)] -translate-x-1/2 overflow-visible fill-(--earth)"
          >
            <circle cx="0" cy="76" r="44" className="fill-gilt-light opacity-[calc(var(--night)*0.16)] blur-lg" />
            <rect x="-12" y="98" width="24" height="142" />
            <rect x="-17" y="92" width="34" height="7" />
            <rect x="-21" y="48" width="42" height="46" />
            <path d="M-28 51 0 24 28 51Z" />
            <rect x="-1.5" y="2" width="3" height="24" />
            <rect x="-7.5" y="9" width="15" height="3" />
            <path d="M-11 88V67a11 11 0 0 1 22 0V88Z" className="fill-gilt-light opacity-(--night)" />
          </svg>
          <div className="absolute top-(--birds-y) left-(--birds-x) aspect-[2/1] w-[clamp(8rem,13vw,13rem)] scale-x-(--birds-dir) opacity-(--birds-o)">
            {BIRDS.map(([x, y, flap], i) => (
              <svg
                key={i}
                viewBox="-10 -6 20 8"
                className="absolute w-[22%] overflow-visible fill-none stroke-(--earth) stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]"
                style={{ left: `${50 + x * 10}%`, top: `${y * 10}%` }}
              >
                <path d="M-10 -2Q-5 -7 0 0Q5 -7 10 -2" className="origin-center" style={{ scale: `1 var(--flap-${flap})` }} />
              </svg>
            ))}
          </div>
          <Walker n={1} coat="M15 20Q22 16 29 20L33 74Q22 77 11 74Z" />
          <Walker n={0} coat="M15 20Q22 16 29 20L31 62Q22 65 13 62Z" />
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="xMidYMax slice"
            className="absolute inset-x-0 bottom-0 h-[24svh] w-full fill-(--earth)"
          >
            <path d={GROUND_PATH} />
          </svg>
        </div>

        <figure className="relative container-page flex h-full flex-col items-center justify-center pt-[4.25rem] pb-[18svh] text-center text-(--fg)">
          <p className="eyebrow text-(--fg)! opacity-80">Gietrzwałd, 1877</p>
          <blockquote className="script mt-6 max-w-[17ch] scale-(--zoom) text-[clamp(3rem,8.4vw,8.5rem)] leading-[0.86] [text-shadow:0_2px_30px_rgb(5_10_30/calc(var(--night)*0.5))]">
            „Życzę sobie, abyście codziennie odmawiali <span className="text-(--accent)">różaniec</span>.”
          </blockquote>
          <figcaption className="mt-8 max-w-xl text-[0.9375rem] text-balance opacity-75">
            Słowa Matki Bożej do Justyny Szafryńskiej i Barbary Samulowskiej
          </figcaption>
        </figure>

      </div>
    </section>
  );
}
