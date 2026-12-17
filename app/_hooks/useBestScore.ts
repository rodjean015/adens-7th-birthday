import { useCallback, useSyncExternalStore } from "react";

/* Best scores live in localStorage so they survive a reload on this device. */
const CHANGE_EVENT = "arcade-best-score";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(CHANGE_EVENT, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(CHANGE_EVENT, listener);
  };
}

function read(key: string): number | null {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? null : Number(value);
  } catch {
    return null; // storage blocked (private mode, etc.)
  }
}

/**
 * The best score saved for one game, and a function that records a new
 * score and returns true if it beat the old best.
 */
export function useBestScore(game: string, lowerIsBetter = false) {
  const key = `arcade-best:${game}`;
  const best = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );

  const submit = useCallback(
    (score: number) => {
      const previous = read(key);
      const isBest = previous === null || (lowerIsBetter ? score < previous : score > previous);
      if (!isBest) return false;
      try {
        window.localStorage.setItem(key, String(score));
      } catch {
        // Can't save; the score still counts as a best for this round.
      }
      window.dispatchEvent(new Event(CHANGE_EVENT));
      return true;
    },
    [key, lowerIsBetter],
  );

  return [best, submit] as const;
}
