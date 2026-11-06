"use client";

import { useEffect, useState } from "react";
import { getHomeProjectionWindow, observeHomeProjectionClock } from "./home-projection";

/** Home refreshes at its end-of-day cutoff as well as the agency date boundary. */
export function useHomeProjectionClock(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const observer = observeHomeProjectionClock((current) => setNow((previous) => {
      const before = getHomeProjectionWindow(previous), after = getHomeProjectionWindow(current);
      return before?.today === after?.today && before?.throughDate === after?.throughDate ? previous : current;
    }), { now: () => new Date(), schedule: (callback, delay) => window.setTimeout(callback, delay),
      cancel: (timer) => window.clearTimeout(timer) });
    const refresh = () => { if (document.visibilityState === "visible") observer.refresh(); };
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      observer.stop();
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return now;
}
