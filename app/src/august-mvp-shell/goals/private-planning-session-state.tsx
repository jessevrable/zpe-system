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
import type { RepId } from "../mvp-setup/types";
import { useAgencyDateClock } from "../stats/agency-date-clock";
import { getCurrentRepStatsPeriods } from "../stats/periods";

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

  return (
    <PrivatePlanningSessionScope
      currentRepId={currentRepId}
      key={currentRepId ?? state.kind}
    >
      {children}
    </PrivatePlanningSessionScope>
  );
}

function PrivatePlanningSessionScope({
  children,
  currentRepId,
}: {
  children: ReactNode;
  currentRepId: RepId | undefined;
}) {
  const now = useAgencyDateClock();
  const currentPeriodKey = useMemo(
    () => getCurrentRepStatsPeriods(now).find((period) => period.kind === "month")?.key,
    [now],
  );
  const [targetValue, setTargetValue] = useState<number | undefined>();

  const setSessionTargetValue = useCallback((value: number | undefined) => {
    if (!currentRepId) {
      setTargetValue(undefined);
      return;
    }

    setTargetValue(normalizePlanningValue(value));
  }, [currentRepId]);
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
