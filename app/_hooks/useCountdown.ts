import { useSyncExternalStore } from "react";

export type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
};

/* A tiny once-per-second clock store shared by every subscriber. */
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(listener: () => void) {
  listeners.add(listener);
  timer ??= setInterval(() => listeners.forEach((l) => l()), 1000);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const getNowInSeconds = () => Math.floor(Date.now() / 1000);
/** The server can't know "now", so it renders placeholders instead. */
const getServerSnapshot = () => null;

export function useCountdown(targetISO: string): TimeLeft | null {
  const now = useSyncExternalStore(subscribe, getNowInSeconds, getServerSnapshot);
  if (now === null) return null;

  const target = Math.floor(new Date(targetISO).getTime() / 1000);
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / 86_400),
    hours: Math.floor((diff % 86_400) / 3_600),
    minutes: Math.floor((diff % 3_600) / 60),
    seconds: diff % 60,
    isOver: diff === 0,
  };
}
