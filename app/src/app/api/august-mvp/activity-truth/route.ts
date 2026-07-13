import { createSign } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import {
  mvpSetupSeedData,
  type Rep,
  type User,
  type UserRepMapping,
} from "../../../../august-mvp-shell/mvp-setup";
import type {
  ActivityActorContext,
  ActivityEntryFormValues,
  ActivityOfficialRow,
  ActivityOfficialRowStatus,
  ActivityTraceActionType,
  ActivityOwnerRepContext,
  ActivityTraceEntry,
  ActivityTraceValidationResult,
  ActivityValidationIssue,
  ParsedActivityEntry,
} from "../../../../august-mvp-shell/activity/types";
import {
  PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
} from "../../../../august-mvp-shell/activity/types";
import {
  activityRowToFormValues,
  isActivityDateInsideSelfEditWindow,
  parseDateInput,
  validateActivityEntryForm,
} from "../../../../august-mvp-shell/activity/validation";
import type {
  ProductionActivityTruthProtectedReason,
  ProductionActivityTruthReadResult,
  ProductionActivityTruthWriteResult,
} from "../../../../august-mvp-shell/activity/production-activity-truth-client";

export const runtime = "nodejs";

const sourceDocuments = [
  "20-build-readiness/ZPE-BUILD-075_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-071_PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS_CONTRACT.md",
  "10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md",
  "10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md",
  "10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md",
  "10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md",
  "10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md",
] as const;

const rowsCollectionId = "zpeFirstActivityTruthSliceReps";
const activityRowsCollectionId = "activityRows";
const activityTraceCollectionId = "activityTrace";
const firestoreScope = "https://www.googleapis.com/auth/datastore";
const tokenAudience = "https://oauth2.googleapis.com/token";
const smokeRequestHeaderName = "x-zpe-activity-truth-smoke";
const enabledValue = "enabled";

type FirestoreConfig = {
  databaseId: string;
  projectId: string;
  credential:
    | {
        mode: "ACCESS_TOKEN";
        accessToken: string;
      }
    | {
        mode: "SERVICE_ACCOUNT";
        clientEmail: string;
        privateKey: string;
      };
};

type ContextValidation =
  | {
      ok: true;
      actor: User;
      mapping: UserRepMapping;
      ownerRep: Rep;
    }
  | {
      ok: false;
      issues: ActivityValidationIssue[];
      protectedReason: ProductionActivityTruthProtectedReason;
      detail: string;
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
};

type ActivityTruthWriteBody = {
  actionType?: unknown;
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
  const accessToken = process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_ACCESS_TOKEN?.trim();
  const databaseId = process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_DATABASE_ID ?? "(default)";

  if (accessToken) {
    const projectId = process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_PROJECT_ID?.trim();

    if (!projectId) {
      return {
        ok: false,
        protectedReason: "PROVIDER_UNAVAILABLE",
        detail:
          "Firestore first Activity truth slice access-token config is unavailable. Set the slice-specific Firestore project env before production reads or writes can run.",
      };
    }

    return {
      ok: true,
      config: {
        credential: {
          mode: "ACCESS_TOKEN",
          accessToken,
        },
        databaseId,
        projectId,
      },
    };
  }

  const serviceAccountJson = process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_SERVICE_ACCOUNT_JSON;
  let serviceAccount:
    | Partial<{
        client_email: string;
        private_key: string;
        project_id: string;
      }>
    | undefined;

  if (serviceAccountJson) {
    try {
      serviceAccount = JSON.parse(serviceAccountJson) as Partial<{
        client_email: string;
        private_key: string;
        project_id: string;
      }>;
    } catch {
      return {
        ok: false,
        protectedReason: "PROVIDER_UNAVAILABLE",
        detail:
          "Firestore first Activity truth slice service account env is malformed, so production reads and writes are protected.",
      };
    }
  }

  const projectId =
    process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_PROJECT_ID ?? serviceAccount?.project_id;
  const clientEmail =
    process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_CLIENT_EMAIL ??
    serviceAccount?.client_email;
  const privateKey = (
    process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_PRIVATE_KEY ??
    serviceAccount?.private_key ??
    ""
  ).replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    return {
      ok: false,
      protectedReason: "PROVIDER_UNAVAILABLE",
      detail:
        "Firestore first Activity truth slice config is unavailable. Set the slice-specific service account env before production reads or writes can run.",
    };
  }

  return {
    ok: true,
    config: {
      credential: {
        mode: "SERVICE_ACCOUNT",
        clientEmail,
        privateKey,
      },
      databaseId,
      projectId,
    },
  };
}

function base64Url(input: string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getAccessToken(config: FirestoreConfig): Promise<string> {
  if (config.credential.mode === "ACCESS_TOKEN") {
    return config.credential.accessToken;
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      aud: tokenAudience,
      exp: now + 3600,
      iat: now,
      iss: config.credential.clientEmail,
      scope: firestoreScope,
    }),
  );
  const unsignedJwt = `${header}.${payload}`;
  const signature = createSign("RSA-SHA256")
    .update(unsignedJwt)
    .sign(config.credential.privateKey, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
  const jwt = `${unsignedJwt}.${signature}`;
  const response = await fetch(tokenAudience, {
    body: new URLSearchParams({
      assertion: jwt,
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    }),
    headers: {
      "content-type": "application/x-www-form-urlencoded",
    },
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Firestore access token request failed.");
  }

  const payloadBody = (await response.json()) as { access_token?: string };

  if (!payloadBody.access_token) {
    throw new Error("Firestore access token response did not include a token.");
  }

  return payloadBody.access_token;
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

function stringField(value: string): FirestoreValue {
  return { stringValue: value };
}

function integerField(value: number): FirestoreValue {
  return { integerValue: String(value) };
}

function booleanField(value: boolean): FirestoreValue {
  return { booleanValue: value };
}

function decodeStringField(
  document: FirestoreDocument,
  fieldName: string,
): string | undefined {
  const field = document.fields?.[fieldName];

  return field && "stringValue" in field ? field.stringValue : undefined;
}

async function firestoreGetDocument(
  config: FirestoreConfig,
  token: string,
  path: string,
): Promise<FirestoreDocument | undefined> {
  const response = await fetch(`${firestoreBaseUrl(config)}/${path}`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
    method: "GET",
  });

  if (response.status === 404) {
    return undefined;
  }

  if (!response.ok) {
    throw new Error("Firestore document read failed.");
  }

  return (await response.json()) as FirestoreDocument;
}

async function firestoreListDocuments(
  config: FirestoreConfig,
  token: string,
  path: string,
): Promise<readonly FirestoreDocument[]> {
  const response = await fetch(`${firestoreBaseUrl(config)}/${path}`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
    method: "GET",
  });

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error("Firestore document list failed.");
  }

  const payload = (await response.json()) as FirestoreListResponse;

  return payload.documents ?? [];
}

async function firestorePatchDocument({
  config,
  document,
  path,
  token,
}: {
  config: FirestoreConfig;
  document: FirestoreDocument;
  path: string;
  token: string;
}): Promise<void> {
  const response = await fetch(`${firestoreBaseUrl(config)}/${path}`, {
    body: JSON.stringify(document),
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
    },
    method: "PATCH",
  });

  if (!response.ok) {
    throw new Error("Firestore document write failed.");
  }
}

function actorContext(actor: User): ActivityActorContext {
  return {
    displayName: actor.displayName,
    userId: actor.id,
  };
}

function ownerRepContext(ownerRep: Rep): ActivityOwnerRepContext {
  return {
    displayName: ownerRep.displayName,
    repId: ownerRep.id,
  };
}

function createTraceId(): string {
  return `production-activity-trace-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function summarizeValues(
  parsed: Pick<ParsedActivityEntry, "date" | "values">,
): string {
  return [
    `date ${parsed.date}`,
    `calls ${parsed.values.calls}`,
    `talk ${parsed.values.talkTimeMinutes}`,
    `quotes ${parsed.values.policyQuotes}`,
    `SAI ${parsed.values.soldAllstateItems}`,
    `households ${parsed.values.totalHouseholdsSold}`,
  ].join(" / ");
}

function createTrace({
  actionType,
  actor,
  newValueSummary,
  ownerRep,
  prior,
  result,
  rowDate,
  rowId,
  timestamp,
  validationMessages,
}: {
  actionType: "CREATE" | "UPDATE";
  actor?: User;
  newValueSummary?: string;
  ownerRep?: Rep;
  prior?: ActivityOfficialRow;
  result: ActivityTraceValidationResult;
  rowDate?: string;
  rowId?: string;
  timestamp: string;
  validationMessages: readonly string[];
}): ActivityTraceEntry {
  const acceptedStatus: ActivityOfficialRowStatus =
    actionType === "CREATE"
      ? "PRODUCTION_OFFICIAL_ACCEPTED"
      : "PRODUCTION_OFFICIAL_UPDATED";

  return {
    id: createTraceId(),
    rowId,
    rowDate,
    actor: actor ? actorContext(actor) : undefined,
    ownerRep: ownerRep ? ownerRepContext(ownerRep) : undefined,
    actionType,
    timestamp,
    statusTransition: {
      from: prior?.status ?? "NO_PRIOR_ROW",
      to: result === "ACCEPTED" ? acceptedStatus : "REJECTED",
    },
    validationResult: result,
    validationMessages,
    sourceOrigin: "PRODUCTION_ACTIVITY_TRUTH_SLICE",
    priorValueSummary: prior
      ? summarizeValues({
          date: prior.date,
          values: prior.values,
        })
      : undefined,
    newValueSummary,
    productionAuditStorage: result === "ACCEPTED",
    appLocalOnly: false,
    boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
  };
}

const clientAuthorityContextKeys = [
  "actor",
  "actorId",
  "mapping",
  "mappingUserId",
  "mappingRepId",
  "mappingStatus",
  "mappingPrimary",
  "mappingActive",
  "ownerRep",
  "ownerRepId",
  "ownerRepStatus",
  "ownerRepIsTest",
  "capability",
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
    email: "activity-truth-smoke@example.test",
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
  const mapping: UserRepMapping = {
    userId: actor.id,
    repId: ownerRep.id,
    status: "ACTIVE",
    isPrimary: true,
    active: true,
    productionAuthImplemented: false,
    boundary: "B075 route-local smoke mapping; unavailable to normal runtime.",
  };

  return { ok: true, actor, mapping, ownerRep };
}

function validateContext(
  request: NextRequest,
  requestedDate?: string,
): ContextValidation {
  const smokeContext = validateSmokeContext(request, requestedDate);

  if (smokeContext) {
    return smokeContext;
  }

  const issues: ActivityValidationIssue[] = [];
  const authenticatedUserId = process.env.ZPE_ACTIVITY_TRUTH_AUTHENTICATED_USER_ID;
  const selfEntryCapability =
    process.env.ZPE_ACTIVITY_TRUTH_CURRENT_REP_SELF_ENTRY_CAPABILITY === "enabled";

  if (!authenticatedUserId) {
    return {
      ok: false,
      issues: [{ field: "date", message: "Authenticated actor context is unavailable." }],
      protectedReason: "AUTH_UNAVAILABLE",
      detail:
        "Server-side authenticated actor context is unavailable, so production Activity truth fails closed.",
    };
  }

  const resolvedActor = mvpSetupSeedData.users.find(
    (user) => user.id === (authenticatedUserId as User["id"]),
  );

  if (!resolvedActor) {
    return {
      ok: false,
      issues: [{ field: "date", message: "Authenticated user identity is unresolved." }],
      protectedReason: "UNRESOLVED_USER_IDENTITY",
      detail:
        "Production Activity truth requires the authenticated server user to resolve in MVP setup context.",
    };
  }

  const actorMappings = mvpSetupSeedData.userRepMappings.filter(
    (mapping) => mapping.userId === resolvedActor.id,
  );
  const activePrimaryMappings = actorMappings.filter(
    (mapping) => mapping.active && mapping.isPrimary,
  );

  if (
    actorMappings.some((mapping) => mapping.status === "AMBIGUOUS") ||
    activePrimaryMappings.length > 1
  ) {
    issues.push({
      field: "date",
      message: "Ambiguous user-to-rep mapping cannot select a production owner rep.",
    });
  }

  if (activePrimaryMappings.length === 0) {
    issues.push({
      field: "date",
      message: "Missing active primary user-to-rep mapping blocks production Activity truth.",
    });
  }

  const resolvedMapping = activePrimaryMappings.length === 1
    ? activePrimaryMappings[0]
    : undefined;
  const resolvedOwnerRep = resolvedMapping?.repId
    ? mvpSetupSeedData.reps.find((rep) => rep.id === resolvedMapping.repId)
    : undefined;

  if (!resolvedMapping || !resolvedOwnerRep) {
    const issueText = issues.map((issue) => issue.message).join(" ");
    const protectedReason: ProductionActivityTruthProtectedReason =
      issueText.includes("Ambiguous")
        ? "AMBIGUOUS_USER_REP_MAPPING"
        : "MISSING_ACTIVE_PRIMARY_MAPPING";

    return {
      ok: false,
      issues:
        issues.length > 0
          ? issues
          : [{ field: "date", message: "User, mapping, or rep context is unresolved." }],
      protectedReason,
      detail:
        "Production Activity truth requires server-resolved user identity, active primary mapping, and owner rep context.",
    };
  }

  if (resolvedMapping.repId !== resolvedOwnerRep.id) {
    issues.push({
      field: "date",
      message: "Self-entry may write or read only the mapped rep's own Activity row.",
    });
  }

  if (resolvedMapping.status === "AMBIGUOUS") {
    issues.push({
      field: "date",
      message: "Ambiguous user-to-rep mapping cannot select a production owner rep.",
    });
  }

  if (
    !resolvedMapping.active ||
    resolvedMapping.status !== "ACTIVE" ||
    !resolvedMapping.isPrimary
  ) {
    issues.push({
      field: "date",
      message: "Missing active primary user-to-rep mapping blocks production Activity truth.",
    });
  }

  if (resolvedOwnerRep.lifecycleStatus !== "ACTIVE") {
    issues.push({
      field: "date",
      message: "Inactive or missing lifecycle context blocks production Activity truth.",
    });
  }

  if (resolvedOwnerRep.isTest) {
    issues.push({
      field: "date",
      message: "Test reps cannot write or read operational production Activity truth.",
    });
  }

  if (!selfEntryCapability) {
    issues.push({
      field: "date",
      message: "Current-rep self-entry capability context is unavailable.",
    });
  }

  if (issues.length > 0) {
    const issueText = issues.map((issue) => issue.message).join(" ");
    const protectedReason: ProductionActivityTruthProtectedReason =
      issueText.includes("Authenticated actor")
        ? "UNAUTHORIZED_ACTOR"
        : issueText.includes("Ambiguous")
          ? "AMBIGUOUS_USER_REP_MAPPING"
          : issueText.includes("active primary")
            ? "MISSING_ACTIVE_PRIMARY_MAPPING"
            : issueText.includes("Inactive")
              ? "INACTIVE_REP"
              : issueText.includes("Test")
                ? "TEST_REP"
                : issueText.includes("capability")
                  ? "MISSING_ROLE_CAPABILITY_CONTEXT"
                  : "UNRESOLVED_USER_IDENTITY";

    return {
      ok: false,
      issues,
      protectedReason,
      detail:
        "Production Activity truth context did not satisfy current-rep self-entry requirements.",
    };
  }

  return {
    ok: true,
    actor: resolvedActor,
    mapping: resolvedMapping,
    ownerRep: resolvedOwnerRep,
  };
}

function issueMessages(issues: readonly ActivityValidationIssue[]): readonly string[] {
  return issues.map((issue) => issue.message);
}

function protectedReasonForDate(dateValue: string): ProductionActivityTruthProtectedReason {
  const parsed = parseDateInput(dateValue);
  const today = new Date();

  if (parsed && parsed > today) {
    return "FUTURE_DATE";
  }

  return "OUTSIDE_EDITABLE_WINDOW";
}

function buildProductionRow({
  actor,
  existingRow,
  ownerRep,
  parsed,
  timestamp,
}: {
  actor: User;
  existingRow?: ActivityOfficialRow;
  ownerRep: Rep;
  parsed: ParsedActivityEntry;
  timestamp: string;
}): ActivityOfficialRow {
  return {
    id: existingRow?.id ?? `production-activity-${ownerRep.id}-${parsed.date}`,
    date: parsed.date,
    actingUser: actorContext(actor),
    activityOwnerRep: ownerRepContext(ownerRep),
    userRepMappingStatus: "RESOLVED_SELF_ENTRY",
    selfEntry: true,
    status: existingRow ? "PRODUCTION_OFFICIAL_UPDATED" : "PRODUCTION_OFFICIAL_ACCEPTED",
    createdAt: existingRow?.createdAt ?? timestamp,
    updatedAt: timestamp,
    editCount: existingRow ? existingRow.editCount + 1 : 0,
    editReviewState: "INSIDE_SELF_EDIT_WINDOW",
    values: parsed.values,
    householdDetail: parsed.householdDetail,
    detailCompletion: parsed.detailCompletion,
    sourceProvenance: {
      sourceChannel: "ACTIVITY_PAGE_FORM",
      sourceDocuments,
      productionPersistence: true,
      officialProductionPersistence: true,
      appLocalOnly: false,
      dogfoodMigrated: false,
      boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
    },
    boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
    storageMode: "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",
    productionPersistence: true,
    officialActivityState: true,
    officialProductionPersistence: true,
    sharedVisibleActivityState: false,
    feedsPersonalRepStats: true,
    feedsOfficialStats: false,
    feedsLeaderboard: false,
    feedsCompetitionStandings: false,
    feedsOperatingOverviewOfficialMetrics: false,
    feedsReportsOrExports: false,
    feedsCompensation: false,
    feedsCrmOrAllstate: false,
  };
}

function rowToDocument(row: ActivityOfficialRow): FirestoreDocument {
  return {
    fields: {
      schemaVersion: integerField(1),
      boundary: stringField(PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY),
      rowJson: stringField(JSON.stringify(row)),
      activityOwnerRepId: stringField(row.activityOwnerRep.repId),
      activityDate: stringField(row.date),
      actingUserId: stringField(row.actingUser.userId),
      productionPersistence: booleanField(true),
      officialProductionPersistence: booleanField(true),
      feedsLeaderboard: booleanField(false),
      feedsCompetitionStandings: booleanField(false),
      feedsOperatingOverviewOfficialMetrics: booleanField(false),
      feedsReportsOrExports: booleanField(false),
      feedsCompensation: booleanField(false),
      feedsCrmOrAllstate: booleanField(false),
      updatedAt: stringField(row.updatedAt),
    },
  };
}

function traceToDocument(trace: ActivityTraceEntry): FirestoreDocument {
  return {
    fields: {
      schemaVersion: integerField(1),
      boundary: stringField(PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY),
      traceJson: stringField(JSON.stringify(trace)),
      validationResult: stringField(trace.validationResult),
      productionAuditStorage: booleanField(trace.productionAuditStorage),
      appLocalOnly: booleanField(false),
      timestamp: stringField(trace.timestamp),
    },
  };
}

function parseStoredRow(document: FirestoreDocument): ActivityOfficialRow {
  const rowJson = decodeStringField(document, "rowJson");

  if (!rowJson) {
    throw new ActivityTruthProtectedError(
      "SCHEMA_OR_VERSION_MISMATCH",
      "Firestore Activity row document is missing the stored row payload.",
    );
  }

  let parsed: ActivityOfficialRow;

  try {
    parsed = JSON.parse(rowJson) as ActivityOfficialRow;
  } catch {
    throw new ActivityTruthProtectedError(
      "SCHEMA_OR_VERSION_MISMATCH",
      "Firestore Activity row document has an unreadable stored row payload.",
    );
  }

  if (
    parsed.boundary !== PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY ||
    parsed.storageMode !== "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE" ||
    parsed.productionPersistence !== true ||
    parsed.officialProductionPersistence !== true ||
    parsed.sharedVisibleActivityState !== false ||
    parsed.feedsLeaderboard !== false ||
    parsed.feedsCompetitionStandings !== false ||
    parsed.feedsOperatingOverviewOfficialMetrics !== false
  ) {
    throw new ActivityTruthProtectedError(
      "SCHEMA_OR_VERSION_MISMATCH",
      "Firestore Activity row document does not match the first Activity truth slice boundary.",
    );
  }

  return parsed;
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

async function readStoredRow({
  config,
  ownerRepId,
  date,
  token,
}: {
  config: FirestoreConfig;
  ownerRepId: string;
  date: string;
  token: string;
}): Promise<ActivityOfficialRow | undefined> {
  const document = await firestoreGetDocument(
    config,
    token,
    activityRowPath(ownerRepId, date),
  );

  return document ? parseStoredRow(document) : undefined;
}

export async function GET(request: NextRequest): Promise<NextResponse<ProductionActivityTruthReadResult>> {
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

  const context = validateContext(request);

  if (!context.ok) {
    return protectedRead(context.protectedReason, context.detail, 403);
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
    const token = await getAccessToken(configResult.config);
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
    if (error instanceof ActivityTruthProtectedError) {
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
  const timestamp = new Date().toISOString();

  if (!actionType || !formValues) {
    return protectedWrite(
      "INVALID_ACTIVITY_ROW",
      "Production Activity write requires action type and Activity values.",
      [{ field: "date", message: "Activity write payload is incomplete or has an invalid action type." }],
      400,
    );
  }

  const clientContextKeys = findClientAuthorityContextKeys(Object.keys(body));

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

  const context = validateContext(request, formValues.date);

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
      403,
      trace,
    );
  }

  const formValidation = validateActivityEntryForm(formValues);

  if (!formValidation.valid) {
    const protectedReason = formValidation.issues.some((issue) =>
      issue.message.includes("outside"),
    )
      ? protectedReasonForDate(formValues.date)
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

  if (!isActivityDateInsideSelfEditWindow(formValidation.parsed.date)) {
    const issue = {
      field: "date" as const,
      message: "Rows outside the self-entry edit window cannot be written.",
    };

    return protectedWrite(
      protectedReasonForDate(formValidation.parsed.date),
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
    const token = await getAccessToken(configResult.config);
    const existingRow = await readStoredRow({
      config: configResult.config,
      date: formValidation.parsed.date,
      ownerRepId: context.ownerRep.id,
      token,
    });

    if (actionType === "UPDATE" && !existingRow) {
      const issue = {
        field: "date" as const,
        message: "Requested production Activity row is missing for update.",
      };
      const trace = createTrace({
        actionType,
        actor: context.actor,
        newValueSummary: summarizeValues(formValidation.parsed),
        ownerRep: context.ownerRep,
        result: "REJECTED",
        rowDate: formValidation.parsed.date,
        rowId: body.rowId,
        timestamp,
        validationMessages: [issue.message],
      });

      return protectedWrite(
        "MISSING_ACTIVITY_ROW",
        "Missing production Activity row was not converted to a zero row or successful update.",
        [issue],
        404,
        trace,
      );
    }

    const existingValues = existingRow ? activityRowToFormValues(existingRow) : undefined;
    const effectiveExistingRow =
      existingRow && actionType === "UPDATE" && body.rowId === existingRow.id
        ? existingRow
        : existingRow && actionType === "CREATE" && existingValues
          ? existingRow
          : existingRow;
    const row = buildProductionRow({
      actor: context.actor,
      existingRow: effectiveExistingRow,
      ownerRep: context.ownerRep,
      parsed: formValidation.parsed,
      timestamp,
    });
    const trace = createTrace({
      actionType: effectiveExistingRow ? "UPDATE" : actionType,
      actor: context.actor,
      newValueSummary: summarizeValues(formValidation.parsed),
      ownerRep: context.ownerRep,
      prior: effectiveExistingRow,
      result: "ACCEPTED",
      rowDate: row.date,
      rowId: row.id,
      timestamp,
      validationMessages: ["Production Activity row accepted for the first truth slice."],
    });

    await firestorePatchDocument({
      config: configResult.config,
      document: rowToDocument(row),
      path: activityRowPath(context.ownerRep.id, row.date),
      token,
    });
    await firestorePatchDocument({
      config: configResult.config,
      document: traceToDocument(trace),
      path: activityTracePath(context.ownerRep.id, row.date, trace.id),
      token,
    });

    return NextResponse.json({
      ok: true,
      row,
      trace,
      message: "Production Activity row saved for the current rep truth slice.",
    });
  } catch (error) {
    if (error instanceof ActivityTruthProtectedError) {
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
      "WRITE_FAILURE",
      "Firestore write failed, so no official production Activity row was accepted.",
      [
        {
          field: "date",
          message:
            "Firestore write failed for the first production Activity truth slice.",
        },
      ],
      502,
    );
  }
}
