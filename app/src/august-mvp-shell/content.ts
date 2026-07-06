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
  "Preview setup data",
  "Session-only changes",
  "Team access controls not connected",
  "Advanced formulas and standings not live yet",
];

const leaderboardStatus = [
  "Preview active standings",
  "Team access controls not connected",
  "Visible ties only; no hidden tie-breakers",
  "Setup, Hall of Fame, and exports stay out of scope",
];

const currentRepName = currentRep?.displayName ?? "Rep unavailable";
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
      "Personal preview calculations",
      "Session-only Activity and planning values",
      "Private planning stays private",
      "No Leaderboard, report, or export feed",
    ],
    actions: [
      { label: "Enter Activity", href: "/activity", variant: "primary" },
      { label: "Review Goals", href: "/goals", variant: "secondary" },
      { label: "Open original daily view", href: "/roster-rep-status" },
    ],
    stats: [
      {
        title: "SAI",
        eyebrow: "Current month",
        value: `18 seed / ${currentRepGoalLabel}`,
        body: "Monthly progress context for the current rep preview.",
        tone: "info",
      },
      {
        title: "Primary focus",
        eyebrow: "Today",
        value: "Policy quotes",
        body: "One recommended focus for the day. It is guidance, not an assigned task.",
        tone: "safe",
      },
      {
        title: "Private plan",
        eyebrow: "Rep-only",
        value: privatePlanningLabel,
        body: "Private monthly planning target. It stays out of shared outputs, competitions, and reports.",
        tone: "warning",
      },
      {
        title: "Pyramid context",
        eyebrow: "Eligible days",
        value: "3",
        body: "Streak and pyramid references are shown as preview context.",
        tone: "info",
      },
    ],
    sections: [
      {
        eyebrow: "Today",
        title: "Operating Snapshot",
        summary:
          "Home keeps current day and current month context together for the rep.",
        cards: [
          {
            title: "Same-day Activity",
            body: "The quick path opens Activity. Rows saved there stay in this session and do not feed shared output.",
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
            body: "Official goals and private planning stay visibly separate.",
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
            body: `Rep Stats carries the deeper personal analytics view for ${currentRepName}.`,
            href: "/rep-stats",
            actionLabel: "Open Stats",
            tone: "safe",
            details: [
              { label: "Default view", value: "Month to date" },
              { label: "Freshness", value: "Current preview" },
            ],
          },
        ],
      },
      {
        eyebrow: "Competition",
        title: "Compact Leaderboard Context",
        summary:
          "Home may show a small active competition preview while keeping ranking separate from daily focus.",
        cards: [
          {
            title: "Primary active competition",
            value: "Weekly SAI Sprint",
            body: "Active competition preview. Setup, Hall of Fame, and finalization are not part of this page.",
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
            body: "If active competition context cannot be resolved, Home shows an unavailable state instead of inventing podium content.",
            tone: "blocked",
            disabledAction: "Unavailable",
          },
        ],
      },
    ],
    protectedStates: [
      "Unavailable, stale, unresolved, restricted, not-computable, and no-active-competition states remain visible.",
      "Private planning values stay private by default.",
      "Leaderboard context does not drive the daily focus recommendation.",
    ],
  },
  activity: {
    id: "activity",
    eyebrow: "Monthly activity",
    title: "Activity",
    summary:
      "Enter and review your activity for the month with Table and Calendar views, clear edit-window status, and Household Detail prompts.",
    status: [
      "Month workspace stays in this browser session",
      "Personal Home and Stats preview only",
      "Leaderboard and shared reports are not connected",
      "Older rows are review only",
    ],
    actions: [
      { label: "Return Home", href: "/", variant: "secondary" },
      { label: "Open Stats", href: "/rep-stats" },
    ],
    stats: [
      {
        title: "Month view",
        eyebrow: "Current month",
        value: "Table / Calendar",
        body: "The month can be reviewed as editable rows or compact day cards.",
        tone: "info",
      },
      {
        title: "Self-edit window",
        eyebrow: "Edit window",
        value: "Current + 2 months",
        body: "Rep editing is limited to supported recent dates. Older dates remain review only.",
        tone: "warning",
      },
      {
        title: "Household Detail",
        eyebrow: "Required trigger",
        value: "3+ households",
        body: "When Total Households Sold reaches the threshold, missing Household Detail is shown as action needed.",
        tone: "blocked",
      },
      {
        title: "Save history",
        eyebrow: "Actor context",
        value: "Known / known",
        body: "Initiating actor and affected rep remain distinct for review context.",
        tone: "safe",
      },
    ],
    sections: [
      {
        eyebrow: "Rows",
        title: "Monthly Row Review",
        summary:
          "Rows stay quiet when they are clean and call attention to missing detail, review-only dates, or unavailable values.",
        cards: [
          {
            title: "Month row",
            eyebrow: "Editable day",
            value: "Ready for entry",
            body: "Calls, Talk Time, Policy Quotes, Sold Policies, SAI, and referrals can be saved after validation.",
            tone: "info",
            disabledAction: "Use form above",
            details: [
              { label: "Calls", value: activityMetricDisplay("CALLS") },
              { label: "Talk time", value: activityMetricDisplay("TALK_TIME_MINUTES") },
              { label: "Policy quotes", value: activityMetricDisplay("POLICY_QUOTES") },
              { label: "SAI", value: activityMetricDisplay("SOLD_ALLSTATE_ITEMS") },
            ],
          },
          {
            title: "Recent official row",
            eyebrow: "Quiet state",
            value: "No action",
            body: "Clean rows stay visually quiet so attention goes to rows that need review.",
            tone: "safe",
            details: [
              { label: "Affected rep", value: currentRepName },
              { label: "Review state", value: "Preview label" },
            ],
          },
          {
            title: "Prior month row",
            eyebrow: "Locked date",
            value: "Amendment needed",
            body: "Older or restricted rows remain visible and marked for amendment review.",
            tone: "blocked",
            disabledAction: "Amendment unavailable",
          },
        ],
      },
      {
        eyebrow: "Controls",
        title: "Activity Actions",
        summary:
          "Entry actions support the month workspace while keeping shared records untouched.",
        cards: [
          {
            title: "Activity table",
            body: "Table cells and day detail fields save rows for this browser session after validation.",
            tone: "warning",
            disabledAction: "Shared save not connected",
          },
          {
            title: "Assisted entry",
            body: "Own entry and assisted entry remain separate; manager/admin entry is not part of this preview.",
            tone: "blocked",
            disabledAction: "Coming later",
          },
        ],
      },
    ],
    protectedStates: [
      "Session rows are local preview state and not shared Activity records.",
      "Missing, stale, rejected, unapproved, failed, restricted, and unavailable rows remain explicit.",
      "Validated preview display is not a shared team record.",
      "Household Detail requirements are shown without a review workflow.",
    ],
  },
  goals: {
    id: "goals",
    eyebrow: "Goals and private planning",
    title: "Goals",
    summary:
      "Rep-facing goal page that separates official goals, agency context, private monthly planning, what-it-takes previews, and pyramid progress.",
    status: [
      "Personal preview calculations",
      "Session-only private planning",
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
        body: "Official goal display. Reps cannot create, modify, or override official goals here.",
        tone: "info",
      },
      {
        title: "Agency goal context",
        eyebrow: "Monthly SAI",
        value: agencyGoalLabel,
        body: "Agency goals do not default to the sum of rep goals.",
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
        body: "Remaining capacity appears only when enough supported inputs exist.",
        tone: "blocked",
      },
    ],
    sections: [
      {
        eyebrow: "Planning",
        title: "Private Planning Sandbox",
        summary:
          "Planning values stay private and cannot feed official goals, leaderboards, or reports.",
        cards: [
          {
            title: "Baseline window",
            value: "Last 30 days",
            body: "Baseline-window label for the preview. No averaging, smoothing, or projection math is live.",
            tone: "info",
          },
          {
            title: "Carry-forward",
            value: "Private target retained",
            body: "Planning carry-forward is represented in-session only.",
            tone: "warning",
          },
          {
            title: "Reset to official baseline",
            body: "Reset behavior stays disabled until official goal and private planning storage are connected.",
            tone: "blocked",
            disabledAction: "Reset not connected",
          },
        ],
      },
      {
        eyebrow: "Pyramid",
        title: "Pyramid Goal Progress",
        summary:
          "Pyramid references remain planning context and do not define scoring or payout.",
        cards: [
          {
            title: "Pyramid hit reference",
            value: "Eligible day preview",
            body: "The preview can show pyramid context without running eligible-day logic or hit formulas.",
            tone: "info",
            details: [
              { label: "Daily goals", value: dailyGoalLabel },
              { label: "Goal source", value: "Setup preview" },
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
      "What-it-takes, projection, gap, surplus, and needed-per-workday appear only when supported inputs exist.",
      "Unresolved, unavailable, stale, invalidated, and not-computable states are preserved.",
    ],
  },
  repStats: {
    id: "repStats",
    eyebrow: "Personal analytics",
    title: "Rep Stats",
    summary:
      "Trusted personal analytics surface for current-rep Activity totals, goal context, pace/gap values, and clear value states.",
    status: [
      "Personal preview calculations",
      "Session Activity rows only",
      "Not shared team truth",
      "Not connected to Leaderboard, competitions, reports, or exports",
    ],
    actions: [
      { label: "Return Home", href: "/", variant: "secondary" },
      { label: "Enter Activity", href: "/activity", variant: "primary" },
      { label: "Review Goals", href: "/goals" },
    ],
    stats: [
      {
        title: "Period views",
        eyebrow: "Preview",
        value: "Day / Week / Month",
        body: "The Rep Stats panel computes current day, current week, and current month personal totals from session Activity rows.",
        tone: "info",
      },
      {
        title: "Goal progress",
        eyebrow: "Monthly SAI",
        value: currentRepGoalLabel,
        body: "Official setup goal context can be used for personal progress display without becoming rep-editable.",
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
        title: "Leaderboard",
        eyebrow: "Not connected",
        value: "Personal only",
        body: "Preview Activity totals do not feed Leaderboard, active competition standings, manager scorecards, or reports.",
        tone: "safe",
      },
    ],
    sections: [
      {
        eyebrow: "Metrics",
        title: "Activity Metric Lanes",
        summary:
          "Rep Stats uses the standard activity metric set for personal preview totals.",
        cards: [
          {
            title: "Daily activity metrics",
            body: "Input lanes from the activity metric set are computed in Rep Stats when session rows exist.",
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
            body: "SAI and non-SAI item classifications are metric meaning only, not scoring.",
            tone: "warning",
            details: [
              { label: "Sold SAI", value: "Preview computed" },
              { label: "Sold Non-SAI", value: "Preview computed" },
              { label: "SAI Premium", value: "Preview computed" },
              { label: "Non-SAI Premium", value: "Preview computed" },
            ],
          },
          {
            title: "Household and referral metrics",
            body: "Households, bundled households, referrals, and pyramid hit state remain personal display values.",
            tone: "safe",
            details: [
              { label: "Total households sold", value: "Preview computed" },
              { label: "Bundled households", value: "Preview computed" },
              { label: "FS referrals", value: "Preview computed" },
              { label: "Pyramid hit", value: "Preview/protected" },
            ],
          },
        ],
      },
      {
        eyebrow: "Analytics",
        title: "Trusted Interpretation",
        summary:
          "Analytics previews are framed so display cannot become official formula or coaching guidance.",
        cards: [
          {
            title: "Trend preview",
            body: "Trend context may appear here after formulas and outputs are connected. No chart library or deep analytics are included.",
            tone: "info",
            disabledAction: "Trend not connected",
          },
          {
            title: "Complex analytics",
            body: "AI insights, close-ratio coaching, peer comparison coaching, reports, and exports are deferred.",
            tone: "blocked",
            disabledAction: "Deferred from MVP",
          },
        ],
      },
    ],
    protectedStates: [
      "Unavailable, stale, unresolved, zero-versus-unresolved, restricted, and not-computable values remain explicit.",
      "Preview Activity rows may feed personal Rep Stats only and do not feed Leaderboard or competition standings.",
      "Personal analytics do not define peer comparison, manager scorecards, reports, or exports.",
    ],
  },
  leaderboard: {
    id: "leaderboard",
    eyebrow: "Active competition standings",
    title: "Leaderboard",
    summary:
      "Current active competition standings preview with visible tie behavior, participant eligibility, and clearly limited scoring inputs.",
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
        body: "Active competition context. Setup, audit, finalization, and Hall of Fame are deferred.",
        tone: "info",
      },
      {
        title: "Rep standing",
        eyebrow: "Tie visible",
        value: `${currentRepName} T-2`,
        body: "Ties are not silently broken by hidden ordering.",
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
        body: "Viewing standings does not allow setup, finalization, audit, export, or report actions.",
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
            title: "Eligibility",
            value: "Active reps",
            body: "Inactive, archived, pending, and test reps do not participate in active competition standings by default.",
            tone: "info",
            details: [
              { label: "Participant", value: "Individual active rep" },
              { label: "Scope", value: "Standings display only" },
            ],
          },
          {
            title: "Tie behavior",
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
            body: "If no active competition can be resolved, standings must show an unavailable state.",
            tone: "blocked",
            disabledAction: "Unavailable",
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
      "No active competition, no eligible participants, unresolved inputs, stale values, not-computable standings, and restricted visibility are explicit states.",
      "Leaderboard display does not define exact scoring formulas or competition setup.",
      "Preview Activity rows do not feed Leaderboard or active competition standings.",
      "Agency item override values do not feed competition scoring by default.",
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
        body: "Existing Google account link status only; provisioning and sign-in flows are not connected.",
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
              { label: "Rep status", value: "Active preview" },
              { label: "Mapping", value: `${activeOperationalReps.length} active operational reps` },
              { label: "Google link", value: "Missing" },
            ],
          },
          {
            title: "Team assignment",
            body: "Team assignment entry point keeps missing team assignments visible.",
            tone: "warning",
            disabledAction: "Assign not connected",
          },
          {
            title: "Role assignment",
            body: "Assigned permission role is visible, but live permission enforcement is not connected.",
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
            body: "Agency and rep official goal setup context is visible, but live goal editing is not connected.",
            tone: "warning",
            disabledAction: "Goal setup disabled",
          },
          {
            title: "Agency Item Override",
            body: "Future entry point visibility only. Override rules and downstream effects are not connected.",
            tone: "blocked",
            disabledAction: "Coming later",
          },
        ],
      },
    ],
    protectedStates: [
      "Missing Google link, duplicate mapping, missing assigned role, missing team, missing goal profile, missing official goal, and coming-later gaps remain visible.",
      "Bulk actions, role editor, permission editor, Google provisioning, sign-in setup, reports, exports, and competition setup are out of scope.",
      "Manager with no assigned team must not silently receive all-rep focus.",
    ],
  },
  operatingOverview: {
    id: "operatingOverview",
    eyebrow: "Home mode shell",
    title: "Operating Overview Lite",
    summary:
      "Manager/admin Home operating mode shell with agency SAI progress, support activity context, shallow podium context, and assigned-team boundaries.",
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
        body: "Agency operating progress against the shared official agency goal. It is not a report, export, or formula output.",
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
        body: "Home podium preview is context only and not full Leaderboard, setup, audit, report, or export.",
        tone: "blocked",
      },
    ],
    sections: [
      {
        eyebrow: "Agency",
        title: "Operating Summary",
        summary:
          "Overview Lite keeps agency SAI as the primary operating context.",
        cards: [
          {
            title: "Agency goal progress",
            body: "Progress is shown as preview content and preserves freshness status.",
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
            disabledAction: "Unavailable",
          },
        ],
      },
      {
        eyebrow: "Rep focus",
        title: "Rep Summary Focus",
        summary:
          "Rep summary fields are preview examples of the supported focus, without Household Detail or premium analysis.",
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
            body: "Full manager dashboards, reports, exports, premium analysis, Household Detail review, and custom saved views are not included.",
            tone: "warning",
          },
        ],
      },
    ],
    protectedStates: [
      "Unresolved team, no active competition, unavailable agency goal, stale values, not-computable values, restricted views, and coming-later values remain visible.",
      "Operating Overview Lite is a Home mode preview, not a separate access system.",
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
