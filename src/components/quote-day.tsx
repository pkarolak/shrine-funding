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

function paint(el: HTMLElement, clock: HTMLElement | null, p: number) {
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

  if (clock) {
    const minutes = Math.floor(((4 + p * 24) % 24) * 60);
    clock.textContent = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  }
}

export function QuoteDay() {
  const ref = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(el, clock.current, 0.97);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      paint(el, clock.current, travel > 0 ? clamp01(-rect.top / travel) : 1);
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
      className="relative h-svh motion-safe:h-[320svh]"
      style={
        {
          "--zenith": "#060b20",
          "--middle": "#0d1636",
          "--horizon": "#18234a",
          "--earth": "#05091d",
          "--fg": "#f4efe6",
          "--accent": "#dcc48f",
          "--night": 1,
          "--sun-x": "6%",
          "--sun-y": "90%",
          "--sun-o": 0,
          "--sun": "#ff9a5c",
          "--spin": "-20deg",
          "--zoom": 0.94,
        } as React.CSSProperties
      }
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-[linear-gradient(to_bottom,var(--zenith),var(--middle)_58%,var(--horizon)_82%)]">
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
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="xMidYMax slice"
            className="absolute inset-x-0 bottom-0 h-[24svh] w-full fill-(--earth)"
          >
            <path d="M0 168C220 140 470 146 720 156S1190 182 1440 146V240H0Z" />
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

        <span
          ref={clock}
          aria-hidden="true"
          className="figure absolute right-5 bottom-5 text-sm text-paper/70 sm:right-8 sm:bottom-7"
        >
          04:00
        </span>
      </div>
    </section>
  );
}
