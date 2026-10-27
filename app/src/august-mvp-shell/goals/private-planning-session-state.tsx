"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  resolveAuthenticatedPersonalRepContext,
  useAuthSession,
} from "../../auth";
import { useAgencyDateClock } from "../stats/agency-date-clock";
import { getCurrentRepStatsPeriods } from "../stats/periods";
import { getActivityRepositorySessionKey } from "../activity/activity-request-lifetime";

type PrivatePlanningSessionContextValue = {
  officialBaselineValue: number | undefined;
  periodKey: string | undefined;
  seedTargetValue: number | undefined;
  setSessionTargetValue: (value: number | undefined) => void;
  sessionOnly: true;
  targetValue: number | undefined;
  visibility: "PRIVATE_PERSONAL_DISPLAY_ONLY";
};

const PrivatePlanningSessionContext =
  createContext<PrivatePlanningSessionContextValue | undefined>(undefined);

function normalizePlanningValue(value: number | undefined): number | undefined {
  if (value === undefined || !Number.isFinite(value)) {
    return undefined;
  }

  return Math.max(0, Math.round(value));
}

export function PrivatePlanningSessionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { state } = useAuthSession();
  const personalRep = resolveAuthenticatedPersonalRepContext(state);
  const currentRepId = personalRep.kind === "resolved" ? personalRep.context.rep.id : undefined;

  const scope = getActivityRepositorySessionKey(state);
  const now = useAgencyDateClock();
  const currentPeriodKey = useMemo(
    () => getCurrentRepStatsPeriods(now).find((period) => period.kind === "month")?.key,
    [now],
  );
  // Reset only private state when personal identity changes; never remount
  // administrative children because optional Rep participation changed.
  const [planning, setPlanning] = useState<{ scope: string; targetValue: number | undefined }>(() => ({ scope, targetValue: undefined }));
  if (planning.scope !== scope) setPlanning({ scope, targetValue: undefined });
  const targetValue = planning.scope === scope ? planning.targetValue : undefined;

  const setSessionTargetValue = useCallback((value: number | undefined) => {
    if (!currentRepId) {
      setPlanning({ scope, targetValue: undefined });
      return;
    }

    setPlanning({ scope, targetValue: normalizePlanningValue(value) });
  }, [currentRepId, scope]);
  const value = useMemo(
    () => ({
      officialBaselineValue: undefined,
      periodKey: currentRepId ? currentPeriodKey : undefined,
      seedTargetValue: undefined,
      setSessionTargetValue,
      sessionOnly: true as const,
      targetValue,
      visibility: "PRIVATE_PERSONAL_DISPLAY_ONLY" as const,
    }),
    [currentPeriodKey, currentRepId, setSessionTargetValue, targetValue],
  );

  return (
    <PrivatePlanningSessionContext.Provider value={value}>
      {children}
    </PrivatePlanningSessionContext.Provider>
  );
}

export function usePrivatePlanningSession(): PrivatePlanningSessionContextValue {
  const value = useContext(PrivatePlanningSessionContext);

  if (!value) {
    throw new Error(
      "PrivatePlanningSessionProvider is required before using private planning state.",
    );
  }

  return value;
}
