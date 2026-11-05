/** Fixed personal permissions, distinct from the user's single access role. */
export const PERSONAL_REP_CAPABILITIES = [
  "VIEW_OWN_ACTIVITY", "EDIT_OWN_RECENT_ACTIVITY", "VIEW_HOME_REP_MODE",
  "VIEW_OWN_GOALS", "VIEW_OWN_STATS", "VIEW_PRIVATE_PLANNING", "EDIT_OWN_PRIVATE_PLANNING",
] as const;

export function hasRepParticipation(user: { role: string; repParticipation?: boolean }): boolean {
  return user.role === "REP" ||
    ((user.role === "ADMIN" || user.role === "MANAGER") && user.repParticipation === true);
}
