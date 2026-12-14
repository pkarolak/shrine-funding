"use client";

import { useSyncExternalStore } from "react";

import type { Brick, TalentCategory } from "@/lib/data";

export type SubmittedTalent = {
  code: string;
  title: string;
  category: TalentCategory;
  suggested: number;
  author: string;
  status: "do moderacji" | "opublikowany" | "odrzucony";
};

type DemoState = {
  user: { email: string; name: string } | null;
  bricks: Brick[];
  talents: SubmittedTalent[];
  confirmedBricks: string[];
};

const KEY = "kaplica-demo-v1";
const empty: DemoState = { user: null, bricks: [], talents: [], confirmedBricks: [] };
const listeners = new Set<() => void>();
let cache: DemoState | null = null;

function read(): DemoState {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    cache = empty;
  }
  return cache!;
}

export function updateDemo(fn: (s: DemoState) => DemoState) {
  cache = fn(read());
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {}
  listeners.forEach((l) => l());
}

export function resetDemo() {
  updateDemo(() => empty);
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export function useDemo(): DemoState & { ready: boolean } {
  const state = useSyncExternalStore(subscribe, read, () => null);
  return state ? { ...state, ready: true } : { ...empty, ready: false };
}
