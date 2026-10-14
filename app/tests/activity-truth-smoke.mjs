import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const appRoot = process.cwd();
const srcRoot = path.join(appRoot, "src");
const failures = [];

function rel(...segments) {
  return path.join(appRoot, ...segments);
}

function read(relativePath) {
  return readFileSync(rel(relativePath), "utf8");
}

function readExportedStringConstant(relativePath, constantName) {
  const source = read(relativePath);
  const declaration = source.match(
    new RegExp(
      `export const ${constantName}\\s*=\\s*("(?:[^"\\\\]|\\\\.)*")\\s*;`,
    ),
  );

  if (!declaration) {
    throw new Error(
      `Unable to resolve ${constantName} from ${relativePath}`,
    );
  }

  return JSON.parse(declaration[1]);
}

const productionActivityTruthSliceBoundary = readExportedStringConstant(
  "src/august-mvp-shell/activity/types.ts",
  "PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY",
);

function normalizePath(filePath) {
  return filePath.split(path.sep).join("/");
}

function listFiles(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const fullPath = path.join(directory, entry);
    const stats = statSync(fullPath);

    return stats.isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

function pass(label) {
  console.log(`PASS ${label}`);
}

function info(message) {
  console.log(`INFO ${message}`);
}

function skip(message) {
  console.log(`SKIP ${message}`);
}

function fail(label, reason) {
  failures.push(`${label}: ${reason}`);
  console.error(`FAIL ${label}: ${reason}`);
}

function check(label, condition, reason) {
  if (condition) {
    pass(label);
    return;
  }

  fail(label, reason);
}

function hasAll(source, fragments) {
  return fragments.every((fragment) => source.includes(fragment));
}

function hasNone(source, fragments) {
  return fragments.every((fragment) => !source.includes(fragment));
}

function isRecord(value) {
  return typeof value === "object" && value !== null;
}

function isAllowedLiveBaseUrl(value) {
  try {
    const parsed = new URL(value);

    return (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") &&
      parsed.port === "3000" &&
      (parsed.pathname === "" || parsed.pathname === "/") &&
      parsed.search === "" &&
      parsed.hash === ""
    );
  } catch {
    return false;
  }
}

function parseSmokeDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return undefined;
  }

  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);

  return parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
    ? parsed
    : undefined;
}

function isAllowedSmokeDate(value, today = new Date()) {
  const parsed = parseSmokeDate(value);
  if (!parsed || !Number.isFinite(today.getTime())) {
    return false;
  }
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(today);
  const part = (type) => parts.find((item) => item.type === type)?.value;
  const todayKey = `${part("year")}-${part("month")}-${part("day")}`;
  const firstEditable = new Date(Date.UTC(Number(part("year")), Number(part("month")) - 3, 1))
    .toISOString().slice(0, 10);
  return value >= firstEditable && value <= todayKey;
}

function isDedicatedSmokeIdentity(userId, repId) {
  if (!userId.startsWith("user-") || !repId.startsWith("rep-")) {
    return false;
  }

  const normalized = `${userId} ${repId}`.toLowerCase();

  return !["ava", "ben", "carmen", "devon"].some((name) =>
    normalized.includes(name),
  );
}

function isProductionActivityRow(value) {
  return (
    isRecord(value) &&
    value.boundary === productionActivityTruthSliceBoundary &&
    value.storageMode === "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE" &&
    value.productionPersistence === true &&
    value.officialProductionPersistence === true &&
    value.officialActivityState === true &&
    value.sharedVisibleActivityState === false &&
    value.feedsPersonalRepStats === true &&
    value.feedsOfficialStats === false &&
    value.feedsLeaderboard === false &&
    value.feedsCompetitionStandings === false &&
    value.feedsOperatingOverviewOfficialMetrics === false &&
    value.feedsReportsOrExports === false &&
    value.feedsCompensation === false &&
    value.feedsCrmOrAllstate === false
  );
}

function isSuccessfulLiveReadPayload(value) {
  return (
    isRecord(value) &&
    value.ok === true &&
    Array.isArray(value.rows) &&
    Array.isArray(value.trace) &&
    typeof value.detail === "string" &&
    value.rows.every(isProductionActivityRow)
  );
}

async function runLiveFirestoreReadSmoke() {
  if (process.env.ZPE_ACTIVITY_TRUTH_LIVE_SMOKE !== "enabled") {
    skip("live Firestore read smoke: not enabled");
    skip("live Firestore write/read smoke: not enabled");
    return;
  }

  const baseUrl = process.env.ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL?.trim();

  if (!baseUrl) {
    fail(
      "live Firestore read smoke",
      "missing required env name: ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL",
    );
    skip("live Firestore write/read smoke: read precondition failed");
    return;
  }

  if (!isAllowedLiveBaseUrl(baseUrl)) {
    fail(
      "live Firestore read smoke",
      "ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL must be http://localhost:3000 or http://127.0.0.1:3000",
    );
    skip("live Firestore write/read smoke: read precondition failed");
    return;
  }

  if (process.env.ZPE_ACTIVITY_TRUTH_LIVE_WRITE_CONFIRM === "enabled") {
    await runLiveFirestoreWriteReadSmoke(baseUrl);
    return;
  }

  const readUrl = new URL("/api/august-mvp/activity-truth", baseUrl);
  let response;

  try {
    response = await fetch(readUrl, { method: "GET" });
  } catch {
    fail(
      "live Firestore read smoke",
      "local dev server was unreachable at ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL",
    );
    skip("live Firestore write/read smoke: local route unreachable");
    return;
  }

  let payload;

  try {
    payload = await response.json();
  } catch {
    fail("live Firestore read smoke", "route response was not valid JSON");
    skip("live Firestore write/read smoke: read response invalid");
    return;
  }

  if (!response.ok) {
    const protectedReason = isRecord(payload) ? payload.protectedReason : undefined;
    const reason =
      typeof protectedReason === "string"
        ? `route returned protected state ${protectedReason}`
        : `route returned HTTP ${response.status}`;

    fail(
      "live Firestore read smoke",
      `${reason}; live Firestore verification requires a successful read`,
    );
    skip("live Firestore write/read smoke: read route protected");
    return;
  }

  if (!isSuccessfulLiveReadPayload(payload)) {
    fail(
      "live Firestore read smoke",
      "route returned malformed or non-production Activity truth payload",
    );
    skip("live Firestore write/read smoke: read payload invalid");
    return;
  }

  pass("live Firestore read smoke");

  skip("live Firestore write/read smoke: not enabled");
}

async function runLiveFirestoreWriteReadSmoke(baseUrl) {
  const smokeDate = process.env.ZPE_ACTIVITY_TRUTH_SMOKE_DATE?.trim();
  const smokeUserId = process.env.ZPE_ACTIVITY_TRUTH_SMOKE_USER_ID?.trim();
  const smokeRepId = process.env.ZPE_ACTIVITY_TRUTH_SMOKE_REP_ID?.trim();
  const requiredEnv = [
    ["ZPE_ACTIVITY_TRUTH_SMOKE_DATE", smokeDate],
    ["ZPE_ACTIVITY_TRUTH_SMOKE_USER_ID", smokeUserId],
    ["ZPE_ACTIVITY_TRUTH_SMOKE_REP_ID", smokeRepId],
  ];
  const missing = requiredEnv.find(([, value]) => !value);

  if (missing) {
    fail(
      "live Firestore write/read smoke",
      `missing required env name: ${missing[0]}`,
    );
    return;
  }

  if (!isAllowedSmokeDate(smokeDate)) {
    fail(
      "live Firestore write/read smoke",
      "ZPE_ACTIVITY_TRUTH_SMOKE_DATE must be valid, non-future, and inside the Activity editable window",
    );
    return;
  }

  if (!isDedicatedSmokeIdentity(smokeUserId, smokeRepId)) {
    fail(
      "live Firestore write/read smoke",
      "smoke identity env values must be dedicated non-operational user and rep identifiers",
    );
    return;
  }

  const routeUrl = new URL("/api/august-mvp/activity-truth", baseUrl);
  const headers = {
    "content-type": "application/json",
    "x-zpe-activity-truth-smoke": "enabled",
  };
  const formValues = {
    date: smokeDate,
    calls: "1",
    talkTimeMinutes: "2",
    policyQuotes: "1",
    soldPolicies: "1",
    soldAllstateItems: "1",
    soldNonAllstateItems: "0",
    soldAllstatePremium: "1",
    soldNonAllstatePremium: "0",
    totalHouseholdsSold: "1",
    bundledHouseholds: "0",
    financialServicesReferrals: "1",
    householdDetail: "B075 route-only smoke evidence",
  };
  let writeResponse;
  let writePayload;

  try {
    writeResponse = await fetch(routeUrl, {
      body: JSON.stringify({ actionType: "CREATE", formValues }),
      headers,
      method: "POST",
    });
    writePayload = await writeResponse.json();
  } catch {
    fail(
      "live Firestore write/read smoke",
      "local Activity Truth route write was unreachable or returned invalid JSON",
    );
    return;
  }

  if (
    !writeResponse.ok ||
    !isRecord(writePayload) ||
    writePayload.ok !== true ||
    !isProductionActivityRow(writePayload.row) ||
    writePayload.row.date !== smokeDate ||
    writePayload.row.activityOwnerRep?.repId !== smokeRepId
  ) {
    fail(
      "live Firestore write/read smoke",
      `route write failed or returned a boundary-invalid result (HTTP ${writeResponse.status})`,
    );
    return;
  }

  let readResponse;
  let readPayload;

  try {
    readResponse = await fetch(routeUrl, { headers, method: "GET" });
    readPayload = await readResponse.json();
  } catch {
    fail(
      "live Firestore write/read smoke",
      "local Activity Truth route readback was unreachable or returned invalid JSON",
    );
    return;
  }

  const readbackRow = isSuccessfulLiveReadPayload(readPayload)
    ? readPayload.rows.find(
        (row) =>
          row.date === smokeDate && row.activityOwnerRep?.repId === smokeRepId,
      )
    : undefined;

  if (!readResponse.ok || !readbackRow || !isProductionActivityRow(readbackRow)) {
    fail(
      "live Firestore write/read smoke",
      `route readback did not confirm the dedicated smoke identity-plus-date row (HTTP ${readResponse.status})`,
    );
    return;
  }

  pass("live Firestore write/read smoke");
}

function makeRow(overrides = {}) {
  return {
    activityOwnerRep: { repId: "rep-jordan" },
    boundary: "APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY",
    date: "2026-07-10",
    feedsCompensation: false,
    feedsCompetitionStandings: false,
    feedsCrmOrAllstate: false,
    feedsLeaderboard: false,
    feedsOfficialStats: false,
    feedsOperatingOverviewOfficialMetrics: false,
    feedsPersonalRepStats: true,
    feedsReportsOrExports: false,
    officialActivityState: true,
    officialProductionPersistence: false,
    productionPersistence: false,
    sharedVisibleActivityState: false,
    sourceProvenance: {
      appLocalOnly: true,
      dogfoodMigrated: false,
    },
    status: "APP_LOCAL_OFFICIAL_ACCEPTED",
    storageMode: "APP_LOCAL_BROWSER_DURABLE",
    values: {
      bundledHouseholds: 0,
      calls: 10,
      financialServicesReferrals: 1,
      policyQuotes: 4,
      soldAllstateItems: 2,
      soldAllstatePremium: 500,
      soldNonAllstateItems: 1,
      soldNonAllstatePremium: 100,
      soldPolicies: 3,
      talkTimeMinutes: 45,
      totalHouseholdsSold: 2,
    },
    ...overrides,
  };
}

function isAcceptedPersonalRow(row, repId, period) {
  const appLocal =
    (row.status === "APP_LOCAL_OFFICIAL_ACCEPTED" ||
      row.status === "APP_LOCAL_OFFICIAL_UPDATED") &&
    row.storageMode === "APP_LOCAL_BROWSER_DURABLE" &&
    row.productionPersistence === false &&
    row.officialProductionPersistence === false &&
    row.sourceProvenance.appLocalOnly === true &&
    row.boundary === "APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY";
  const production =
    (row.status === "PRODUCTION_OFFICIAL_ACCEPTED" ||
      row.status === "PRODUCTION_OFFICIAL_UPDATED") &&
    row.storageMode === "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE" &&
    row.productionPersistence === true &&
    row.officialProductionPersistence === true &&
    row.sourceProvenance.appLocalOnly === false &&
    row.boundary === productionActivityTruthSliceBoundary;

  return (
    row.activityOwnerRep.repId === repId &&
    (appLocal || production) &&
    row.officialActivityState === true &&
    row.sharedVisibleActivityState === false &&
    row.feedsPersonalRepStats === true &&
    row.feedsOfficialStats === false &&
    row.feedsLeaderboard === false &&
    row.feedsCompetitionStandings === false &&
    row.feedsOperatingOverviewOfficialMetrics === false &&
    row.feedsReportsOrExports === false &&
    row.feedsCompensation === false &&
    row.feedsCrmOrAllstate === false &&
    row.sourceProvenance.dogfoodMigrated === false &&
    row.date >= period.start &&
    row.date <= period.end
  );
}

function sumRows(rows) {
  return rows.reduce(
    (totals, row) => ({
      calls: totals.calls + row.values.calls,
      soldAllstateItems: totals.soldAllstateItems + row.values.soldAllstateItems,
      talkTimeMinutes: totals.talkTimeMinutes + row.values.talkTimeMinutes,
      totalHouseholdsSold:
        totals.totalHouseholdsSold + row.values.totalHouseholdsSold,
    }),
    {
      calls: 0,
      soldAllstateItems: 0,
      talkTimeMinutes: 0,
      totalHouseholdsSold: 0,
    },
  );
}

const activityDisplay = read("src/august-mvp-shell/activity/activity-display.ts");
const activityRepository = read("src/august-mvp-shell/activity/activity-repository.tsx");
const activityRoute =
  read("src/app/api/august-mvp/activity-truth/route.ts") +
  read("src/server/activity/activity-truth-write.ts");
const productionActivityTruthClient = read(
  "src/august-mvp-shell/activity/production-activity-truth-client.ts",
);
const authSessionRoute = read("src/app/api/auth/session/route.ts");
const serverSession = read("src/server/auth/session.ts");
const operationalIdentity = read("src/server/auth/operational-identity.ts");
const firebaseClient = read("src/auth/firebase-client.ts");
const authSessionClient = read("src/auth/auth-session.tsx");
const personalRepContext = read("src/auth/personal-rep-context.ts");
const appFrame = read("src/august-mvp-shell/app-frame.tsx");
const metrics = read("src/august-mvp-shell/stats/metrics.ts");
const personalProgress = read("src/august-mvp-shell/stats/personal-progress.ts");
const goalProgress = read("src/august-mvp-shell/stats/goal-progress.ts");
const leaderboardStandings = read("src/august-mvp-shell/leaderboard/standings.ts");
const leaderboardSeed = read("src/august-mvp-shell/leaderboard/seed.ts");
const homeActivityStatus = read(
  "src/august-mvp-shell/activity/home-activity-status.tsx",
);
const goalsPanel = read("src/august-mvp-shell/goals/goals-panel.tsx");
const privatePlanningSession = read(
  "src/august-mvp-shell/goals/private-planning-session-state.tsx",
);
const repStatsPanel = read("src/august-mvp-shell/stats/rep-stats-panel.tsx");

check(
  "local mode boundary",
  hasAll(activityDisplay, [
    "\"Local preview\"",
    "\"Firestore slice\"",
    "Rows save to this browser's local preview.",
    "Rows save to the current-rep Firestore slice.",
  ]) &&
    hasAll(activityRepository, [
      "APP_LOCAL_BROWSER_DURABLE",
      "productionPersistence: false",
      "officialProductionPersistence: false",
      "sharedVisibleActivityState: false",
      "feedsLeaderboard: false",
      "feedsCompetitionStandings: false",
      "feedsOperatingOverviewOfficialMetrics: false",
      "feedsReportsOrExports: false",
      "feedsCompensation: false",
      "feedsCrmOrAllstate: false",
    ]),
  "local and Firestore labels or local-only row boundary flags changed",
);

check(
  "Firestore missing-config protected state",
  hasAll(activityRoute, [
    "protectedReason: \"PROVIDER_UNAVAILABLE\"",
    "protectedRead(",
    "protectedWrite(",
    "config is unavailable",
    "Missing production Activity is not zero.",
    "ActivityTruthProtectedError",
    "\"SCHEMA_OR_VERSION_MISMATCH\"",
  ]) && hasNone(activityRoute, ["fakeRows", "fallbackRows", "seedRowsAsProductionTruth"]),
  "missing Firestore config must stay protected and must not fall back to fake production rows",
);

check(
  "Firestore protected reason distinctions",
  hasAll(activityRoute, [
    "\"AUTH_UNAVAILABLE\"",
    "\"MISSING_SESSION\"",
    "\"INVALID_SESSION\"",
    "\"VIEW_OWN_ACTIVITY\"",
    "\"EDIT_OWN_RECENT_ACTIVITY\"",
    "\"UNAUTHORIZED_ACTOR\"",
    "\"INVALID_ACTIVITY_ROW\"",
    "\"FUTURE_DATE\"",
    "\"OUTSIDE_EDITABLE_WINDOW\"",
    "\"MISSING_ACTIVITY_ROW\"",
    "\"READ_FAILURE\"",
    "\"WRITE_OUTCOME_UNCONFIRMED\"",
  ]) &&
    hasAll(productionActivityTruthClient, [
      "isReadResult(",
      "isWriteResult(",
      "unreadable protected-state response",
      "protectedReason: \"READ_FAILURE\"",
      "protectedReason: \"WRITE_OUTCOME_UNCONFIRMED\"",
    ]),
  "provider/auth/mapping/self-entry/validation/edit-window/read/write states must remain distinguishable",
);

check(
  "Firebase Admin session and operational identity boundary",
  hasAll(serverSession, [
    "verifyIdToken(idToken, true)",
    "createSessionCookie",
    "verifySessionCookie(sessionCookie, true)",
    "httpOnly: true",
    "sameSite: \"lax\"",
    "secure: production",
    "getSessionFailureHttpStatus",
  ]) &&
    hasAll(authSessionRoute, [
      "ZPE_SESSION_COOKIE_NAME",
      "resolveOperationalIdentity",
      "REP_CAPABILITIES",
      "maxAge: 0",
    ]) &&
    hasAll(operationalIdentity, [
      "UNKNOWN_PROVIDER_UID",
      "INACTIVE_USER",
      "TEST_USER",
      "NO_ACTIVE_PRIMARY_MAPPING",
      "MULTIPLE_ACTIVE_PRIMARY_MAPPINGS",
      "INACTIVE_MAPPING",
      "AGENCY_MISMATCH",
      "MISSING_REP",
      "INACTIVE_REP",
      "TEST_REP",
      "MISSING_REP_ROLE",
      "MISSING_REQUIRED_CAPABILITY",
      "OWN_REP",
    ]) &&
    hasAll(firebaseClient, [
      "NEXT_PUBLIC_FIREBASE_API_KEY",
      "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
      "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
      "initializeAuth",
      "inMemoryPersistence",
      "browserPopupRedirectResolver",
      "getOrInitializeAuthSingleton",
    ]) &&
    hasNone(firebaseClient, ["getAuth("]) &&
    hasAll(authSessionClient, [
      "GoogleAuthProvider",
      "runGooglePopupSignIn",
      "getIdToken(true)",
      "Sign in with Google",
      "Sign out",
    ]) &&
    hasNone(authSessionClient, ["setPersistence(", "signInWithRedirect"]),
  "Firebase sign-in, Admin session cookies, fail-closed identity, and minimal auth UI must remain connected",
);

check(
  "session HTTP status boundary",
  hasAll(authSessionRoute, [
    "getSessionFailureHttpStatus(error.reason)",
    "authFailure(403, resolution.reason, true)",
  ]) &&
    hasAll(authSessionClient, [
      "response.status === 401",
      "setState({ kind: \"anonymous\" })",
    ]) &&
    hasAll(activityRoute, [
      "status: getSessionFailureHttpStatus(sessionError.reason)",
      "status: 403",
      "context.status",
    ]),
  "missing, invalid, expired, and revoked sessions must return 401 while valid-session operational denial remains 403",
);

check(
  "client authority remains rejected",
  hasAll(activityRoute, [
    "providerUid",
    "userId",
    "repId",
    "agencyId",
    "role",
    "scope",
    "lifecycleStatus",
    "operationalStatus",
    "capabilities",
    "formValues.${key}",
  ]) &&
    hasNone(activityRoute, [
      "ZPE_ACTIVITY_TRUTH_AUTHENTICATED_USER_ID",
      "ZPE_ACTIVITY_TRUTH_CURRENT_REP_SELF_ENTRY_CAPABILITY",
    ]),
  "Activity authority must be server-session resolved and reject browser identity or capability fields",
);

const goalsPersonalBranch = appFrame.slice(
  appFrame.indexOf('surfaceId === "goals"'),
  appFrame.indexOf('surfaceId === "repStats"'),
);
const authenticatedPersonalConsumers = `${homeActivityStatus}\n${goalsPanel}\n${repStatsPanel}`;

check(
  "authenticated personal surface identity",
  hasAll(personalRepContext, [
    "resolveAuthenticatedPersonalRepContext",
    'state.context.role !== "REP"',
    'repId.startsWith("rep-")',
    'kind: "protected"',
  ]) &&
    hasAll(appFrame, [
      '<ProtectedPersonalAccess surfaceName="Home">',
      '<ProtectedPersonalAccess surfaceName="Goals">',
      '<ProtectedPersonalAccess surfaceName="Rep Stats">',
    ]) &&
    !goalsPersonalBranch.includes("MvpSetupFoundationSections") &&
    [homeActivityStatus, goalsPanel, repStatsPanel].every((source) =>
      hasAll(source, [
        "resolveAuthenticatedPersonalRepContext(state)",
        "listActivityRowsForRep(currentRepId)",
        "goal: undefined",
      ]),
    ) &&
    hasNone(authenticatedPersonalConsumers, [
      "currentRepOfficialGoal",
      "currentRepMapping",
      "setupData.dailyActivityGoals",
      "rep-ava",
      "user-ava",
    ]),
  "Home, Goals, and Rep Stats must use only the server-validated personal REP context and must not import synthetic current-rep or goal defaults",
);

check(
  "private planning account isolation",
  hasAll(privatePlanningSession, [
    "resolveAuthenticatedPersonalRepContext(state)",
    "currentRepId={currentRepId}",
    "key={currentRepId ?? state.kind}",
    "setTargetValue(undefined)",
    "officialBaselineValue: undefined",
    "seedTargetValue: undefined",
  ]) &&
    hasNone(privatePlanningSession, [
      "currentPrivatePlanningTarget",
      "currentRepOfficialGoal",
      "setupData.periodKey",
      "rep-ava",
      "user-ava",
    ]),
  "private planning must be scoped to the active authenticated rep and cleared when that identity changes",
);

check(
  "unconfigured goal context stays explicit",
  hasAll(goalsPanel, [
    "No source-backed official goal is available for this authenticated rep.",
    "Official baseline unavailable",
    "Private target not entered",
    "Daily goals not configured",
    "No source-backed daily goal profile is available for this authenticated rep.",
  ]) &&
    hasAll(homeActivityStatus, [
      "Official goal not configured.",
      "Daily goals not configured",
    ]) &&
    hasAll(repStatsPanel, [
      "Official goal not configured",
      "Daily goals not configured",
    ]),
  "missing authenticated goal data must display as not configured instead of using synthetic or zero values",
);

check(
  "Firestore mode has no local fallback path",
  hasAll(activityRepository, [
    "if (PRODUCTION_ACTIVITY_TRUTH_MODE)",
    "readProductionActivityTruthRows()",
    "reason: readResult.protectedReason",
    "rows: []",
    "writeProductionActivityTruthRow({",
  ]) &&
    hasAll(productionActivityTruthClient, [
      "PRODUCTION_ACTIVITY_TRUTH_MODE",
      "NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE",
    ]) &&
    hasNone(activityRepository, [
      "fallbackToLocal",
      "localFallback",
      "readDurableActivityStateWhenFirestoreFails",
    ]),
  "Firestore mode must not silently fall back to app-local rows when the protected read/write path fails",
);

check(
  "protected Firestore state is not treated as no-data truth",
  hasAll(personalProgress, [
    "activityRowsProtected",
    "\"PROTECTED_UNAVAILABLE\"",
    "buildPeriodRollups(rows, repId, periods)",
    "privatePlanningProgress",
  ]) &&
    hasAll(goalProgress, ["activityRowsProtected", "\"PROTECTED_UNAVAILABLE\""]) &&
    hasAll(homeActivityStatus, [
      "activityRowsProtected: durableStorageStatus.kind === \"protected\"",
      "privatePlanningTarget: { periodKey, targetValue }",
    ]) &&
    hasAll(goalsPanel, [
      "activityRowsProtected: durableStorageStatus.kind === \"protected\"",
      "privatePlanningTarget: { periodKey, targetValue }",
    ]) &&
    hasAll(repStatsPanel, [
      "activityRowsProtected: durableStorageStatus.kind === \"protected\"",
    ]),
  "protected/unavailable Firestore reads must not become valid empty-row personal truth",
);

check(
  "Home Goals Rep Stats share personal progress model",
  hasAll(personalProgress, [
    "export function buildPersonalProgressModel",
    "resolveSaiGoalProgress({",
    "resolveSaiPlanningTargetProgress({",
    "todayRow: todayRows[0]",
    "monthRows",
    "privatePlanningProgress",
  ]) &&
    hasAll(homeActivityStatus, [
      "buildPersonalProgressModel({",
      "const todayRow = progressModel.todayRow",
      "const monthRows = progressModel.monthRows",
      "const privatePlanningProgress = progressModel.privatePlanningProgress",
    ]) &&
    hasAll(goalsPanel, [
      "buildPersonalProgressModel({",
      "const privatePlanningProgress = progressModel.privatePlanningProgress",
      "const monthRows = progressModel.monthRows.length",
    ]) &&
    hasAll(repStatsPanel, ["buildPersonalProgressModel({"]) &&
    hasNone(`${homeActivityStatus}\n${goalsPanel}`, [
      "resolveSaiPlanningTargetProgress",
      "rows.find((row) => row.date",
    ]),
  "Home, Goals, and Rep Stats must consume the canonical personal progress model without local private-planning or current-day row recalculation",
);

const personalPeriod = { start: "2026-07-01", end: "2026-07-31" };
const personalRows = [
  makeRow(),
  makeRow({
    boundary: productionActivityTruthSliceBoundary,
    productionPersistence: true,
    officialProductionPersistence: true,
    sourceProvenance: { appLocalOnly: false, dogfoodMigrated: false },
    status: "PRODUCTION_OFFICIAL_ACCEPTED",
    storageMode: "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",
    values: {
      ...makeRow().values,
      calls: 8,
      soldAllstateItems: 3,
      talkTimeMinutes: 30,
      totalHouseholdsSold: 1,
    },
  }),
  makeRow({ activityOwnerRep: { repId: "rep-taylor" } }),
  makeRow({ feedsLeaderboard: true }),
  makeRow({ sharedVisibleActivityState: true }),
  makeRow({ date: "2026-08-01" }),
];
const acceptedRows = personalRows.filter((row) =>
  isAcceptedPersonalRow(row, "rep-jordan", personalPeriod),
);
const personalTotals = sumRows(acceptedRows);
const taylorRows = personalRows.filter((row) =>
  isAcceptedPersonalRow(row, "rep-taylor", personalPeriod),
);
const taylorTotals = sumRows(taylorRows);

check(
  "personal computation row-set smoke",
  hasAll(metrics, [
    "export function filterRowsForRepAndPeriod",
    "export function sumActivityRows",
    "protectedRepStatsValue(",
    "\"NO_DATA\"",
    "\"NA\"",
    "\"Not entered\"",
  ]) &&
    personalProgress.includes("buildPersonalProgressModel") &&
    acceptedRows.length === 2 &&
    taylorRows.length === 1 &&
    personalTotals.calls === 18 &&
    personalTotals.soldAllstateItems === 5 &&
    personalTotals.talkTimeMinutes === 75 &&
    personalTotals.totalHouseholdsSold === 3 &&
    taylorTotals.calls === 10 &&
    taylorTotals.soldAllstateItems === 2 &&
    acceptedRows.every((row) => row.activityOwnerRep.repId === "rep-jordan") &&
    taylorRows.every((row) => row.activityOwnerRep.repId === "rep-taylor"),
  "personal stats must keep two non-Ava reps isolated, preserve no-data protection, and sum only each rep's accepted rows",
);
info(
  "personal helper imports skipped: dependency-free smoke uses static checks plus an internal row-set expectation because app helpers are TypeScript",
);

const visiblePersonalFiles = [
  "src/august-mvp-shell/activity/activity-display.ts",
  "src/august-mvp-shell/activity/activity-entry-client.tsx",
  "src/august-mvp-shell/activity/home-activity-status.tsx",
  "src/august-mvp-shell/goals/goals-panel.tsx",
  "src/august-mvp-shell/stats/rep-stats-panel.tsx",
].map((file) => ({ file, source: read(file) }));
const bannedRepFacingCopy = [
  "Firestore read failed",
  "Provider unavailable",
  "Server config missing",
  "No current-month Activity rows",
  "No Activity rows",
  "Not computable",
  "Activity truth slice failed",
];
const repFacingCopyHits = visiblePersonalFiles.flatMap(({ file, source }) =>
  bannedRepFacingCopy
    .filter((phrase) => source.includes(phrase))
    .map((phrase) => `${file}: ${phrase}`),
);

check(
  "rep-facing copy guard",
  repFacingCopyHits.length === 0 &&
    hasAll(activityDisplay, [
      "\"Local preview\"",
      "\"Firestore slice\"",
      "\"Needs setup\"",
      "\"Protected\"",
      "\"Not saved\"",
      "\"Saved\"",
    ]),
  repFacingCopyHits.length > 0
    ? `raw diagnostic phrase(s) found: ${repFacingCopyHits.join("; ")}`
    : "compact save/protected labels changed",
);

check(
  "Leaderboard remains isolated",
  hasAll(leaderboardStandings, [
    "activeCompetitionSeed",
    "resolveStandingRows",
    "getActiveCompetitionStandingsModel",
  ]) &&
    hasAll(leaderboardSeed, [
      "syntheticStanding: true",
      "scoringComputed: false",
      "setupConnected: false",
      "persistenceConnected: false",
      "authorizationEnforced: false",
    ]) &&
    hasNone(`${leaderboardStandings}\n${leaderboardSeed}`, [
      "activity-repository",
      "useActivityRepository",
      "ActivityOfficialRow",
      "/api/august-mvp/activity-truth",
    ]),
  "leaderboard must stay seed/preview isolated and must not consume Activity truth",
);

const operatingOverview = read("src/app/operating-overview/page.tsx");
check(
  "Operating Overview remains isolated",
  hasNone(operatingOverview, [
    "activity-repository",
    "useActivityRepository",
    "ActivityOfficialRow",
    "/api/august-mvp/activity-truth",
    "feedsOperatingOverviewOfficialMetrics: true",
  ]),
  "Operating Overview must not consume Activity truth or official Activity metrics",
);

const downstreamFiles = listFiles(srcRoot)
  .map(normalizePath)
  .filter((file) =>
    [
      "/leaderboard/",
      "/operating-overview/",
      "/reports/",
      "/exports/",
      "/compensation/",
      "/crm/",
      "/allstate/",
    ].some((segment) => file.includes(segment)),
  );
const downstreamHits = downstreamFiles.flatMap((absolutePath) => {
  const source = readFileSync(absolutePath, "utf8");

  return [
    "activity-repository",
    "useActivityRepository",
    "ActivityOfficialRow",
    "/api/august-mvp/activity-truth",
  ]
    .filter((fragment) => source.includes(fragment))
    .map((fragment) => `${path.relative(appRoot, absolutePath)}: ${fragment}`);
});

check(
  "downstream shared outputs remain isolated",
  downstreamHits.length === 0 &&
    hasAll(activityRepository, [
      "feedsReportsOrExports: false",
      "feedsCompensation: false",
      "feedsCrmOrAllstate: false",
    ]) &&
    hasAll(activityRoute, [
      "feedsReportsOrExports: booleanField(false)",
      "feedsCompensation: booleanField(false)",
      "feedsCrmOrAllstate: booleanField(false)",
    ]),
  downstreamHits.length > 0
    ? `downstream Activity truth consumption found: ${downstreamHits.join("; ")}`
    : "shared output isolation flags changed",
);

check(
  "B075 route-limited smoke identity boundary",
  hasAll(activityRoute, [
    "ZPE_ACTIVITY_TRUTH_LIVE_SMOKE",
    "ZPE_ACTIVITY_TRUTH_LIVE_WRITE_CONFIRM",
    "ZPE_ACTIVITY_TRUTH_SMOKE_DATE",
    "ZPE_ACTIVITY_TRUTH_SMOKE_USER_ID",
    "ZPE_ACTIVITY_TRUTH_SMOKE_REP_ID",
    "x-zpe-activity-truth-smoke",
    "B075 route-limited non-operational smoke identity",
    "isActivityDateInsideSelfEditWindow(smokeDate)",
  ]) &&
    hasNone(activityRoute, ["firestoreDeleteDocument", "method: \"DELETE\""]),
  "smoke identity must be explicit, route-local, date-limited, and deletion-free",
);

await runLiveFirestoreReadSmoke();

if (failures.length > 0) {
  console.error("");
  console.error("Activity truth smoke validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}
