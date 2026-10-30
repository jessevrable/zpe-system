import { NextResponse, type NextRequest } from "next/server";
import { createFirestoreAgencySetupService, AgencySetupError, type AgencySetupActor } from "../../../../server/agency-setup/firestore-service";
import { isCompatibleRoleTemplateVersion, roleHasPermissions } from "../../../../server/agency-setup/domain";
import { createFirestoreOperationalIdentityStore } from "../../../../server/auth/firestore-identity-store";
import { verifyAdmittedServerSession } from "../../../../server/auth/admitted-session";
import { AppAdmissionError } from "../../../../server/auth/app-admission";
import { getSessionFailureHttpStatus, SessionVerificationError, ZPE_SESSION_COOKIE_NAME } from "../../../../server/auth/session";
import { hasTrustedMutationOrigin } from "../../../../server/security/mutation-origin";
import { getFirebaseAdminFirestore } from "../../../../server/firebase/admin";
import { ActivityTruthWriteError, AdminActivityTargetError, persistAdminActivityAmendment, persistAdminActivityCreation } from "../../../../server/activity/activity-truth-write";
import { readSelectedActivityTargets, readSelectedActivityRows } from "../../../../server/activity/selected-activity-read";
import { activityMetricFields, getTodayDateValue, validateActivityEntryForm } from "../../../../august-mvp-shell/activity/validation";
import type { ActivityEntryFormValues } from "../../../../august-mvp-shell/activity/types";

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
    if (!repId) return NextResponse.json({ ok: true, targets: await readSelectedActivityTargets(firestore, actor) });
    if (!idPattern.test(repId)) return deny("Select an eligible Rep.", 400);
    return NextResponse.json({ ok: true, ...await readSelectedActivityRows(firestore, actor, repId) });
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
