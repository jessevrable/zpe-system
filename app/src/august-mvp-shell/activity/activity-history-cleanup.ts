"use client";

import { useCallback, useEffect, useRef } from "react";

const restorationHolds = new WeakMap<History, { count: number; prior: ScrollRestoration }>();

export function pushActivityHistoryGuard(state: object, url: string, restoration: ScrollRestoration) {
  // Restoration is entry-specific. Mark the destination underneath the guard
  // manual, while the newly pushed sentinel retains its ordinary browser mode.
  window.history.scrollRestoration = "manual";
  try { window.history.pushState(state, "", url); }
  finally { window.history.scrollRestoration = restoration; }
}

/** Removing the same-URL pending sentinel is housekeeping, not user navigation. */
export function useActivityHistoryCleanup() {
  const cleanups = useRef(new Set<() => void>());
  useEffect(() => {
    const pending = cleanups.current;
    return () => { for (const cleanup of [...pending]) cleanup(); };
  }, []);

  return useCallback((restoration: ScrollRestoration) => {
    const history = window.history;
    let hold = restorationHolds.get(history);
    if (!hold) {
      hold = { count: 0, prior: restoration };
      restorationHolds.set(history, hold);
    }
    hold.count += 1;
    history.scrollRestoration = "manual";
    let done = false;
    let firstFrame: number | undefined, secondFrame: number | undefined;
    const cleanup = () => {
      if (done) return;
      done = true;
      window.clearTimeout(timeout);
      window.removeEventListener("popstate", traversed);
      if (firstFrame !== undefined) window.cancelAnimationFrame(firstFrame);
      if (secondFrame !== undefined) window.cancelAnimationFrame(secondFrame);
      const current = restorationHolds.get(history);
      if (current && --current.count === 0) {
        history.scrollRestoration = current.prior;
        restorationHolds.delete(history);
      }
      cleanups.current.delete(cleanup);
    };
    const traversed = () => {
      // The browser restores scroll after popstate. Leave that housekeeping
      // traversal manual, then reinstate the user's normal Back behavior.
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(cleanup);
      });
    };
    const timeout = window.setTimeout(cleanup, 1000);
    cleanups.current.add(cleanup);
    window.addEventListener("popstate", traversed, { once: true });
    try { history.back(); } catch { cleanup(); }
  }, []);
}
