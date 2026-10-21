import { NextResponse, type NextRequest } from "next/server";
import {
  mvpSetupSeedData,
  type Rep,
  type User,
} from "../../../../august-mvp-shell/mvp-setup";
import { createFirestoreOperationalIdentityStore } from "../../../../server/auth/firestore-identity-store";
import {
  resolveOperationalIdentity,
  type OperationalIdentityFailureReason,
  type RepCapability,
} from "../../../../server/auth/operational-identity";
import {
  getSessionFailureHttpStatus,
  SessionVerificationError,
  ZPE_SESSION_COOKIE_NAME,
} from "../../../../server/auth/session";
import { verifyAdmittedServerSession } from "../../../../server/auth/admitted-session";
import { AppAdmissionError } from "../../../../server/auth/app-admission";
import {
  getFirebaseAdminAccessToken,
  getFirebaseAdminProjectId,
  getFirebaseAdminFirestore,
} from "../../../../server/firebase/admin";
import type {
  ActivityEntryFormValues,
  ActivityOfficialRow,
  ActivityTraceActionType,
  ActivityTraceEntry,
  ActivityValidationIssue,
} from "../../../../august-mvp-shell/activity/types";
import {
  getTodayDateValue,
  isActivityDateInsideSelfEditWindow,
  parseDateInput,
  validateActivityEntryForm,
} from "../../../../august-mvp-shell/activity/validation";
import type {
  ProductionActivityTruthProtectedReason,
  ProductionActivityTruthReadResult,
  ProductionActivityTruthWriteResult,
} from "../../../../august-mvp-shell/activity/production-activity-truth-client";

import {
  ActivityTruthWriteError,
  createTrace,
  parseStoredRow,
  persistActivityTruthWrite,
  type ActivityWriteIdentity,
} from "../../../../server/activity/activity-truth-write";

export const runtime = "nodejs";

const rowsCollectionId = "zpeFirstActivityTruthSliceReps";
const activityRowsCollectionId = "activityRows";
const activityTraceCollectionId = "activityTrace";
const smokeRequestHeaderName = "x-zpe-activity-truth-smoke";
const enabledValue = "enabled";

type FirestoreConfig = {
  databaseId: string;
  projectId: string;
};

type ContextValidation =
  | {
      ok: true;
      actor: Pick<User, "id" | "displayName">;
      ownerRep: Pick<Rep, "id" | "displayName">;
      identity: ActivityWriteIdentity;
    }
  | {
      ok: false;
      issues: ActivityValidationIssue[];
      protectedReason: ProductionActivityTruthProtectedReason;
      detail: string;
      status: 401 | 403 | 503;
    };

type FirestoreDocument = {
  name?: string;
  fields?: Record<string, FirestoreValue>;
};

type FirestoreValue =
  | { stringValue: string }
  | { integerValue: string }
  | { booleanValue: boolean };

type FirestoreListResponse = {
  documents?: FirestoreDocument[];
  nextPageToken?: string;
};

type ActivityTruthWriteBody = {
  actionType?: unknown;
  expectedRevision?: unknown;
  formValues?: ActivityEntryFormValues;
  rowId?: string;
} & Record<string, unknown>;

class ActivityTruthProtectedError extends Error {
  constructor(
    readonly protectedReason: ProductionActivityTruthProtectedReason,
    message: string,
    readonly status = 502,
  ) {
    super(message);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function protectedRead(
  protectedReason: ProductionActivityTruthProtectedReason,
  detail: string,
  status = 503,
): NextResponse<ProductionActivityTruthReadResult> {
  return NextResponse.json(
    {
      ok: false,
      protectedReason,
      detail,
    },
    { status },
  );
}

function protectedWrite(
  protectedReason: ProductionActivityTruthProtectedReason,
  message: string,
  issues: readonly ActivityValidationIssue[],
  status = 400,
  trace?: ActivityTraceEntry,
): NextResponse<ProductionActivityTruthWriteResult> {
  return NextResponse.json(
    {
      ok: false,
      issues,
      protectedReason,
      trace,
      message,
    },
    { status },
  );
}

function getFirestoreConfig():
  | { ok: true; config: FirestoreConfig }
  | { ok: false; protectedReason: ProductionActivityTruthProtectedReason; detail: string } {
  try {
    return {
      ok: true,
      config: {
        databaseId:
          process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_DATABASE_ID?.trim() ||
          "(default)",
        projectId: getFirebaseAdminProjectId(),
      },
    };
  } catch {
    return {
      ok: false,
      protectedReason: "PROVIDER_UNAVAILABLE",
      detail:
        "Firestore first Activity truth slice config is unavailable. Attached Application Default Credentials and the existing Firebase project must be available before production reads or writes can run.",
    };
  }
}

function firestoreBaseUrl(config: FirestoreConfig): string {
  return `https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/${config.databaseId}/documents`;
}

function pathSegment(value: string): string {
  return encodeURIComponent(value);
}

function activityRowsPath(repId: string): string {
  return `${rowsCollectionId}/${pathSegment(repId)}/${activityRowsCollectionId}`;
}

function activityRowPath(repId: string, date: string): string {
  return `${activityRowsPath(repId)}/${pathSegment(date)}`;
}

function activityTracePath(repId: string, date: string, traceId: string): string {
  return `${activityRowPath(repId, date)}/${activityTraceCollectionId}/${pathSegment(traceId)}`;
}

async function firestoreListDocuments(
  config: FirestoreConfig,
  token: string,
  path: string,
): Promise<readonly FirestoreDocument[]> {
  const documents: FirestoreDocument[] = [];
  const seenPageTokens = new Set<string>();
  let pageToken: string | undefined;
  do {
    const url = new URL(`${firestoreBaseUrl(config)}/${path}`);
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const response = await fetch(url.toString(), {
      headers: { authorization: `Bearer ${token}` },
      method: "GET",
    });
    if (response.status === 404 && !pageToken) return [];
    if (!response.ok) throw new Error("Firestore document list failed.");

    const payload = (await response.json()) as FirestoreListResponse;
    if (!isRecord(payload) ||
        (payload.documents !== undefined && !Array.isArray(payload.documents)) ||
        (payload.nextPageToken !== undefined && typeof payload.nextPageToken !== "string")) {
      throw new Error("Firestore document list response is malformed.");
    }
    documents.push(...(payload.documents ?? []));
    pageToken = payload.nextPageToken || undefined;
    if (pageToken && seenPageTokens.has(pageToken)) {
      throw new Error("Firestore document list repeated a continuation token.");
    }
    if (pageToken) seenPageTokens.add(pageToken);
  } while (pageToken);
  return documents;
}

const clientAuthorityContextKeys = [
  "actor",
  "actorId",
  "actingUser",
  "actingUserId",
  "user",
  "userId",
  "providerUid",
  "mapping",
  "mappingUserId",
  "mappingRepId",
  "mappingStatus",
  "mappingPrimary",
  "mappingActive",
  "ownerRep",
  "ownerRepId",
  "activityOwnerRep",
  "activityOwnerRepId",
  "ownerRepStatus",
  "ownerRepIsTest",
  "rep",
  "repId",
  "agencyId",
  "role",
  "scope",
  "lifecycleStatus",
  "operationalStatus",
  "testStatus",
  "selfEntry",
  "userRepMappingStatus",
  "capability",
  "capabilities",
  "roleCapability",
  "selfEntryCapability",
] as const;

const activityEntryFormKeys = [
  "date",
  "calls",
  "talkTimeMinutes",
  "policyQuotes",
  "soldPolicies",
  "soldAllstateItems",
  "soldNonAllstateItems",
  "soldAllstatePremium",
  "soldNonAllstatePremium",
  "totalHouseholdsSold",
  "bundledHouseholds",
  "financialServicesReferrals",
  "householdDetail",
] as const satisfies readonly (keyof ActivityEntryFormValues)[];

function parseActionType(value: unknown): ActivityTraceActionType | undefined {
  return value === "CREATE" || value === "UPDATE" ? value : undefined;
}

function isActivityEntryFormValues(value: unknown): value is ActivityEntryFormValues {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<Record<keyof ActivityEntryFormValues, unknown>>;

  return activityEntryFormKeys.every((key) => typeof candidate[key] === "string");
}

function findClientAuthorityContextKeys(
  candidateKeys: Iterable<string>,
): readonly string[] {
  const keySet = new Set(candidateKeys);

  return clientAuthorityContextKeys.filter((key) => keySet.has(key));
}

function clientAuthorityIssue(keys: readonly string[]): ActivityValidationIssue {
  return {
    field: "date",
    message:
      `Client-supplied Activity authority context is not accepted (${keys.join(", ")}).`,
  };
}

function smokeContextIssue(
  message: string,
  protectedReason: ProductionActivityTruthProtectedReason = "UNAUTHORIZED_ACTOR",
): ContextValidation {
  return {
    ok: false,
    issues: [{ field: "date", message }],
    protectedReason,
    detail: message,
    status: 403,
  };
}

function validateSmokeContext(
  request: NextRequest,
  requestedDate?: string,
): ContextValidation | undefined {
  if (request.headers.get(smokeRequestHeaderName) !== enabledValue) {
    return undefined;
  }

  if (
    process.env.ZPE_ACTIVITY_TRUTH_LIVE_SMOKE !== enabledValue ||
    process.env.ZPE_ACTIVITY_TRUTH_LIVE_WRITE_CONFIRM !== enabledValue
  ) {
    return smokeContextIssue(
      "Activity Truth smoke identity requires both explicit live smoke opt-ins.",
    );
  }

  if (
    request.nextUrl.hostname !== "localhost" &&
    request.nextUrl.hostname !== "127.0.0.1"
  ) {
    return smokeContextIssue(
      "Activity Truth smoke identity is limited to the local smoke route.",
    );
  }

  const smokeDate = process.env.ZPE_ACTIVITY_TRUTH_SMOKE_DATE?.trim();

  if (!smokeDate || !parseDateInput(smokeDate)) {
    return smokeContextIssue(
      "ZPE_ACTIVITY_TRUTH_SMOKE_DATE is required and must be a valid date.",
      "INVALID_ACTIVITY_ROW",
    );
  }

  if (!isActivityDateInsideSelfEditWindow(smokeDate)) {
    return smokeContextIssue(
      "ZPE_ACTIVITY_TRUTH_SMOKE_DATE must be non-future and inside the Activity editable window.",
      protectedReasonForDate(smokeDate),
    );
  }

  if (requestedDate !== undefined && requestedDate !== smokeDate) {
    return smokeContextIssue(
      "The Activity write date must match ZPE_ACTIVITY_TRUTH_SMOKE_DATE.",
      "INVALID_ACTIVITY_ROW",
    );
  }

  const userId = process.env.ZPE_ACTIVITY_TRUTH_SMOKE_USER_ID?.trim();
  const repId = process.env.ZPE_ACTIVITY_TRUTH_SMOKE_REP_ID?.trim();

  if (!userId || !repId) {
    return smokeContextIssue(
      "Dedicated smoke identity env values are required for Activity Truth smoke execution.",
      "UNRESOLVED_USER_IDENTITY",
    );
  }

  const normalizedIdentity = `${userId} ${repId}`.toLowerCase();
  const usesOperationalIdentity =
    mvpSetupSeedData.users.some((user) => user.id === userId) ||
    mvpSetupSeedData.reps.some((rep) => rep.id === repId) ||
    ["ava", "ben", "carmen", "devon"].some((name) =>
      normalizedIdentity.includes(name),
    );

  if (
    !userId.startsWith("user-") ||
    !repId.startsWith("rep-") ||
    usesOperationalIdentity
  ) {
    return smokeContextIssue(
      "Dedicated smoke identity must use non-operational user and rep identifiers.",
      "TEST_REP",
    );
  }

  const actor: User = {
    id: userId as User["id"],
    displayName: "Activity Truth Smoke User",
    email: "not-used-for-authority",
    assignedRoleKey: "REP",
    roleDisplayIsSecurityEnforcement: false,
    productionAuthImplemented: false,
    boundary: "B075 route-limited non-operational smoke identity.",
  };
  const ownerRep: Rep = {
    id: repId as Rep["id"],
    displayName: "Activity Truth Smoke Rep",
    lifecycleStatus: "TEST",
    isTest: true,
    externalAccountLinkStatus: "NOT_APPLICABLE",
    hasHistory: false,
    deletionAllowed: false,
    repIdReuseAllowed: false,
    requiresUserMappingContext: true,
    boundary: "B075 route-limited non-operational smoke rep; never operational.",
  };
  return { ok: true, actor, ownerRep, identity: { kind: "B075_SMOKE" } };
}

function identityFailureReason(
  reason: OperationalIdentityFailureReason,
): ProductionActivityTruthProtectedReason {
  return reason === "UNKNOWN_ROLE" ? "UNAUTHORIZED_ACTOR" : reason;
}

async function validateContext(
  request: NextRequest,
  requiredCapability: RepCapability,
  requestedDate?: string,
): Promise<ContextValidation> {
  const smokeContext = validateSmokeContext(request, requestedDate);

  if (smokeContext) {
    return smokeContext;
  }

  let providerUid: string;
  let approvedEmail: string;
  let authTimeSeconds: number | undefined;

  try {
    const session = await verifyAdmittedServerSession(
      request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value,
    );
    providerUid = session.providerUid;
    approvedEmail = session.email;
    authTimeSeconds = session.authTimeSeconds;
  } catch (error) {
    if (error instanceof AppAdmissionError) {
      return { ok: false, issues: [{ field: "date", message: "Current allowed-user access is required." }], protectedReason: "UNAUTHORIZED_ACTOR", detail: "Current allowed-user access is required before Activity can be opened.", status: 403 };
    }
    const sessionError =
      error instanceof SessionVerificationError
        ? error
        : new SessionVerificationError("AUTH_PROVIDER_UNAVAILABLE");

    return {
      ok: false,
      issues: [{ field: "date", message: "A valid server session is required." }],
      protectedReason:
        sessionError.reason === "MISSING_SESSION"
          ? "MISSING_SESSION"
          : sessionError.reason === "AUTH_PROVIDER_UNAVAILABLE"
            ? "AUTH_UNAVAILABLE"
            : "INVALID_SESSION",
      detail:
        "Production Activity truth requires a valid server session.",
      status: getSessionFailureHttpStatus(sessionError.reason),
    };
  }

  let resolution;

  try {
    resolution = await resolveOperationalIdentity({
      providerUid,
      requiredCapabilities: [requiredCapability],
      store: createFirestoreOperationalIdentityStore(),
    });
  } catch {
    return {
      ok: false,
      issues: [{ field: "date", message: "Operational identity context is unavailable." }],
      protectedReason: "AUTH_UNAVAILABLE",
      detail:
        "Production Activity truth could not resolve trusted operational identity context.",
      status: 503,
    };
  }

  if (!resolution.ok) {
    return {
      ok: false,
      issues: [{ field: "date", message: "Current rep access is protected." }],
      protectedReason: identityFailureReason(resolution.reason),
      detail:
        "Production Activity truth requires one eligible server-resolved user, mapping, rep, role, and capability context.",
      status: 403,
    };
  }

  const resolved = resolution.context;
  const actor: Pick<User, "id" | "displayName"> = {
    id: resolved.user.id as User["id"],
    displayName: resolved.user.displayName,
  };
  const ownerRep: Pick<Rep, "id" | "displayName"> = {
    id: resolved.rep.id as Rep["id"],
    displayName: resolved.rep.displayName,
  };

  return {
    ok: true,
    actor,
    ownerRep,
    identity: {
      kind: "PRODUCTION",
      agencyId: resolved.user.agencyId,
      approvedEmail,
      authTimeSeconds,
      mappingId: resolved.mapping.id,
      providerUid: resolved.providerUid,
      repId: resolved.rep.id,
      role: resolved.role,
      userId: resolved.user.id,
    },
  };
}

function issueMessages(issues: readonly ActivityValidationIssue[]): readonly string[] {
  return issues.map((issue) => issue.message);
}

function protectedReasonForDate(dateValue: string, today = new Date()): ProductionActivityTruthProtectedReason {
  const parsed = parseDateInput(dateValue);

  if (parsed && dateValue > getTodayDateValue(today)) {
    return "FUTURE_DATE";
  }

  return "OUTSIDE_EDITABLE_WINDOW";
}

async function readStoredRows({
  config,
  ownerRepId,
  token,
}: {
  config: FirestoreConfig;
  ownerRepId: string;
  token: string;
}): Promise<readonly ActivityOfficialRow[]> {
  const documents = await firestoreListDocuments(
    config,
    token,
    activityRowsPath(ownerRepId),
  );

  return documents
    .map((document) => parseStoredRow(document))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function GET(request: NextRequest): Promise<NextResponse<ProductionActivityTruthReadResult>> {
  const context = await validateContext(request, "VIEW_OWN_ACTIVITY");

  if (!context.ok) {
    return protectedRead(context.protectedReason, context.detail, context.status);
  }

  const clientContextKeys = findClientAuthorityContextKeys(
    request.nextUrl.searchParams.keys(),
  );

  if (clientContextKeys.length > 0) {
    return protectedRead(
      "UNAUTHORIZED_ACTOR",
      "Production Activity truth resolves actor, mapping, owner rep, and capability only from server-side context.",
      403,
    );
  }

  const configResult = getFirestoreConfig();

  if (!configResult.ok) {
    return protectedRead(
      configResult.protectedReason,
      configResult.detail,
      configResult.protectedReason === "PROVIDER_UNAVAILABLE" ? 503 : 500,
    );
  }

  try {
    const token = await getFirebaseAdminAccessToken();
    const rows = await readStoredRows({
      config: configResult.config,
      ownerRepId: context.ownerRep.id,
      token,
    });

    return NextResponse.json({
      ok: true,
      rows,
      trace: [],
      detail:
        rows.length === 0
          ? "No accepted production Activity rows exist for the current rep. Missing production Activity is not zero."
          : "Production Activity truth rows loaded for the current mapped rep only.",
    });
  } catch (error) {
    if (error instanceof ActivityTruthProtectedError || error instanceof ActivityTruthWriteError) {
      return protectedRead(error.protectedReason, error.message, error.status);
    }

    return protectedRead(
      "READ_FAILURE",
      "Firestore read failed for the first production Activity truth slice.",
      502,
    );
  }
}

export async function POST(
  request: NextRequest,
): Promise<NextResponse<ProductionActivityTruthWriteResult>> {
  let body: ActivityTruthWriteBody;

  try {
    const parsedBody = (await request.json()) as unknown;

    if (!isRecord(parsedBody)) {
      throw new Error("Activity write payload must be an object.");
    }

    body = parsedBody as ActivityTruthWriteBody;
  } catch {
    return protectedWrite(
      "INVALID_ACTIVITY_ROW",
      "Production Activity write requires a valid Activity payload.",
      [{ field: "date", message: "Activity write payload is missing or malformed." }],
      400,
    );
  }

  const actionType = parseActionType(body.actionType);
  const formValues = isActivityEntryFormValues(body.formValues)
    ? body.formValues
    : undefined;
  const expectedRevision = isRecord(body.expectedRevision) &&
    typeof body.expectedRevision.updatedAt === "string" &&
    typeof body.expectedRevision.editCount === "number" &&
    Number.isInteger(body.expectedRevision.editCount) &&
    body.expectedRevision.editCount >= 0
    ? { updatedAt: body.expectedRevision.updatedAt, editCount: body.expectedRevision.editCount }
    : undefined;
  const writeInstant = new Date();
  const timestamp = writeInstant.toISOString();

  if (!actionType || !formValues) {
    return protectedWrite(
      "INVALID_ACTIVITY_ROW",
      "Production Activity write requires action type and Activity values.",
      [{ field: "date", message: "Activity write payload is incomplete or has an invalid action type." }],
      400,
    );
  }

  const nestedFormKeys = isRecord(body.formValues)
    ? findClientAuthorityContextKeys(Object.keys(body.formValues)).map(
        (key) => `formValues.${key}`,
      )
    : [];
  const clientContextKeys = [
    ...findClientAuthorityContextKeys(Object.keys(body)),
    ...nestedFormKeys,
  ];

  if (clientContextKeys.length > 0) {
    const issue = clientAuthorityIssue(clientContextKeys);
    const trace = createTrace({
      actionType,
      result: "REJECTED",
      rowDate: formValues.date,
      rowId: body.rowId,
      timestamp,
      validationMessages: [issue.message],
    });

    return protectedWrite(
      "UNAUTHORIZED_ACTOR",
      "Production Activity truth resolves actor, mapping, owner rep, and capability only from server-side context.",
      [issue],
      403,
      trace,
    );
  }

  const context = await validateContext(
    request,
    "EDIT_OWN_RECENT_ACTIVITY",
    formValues.date,
  );

  if (!context.ok) {
    const trace = createTrace({
      actionType,
      result: "REJECTED",
      rowDate: formValues.date,
      rowId: body.rowId,
      timestamp,
      validationMessages: context.issues.map((issue) => issue.message),
    });

    return protectedWrite(
      context.protectedReason,
      context.detail,
      context.issues,
      context.status,
      trace,
    );
  }

  const formValidation = validateActivityEntryForm(formValues, writeInstant);

  if (!formValidation.valid) {
    const protectedReason = formValidation.issues.some((issue) =>
      issue.message.includes("outside"),
    )
      ? protectedReasonForDate(formValues.date, writeInstant)
      : "INVALID_ACTIVITY_ROW";
    const rejectedTrace = createTrace({
      actionType,
      actor: context.actor,
      newValueSummary: formValues.date ? undefined : "Invalid Activity values",
      ownerRep: context.ownerRep,
      result: "REJECTED",
      rowDate: formValues.date,
      rowId: body.rowId,
      timestamp,
      validationMessages: issueMessages(formValidation.issues),
    });

    return protectedWrite(
      protectedReason,
      "This Activity row was rejected and was not stored as official production truth.",
      formValidation.issues,
      400,
      rejectedTrace,
    );
  }

  if (!isActivityDateInsideSelfEditWindow(formValidation.parsed.date, writeInstant)) {
    const issue = {
      field: "date" as const,
      message: "Rows outside the self-entry edit window cannot be written.",
    };

    return protectedWrite(
      protectedReasonForDate(formValidation.parsed.date, writeInstant),
      "This Activity row is outside the production self-entry edit window.",
      [issue],
      400,
    );
  }

  const configResult = getFirestoreConfig();

  if (!configResult.ok) {
    return protectedWrite(
      configResult.protectedReason,
      configResult.detail,
      [{ field: "date", message: configResult.detail }],
      503,
    );
  }

  try {
    const { row, trace } = await persistActivityTruthWrite({
      store: getFirebaseAdminFirestore(),
      rowPath: activityRowPath(context.ownerRep.id, formValidation.parsed.date),
      tracePath: (traceId) => activityTracePath(context.ownerRep.id, formValidation.parsed.date, traceId),
      actor: context.actor,
      ownerRep: context.ownerRep,
      identity: context.identity,
      parsed: formValidation.parsed,
      actionType,
      expectedRevision,
      rowId: typeof body.rowId === "string" ? body.rowId : undefined,
      timestamp,
    });

    return NextResponse.json({
      ok: true,
      row,
      trace,
      message: "Production Activity row saved for the current rep truth slice.",
    });
  } catch (error) {
    if (error instanceof ActivityTruthProtectedError || error instanceof ActivityTruthWriteError) {
      return protectedWrite(
        error.protectedReason,
        error.message,
        [
          {
            field: "date",
            message: error.message,
          },
        ],
        error.status,
      );
    }

    return protectedWrite(
      "WRITE_OUTCOME_UNCONFIRMED",
      "Save could not be confirmed. Refresh saved Activity here to reconcile it; keep this page open with your entries.",
      [
        {
          field: "date",
          message:
            "Save could not be confirmed. Refresh saved Activity here to reconcile it; keep this page open with your entries.",
        },
      ],
      502,
    );
  }
}
