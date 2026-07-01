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
  currentPrivatePlanningTarget,
  currentRepOfficialGoal,
  setupData,
} from "../mvp-setup";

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
  const [targetValue, setTargetValue] = useState<number | undefined>(
    currentPrivatePlanningTarget?.targetValue,
  );
  const setSessionTargetValue = useCallback((value: number | undefined) => {
    setTargetValue(normalizePlanningValue(value));
  }, []);
  const value = useMemo(
    () => ({
      officialBaselineValue: currentRepOfficialGoal?.targetValue,
      periodKey:
        currentPrivatePlanningTarget?.periodKey ??
        currentRepOfficialGoal?.periodKey ??
        setupData.periodKey,
      seedTargetValue: currentPrivatePlanningTarget?.targetValue,
      setSessionTargetValue,
      sessionOnly: true as const,
      targetValue,
      visibility: "PRIVATE_PERSONAL_DISPLAY_ONLY" as const,
    }),
    [setSessionTargetValue, targetValue],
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
