import type { RepId } from "../mvp-setup/types";
import type { PersonalActivityReadState } from "../stats/activity-read-state";
import { buildPersonalActivityPeriodRollup } from "../stats/personal-progress";
import type { ActivityOfficialRow } from "./types";

export function buildSavedActivityMonthSummary({
  activityReadState,
  monthDate,
  repId,
  rows,
}: {
  activityReadState: PersonalActivityReadState;
  monthDate: Date;
  repId: RepId | undefined;
  rows: readonly ActivityOfficialRow[];
}) {
  // Activity supplies its visible month from the existing agency-calendar logic.
  // These are calendar-date bounds, not a new instant-to-date/timezone policy.
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  return buildPersonalActivityPeriodRollup({
    activityReadState,
    repId,
    rows,
    period: {
      kind: "month",
      key: `${year}-${String(month + 1).padStart(2, "0")}`,
      label: "Month",
      rangeLabel: new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(monthDate),
      startsAt: new Date(year, month, 1),
      endsAt: new Date(year, month + 1, 0),
    },
  });
}
