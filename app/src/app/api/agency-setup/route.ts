import { NextResponse, type NextRequest } from "next/server";
import {
  AgencySetupError,
  createFirestoreAgencySetupService,
} from "../../../server/agency-setup/firestore-service";
import {
  ADMIN_TEMPLATE_UPGRADE_CONFIRMATION,
  isAgencySetupAccessSetting,
  isAgencySetupRole,
  isCreateRequestId,
  type AgencySetupCreateInput,
  type AgencySetupSaveInput,
  type AdminTemplateUpgradeInput,
} from "../../../server/agency-setup/domain";
import {
  getSessionFailureHttpStatus,
  SessionVerificationError,
  ZPE_SESSION_COOKIE_NAME,
} from "../../../server/auth/session";
import { hasTrustedMutationOrigin } from "../../../server/security/mutation-origin";
import { verifyAdmittedServerSession } from "../../../server/auth/admitted-session";
import { AppAdmissionError } from "../../../server/auth/app-admission";
import { PersonGoalsSaveError, validPersonGoalsInput } from "../../../server/agency-setup/person-goals-save";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function response(payload: object, status = 200) {
  return NextResponse.json(payload, {
    headers: { "cache-control": "no-store" },
    status,
  });
}

function failure(status: number, reason: string, fieldErrors?: Record<string, string>) {
  return response({ ok: false, reason, ...(fieldErrors ? { fieldErrors } : {}) }, status);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasOnlyKeys(value: Record<string, unknown>, allowed: readonly string[]): boolean {
  return Object.keys(value).every((key) => allowed.includes(key));
}

async function readBody(request: NextRequest): Promise<Record<string, unknown> | undefined> {
  try {
    const value = await request.json();
    return isRecord(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

async function authenticatedService(request: NextRequest) {
  const session = await verifyAdmittedServerSession(
    request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value,
  );
  const service = createFirestoreAgencySetupService();
  const actor = {
    ...await service.resolveActor(session.providerUid),
    ...(session.authTimeSeconds !== undefined ? { authTimeSeconds: session.authTimeSeconds } : {}),
  };
  return { actor, service };
}

function mappedError(error: unknown) {
  if (error instanceof PersonGoalsSaveError) return failure(error.reason === "GOALS_INVALID" ? 400 : 409, error.reason);
  if (error instanceof AppAdmissionError) return failure(403, error.reason);
  if (error instanceof SessionVerificationError) {
    return failure(getSessionFailureHttpStatus(error.reason), "SIGN_IN_REQUIRED");
  }
  if (error instanceof AgencySetupError) {
    if (error.reason === "FORBIDDEN") return failure(403, "ADMIN_ACCESS_REQUIRED");
    if (error.reason === "NOT_FOUND") return failure(404, "USER_NOT_FOUND");
    if (error.reason === "VALIDATION_FAILED") {
      return failure(400, "CHECK_REQUIRED_FIELDS", error.fieldErrors as Record<string, string> | undefined);
    }
    if (error.reason === "EMAIL_ALREADY_ASSIGNED") {
      return failure(409, "EMAIL_ALREADY_ASSIGNED", error.fieldErrors as Record<string, string> | undefined);
    }
    if (error.reason === "CREATE_REQUEST_CONFLICT") return failure(409, "CREATE_RETRY_CONFLICT");
    if (error.reason === "CREATE_ALREADY_REMOVED") return failure(409, "CREATE_ALREADY_REMOVED");
    if (error.reason === "SAVE_REQUEST_CONFLICT") return failure(409, "SAVE_RETRY_CONFLICT");
    if (error.reason === "SAVE_ALREADY_REMOVED") return failure(409, "SAVE_ALREADY_REMOVED");
    if (error.reason === "TEMPLATE_UPGRADE_REQUEST_CONFLICT") return failure(409, "TEMPLATE_UPGRADE_RETRY_CONFLICT");
    if (error.reason === "SESSION_PREDATES_ACCOUNT_RECREATION") {
      return failure(403, "SESSION_PREDATES_ACCOUNT_RECREATION");
    }
    if (error.reason === "VERSION_CONFLICT") return failure(409, "SETUP_CHANGED_RELOAD_REQUIRED");
    if (error.reason === "LAST_ACTIVE_ADMIN") return failure(409, "LAST_ACTIVE_ADMIN_REQUIRED");
    if (error.reason === "LINKED_EMAIL_CHANGE_NOT_ALLOWED") {
      return failure(409, "LINKED_EMAIL_LOCKED", error.fieldErrors as Record<string, string> | undefined);
    }
    if (error.reason === "PROVIDER_ALREADY_CONNECTED" || error.reason === "FIRST_SIGN_IN_CONFLICT") {
      return failure(409, "GOOGLE_CONNECTION_CONFLICT");
    }
    if (error.reason === "REP_LIFECYCLE_NOT_ELIGIBLE" || error.reason === "REP_SETUP_CONFLICT") {
      return failure(409, "REP_SETUP_NEEDS_ATTENTION");
    }
    if (error.reason === "SETUP_INTEGRITY_CONFLICT") {
      return failure(409, "SETUP_NEEDS_ATTENTION");
    }
  }
  return failure(503, "AGENCY_SETUP_UNAVAILABLE");
}

export async function GET(request: NextRequest) {
  try {
    const { actor, service } = await authenticatedService(request);
    const result = await service.list(actor);
    return response({ ok: true, ...result });
  } catch (error) {
    return mappedError(error);
  }
}

export async function POST(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) return failure(403, "REQUEST_NOT_ALLOWED");
  const body = await readBody(request);
  const allowed = [
    "displayName", "approvedGoogleEmail", "role", "accessSetting",
    "repParticipation", "repProfile", "requestId", "hireDate", "pronouns",
  ] as const;
  if (!body || !hasOnlyKeys(body, allowed) ||
    typeof body.displayName !== "string" || typeof body.approvedGoogleEmail !== "string" ||
    !isAgencySetupRole(body.role) ||
    !isAgencySetupAccessSetting(body.accessSetting) || !isCreateRequestId(body.requestId) ||
    (body.repParticipation !== undefined && typeof body.repParticipation !== "boolean") ||
    (body.repParticipation === true && body.role !== "ADMIN" && body.role !== "MANAGER" && body.role !== "REP") ||
    (body.hireDate !== undefined && typeof body.hireDate !== "string") ||
    (body.pronouns !== undefined && body.pronouns !== null && !["HE_HIM", "SHE_HER", "THEY_THEM"].includes(String(body.pronouns)))) {
    return failure(400, "INVALID_CREATE_REQUEST");
  }
  let repProfile: AgencySetupCreateInput["repProfile"];
  if (body.repProfile !== undefined) {
    if (!isRecord(body.repProfile) || !hasOnlyKeys(body.repProfile, ["displayName", "hireDate"]) ||
      typeof body.repProfile.displayName !== "string" || typeof body.repProfile.hireDate !== "string") {
      return failure(400, "INVALID_CREATE_REQUEST");
    }
    repProfile = { displayName: body.repProfile.displayName, hireDate: body.repProfile.hireDate };
  }
  const input: AgencySetupCreateInput = {
    accessSetting: body.accessSetting,
    displayName: body.displayName,
    ...(body.hireDate !== undefined ? { hireDate: body.hireDate as string } : {}),
    ...(body.pronouns !== undefined ? { pronouns: body.pronouns as AgencySetupCreateInput["pronouns"] } : {}),
    approvedGoogleEmail: body.approvedGoogleEmail,
    ...(repProfile ? { repProfile } : {}),
    role: body.role,
    ...(body.repParticipation !== undefined ? { repParticipation: body.repParticipation as boolean } : {}),
    requestId: body.requestId,
  };
  try {
    const { actor, service } = await authenticatedService(request);
    const user = await service.create(actor, input);
    return response({ ok: true, user }, 201);
  } catch (error) {
    return mappedError(error);
  }
}

export async function PATCH(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) return failure(403, "REQUEST_NOT_ALLOWED");
  const body = await readBody(request);
  if (body?.operation === "UPGRADE_ADMIN_TEMPLATE") {
    if (!hasOnlyKeys(body, ["operation", "userId", "setupVersion", "templateVersion", "requestId", "confirmation"]) ||
      typeof body.userId !== "string" || !body.userId.trim() || body.userId.includes("/") ||
      !Number.isInteger(body.setupVersion) || (body.setupVersion as number) < 0 ||
      (body.templateVersion !== 1 && body.templateVersion !== 2) ||
      !isCreateRequestId(body.requestId) || body.confirmation !== ADMIN_TEMPLATE_UPGRADE_CONFIRMATION) {
      return failure(400, "INVALID_TEMPLATE_UPGRADE_REQUEST");
    }
    const input: AdminTemplateUpgradeInput = {
      confirmation: ADMIN_TEMPLATE_UPGRADE_CONFIRMATION,
      requestId: body.requestId,
      setupVersion: body.setupVersion as number,
      templateVersion: body.templateVersion,
      userId: body.userId,
    };
    try {
      const { actor, service } = await authenticatedService(request);
      const result = await service.upgradeAdminTemplate(actor, input);
      return response({ ok: true, ...result });
    } catch (error) {
      return mappedError(error);
    }
  }
  const allowed = [
    "userId", "setupVersion", "requestId", "displayName", "approvedGoogleEmail",
    "role", "accessSetting", "repProfile", "repParticipation", "hireDate", "pronouns", "reconcileHireDate",
    "saveMode", "personGoals",
  ] as const;
  if (!body || !hasOnlyKeys(body, allowed) || typeof body.userId !== "string" ||
    !isCreateRequestId(body.requestId) ||
    !Number.isInteger(body.setupVersion) || typeof body.displayName !== "string" ||
    typeof body.approvedGoogleEmail !== "string" || !isAgencySetupRole(body.role) ||
    !isAgencySetupAccessSetting(body.accessSetting) ||
    (body.repParticipation !== undefined && typeof body.repParticipation !== "boolean") ||
    (body.repParticipation === true && body.role !== "ADMIN" && body.role !== "MANAGER" && body.role !== "REP") ||
    (body.hireDate !== undefined && typeof body.hireDate !== "string") ||
    (body.pronouns !== undefined && body.pronouns !== null && !["HE_HIM", "SHE_HER", "THEY_THEM"].includes(String(body.pronouns))) ||
    (body.reconcileHireDate !== undefined && typeof body.reconcileHireDate !== "boolean") ||
    (body.saveMode !== undefined && body.saveMode !== "PERSON_DIALOG") ||
    (body.personGoals !== undefined && (body.saveMode !== "PERSON_DIALOG" || !validPersonGoalsInput(body.personGoals)))) {
    return failure(400, "INVALID_SAVE_REQUEST");
  }
  let repProfile: AgencySetupSaveInput["repProfile"];
  if (body.repProfile !== undefined) {
    if (!isRecord(body.repProfile) || !hasOnlyKeys(body.repProfile, ["displayName", "hireDate"]) ||
      typeof body.repProfile.displayName !== "string" || typeof body.repProfile.hireDate !== "string") {
      return failure(400, "INVALID_SAVE_REQUEST");
    }
    repProfile = { displayName: body.repProfile.displayName, hireDate: body.repProfile.hireDate };
  }
  const input: AgencySetupSaveInput = {
    ...(body.saveMode === "PERSON_DIALOG" ? { saveMode: "PERSON_DIALOG" as const } : {}),
    ...(body.personGoals !== undefined ? { personGoals: body.personGoals as AgencySetupSaveInput["personGoals"] } : {}),
    accessSetting: body.accessSetting,
    approvedGoogleEmail: body.approvedGoogleEmail,
    displayName: body.displayName,
    ...(body.hireDate !== undefined ? { hireDate: body.hireDate as string } : {}),
    ...(body.pronouns !== undefined ? { pronouns: body.pronouns as AgencySetupSaveInput["pronouns"] } : {}),
    ...(body.reconcileHireDate !== undefined ? { reconcileHireDate: body.reconcileHireDate as boolean } : {}),
    ...(repProfile ? { repProfile } : {}),
    role: body.role,
    requestId: body.requestId,
    ...(body.repParticipation !== undefined ? { repParticipation: body.repParticipation as boolean } : {}),
    setupVersion: body.setupVersion as number,
    userId: body.userId,
  };
  try {
    const { actor, service } = await authenticatedService(request);
    const { personGoals, saveSuperseded, ...user } = await service.save(actor, input);
    return response({ ok: true, user, ...(personGoals ? { personGoals } : {}), ...(saveSuperseded ? { saveSuperseded } : {}) });
  } catch (error) {
    return mappedError(error);
  }
}
