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

const THIGH = 42;
const SHIN = 40;
const WALKER_SCALE = [1, 0.93];

// hip and knee angles for one leg at gait phase f; positive rotation swings a limb backwards
function leg(f: number, amp: number): [number, number] {
  return [-24 * Math.sin(f) * amp, (4 + 52 * Math.max(0, Math.cos(f)) ** 1.5) * amp];
}

const footDepth = ([hip, knee]: [number, number]) => {
  const rad = Math.PI / 180;
  return THIGH * Math.cos(hip * rad) + SHIN * Math.cos((hip + knee) * rad);
};

// when each walker raises [start, end] and lowers [start, end] their hands at the shrine
const PRAYER = [
  [0.552, 0.586, 0.604, 0.628],
  [0.563, 0.594, 0.597, 0.621],
];

// one part of the gesture runs over [from, to] of the raise, and in reverse order on the way down
function gesture(p: number, [a, b, c, d]: number[], from: number, to: number) {
  return smooth(a + from * (b - a), a + to * (b - a), p) * (1 - smooth(c + (1 - to) * (d - c), c + (1 - from) * (d - c), p));
}

function paintWalkers(s: CSSStyleDeclaration, p: number, stage: Stage) {
  const shrine = Math.min(272, Math.max(144, stage.height * 0.26));
  const front = stage.width * 0.7 - shrine * 0.17 - stage.walker * 0.2;
  [front, front - stage.walker * 0.42].forEach((stop, i) => {
    const [x, speed] = walk(p, stop, stage);
    const amp = Math.min(1, speed);
    const f = (x / (stage.walker * 0.85)) * 2 * Math.PI + i * 1.3;
    const near = leg(f, amp);
    const far = leg(f + Math.PI, amp);
    // the planted foot stays on the ground, so the body dips as the legs spread
    const dip = (THIGH + SHIN - Math.max(footDepth(near), footDepth(far))) * ((stage.walker * WALKER_SCALE[i]) / 172);
    const arm = 20 * Math.sin(f) * amp;
    const v = (name: string, deg: number) => s.setProperty(`--w${i}-${name}`, `${deg.toFixed(1)}deg`);
    s.setProperty(`--w${i}-x`, `${x.toFixed(1)}px`);
    s.setProperty(`--w${i}-y`, `${(groundAt(x, stage) - dip).toFixed(1)}px`);
    v("hn", near[0]);
    v("kn", near[1]);
    v("hf", far[0]);
    v("kf", far[1]);
    // the forearms come up first, the shoulders follow and the head bows once the hands meet
    const prayer = PRAYER[i];
    v("sn", arm - 14 * gesture(p, prayer, 0.2, 0.85));
    v("sf", -arm - 10 * gesture(p, prayer, 0.3, 0.95));
    v("en", -8 - 10 * amp - 120 * gesture(p, prayer, 0, 0.7));
    v("ef", -8 - 10 * amp - 124 * gesture(p, prayer, 0.1, 0.8));
    v("bow", (i ? 16 : 22) * gesture(p, prayer, 0.55, 1));
  });
}

function paintBirds(s: CSSStyleDeclaration, p: number) {
  // a flock crosses the morning sky once, left to right, climbing to clear the shrine
  const t = (p - 0.24) / 0.3;
  const flying = t > 0 && t < 1;
  s.setProperty("--birds-o", flying ? "1" : "0");
  if (!flying) return;
  s.setProperty("--birds-x", `${(-15 + 130 * t).toFixed(2)}%`);
  s.setProperty("--birds-y", `${(71 - 9 * t + 1.5 * Math.sin(t * 6)).toFixed(2)}%`);
  BIRDS.forEach(([, , , beats, offset], i) => {
    // wingbeats follow the distance flown, with a glide every few beats
    const phase = (t * beats + offset) * 2 * Math.PI;
    const gliding = (Math.floor(phase / (2 * Math.PI)) + i) % 5 === 4;
    // 1 is wings raised, 0 edge-on to us, below 0 the downstroke
    s.setProperty(`--b${i}-wing`, (gliding ? 0.5 : 0.35 + 0.65 * Math.sin(phase)).toFixed(3));
    s.setProperty(`--b${i}-lift`, `${(gliding ? 0 : -4 * (1 - Math.cos(phase))).toFixed(2)}%`);
  });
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

// [x, y, size, wingbeats while crossing the sky, phase]
const BIRDS: [number, number, number, number, number][] = [
  [0.5, 0, 1, 15, 0],
  [-2.5, 1.4, 0.9, 16.5, 0.35],
  [-2.1, -1.6, 0.95, 15.5, 0.7],
  [-4.6, 2.5, 0.8, 17.5, 0.2],
  [-4.4, -0.3, 0.85, 14.5, 0.55],
  [-6.6, 1.2, 0.72, 17, 0.85],
];

// seen from the side, heading right; the wing hangs from the shoulder at 0,0
const BIRD_BODY =
  "M5.8 -0.2L4.7 -0.6C4.4 -1.4 3.4 -1.6 2.8 -1.1C1.8 -0.6 0 -0.5 -1.6 -0.3C-3 -0.2 -4.2 0 -5.2 -0.3L-6.6 -0.9L-6 0.3L-6.6 1.1L-5 0.6C-3.6 0.9 -1.6 1 0.2 0.9C1.8 0.8 3.2 0.5 4 0L4.8 0.1Z";
const BIRD_WING = "M-1.6 0.3C-2 -3 -3.4 -6.6 -6.4 -10.4C-2.8 -8.8 0.4 -5 2 0.3Z";

function Bird({ n }: { n: number }) {
  const wing = { scale: `1 var(--b${n}-wing, 1)` };
  return (
    <>
      <g style={{ translate: "1.2px -0.5px" }}>
        <path d={BIRD_WING} style={wing} className="opacity-70" />
      </g>
      <path d={BIRD_BODY} />
      <g style={{ translate: "0.4px -0.3px" }}>
        <path d={BIRD_WING} style={wing} />
      </g>
    </>
  );
}


// a limb hanging down from its joint at 0 0, tapering from w1 to w2 over its length
const limb = (length: number, w1: number, w2: number) =>
  `M${-w1 / 2} 0L${-w2 / 2} ${length}A${w2 / 2} ${w2 / 2} 0 0 0 ${w2 / 2} ${length}L${w1 / 2} 0A${w1 / 2} ${w1 / 2} 0 0 0 ${-w1 / 2} 0Z`;

type Figure = {
  body: string;
  head: string;
  bun?: [number, number, number];
  thigh: [number, number];
  shin: [number, number];
  shoe: string;
  arm: [number, number];
  forearm: [number, number];
};

const FIGURES: Figure[] = [
  {
    // a man in a short jacket
    body: "M26.5 25.5C24 28 22 32 22 37.5C22 50 23.6 62 23.6 72C23.6 80 22.6 86 22.8 92.5C28 94 33.5 94 38.9 92.5C39.1 80 40.1 70 40.4 60C40.8 50 41.4 41 40.2 36C39.2 31.5 37 27.8 34.6 25.5Z",
    head: "M-5.5 -11C-5.5 -16.5 -1.5 -19.5 2.5 -19.5C6.5 -19.5 8.5 -16.5 8.5 -13C8.5 -11.8 8.2 -10.8 8.6 -10L10 -7.6C10.2 -7.2 9.9 -6.8 9.4 -6.8L8.6 -6.7C8.7 -5.5 8.4 -4 7.6 -3.4C6.6 -2.8 5.2 -2.8 4 -3L4.2 3H-3.8L-3.8 -4C-4.8 -5.6 -5.5 -8 -5.5 -11Z",
    thigh: [13, 8.5],
    shin: [8.2, 5],
    shoe: "M-4.2 -2.5C-4.4 2.6 -3.6 5 -0.6 5H11.2C13.4 5 14 2.8 12.5 1.3C10.6 -0.6 6 -1.2 2.8 -3Z",
    arm: [8.6, 6.4],
    forearm: [6.2, 4.4],
  },
  {
    // a woman in a long flared coat, hair in a bun
    body: "M27 26C25 28.5 23.6 32.5 23.6 37C23.6 46 24.6 54 24.6 61.5C21 82 17 108 15.5 129C25.5 131 35.5 131 45.5 129C44 108 40.6 82 37.6 61.5C38.6 55 39.8 47 39.4 40C39 33.5 36.8 28.8 34 26Z",
    head: "M-5 -11C-5 -16 -1.5 -19 2.5 -19C6.2 -19 8.2 -16.3 8.2 -13C8.2 -11.8 8 -10.9 8.3 -10.2L9.5 -8C9.7 -7.6 9.4 -7.2 9 -7.2L8.3 -7.1C8.3 -5.8 8 -4.4 7.2 -3.8C6.3 -3.2 5 -3.1 3.8 -3.3L4 3H-3.4L-3.4 -4.2C-4.3 -5.8 -5 -8 -5 -11Z",
    bun: [-4, -12.4, 4.2],
    thigh: [11, 7.4],
    shin: [6.8, 4.2],
    shoe: "M-3.2 -2.5C-3.4 2 -2.8 4.2 -0.4 4.2H8.6C10.4 4.2 10.8 2.6 9.6 1.4C8 -0.2 4.6 -0.8 2.2 -2.6Z",
    arm: [7.8, 5.8],
    forearm: [5.6, 4],
  },
];

function Leg({ n, side, figure }: { n: 0 | 1; side: "n" | "f"; figure: Figure }) {
  return (
    <g style={{ translate: "30px 88px", rotate: `var(--w${n}-h${side})` }}>
      <path d={limb(THIGH, ...figure.thigh)} />
      <g style={{ translate: `0 ${THIGH}px`, rotate: `var(--w${n}-k${side})` }}>
        <path d={limb(SHIN, ...figure.shin)} />
        <path d={figure.shoe} transform={`translate(0 ${SHIN})`} />
      </g>
    </g>
  );
}

function Arm({ n, side, figure }: { n: 0 | 1; side: "n" | "f"; figure: Figure }) {
  return (
    <g style={{ translate: "30.5px 34px", rotate: `var(--w${n}-s${side})` }}>
      <path d={limb(29, ...figure.arm)} />
      <g style={{ translate: "0 29px", rotate: `var(--w${n}-e${side})` }}>
        <path d={limb(25, ...figure.forearm)} />
        <ellipse cx="0.6" cy="27" rx={figure.forearm[1] * 0.68} ry={figure.forearm[1]} />
      </g>
    </g>
  );
}

function Walker({ n }: { n: 0 | 1 }) {
  const figure = FIGURES[n];
  return (
    <svg
      viewBox="0 0 60 172"
      className="absolute bottom-[calc(var(--y)-0.1rem)] left-(--x) h-[calc(clamp(9rem,26svh,17rem)*0.5*var(--scale))] -translate-x-1/2 overflow-visible fill-(--earth)"
      style={{ "--x": `var(--w${n}-x)`, "--y": `var(--w${n}-y)`, "--scale": WALKER_SCALE[n] } as React.CSSProperties}
    >
      <Arm n={n} side="f" figure={figure} />
      <Leg n={n} side="f" figure={figure} />
      <Leg n={n} side="n" figure={figure} />
      <path d={figure.body} />
      <g style={{ translate: "29.5px 26px", rotate: `var(--w${n}-bow)` }}>
        <path d={figure.head} />
        {figure.bun && <circle cx={figure.bun[0]} cy={figure.bun[1]} r={figure.bun[2]} />}
      </g>
      <Arm n={n} side="n" figure={figure} />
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
      className="relative h-svh [--accent:#dcc48f] [--earth:#05091d] [--fg:#f4efe6] [--horizon:#18234a] [--middle:#0d1636] [--night:1] [--spin:-20deg] [--sun-o:0] [--sun-x:6%] [--sun-y:90%] [--sun:#ff9a5c] [--zenith:#060b20] [--zoom:0.94] [--birds-o:0] [--birds-x:-20%] [--birds-y:24%] [--w0-x:-50vw] [--w1-x:-50vw] [--w0-y:0px] [--w1-y:0px] [--w0-bow:0deg] [--w1-bow:0deg] motion-safe:h-[320svh]"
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
          <div className="absolute top-(--birds-y) left-(--birds-x) aspect-[2/1] w-[clamp(8rem,13vw,13rem)] opacity-(--birds-o)">
            {BIRDS.map(([x, y, size], i) => (
              <svg
                key={i}
                viewBox="-9 -11 18 13"
                className="absolute overflow-visible fill-(--earth)"
                style={{
                  left: `${40 + x * 12}%`,
                  top: `${y * 10}%`,
                  width: `${20 * size}%`,
                  translate: `0 var(--b${i}-lift, 0)`,
                }}
              >
                <Bird n={i} />
              </svg>
            ))}
          </div>
          <Walker n={1} />
          <Walker n={0} />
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
