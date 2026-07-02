export type SurfaceId =
  | "home"
  | "activity"
  | "goals"
  | "repStats"
  | "leaderboard"
  | "agencySetup"
  | "operatingOverview";

export type CardTone = "info" | "safe" | "warning" | "blocked";

export type NavItem = {
  id: SurfaceId;
  label: string;
  href: string;
};

export type ActionLink = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
};

export type DetailItem = {
  label: string;
  value: string;
  note?: string;
};

export type SurfaceCard = {
  title: string;
  eyebrow?: string;
  value?: string;
  body: string;
  tone?: CardTone;
  href?: string;
  actionLabel?: string;
  disabledAction?: string;
  details?: DetailItem[];
};

export type SurfaceSection = {
  eyebrow: string;
  title: string;
  summary: string;
  cards: SurfaceCard[];
};

export type SurfaceContent = {
  id: SurfaceId;
  eyebrow: string;
  title: string;
  summary: string;
  status: string[];
  actions: ActionLink[];
  stats: SurfaceCard[];
  sections: SurfaceSection[];
  protectedStates: string[];
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "activity", label: "Activity", href: "/activity" },
  { id: "goals", label: "Goals", href: "/goals" },
  { id: "repStats", label: "Stats", href: "/rep-stats" },
  { id: "leaderboard", label: "Leaderboard", href: "/leaderboard" },
  { id: "agencySetup", label: "Agency Setup", href: "/agency-setup" },
  {
    id: "operatingOverview",
    label: "Operating Overview",
    href: "/operating-overview",
  },
];

const sharedStatus = [
  "Synthetic/non-production setup seed only",
  "No persistence, schema, or mutations",
  "No auth, security enforcement, or route guards",
  "No real computation, formulas, scoring, or standings",
];

const leaderboardStatus = [
  "Synthetic/non-production active standings only",
  "No persistence, schema, API, auth, security enforcement, or route guards",
  "Visible ties only; no hidden tie-breakers",
  "No setup, audit, finalization, Hall of Fame, reports, exports, or compensation",
];

const currentRepName = currentRep?.displayName ?? "Unresolved synthetic rep";
const currentRepGoalLabel = formatRepGoal(currentRepOfficialGoal);
const privatePlanningLabel = formatPrivatePlanningTarget(currentPrivatePlanningTarget);
const agencyGoalLabel = formatAgencyGoal(agencyOfficialGoal);
const dailyGoalLabel = formatDailyGoals();
const activityMetricDisplay = (metric: string) =>
  setupData.activityMetricSeedValues.find((value) => value.metric === metric)?.displayValue ??
  "Seed unresolved";

export const surfaces: Record<SurfaceId, SurfaceContent> = {
  home: {
    id: "home",
    eyebrow: "August MVP app frame",
    title: "Home / Rep Home",
    summary:
      "Daily rep operating context with a single focus, goal context, quick Activity path, private planning summary, and compact competition context.",
    status: [
      "Personal app-local Activity repository computation only",
      "No production persistence, schema, API, auth, or security enforcement",
      "Private planning remains session-only and private by default",
      "No Leaderboard, competition, report, export, or compensation feed",
    ],
    actions: [
      { label: "Enter Activity", href: "/activity", variant: "primary" },
      { label: "Review Goals", href: "/goals", variant: "secondary" },
      { label: "Open legacy prototype", href: "/roster-rep-status" },
    ],
    stats: [
      {
        title: "Sold Allstate Items",
        eyebrow: "Current month",
        value: `18 seed / ${currentRepGoalLabel}`,
        body: "Synthetic monthly progress context for the shared current rep. Display does not create official production truth.",
        tone: "info",
      },
      {
        title: "Primary focus",
        eyebrow: "Today",
        value: "Policy quotes",
        body: "One source-aligned recommendation for the day. It is not a task assignment or workflow obligation.",
        tone: "safe",
      },
      {
        title: "Private plan",
        eyebrow: "Rep-only",
        value: privatePlanningLabel,
        body: "Private monthly planning target placeholder. It does not feed shared outputs, competitions, or reports.",
        tone: "warning",
      },
      {
        title: "Pyramid context",
        eyebrow: "Eligible days",
        value: "3",
        body: "Streak and pyramid references stay display-only until computation and output authority resolve them.",
        tone: "info",
      },
    ],
    sections: [
      {
        eyebrow: "Today",
        title: "Operating Snapshot",
        summary:
          "The Home shell keeps current day and current month context together without creating official activity state.",
        cards: [
          {
            title: "Same-day Activity",
            body: "The quick path points to Activity. Accepted app-local repository rows can acknowledge today's personal Activity only and cannot become production database truth or shared output.",
            href: "/activity",
            actionLabel: "Open Activity",
            tone: "info",
            details: [
              { label: "Date", value: "Current operating day" },
              { label: "State", value: "Display-only shell" },
            ],
          },
          {
            title: "Goal Context",
            body: "Official goal and private planning context stay visibly separate so a planning value cannot become an official goal.",
            href: "/goals",
            actionLabel: "Open Goals",
            tone: "warning",
            details: [
              { label: "Official goal", value: currentRepGoalLabel },
              { label: "Private target", value: privatePlanningLabel },
            ],
          },
          {
            title: "Stats Hand-off",
            body: `Rep Stats carries the deeper personal analytics view for ${currentRepName}, the shared synthetic current rep context.`,
            href: "/rep-stats",
            actionLabel: "Open Stats",
            tone: "safe",
            details: [
              { label: "Default view", value: "Month to date" },
              { label: "Freshness", value: "Synthetic current-state label" },
            ],
          },
        ],
      },
      {
        eyebrow: "Competition",
        title: "Compact Leaderboard Context",
        summary:
          "Home may show shallow active competition context only where visibility and competition source allow it.",
        cards: [
          {
            title: "Primary active competition",
            value: "Weekly SAI Sprint",
            body: "Synthetic active competition label. It is not setup, audit, Hall of Fame, finalization, or compensation behavior.",
            href: "/leaderboard",
            actionLabel: "Open Leaderboard",
            tone: "info",
            details: [
              { label: "Rep", value: currentRepName },
              { label: "Rep position", value: "T-2 seed row" },
              { label: "Tie behavior", value: "Visible tie, no hidden tiebreaker" },
            ],
          },
          {
            title: "No-active-competition state",
            body: "If active competition context cannot be resolved, Home must preserve a protected state instead of inventing podium content.",
            tone: "blocked",
            disabledAction: "Protected state only",
          },
        ],
      },
    ],
    protectedStates: [
      "Unavailable, stale, unresolved, unauthorized, not-computable, and no-active-competition states remain visible.",
      "Private planning values stay private by default.",
      "Leaderboard context does not drive the daily focus recommendation.",
    ],
  },
  activity: {
    id: "activity",
    eyebrow: "Daily activity",
    title: "Activity",
    summary:
      "Rep-facing daily activity entry and review surface for app-local official prototype rows, with actor and activity owner rep trace language preserved.",
    status: [
      "App-local official Activity rows are in-memory only",
      "No production persistence, schema, API, auth, security enforcement, or route guards",
      "Dogfood/session rows are separate and not auto-migrated",
      "No Leaderboard, competition, Operating Overview official metric, report, export, or compensation feed",
    ],
    actions: [
      { label: "Return Home", href: "/", variant: "secondary" },
      { label: "Open Stats", href: "/rep-stats" },
    ],
    stats: [
      {
        title: "Effective date",
        eyebrow: "Today",
        value: "Current day",
        body: "A daily row can be accepted into app-local official prototype state only. It is not production database persistence.",
        tone: "info",
      },
      {
        title: "Self-edit window",
        eyebrow: "Boundary",
        value: "Current + 2 months",
        body: "App-local row editing is limited to the source-aligned current month plus previous two calendar months window.",
        tone: "warning",
      },
      {
        title: "Household Detail",
        eyebrow: "Required trigger",
        value: "3+ households",
        body: "When Total Households Sold reaches the source-defined threshold, missing detail is shown as action-needed context only.",
        tone: "blocked",
      },
      {
        title: "Trace",
        eyebrow: "Actor context",
        value: "Known / known",
        body: "Acting user and activity owner rep remain distinct. Trace is app-local provenance only, not production audit storage.",
        tone: "safe",
      },
    ],
    sections: [
      {
        eyebrow: "Rows",
        title: "Daily Row Review",
        summary:
          "Rows are app-local official prototype entries that preserve protected states and future-source-required production boundaries.",
        cards: [
          {
            title: "Today row",
            eyebrow: "Highlighted",
            value: "App-local row",
            body: "Calls, Talk Time, Policy Quotes, Sold Policies, Sold Allstate Items, and referrals can be accepted locally after validation.",
            tone: "info",
            disabledAction: "Production save unavailable",
            details: [
              { label: "Calls", value: activityMetricDisplay("CALLS") },
              { label: "Talk time", value: activityMetricDisplay("TALK_TIME_MINUTES") },
              { label: "Policy quotes", value: activityMetricDisplay("POLICY_QUOTES") },
              { label: "SAI", value: activityMetricDisplay("SOLD_ALLSTATE_ITEMS") },
            ],
          },
          {
            title: "Recent app-local row",
            eyebrow: "Quiet state",
            value: "Protected",
            body: "Official production persistence remains future-source protected. Dogfood rows are never promoted into app-local official state.",
            tone: "safe",
            details: [
              { label: "Affected rep", value: currentRepName },
              { label: "Officiality", value: "Placeholder label" },
            ],
          },
          {
            title: "Prior month row",
            eyebrow: "Protected",
            value: "Amendment needed",
            body: "Older or restricted rows stay protected. This branch does not create admin amendment workflow.",
            tone: "blocked",
            disabledAction: "Amendment unavailable",
          },
        ],
      },
      {
        eyebrow: "Boundaries",
        title: "Activity Controls",
        summary:
          "Controls are visible for shell review only and cannot mutate activity truth.",
        cards: [
          {
            title: "Activity entry",
            body: "Entry fields save app-local official prototype rows in memory only. No API, server action, browser storage, or optimistic shared state exists.",
            tone: "warning",
            disabledAction: "Production save not connected",
          },
          {
            title: "Assisted entry",
            body: "Own-entry and assisted-entry authority remain separate; manager/admin entry is not implemented.",
            tone: "blocked",
            disabledAction: "Future source required",
          },
        ],
      },
    ],
    protectedStates: [
      "App-local official rows are memory-only prototype state and not production database persistence.",
      "Session-only dogfood rows remain disposable local display state and are not auto-migrated.",
      "Missing, stale, rejected, unapproved, failed, unauthorized, and future-source-required rows remain explicit.",
      "Validated local display is not production official persistence.",
      "Household Detail requirements are shown without implementing review workflow.",
    ],
  },
  goals: {
    id: "goals",
    eyebrow: "Goals and private planning",
    title: "Goals",
    summary:
      "Rep-facing goal shell that separates official goals, agency context, private monthly planning, what-it-takes placeholders, and pyramid progress.",
    status: [
      "Personal app-local Activity repository computation only",
      "No production persistence, schema, API, auth, or security enforcement",
      "Official goals are not rep-editable or mutated",
      "Private planning remains session-only and private by default",
    ],
    actions: [
      { label: "Return Home", href: "/", variant: "secondary" },
      { label: "Open Activity", href: "/activity" },
      { label: "Open Stats", href: "/rep-stats" },
    ],
    stats: [
      {
        title: "Official rep goal",
        eyebrow: "Monthly SAI",
        value: currentRepGoalLabel,
        body: "Official goal display placeholder. Reps cannot create, modify, or override official goals.",
        tone: "info",
      },
      {
        title: "Agency goal context",
        eyebrow: "Monthly SAI",
        value: agencyGoalLabel,
        body: "Agency goals do not default to the sum of rep goals. This is synthetic display context only.",
        tone: "warning",
      },
      {
        title: "Private monthly target",
        eyebrow: "Planning",
        value: privatePlanningLabel,
        body: "Private planning target may differ from official goal and remains private by default.",
        tone: "safe",
      },
      {
        title: "Needed per workday",
        eyebrow: "What-it-takes",
        value: "Protected",
        body: "No formula is implemented. Remaining capacity and computation authority are future-source-bound.",
        tone: "blocked",
      },
    ],
    sections: [
      {
        eyebrow: "Planning",
        title: "Private Planning Sandbox",
        summary:
          "Planning values are interpretation-only and cannot feed official goals, leaderboards, reports, or compensation.",
        cards: [
          {
            title: "Baseline window",
            value: "Last 30 days",
            body: "Approved baseline-window label for the shell. No averaging, smoothing, or projection math is implemented.",
            tone: "info",
          },
          {
            title: "Carry-forward",
            value: "Private target retained",
            body: "Saved planning carry-forward is represented as source-aligned copy only; there is no persistence.",
            tone: "warning",
          },
          {
            title: "Reset to official baseline",
            body: "Reset behavior stays disabled because official goal resolution and private planning storage are not implemented.",
            tone: "blocked",
            disabledAction: "Reset not connected",
          },
        ],
      },
      {
        eyebrow: "Pyramid",
        title: "Pyramid Goal Progress",
        summary:
          "Pyramid references remain goal/computation/output placeholders and do not define scoring or payout.",
        cards: [
          {
            title: "Pyramid hit reference",
            value: "Eligible day placeholder",
            body: "The shell can name pyramid context without defining eligible-day logic or hit formulas.",
            tone: "info",
            details: [
              { label: "Daily goals", value: dailyGoalLabel },
              { label: "Goal source", value: "Synthetic setup seed" },
              { label: "Formula", value: "Not implemented" },
            ],
          },
          {
            title: "Unresolved vs zero",
            body: "Unresolved goals and intentionally zero-valued goals remain distinct states.",
            tone: "warning",
            details: [
              { label: "Unresolved", value: "Configuration missing" },
              { label: "Zero", value: "Officially set to 0" },
            ],
          },
        ],
      },
    ],
    protectedStates: [
      "Private planning does not mutate official goals or activity truth.",
      "What-it-takes, projection, gap, surplus, and needed-per-workday appear only through protected-aware app-local display.",
      "Unresolved, unavailable, stale, invalidated, and not-computable states are preserved.",
    ],
  },
  repStats: {
    id: "repStats",
    eyebrow: "Personal analytics",
    title: "Rep Stats",
    summary:
      "Trusted personal analytics surface for app-local current-rep Activity repository totals, source-defined goal context, pace/gap values, and protected states.",
    status: [
      "Personal app-local Activity repository computation only",
      "No production persistence, schema, API, auth, or security enforcement",
      "Not official shared truth",
      "Not connected to Leaderboard, competitions, reports, exports, or compensation",
    ],
    actions: [
      { label: "Return Home", href: "/", variant: "secondary" },
      { label: "Enter Activity", href: "/activity", variant: "primary" },
      { label: "Review Goals", href: "/goals" },
    ],
    stats: [
      {
        title: "Period views",
        eyebrow: "App-local",
        value: "Day / Week / Month",
        body: "The Rep Stats panel computes current day, current week, and current month personal totals from accepted app-local Activity repository rows.",
        tone: "info",
      },
      {
        title: "Goal progress",
        eyebrow: "Monthly SAI",
        value: currentRepGoalLabel,
        body: "Official setup goal context can be used for personal app-local progress display without becoming rep-editable or official production truth.",
        tone: "warning",
      },
      {
        title: "Pace and gap",
        eyebrow: "Derived",
        value: "Protected-aware",
        body: "Pace, gap, surplus, projection, and needed-per-workday preserve no-data, no-goal, and not-computable states.",
        tone: "blocked",
      },
      {
        title: "Leaderboard boundary",
        eyebrow: "Not connected",
        value: "Personal only",
        body: "App-local Activity totals do not feed Leaderboard, active competition standings, manager scorecards, Operating Overview official metrics, or reports.",
        tone: "safe",
      },
    ],
    sections: [
      {
        eyebrow: "Metrics",
        title: "Activity Metric Lanes",
        summary:
          "Rep Stats uses the source-defined metric catalog for personal app-local totals without creating official shared truth.",
        cards: [
          {
            title: "Daily activity metrics",
            body: "Input lanes from the activity metric catalog are computed in the Rep Stats panel when accepted app-local repository rows exist.",
            tone: "info",
            details: [
              { label: "Calls", value: activityMetricDisplay("CALLS") },
              { label: "Talk time", value: activityMetricDisplay("TALK_TIME_MINUTES") },
              { label: "Policy quotes", value: activityMetricDisplay("POLICY_QUOTES") },
              { label: "Sold policies", value: activityMetricDisplay("SOLD_POLICIES") },
            ],
          },
          {
            title: "Sold item metrics",
            body: "Allstate and non-Allstate item classifications are metric meaning only, not compensation or scoring.",
            tone: "warning",
            details: [
              { label: "Sold Allstate Items", value: "App-local computed" },
              { label: "Sold Non-Allstate Items", value: "App-local computed" },
              { label: "Allstate Premium", value: "App-local computed" },
              { label: "Non-Allstate Premium", value: "App-local computed" },
            ],
          },
          {
            title: "Household and referral metrics",
            body: "Households, bundled households, referrals, and pyramid hit state remain source-bound personal display values.",
            tone: "safe",
            details: [
              { label: "Total households sold", value: "App-local computed" },
              { label: "Bundled households", value: "App-local computed" },
              { label: "FS referrals", value: "App-local computed" },
              { label: "Pyramid hit", value: "App-local/protected" },
            ],
          },
        ],
      },
      {
        eyebrow: "Analytics",
        title: "Trusted Interpretation",
        summary:
          "Analytics placeholders are framed so display cannot become official formula or coaching authority.",
        cards: [
          {
            title: "Trend placeholder",
            body: "Trend context may appear here after formula and output source support it. No chart library or deep analytics are included.",
            tone: "info",
            disabledAction: "Trend not connected",
          },
          {
            title: "Complex analytics",
            body: "AI insights, close-ratio coaching, peer comparison coaching, reports, exports, and compensation interpretation are deferred.",
            tone: "blocked",
            disabledAction: "Deferred from MVP",
          },
        ],
      },
    ],
    protectedStates: [
      "Unavailable, stale, unresolved, zero-versus-unresolved, unauthorized, and not-computable values remain explicit.",
      "App-local Activity rows may feed personal Home, Goals, and Rep Stats only and do not feed Leaderboard, competition standings, or Operating Overview official metrics.",
      "Personal analytics do not define peer comparison, manager scorecards, reports, exports, or compensation.",
    ],
  },
  leaderboard: {
    id: "leaderboard",
    eyebrow: "Active competition standings",
    title: "Leaderboard",
    summary:
      "Current active competition standings shell with visible tie behavior, participant eligibility boundaries, and synthetic-only scoring inputs.",
    status: leaderboardStatus,
    actions: [
      { label: "Return Home", href: "/", variant: "secondary" },
      { label: "Open Operating Overview", href: "/operating-overview" },
    ],
    stats: [
      {
        title: "Competition",
        eyebrow: "Primary active",
        value: "Weekly SAI Sprint",
        body: "Synthetic active competition context only. Setup, audit, finalization, and Hall of Fame are deferred.",
        tone: "info",
      },
      {
        title: "Rep standing",
        eyebrow: "Tie visible",
        value: `${currentRepName} T-2`,
        body: "Ties are not silently broken by hidden implementation order.",
        tone: "safe",
      },
      {
        title: "Score",
        eyebrow: "Not computed",
        value: "Protected",
        body: "This branch does not define ranking math, scoring formulas, or refresh behavior.",
        tone: "blocked",
      },
      {
        title: "Visibility",
        eyebrow: "Read-only",
        value: "VIEW only",
        body: "Viewing standings does not grant setup, finalization, audit, export, report, or compensation authority.",
        tone: "warning",
      },
    ],
    sections: [
      {
        eyebrow: "Standings",
        title: "Active Standings Boundaries",
        summary:
          "The dedicated Leaderboard panel owns the active standings table. These cards preserve the page-level boundaries around that table.",
        cards: [
          {
            title: "Active competition only",
            value: "Current/live",
            body: "The MVP Leaderboard shows current active competition standings and not finalized historical standings.",
            tone: "safe",
            details: [
              { label: "Primary active", value: "Weekly SAI Sprint" },
              { label: "History", value: "Hall of Fame deferred" },
            ],
          },
          {
            title: "Eligibility boundary",
            value: "Active reps",
            body: "Inactive, archived, pending, and test reps do not participate in active competition standings by default.",
            tone: "info",
            details: [
              { label: "Participant", value: "Individual active rep" },
              { label: "Scope", value: "Not authorization scope" },
            ],
          },
          {
            title: "Tie boundary",
            value: "Visible",
            body: "Equal seed output rows keep the same visible rank because no approved tie-breaker exists in this MVP scope.",
            tone: "warning",
            details: [
              { label: "No hidden sort", value: "No name, timestamp, or storage-order breaker" },
              { label: "Display", value: "Shared rank label" },
            ],
          },
        ],
      },
      {
        eyebrow: "Deferred",
        title: "Competition Scope Guardrails",
        summary:
          "The August MVP shell includes Leaderboard, not the full competition administration family.",
        cards: [
          {
            title: "No active competition",
            body: "If no active competition can be resolved, standings must show a protected state.",
            tone: "blocked",
            disabledAction: "Protected state only",
          },
          {
            title: "Deferred surfaces",
            body: "Hall of Fame, Competition Setup, Competition Audit, historical archive browsing, reports, exports, payout logic, and awards archive are out of scope.",
            tone: "warning",
          },
        ],
      },
    ],
    protectedStates: [
      "No active competition, no eligible participants, unresolved inputs, stale values, not-computable standings, and unauthorized visibility are explicit states.",
      "Leaderboard display does not define exact scoring formulas or competition setup.",
      "App-local Activity rows do not feed Leaderboard or active competition standings.",
      "Agency Allstate Item Override values do not feed competition scoring by default.",
    ],
  },
  agencySetup: {
    id: "agencySetup",
    eyebrow: "Admin setup shell",
    title: "Agency Setup",
    summary:
      "Minimum setup/configuration shell for reps and agency operating structure, with all high-impact changes disabled.",
    status: sharedStatus,
    actions: [
      { label: "Return Home", href: "/", variant: "secondary" },
      { label: "Open Operating Overview", href: "/operating-overview" },
    ],
    stats: [
      {
        title: "Active reps",
        eyebrow: "Default list",
        value: `${activeOperationalReps.length}`,
        body: "Archived, inactive, deactivated, and test reps are hidden by default in this shell.",
        tone: "info",
      },
      {
        title: "Missing setup",
        eyebrow: "Validation states",
        value: "4",
        body: "Validation states are safe display states only, not tasks or remediation workflows.",
        tone: "warning",
      },
      {
        title: "Default roles",
        eyebrow: "Locked",
        value: lockedDefaultRoleLabel,
        body: "Role assignment entry point only. Default roles are locked; no role editor, custom role editor, or direct user-level custom permission grants.",
        tone: "safe",
      },
      {
        title: "Google link",
        eyebrow: "External account",
        value: "Status only",
        body: "Existing Google account link status placeholder; no provisioning, OAuth, sign-in, password, or MFA behavior.",
        tone: "blocked",
      },
    ],
    sections: [
      {
        eyebrow: "Reps",
        title: "Selected Rep Setup Panel",
        summary:
          "Selected-rep setup context is represented without runtime selected state, save behavior, modal, drawer, or URL query state.",
        cards: [
          {
            title: "Basic setup",
            body: "Rep details, lifecycle/status context, user-to-rep mapping context, and linked Google account status are display-only.",
            tone: "info",
            details: [
              { label: "Rep status", value: "Active placeholder" },
              { label: "Mapping", value: `${activeOperationalReps.length} active operational reps` },
              { label: "Google link", value: "Missing protected state" },
            ],
          },
          {
            title: "Team assignment",
            body: "Team assignment entry point preserves the no-assigned-team/no-all-rep-fallback boundary.",
            tone: "warning",
            disabledAction: "Assign not connected",
          },
          {
            title: "Role assignment",
            body: "Assigned permission role is visible, but permission checks, claims, ACLs, and route guards are not implemented.",
            tone: "blocked",
            disabledAction: "Role save disabled",
          },
        ],
      },
      {
        eyebrow: "Agency",
        title: "Agency Setup Areas",
        summary:
          "Agency setup stays distinct from competition setup, reports, exports, bulk actions, and generic admin inputs.",
        cards: [
          {
            title: "Goal profiles",
            body: "Goal Profile and Rep Goal Template entry points are visible without propagation, effective dates, or audit storage.",
            tone: "info",
            disabledAction: "Profile editor deferred",
          },
          {
            title: "Official goals",
            body: "Agency and rep official goal setup context is visible, but goal mutation workflow is not implemented.",
            tone: "warning",
            disabledAction: "Goal setup disabled",
          },
          {
            title: "Allstate Item Override",
            body: "Future entry-point visibility only. No override authority, math, precedence, expiration, audit, or downstream implementation.",
            tone: "blocked",
            disabledAction: "Future source required",
          },
        ],
      },
    ],
    protectedStates: [
      "Missing Google link, duplicate mapping, missing assigned role, missing team, missing goal profile, missing official goal, and future-source-required gaps remain visible.",
      "Bulk actions, role editor, permission editor, Google provisioning, OAuth, reports, exports, and competition setup are out of scope.",
      "Manager with no assigned team must not silently receive all-rep focus.",
    ],
  },
  operatingOverview: {
    id: "operatingOverview",
    eyebrow: "Home mode shell",
    title: "Operating Overview Lite",
    summary:
      "Authorized manager/admin Home operating mode shell with agency SAI progress, support activity context, shallow podium context, and assigned-team boundaries.",
    status: sharedStatus,
    actions: [
      { label: "Return Home", href: "/", variant: "secondary" },
      { label: "Open Leaderboard", href: "/leaderboard" },
    ],
    stats: [
      {
        title: "Agency SAI progress",
        eyebrow: "Primary context",
        value: `248 seed / ${agencyGoalLabel}`,
        body: "Synthetic agency operating output against the shared official agency goal. It is not report, export, compensation, or official formula output.",
        tone: "info",
      },
      {
        title: "Support period",
        eyebrow: "Current week",
        value: "Calls / Talk / Quotes",
        body: "Selected support period affects support metrics only, not monthly goal-period interpretation.",
        tone: "safe",
      },
      {
        title: "Assigned-team focus",
        eyebrow: "Manager",
        value: "Resolved",
        body: "Manager view requires assigned-team resolution. Missing team does not fall back to all reps.",
        tone: "warning",
      },
      {
        title: "Podium",
        eyebrow: "Shallow context",
        value: "Top 3",
        body: "Home podium preview is context only and not full Leaderboard, setup, audit, report, export, or compensation.",
        tone: "blocked",
      },
    ],
    sections: [
      {
        eyebrow: "Agency",
        title: "Operating Summary",
        summary:
          "Overview Lite keeps agency Sold Allstate Items as the primary operating context.",
        cards: [
          {
            title: "Agency goal progress",
            body: "Progress is shown as synthetic shell content and preserves source/freshness status.",
            tone: "info",
            details: [
              { label: "Current SAI", value: "248 seed" },
              { label: "Official goal", value: agencyGoalLabel },
              { label: "Projection", value: "Protected" },
            ],
          },
          {
            title: "Support activity",
            body: "Quotes, Talk time, and Calls are support metrics for the selected support period.",
            tone: "safe",
            details: [
              { label: "Quotes", value: "132" },
              { label: "Talk time", value: "1,280 min" },
              { label: "Calls", value: "642" },
            ],
          },
          {
            title: "No-assigned-team state",
            body: "If a manager has no assigned team, the page must show protected setup context rather than all-rep data.",
            tone: "blocked",
            disabledAction: "Protected state only",
          },
        ],
      },
      {
        eyebrow: "Rep focus",
        title: "Rep Summary Focus",
        summary:
          "Rep summary fields are static examples of the source-supported focus, without Household Detail or premium analysis.",
        cards: [
          {
            title: "Team rep summary",
            body: "Monthly/goal-period fields and support-period fields stay visibly separate.",
            tone: "info",
            details: [
              { label: "Rep", value: currentRepName },
              { label: "Official SAI goal", value: currentRepGoalLabel },
              { label: "Current SAI", value: "18" },
              { label: "Needed/workday", value: "Protected" },
            ],
          },
          {
            title: "Deferred operating views",
            body: "Full manager dashboards, reports, exports, premium analysis, Household Detail review, custom saved views, and pay-plan views are not included.",
            tone: "warning",
          },
        ],
      },
    ],
    protectedStates: [
      "Unresolved team, no active competition, unavailable agency goal, stale values, not-computable values, unauthorized views, and future-source-required values remain visible.",
      "Operating Overview Lite is a Home mode shell, not a separate authorization system.",
      "Support-period metrics do not change monthly goal-period progress.",
    ],
  },
};
import {
  activeOperationalReps,
  agencyOfficialGoal,
  currentPrivatePlanningTarget,
  currentRep,
  currentRepOfficialGoal,
  formatAgencyGoal,
  formatDailyGoals,
  formatPrivatePlanningTarget,
  formatRepGoal,
  lockedDefaultRoleLabel,
  setupData,
} from "./mvp-setup";
