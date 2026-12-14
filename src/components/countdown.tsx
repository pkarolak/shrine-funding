"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
};

const getMinute = () => Math.floor(Date.now() / 60_000);

export function Countdown({ target, className }: { target: string; className?: string }) {
  const minute = useSyncExternalStore(subscribe, getMinute, () => null);
  const units =
    minute === null
      ? null
      : (() => {
          const diff = Math.max(0, new Date(target).getTime() - minute * 60_000);
          return [
            { value: Math.floor(diff / 86_400_000), label: "dni" },
            { value: Math.floor((diff / 3_600_000) % 24), label: "godz." },
            { value: Math.floor((diff / 60_000) % 60), label: "min" },
          ];
        })();

  return (
    <div className={className} aria-live="off">
      <p className="mb-2 font-display text-xs tracking-[0.25em] text-gold-light uppercase">Do jubileuszu 27 czerwca 2027</p>
      <div className="flex gap-3">
        {(units ?? [
          { value: null, label: "dni" },
          { value: null, label: "godz." },
          { value: null, label: "min" },
        ]).map((u) => (
          <div
            key={u.label}
            className="min-w-[4.5rem] rounded-md border border-gold-light/30 bg-ivory/5 px-3 py-2 text-center"
          >
            <span className="block font-display text-2xl text-ivory tabular-nums">
              {u.value === null ? "—" : u.value}
            </span>
            <span className="text-xs text-sky/75">{u.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
