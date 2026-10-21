"use client";

import { useEffect, useState } from "react";
import { getAgencyCalendarDate } from "../activity/agency-calendar";

/** Refresh period-bound personal views when the agency date changes. */
export function useAgencyDateClock(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const refresh = () => {
      const current = new Date();
      setNow((previous) =>
        getAgencyCalendarDate(previous) === getAgencyCalendarDate(current)
          ? previous
          : current,
      );
    };

    refresh();
    const interval = window.setInterval(refresh, 60_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return now;
}
