import type { AuthenticatedOperationalContext } from "./auth-session";

/** Administrative editor lifetime follows the account, not optional Rep availability. */
export function getAdministrativeWorkspaceKey(context: AuthenticatedOperationalContext): string {
  return JSON.stringify([context.user.agencyId, context.user.id, context.role]);
}
