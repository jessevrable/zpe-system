"use client";

import { createContext, useContext } from "react";
import type { ActivityContextIntent } from "./activity-context-navigation";

export const ActivityContextIntentContext = createContext<ActivityContextIntent>({ kind: "none" });
export function useActivityContextIntent() { return useContext(ActivityContextIntentContext); }
