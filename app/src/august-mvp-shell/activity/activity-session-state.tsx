"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ActivityDogfoodRow } from "./types";

type ActivityDogfoodContextValue = {
  rows: readonly ActivityDogfoodRow[];
  saveActivityRow: (row: ActivityDogfoodRow) => void;
  resetActivityRows: () => void;
};

const ActivityDogfoodContext = createContext<ActivityDogfoodContextValue | undefined>(
  undefined,
);

export function ActivityDogfoodProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState<ActivityDogfoodRow[]>([]);

  const saveActivityRow = useCallback((row: ActivityDogfoodRow) => {
    setRows((currentRows) => {
      const replacementIndex = currentRows.findIndex(
        (candidate) =>
          candidate.affectedRepId === row.affectedRepId && candidate.date === row.date,
      );

      if (replacementIndex === -1) {
        return [...currentRows, row];
      }

      return currentRows.map((candidate, index) =>
        index === replacementIndex ? row : candidate,
      );
    });
  }, []);

  const resetActivityRows = useCallback(() => {
    setRows([]);
  }, []);

  const value = useMemo(
    () => ({
      rows,
      saveActivityRow,
      resetActivityRows,
    }),
    [rows, resetActivityRows, saveActivityRow],
  );

  return (
    <ActivityDogfoodContext.Provider value={value}>
      {children}
    </ActivityDogfoodContext.Provider>
  );
}

export function useActivityDogfoodState(): ActivityDogfoodContextValue {
  const value = useContext(ActivityDogfoodContext);

  if (!value) {
    throw new Error("ActivityDogfoodProvider is required before using Activity dogfood state.");
  }

  return value;
}
