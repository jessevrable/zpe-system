import "server-only";
import type { Firestore, Transaction } from "firebase-admin/firestore";
import { canonicalizeApprovedEmail } from "../agency-setup/domain";
import { assertActorInTransaction } from "../agency-setup/firestore-service";
import { CompetitionError } from "./control";
import type { CompetitionActor } from "./service";

/** Existing setup rights only. Template work never requires personal Rep participation. */
export async function assertCompetitionTemplateAuthority(tx: Transaction, db: Firestore, actor: CompetitionActor, manage: boolean) {
  if (actor.role !== "ADMIN") throw new CompetitionError("FORBIDDEN");
  const user = await assertActorInTransaction(tx, db, actor, manage ?
    ["VIEW_ADMIN_TOOLS", "VIEW_COMPETITION_SETUP", "MANAGE_COMPETITION_SETUP"] :
    ["VIEW_ADMIN_TOOLS", "VIEW_COMPETITION_SETUP"]);
  if (canonicalizeApprovedEmail(user.approvedEmail) !== actor.approvedEmail) throw new CompetitionError("FORBIDDEN");
}
