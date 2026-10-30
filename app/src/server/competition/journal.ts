import "server-only";
import { randomUUID } from "node:crypto";
import { FieldValue, type Firestore, type Transaction } from "firebase-admin/firestore";

export type CompetitionJournalInput = {
  kind: "ACTIVITY" | "CUSTOM_COUNT" | "AVAILABILITY" | "HOLIDAY" | "LIFECYCLE" | "SCORING_RULES" | "CANCELLATION";
  agencyId: string;
  repId?: string;
  dateKey?: string;
  entityKey: string;
  value: Record<string, unknown> | null;
  actorUserId: string;
  sourceVersion: string | number;
};

export const COMPETITION_JOURNAL_COLLECTION = "competitionInputJournal";
export const competitionEpochPath = (agencyId: string) => `zpeAgencies/${agencyId}/competitionState/epoch`;

/** New competition writers set this marker atomically with retained history. */
export function competitionHistoryDeletionBlocker(value: unknown): "OPERATIONAL_HISTORY" | "SETUP_DEPENDENCY_CONFLICT" | null {
  if (value === true) return "OPERATIONAL_HISTORY";
  return value === undefined || value === false ? null : "SETUP_DEPENDENCY_CONFLICT";
}

/** Called only at the write stage of the authoritative fact transaction.
 * The immutable document's provider createTime is the scoring acceptance clock.
 * REQUEST_TIME is only a millisecond diagnostic, never cutoff/order authority.
 * Activation reads this epoch before its baseline reads, serializing snapshots
 * against every mutation that could subsequently affect a contest result.
 */
export function appendCompetitionJournal(tx: Transaction, db: Pick<Firestore, "doc">,
  input: CompetitionJournalInput): string {
  const id = randomUUID();
  tx.create(db.doc(`zpeAgencies/${input.agencyId}/${COMPETITION_JOURNAL_COLLECTION}/${id}`), {
    ...input,
    // Retain ordinary JSON facts, not undefined values or SDK object identity.
    value: input.value === null ? null : JSON.parse(JSON.stringify(input.value)) as Record<string, unknown>,
    schemaVersion: 1,
    serverProcessedAt: FieldValue.serverTimestamp(),
  });
  tx.set(db.doc(competitionEpochPath(input.agencyId)), { version: FieldValue.increment(1) }, { merge: true });
  return id;
}
