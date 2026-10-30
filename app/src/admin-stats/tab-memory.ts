export type AdminStatsTabChoice = { repId?: string; monthSelection: string };
let memory: { identity: string; choice: AdminStatsTabChoice } | undefined;
/** UI choices only, scoped to the current Admin identity/capabilities; no report data or Activity identity. */
export function readAdminStatsTabChoice(identity: string): AdminStatsTabChoice {
  return memory?.identity === identity ? { ...memory.choice } : { monthSelection: "" };
}
export function rememberAdminStatsTabChoice(identity: string, choice: AdminStatsTabChoice): void {
  memory = { identity, choice: { ...(choice.repId === undefined ? {} : { repId: choice.repId }), monthSelection: choice.monthSelection } };
}
