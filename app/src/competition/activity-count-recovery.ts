export type CountScope = {
  agencyId: string; userId: string; repId: string; monthKey: string;
  contestId: string; definitionVersion: number; dateKey: string; operationOrigin: "OWN_REP" | "ADMIN";
};
export type CountDraft = {
  scope: CountScope; counts: Record<string, string>; expectedVersion: number | null;
  commandId: string; requestCounts?: Record<string, number>;
  phase: "pending" | "saving" | "uncertain" | "conflict" | "failed";
  updatedAt: number; message?: string;
};
export type CountStorage = Pick<Storage, "getItem" | "setItem" | "removeItem" | "key" | "length">;
const prefix = "zpe:competition-count-pending:v1:";
const retention = 7 * 24 * 60 * 60 * 1000;
export function countDraftKey(scope: CountScope): string {
  return prefix + encodeURIComponent(JSON.stringify([scope.agencyId, scope.userId, scope.repId,
    scope.monthKey, scope.contestId, scope.definitionVersion, scope.dateKey, scope.operationOrigin]));
}
export function countDayKey(contestId: string, dateKey: string): string { return `${contestId}:${dateKey}`; }
export function parseCountInputs(values: Record<string, string>): Record<string, number> | undefined {
  const entries: [string, number][] = [];
  for (const [key, text] of Object.entries(values)) {
    if (text.trim() && !/^\d+$/.test(text.trim())) return;
    const quantity = text.trim() ? Number(text) : 0;
    if (!Number.isSafeInteger(quantity) || quantity < 0) return;
    entries.push([key, quantity]);
  }
  return Object.fromEntries(entries);
}
export function sameCountValues(left: Record<string, number>, right: Record<string, number>): boolean {
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length && keys.every((key) => left[key] === right[key]);
}
function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
export function parseCountDraft(value: unknown, now = Date.now()): CountDraft | undefined {
  if (!object(value) || !object(value.scope) || !object(value.counts)) return;
  const s = value.scope;
  if (![s.agencyId, s.userId, s.repId, s.contestId].every((v) => typeof v === "string" && !!v) ||
    typeof s.monthKey !== "string" || !/^\d{4}-\d{2}$/.test(s.monthKey) || typeof s.dateKey !== "string" ||
    !s.dateKey.startsWith(s.monthKey + "-") || !/^\d{4}-\d{2}-\d{2}$/.test(s.dateKey) ||
    !Number.isSafeInteger(s.definitionVersion) || Number(s.definitionVersion) < 1 ||
    !["OWN_REP", "ADMIN"].includes(String(s.operationOrigin)) ||
    !Object.entries(value.counts).every(([k, v]) => !!k && typeof v === "string") ||
    !(value.expectedVersion === null || (Number.isSafeInteger(value.expectedVersion) && Number(value.expectedVersion) >= 1)) ||
    typeof value.commandId !== "string" || !value.commandId || typeof value.updatedAt !== "number" ||
    value.updatedAt > now || now - value.updatedAt > retention ||
    !["pending", "saving", "uncertain", "conflict", "failed"].includes(String(value.phase))) return;
  if (value.requestCounts !== undefined && (!object(value.requestCounts) ||
    !Object.values(value.requestCounts).every((v) => Number.isSafeInteger(v) && Number(v) >= 0))) return;
  const record = value as CountDraft;
  return { ...record, phase: record.phase === "saving" ? "uncertain" : record.phase };
}
export function writeCountDraft(storage: CountStorage, draft: CountDraft): void {
  storage.setItem(countDraftKey(draft.scope), JSON.stringify(draft));
}
export function listCountDrafts(storage: CountStorage, scope: Pick<CountScope, "agencyId" | "userId" | "repId" | "monthKey">,
  now = Date.now()): CountDraft[] {
  const found: CountDraft[] = [];
  for (let i = storage.length - 1; i >= 0; i--) {
    const key = storage.key(i); if (!key?.startsWith(prefix)) continue;
    let draft: CountDraft | undefined;
    try { draft = parseCountDraft(JSON.parse(storage.getItem(key) ?? "null"), now); } catch { /* invalid device data */ }
    if (!draft || countDraftKey(draft.scope) !== key) { storage.removeItem(key); continue; }
    if (draft.scope.agencyId === scope.agencyId && draft.scope.userId === scope.userId &&
      draft.scope.repId === scope.repId && draft.scope.monthKey === scope.monthKey) found.push(draft);
  }
  return found;
}
export function removeMatchingCountDraft(storage: CountStorage, expected: CountDraft): boolean {
  const key = countDraftKey(expected.scope); const raw = storage.getItem(key); if (raw === null) return true;
  let current: CountDraft | undefined;
  try { current = parseCountDraft(JSON.parse(raw)); } catch { return false; }
  if (!current || current.commandId !== expected.commandId || current.updatedAt !== expected.updatedAt ||
    JSON.stringify(current.counts) !== JSON.stringify(expected.counts) ||
    JSON.stringify(current.requestCounts) !== JSON.stringify(expected.requestCounts)) return false;
  storage.removeItem(key); return true;
}
export function purgeCountDraftsForActor(storage: CountStorage, agencyId: string, userId: string): void {
  for (let i = storage.length - 1; i >= 0; i--) {
    const key = storage.key(i); if (!key?.startsWith(prefix)) continue;
    try {
      const value = JSON.parse(storage.getItem(key) ?? "null") as { scope?: CountScope } | null;
      if (value?.scope?.agencyId === agencyId && value.scope.userId === userId) storage.removeItem(key);
    } catch { storage.removeItem(key); }
  }
}
/** Confirmed authority loss clears only the context the server rejected. Keys
 * carry the scope so purging never needs to trust or read an old record body. */
export function purgeCountDraftsForScope(storage: CountStorage,
  scope: Pick<CountScope, "agencyId" | "userId" | "repId" | "monthKey"> & Partial<CountScope>): void {
  const expected = [scope.agencyId, scope.userId, scope.repId, scope.monthKey, scope.contestId,
    scope.definitionVersion, scope.dateKey, scope.operationOrigin];
  for (let i = storage.length - 1; i >= 0; i--) {
    const key = storage.key(i); if (!key?.startsWith(prefix)) continue;
    let parts: unknown;
    try { parts = JSON.parse(decodeURIComponent(key.slice(prefix.length))); } catch { continue; }
    if (Array.isArray(parts) && parts.length === expected.length &&
      expected.every((value, index) => value === undefined || parts[index] === value)) storage.removeItem(key);
  }
}
/** Acknowledgement applies only to the captured request; later edits remain pending. */
export function reconcileCountAcknowledgement(current: CountDraft, commandId: string, accepted: Record<string, number>,
  version: number, nextCommandId: string): CountDraft | undefined {
  if (current.commandId !== commandId) return current;
  const parsed = parseCountInputs(current.counts);
  if (parsed && sameCountValues(parsed, accepted)) return;
  return { ...current, expectedVersion: version, commandId: nextCommandId, requestCounts: undefined,
    phase: "pending", message: undefined, updatedAt: Date.now() };
}
