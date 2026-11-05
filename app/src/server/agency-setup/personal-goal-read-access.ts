import type { AuthenticatedOperationalContext } from "../../auth/auth-session";
import { PERSONAL_REP_CAPABILITIES } from "../../auth/rep-participation";
import { getAgencyCalendarDate } from "../../august-mvp-shell/activity/agency-calendar";
import type { OwnOfficialGoalScope } from "../../official-goals/own-goal-state";

/** A verified Admin's agency scope never substitutes for its separately resolved OWN_REP. */
export function ownOfficialGoalReadScope(context: AuthenticatedOperationalContext, now = new Date()): OwnOfficialGoalScope | undefined {
  if (context.role !== "REP" && context.role !== "ADMIN" && context.role !== "MANAGER") return;
  const own = context.role === "REP" ? context :
    context.repParticipation === true ? context.personalRep : undefined;
  if (!own || own.scope !== "OWN_REP" || !own.rep.id || !context.user.id || !context.user.agencyId ||
    !own.capabilities.includes("VIEW_OWN_GOALS") ||
    (context.role !== "REP" && !PERSONAL_REP_CAPABILITIES.every((capability) => own.capabilities.includes(capability)))) return;
  const date = getAgencyCalendarDate(now);
  if (!date) return;
  return { userId: context.user.id, agencyId: context.user.agencyId, repId: own.rep.id, date, month: date.slice(0, 7) };
}
