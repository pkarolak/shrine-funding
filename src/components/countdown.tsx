"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

const getHour = () => Math.floor(Date.now() / 3_600_000);

export function DaysLeft({ target }: { target: string }) {
  const hour = useSyncExternalStore(subscribe, getHour, () => null);
  if (hour === null) return <span className="inline-block w-8">—</span>;
  const days = Math.max(0, Math.ceil((new Date(target).getTime() - hour * 3_600_000) / 86_400_000));
  return <span className="tabular-nums">{days}</span>;
}
