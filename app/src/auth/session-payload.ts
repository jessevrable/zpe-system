import type { AuthenticatedOperationalContext } from "./auth-session";
import { PERSONAL_REP_CAPABILITIES } from "./rep-participation";

export function isAuthenticatedPayload(
  value: unknown,
): value is { ok: true; context: AuthenticatedOperationalContext } {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as {
    ok?: unknown;
    context?: {
      user?: { id?: unknown; displayName?: unknown; agencyId?: unknown; email?: unknown };
      rep?: { id?: unknown; displayName?: unknown };
      capabilities?: unknown;
      role?: unknown;
      scope?: unknown;
      repParticipation?: unknown;
      personalRep?: { capabilities?: unknown; scope?: unknown; rep?: { id?: unknown; displayName?: unknown } };
    };
  };
  const context = candidate.context;

  const hasBaseContext =
    candidate.ok === true &&
    typeof context?.user?.id === "string" &&
    typeof context.user.displayName === "string" &&
    typeof context.user.agencyId === "string" &&
    typeof context.user.email === "string" && context.user.email.trim().length > 0 &&
    Array.isArray(context.capabilities) &&
    context.capabilities.every((capability) => typeof capability === "string");

  if (!hasBaseContext || !context) {
    return false;
  }

  if (context.role === "ADMIN" || context.role === "MANAGER") {
    const personal = context.personalRep;
    const personalCapabilities = personal?.capabilities;
    return (context.role === "ADMIN" ? context.scope === "AGENCY" :
      context.scope === "PERSONAL" && context.repParticipation === true &&
      Array.isArray(context.capabilities) && context.capabilities.length === 0) &&
      (context.repParticipation === undefined || typeof context.repParticipation === "boolean") &&
      (context.role === "ADMIN" && personal === undefined || (context.repParticipation === true && personal?.scope === "OWN_REP" &&
        typeof personal.rep?.id === "string" && personal.rep.id.trim().length > 0 &&
        typeof personal.rep.displayName === "string" && personal.rep.displayName.trim().length > 0 &&
        Array.isArray(personalCapabilities) && personalCapabilities.length === PERSONAL_REP_CAPABILITIES.length && personalCapabilities.every((permission) => typeof permission === "string") &&
        PERSONAL_REP_CAPABILITIES.every((permission) => personalCapabilities.includes(permission))));
  }

  return (
    context.role === "REP" &&
    context.scope === "OWN_REP" &&
    typeof context.rep?.id === "string" &&
    typeof context.rep.displayName === "string"
  );
}
