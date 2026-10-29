import { NextResponse, type NextRequest } from "next/server";
import { createFirestoreAgencySetupService, AgencySetupError, type AgencySetupActor } from "../../../../server/agency-setup/firestore-service";
import { isCompatibleRoleTemplateVersion, roleHasPermissions } from "../../../../server/agency-setup/domain";
import { DELETED_REP_IDS } from "../../../../server/agency-setup/deletion-guard";
import { createFirestoreOperationalIdentityStore } from "../../../../server/auth/firestore-identity-store";
import { verifyAdmittedServerSession } from "../../../../server/auth/admitted-session";
import { AppAdmissionError } from "../../../../server/auth/app-admission";
import { getSessionFailureHttpStatus, SessionVerificationError, ZPE_SESSION_COOKIE_NAME } from "../../../../server/auth/session";
import { hasTrustedMutationOrigin } from "../../../../server/security/mutation-origin";
import { getFirebaseAdminFirestore } from "../../../../server/firebase/admin";
import { ActivityTruthWriteError, AdminActivityTargetError, parseStoredRow, persistAdminActivityAmendment, persistAdminActivityCreation } from "../../../../server/activity/activity-truth-write";
import { assertActorInTransaction } from "../../../../server/agency-setup/firestore-service";
import { activityMetricFields, getTodayDateValue, validateActivityEntryForm } from "../../../../august-mvp-shell/activity/validation";
import type { ActivityEntryFormValues, ActivityOfficialRow } from "../../../../august-mvp-shell/activity/types";

export const runtime = "nodejs";
const idPattern = /^[A-Za-z0-9_-]{1,128}$/;
const formKeys = ["date", ...activityMetricFields.map((field) => field.key), "householdDetail"] as const;
type Failure = { ok: false; detail: string; protectedReason?: "MUTATION_ORIGIN_DENIED" | "ADMIN_AUTHORITY_DENIED" | "TARGET_INELIGIBLE" |
  "ACTIVITY_DAY_OOO" | "ACTIVITY_AVAILABILITY_UNAVAILABLE" };
const deny = (detail: string, status = 403, protectedReason?: Failure["protectedReason"]) =>
  NextResponse.json<Failure>({ ok: false, detail, ...(protectedReason ? { protectedReason } : {}) }, { status });

async function currentAdmin(request: NextRequest, required: readonly ("VIEW_REP_ACTIVITY" | "AMEND_ACTIVITY")[]): Promise<AgencySetupActor> {
  const session = await verifyAdmittedServerSession(request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value);
  if (session.user.role !== "ADMIN") throw new AgencySetupError("FORBIDDEN");
  const actor = await createFirestoreAgencySetupService().resolveActor(session.providerUid);
  const assignment = await createFirestoreOperationalIdentityStore().findRoleAssignmentByUserId?.(actor.userId);
  if (!assignment || assignment.userId !== actor.userId || assignment.agencyId !== actor.agencyId ||
    assignment.roleId !== "ADMIN" || assignment.status !== "ACTIVE" ||
    !isCompatibleRoleTemplateVersion(assignment.templateVersion) ||
    !roleHasPermissions("ADMIN", required, assignment.templateVersion)) {
    throw new AgencySetupError("FORBIDDEN");
  }
  return { ...actor, authTimeSeconds: session.authTimeSeconds };
}

function isEligibleTarget(data: FirebaseFirestore.DocumentData | undefined, agencyId: string): boolean {
  return data?.agencyId === agencyId && data.lifecycleStatus === "ACTIVE" &&
    data.operationalStatus === "OPERATIONAL" && typeof data.displayName === "string" && !!data.displayName.trim();
}

function assertReadableAdminRow(row: ActivityOfficialRow, documentId: string, repId: string): void {
  if (!row || typeof row !== "object" || row.date !== documentId ||
    !/^\d{4}-\d{2}-\d{2}$/.test(row.date) ||
    row.id !== `production-activity-${repId}-${row.date}` ||
    row.activityOwnerRep?.repId !== repId || !row.actingUser?.userId ||
    typeof row.householdDetail !== "string" ||
    !Number.isSafeInteger(row.editCount) || row.editCount < 0 ||
    typeof row.updatedAt !== "string" || !row.updatedAt ||
    !row.values || typeof row.values !== "object" ||
    !row.detailCompletion || typeof row.detailCompletion !== "object" ||
    [row.detailCompletion.soldAllstatePremiumProvided,
      row.detailCompletion.soldNonAllstatePremiumProvided,
      row.detailCompletion.householdDetailProvided].some((value) => typeof value !== "boolean") ||
    activityMetricFields.some((field) => !Number.isFinite(row.values[field.key]) ||
      row.values[field.key] < 0 || (field.kind === "whole" && !Number.isSafeInteger(row.values[field.key])))) {
    throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Stored Activity day is incomplete or inconsistent.");
  }
}

function failure(error: unknown) {
  if (error instanceof AdminActivityTargetError) return deny(error.message, 403, "TARGET_INELIGIBLE");
  if (error instanceof ActivityTruthWriteError) return deny(error.message, error.status,
    error.protectedReason === "ACTIVITY_DAY_OOO" || error.protectedReason === "ACTIVITY_AVAILABILITY_UNAVAILABLE"
      ? error.protectedReason : error.status === 403 ? "ADMIN_AUTHORITY_DENIED" : undefined);
  if (error instanceof AgencySetupError || error instanceof AppAdmissionError) return deny("Admin Activity access is unavailable.", 403,
    "ADMIN_AUTHORITY_DENIED");
  if (error instanceof SessionVerificationError) return deny("A valid session is required.",
    getSessionFailureHttpStatus(error.reason));
  return deny("Admin Activity could not be confirmed. Keep any pending edits and retry after checking access.", 503);
}

export async function GET(request: NextRequest) {
  try {
    const actor = await currentAdmin(request, ["VIEW_REP_ACTIVITY"]);
    const firestore = getFirebaseAdminFirestore();
    const repId = request.nextUrl.searchParams.get("repId");
    if (request.nextUrl.searchParams.size !== (repId ? 1 : 0)) return deny("Unsupported Admin Activity request.", 400);
    if (!repId) {
      const snapshot = await firestore.collection("zpeOperationalReps").where("agencyId", "==", actor.agencyId).get();
      const candidates = snapshot.docs.filter((doc) => isEligibleTarget(doc.data(), actor.agencyId));
      const tombstones = await Promise.all(candidates.map((doc) =>
        firestore.collection(DELETED_REP_IDS).doc(doc.id).get()));
      const targets = candidates.filter((_doc, index) => !tombstones[index].exists)
        .map((doc) => ({ id: doc.id, displayName: doc.data().displayName as string }))
        .sort((a, b) => a.displayName.localeCompare(b.displayName));
      return NextResponse.json({ ok: true, targets });
    }
    if (!idPattern.test(repId)) return deny("Select an eligible Rep.", 400);
    const result = await firestore.runTransaction(async (transaction) => {
      await assertActorInTransaction(transaction, firestore, actor, ["VIEW_REP_ACTIVITY"]);
      const [rep, deleted, snapshot] = await Promise.all([
        transaction.get(firestore.collection("zpeOperationalReps").doc(repId)),
        transaction.get(firestore.collection(DELETED_REP_IDS).doc(repId)),
        transaction.get(firestore.collection("zpeFirstActivityTruthSliceReps").doc(repId)
          .collection("activityRows")),
      ]);
      if (deleted.exists || !rep.exists || !isEligibleTarget(rep.data(), actor.agencyId)) {
        throw new AdminActivityTargetError("Selected Rep access is unavailable.");
      }
      return { displayName: rep.data()!.displayName as string,
        documents: snapshot.docs.map((doc) => ({ id: doc.id, data: doc.data() })) };
    });
    const rows: ActivityOfficialRow[] = result.documents.map(({ id, data }) => {
      const row = parseStoredRow({ fields: { rowJson: { stringValue: data.rowJson } } });
      assertReadableAdminRow(row, id, repId);
      return row;
    });
    rows.sort((a, b) => b.date.localeCompare(a.date));
    return NextResponse.json({ ok: true, target: { id: repId, displayName: result.displayName }, rows });
  } catch (error) { return failure(error); }
}

export async function POST(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) return deny("Admin Activity request origin is not allowed.", 403,
    "MUTATION_ORIGIN_DENIED");
  try {
    const body = await request.json().catch(() => undefined) as unknown;
    if (!body || typeof body !== "object" || Array.isArray(body)) return deny("Invalid Admin Activity request.", 400);
    const input = body as Record<string, unknown>;
    const creating = input.expectedAbsent === true;
    if (Object.keys(input).some((key) => !["targetRepId", "rowId", "expectedRevision", "expectedAbsent", "formValues"].includes(key)) ||
      typeof input.targetRepId !== "string" || !idPattern.test(input.targetRepId) ||
      (creating ? (input.rowId !== undefined || input.expectedRevision !== undefined) :
        (input.expectedAbsent !== undefined || typeof input.rowId !== "string" || !input.rowId ||
          !input.expectedRevision || typeof input.expectedRevision !== "object")) ||
      !input.formValues || typeof input.formValues !== "object" || Array.isArray(input.formValues)) {
      return deny("Invalid Admin Activity request.", 400);
    }
    const values = input.formValues as Record<string, unknown>;
    const revision = creating ? undefined : input.expectedRevision as Record<string, unknown>;
    if ((!creating && (Object.keys(revision!).some((key) => !["updatedAt", "editCount"].includes(key)) ||
      typeof revision!.updatedAt !== "string" || typeof revision!.editCount !== "number" ||
      !Number.isInteger(revision!.editCount) || revision!.editCount < 0)) ||
      Object.keys(values).some((key) => !formKeys.includes(key as typeof formKeys[number])) ||
      formKeys.some((key) => typeof values[key] !== "string")) return deny("Invalid Admin Activity request.", 400);
    const actor = await currentAdmin(request, ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"]);
    const parsed = validateActivityEntryForm(values as ActivityEntryFormValues, new Date(),
      { allowOlderExistingRowAmendment: true });
    if (!parsed.valid || parsed.parsed.date > getTodayDateValue()) {
      return deny(parsed.issues.map((issue) => issue.message).join(" ") || "Future dates cannot be changed.", 400);
    }
    const store = getFirebaseAdminFirestore();
    const result = creating ? await persistAdminActivityCreation({
      store, actor, targetRepId: input.targetRepId, parsed: parsed.parsed,
      timestamp: new Date().toISOString(),
    }) : await persistAdminActivityAmendment({
      store, actor, targetRepId: input.targetRepId,
      parsed: parsed.parsed, expectedRevision: { updatedAt: revision!.updatedAt as string, editCount: revision!.editCount as number },
      rowId: input.rowId as string, timestamp: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) { return failure(error); }
}
