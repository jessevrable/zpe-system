DOC_ID: ZPE-BUILD-087
DOC_TITLE: Agency Setup Positions Goals and Standings Scoped Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.3
CREATED_DATE: 2026-10-23
LAST_UPDATED: 2026-10-26
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SCOPED_AMENDMENT
- AGENCY_SETUP_SOURCE_ADOPTION_DECISION
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_IMPLEMENTATION_TARGET

OWNS:
- B087_SKELETON_CHECKPOINT
- B087_AMENDMENT_CHANGE_CONTROL
- B087_ADOPTED_SCOPE_AND_STATUS
- B087_SETUP_SURFACE_AMENDMENT
- B087_GOAL_AND_POSITION_AMENDMENT
- B087_AGENCY_ACTUALS_AMENDMENT
- B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY
- B087_LEGACY_ADMIN_READ_COMPATIBILITY_AMENDMENT
- B087_LEGACY_ADMIN_REPORT_SUBMISSION_COMPATIBILITY_AMENDMENT
- B087_SOURCE_ADOPTION_DEPENDENCIES
- B087_REVIEW_AND_IMPLEMENTATION_GATE

DOES_NOT_OWN:
- GOAL_OR_METRIC_TRUTH_OUTSIDE_DECLARED_AMENDMENTS
- CALENDAR_OR_PYRAMID_CALCULATION_OUTSIDE_DECLARED_AMENDMENTS
- ACTIVITY_OR_COMPETITION_TRUTH_OUTSIDE_DECLARED_AMENDMENTS
- ROLE_OR_PERMISSION_AUTHORITY_OUTSIDE_DECLARED_AMENDMENTS
- FIRESTORE_SCHEMA_OR_SECURITY_RULES
- APPLICATION_IMPLEMENTATION_IN_THIS_SOURCE_PR
- PRODUCTION_DATA_OR_MIGRATION
- DEPLOYMENT_OR_MERGE_APPROVAL

DEPENDS_ON:
- ZPE-002
- ZPE-004
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-065
- ZPE-BUILD-077
- ZPE-GOALS-001
- ZPE-OUTPUT-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-006
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-TIME-001
- ZPE-TRUTH-001
- ZPE-COMP-002
- ZPE-BUILD-064

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- AGENCY_SETUP
- POSITIONS
- GOALS
- STANDINGS
- SCOPED_AMENDMENT
- IMPLEMENTATION_GATE

---

SECTION_ID: B087_SKELETON_CHECKPOINT
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- SOURCE_CREATION_CHECKPOINT

CHECKPOINT_WORK_TYPE: SCOPED_CHANGE_DOCUMENT and source creation for an owner-approved Agency Setup amendment.
CHECKPOINT_PATH: 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
CHECKPOINT_DOC_ID_FAMILY: ZPE-BUILD; B087 was selected as the next unassigned number after B086 and is recorded as ASSIGNED_ACTIVE in ZPE-BUILD-000 after adoption.
CHECKPOINT_OWNERS: B065 owns Agency Setup page definition; B077 owns its existing bounded implementation tranche; GOALS-001 owns official goals and pyramid goal boundaries; TIME-001 owns calendar classification; AUTH-002 and AUTH-003 own action authority and role/scope separation; OUTPUT-003 owns the existing agency item display floor; COMPETITION-001 owns Leaderboard standings.
CHECKPOINT_INTENT: Record exact scoped source handoffs. The owner approved these rules and the source-only merge; the amendment becomes controlling only after human-reviewed merge.
CHECKPOINT_NON_OWNED_SCOPE: Unlisted current doctrine, runtime behavior in this source PR, storage representation, security rules, deployment, production migration, and live records.
CHECKPOINT_ROUTING: B000 numbering, ZPE-REGISTRY-1, and B002 must identify this ACTIVE scoped amendment and its bounded implementation target only after human-reviewed source merge.

---

SECTION_ID: B087_AMENDMENT_CHANGE_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- SCOPED_CHANGE_TRACEABILITY
- SOURCE_ADOPTION_BOUNDARY

WORK_TYPE: SOURCE_DOCUMENT_MODIFICATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
AMENDS:
- ZPE-BUILD-065.AGENCY_SETUP_MAJOR_AREA_MODEL
- ZPE-BUILD-065.EXPLICIT_BLOCKED_BEHAVIOR
- ZPE-BUILD-077.IMPLEMENTATION_TARGET_AND_STATE
- ZPE-BUILD-077.UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT
- ZPE-BUILD-077.AGENCY_SETUP_PERMISSION_MAPPING_AND_SERVER_AUTHORITY
- ZPE-BUILD-077.EXPLICIT_IMPLEMENTATION_EXCLUSIONS
- ZPE-GOALS-001.BASELINE_AND_PERIOD_GOAL_RULES
- ZPE-GOALS-001.GOAL_RESOLUTION_RULES
- ZPE-GOALS-001.REP_MONTHLY_GOAL_RULES
- ZPE-GOALS-001.AGENCY_MONTHLY_GOAL_RULES
- ZPE-GOALS-001.PYRAMID_DAILY_GOAL_RULES
- ZPE-GOALS-001.GOAL_METRIC_COVERAGE_RULES
- ZPE-OUTPUT-003.AGENCY_ITEM_OVERRIDE_CONSUMER_BOUNDARIES
- ZPE-OUTPUT-003.AGENCY_ITEM_OVERRIDE_NON_CONSUMER_BOUNDARIES
- ZPE-AUTH-002.MUTATION_AUTHORITY_BOUNDARY_RULES
- ZPE-AUTH-003.ROLE_SCOPE_SEPARATION_RULES
- ZPE-AUTH-004.DEFAULT_ROLE_STARTING_PROFILES
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG_BOUNDARY
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG
- ZPE-AUTH-004.FUTURE_SOURCE_NEEDS
- ZPE-ACTIVITY-004.ACTIVITY_SHARED_OUTPUT_RECONCILIATION_RULES
- ZPE-TRUTH-001.AUTHORITATIVE_DATA_BOUNDARY_RULES
- ZPE-COMP-002.DERIVED_METRIC_CALCULATION_SEMANTICS
- ZPE-BUILD-064.PRIMARY_AGENCY_GOAL_PROGRESS_SECTION
CONFLICTS_WITH: B065 and B077 formerly require one cohesive Agency Setup workspace and exclude goal editing and adjacent agency actuals. GOALS-001 formerly covers only Sold Allstate Items as the official monthly agency metric and period overrides do not persist. OUTPUT-003 remains a distinct display floor, not an official dated report. This amendment replaces only the stated B065/B077 boundary and adds the exact scoped behavior below; unrelated authority remains.
OVERRIDE_TYPE: SCOPED_AMENDMENT_TO_DECLARED_SECTIONS_ONLY; no whole-document supersession or authority from document recency.
MIGRATION_REQUIRED: No production migration or live data write is authorized by this source change. Future runtime work must preserve existing accounts, individual goal history, Activity history, baseline/correction history, and attribution. Any representation transition requires compatibility with those records.
VALIDATION_REQUIRED: Formal source grammar and routing checks, goal/output/authority conflict review, vocabulary and language review, independent exact-head review, and later meaningful synthetic implementation tests. Production records must not be used as test fixtures.
ACCEPTANCE_CRITERIA: The ACCEPTANCE_CHECK section.
INTEGRATION_TARGET: B065 and B077 for the page and implementation boundary; GOALS-001, AUTH-002/003/004, ACTIVITY-004, OUTPUT-003, TRUTH-001, COMP-002, and B064 for their enumerated behavior. ACTIVITY-006 supplies unchanged item classification; TIME-001 supplies unchanged period semantics; COMPETITION-001 remains unchanged.
EXPIRATION_CONDITION: This scoped amendment controls its exact AMENDS scope only while ACTIVE and unsuperseded. Relevant source drift requires review; workflow success does not supply merge or deployment approval.

---

SECTION_ID: B087_ADOPTED_SCOPE_AND_STATUS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADOPTED_SOURCE_STATUS
- EXISTING_AUTHORITY_BOUNDARY

PRIOR_SOURCE_FINDING:
B077's earlier target permits a bounded unified ADMIN user setup and verified first sign-in. Its explicit exclusions included goal-profile administration and official-goal editing. This amendment adds a separate bounded target and leaves the B077 identity and first-sign-in safety contracts in force. Competition setup and Leaderboard production consumption remain excluded.

PRIOR_SOURCE_FINDING:
GOALS-001 establishes Sold Allstate Items monthly goals, rep baseline goals, performance-role baselines, period overrides, and daily pyramid goal resolution. A period override still expires with its selected month. The continuing individual value adopted here is a rep baseline goal, not a carrying period override.

PRIOR_SOURCE_FINDING:
Earlier source did not establish Executive Service Manager and Executive Account Manager positions, 40-item defaults, 250-call threshold, VC item targets and reporting cutoff, or the manual Allstate through-yesterday baseline plus later qualifying Activity rule. B059's pyramid figures are display examples; the scoped values below control this target.

ADOPTION_RULE:
After human-reviewed source merge, this ACTIVE document amends only the listed sections. It does not alter any unlisted owner, authorize a runtime merge or deployment, or make this source-only PR an implementation PR.

---

SECTION_ID: B087_SETUP_SURFACE_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADOPTED_AGENCY_SETUP_PAGE_MODEL
- ADOPTED_POSITION_AND_ACCESS_SEPARATION

SCOPED_RULE:
Present a compact top-navigation Setup dropdown usable by hover, click, tap, and keyboard, linking distinct People, Positions & goals, and Agency settings pages. Provide contextual cross-links and no Setup sidebar. People keeps identity/access configuration and Rep participation independent, allows position assignment and individual official-goal configuration, and preserves existing accounts and history. Positions are editable ADMIN agency configuration and never grant access. Agency settings contains agency monthly targets, a simple annual named holiday date list, and agency standings updates, without a calendar UI or PTO management. The named holiday list is informational; saving a date does not change TIME-001 workday classification, GOALS-001 pyramid eligibility, pacing, weekend scoring, or other calculations until a separately adopted source defines that effect. Competition setup remains separate; individual standings remain on Leaderboard.

SCOPED_RULE:
Preserve the existing locked security-role model and server-side agency authorization. A tracked ADMIN can also be a Rep under B083, but ADMIN agency controls remain available in the same agency section; a non-Rep ADMIN does not receive irrelevant personal widgets. Offboarding access does not erase Rep participation or historical attribution.

SCOPED_RULE:
Unfinished Positions & goals, Agency settings, and ADMIN Home report form values remain editor-only drafts during client-side navigation in the same open tab. A cancelable navigation may offer Stay, which keeps the page and draft in place. When the browser requires traversal, retain the draft for the same ADMIN to review on return without claiming that the current URL can be held. This draft continuity creates no official goal, report, holiday, authorization, or audit event and never submits automatically.

SCOPED_RULE:
Keep those performance drafts only in tab memory, scoped to the currently verified agency and ADMIN user, form and entity, effective month or report period, and originating saved version. On return, load current authoritative state and recheck the ADMIN's current edit permission before restoring a matching draft. If the saved version or period has changed, keep the draft separate for explicit conflict review or discard; never silently overwrite current source. A pending, failed, or uncertain save retains the draft. A confirmed save clears only the submitted draft, preserving newer edits, and an explicit Discard clears the selected draft. Clear drafts on confirmed sign-out, account or agency change, or lost edit permission. No device storage, server-side draft record, or recovery on another tab or device is adopted. Full-document exit, reload, and tab close remain subject to browser leave warnings and are outside this in-memory continuity guarantee. B077/B084 People drafts and existing Activity recovery behavior remain unchanged.

SCOPED_AMENDMENT:
This section replaces B065's earlier single-area page presentation and B077's one-workspace restriction only for this target. B077's identity, access, first-sign-in, audit, and consistency protections remain. AUTH-002/AUTH-003 and AUTH-004 apply standard-role same-agency ADMIN authorization to the new mutations. Position names cannot be substituted for access roles or security permissions. B083's tracked ADMIN personal Rep context remains separate.

---

SECTION_ID: B087_GOAL_AND_POSITION_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADOPTED_POSITION_BASELINES
- ADOPTED_INDIVIDUAL_GOAL_CONFIGURATION
- ADOPTED_PYRAMID_DEFAULTS

SCOPED_RULE:
Initial configurable performance positions are Executive Service Manager and Executive Account Manager. Both start with a 40 Sold Allstate Items monthly official rep baseline. A continuing individual value maps to GOALS-001's rep baseline goal and takes priority over the assigned position baseline until changed or reset. Reset removes that rep baseline and restores position fallback. Existing period overrides retain their one-month semantics. Historical resolved goals and baseline changes must remain reconstructable.

SCOPED_RULE:
Monthly target editing defaults to next month, with explicit current-month selection. A midmonth position default or individual baseline change preserves the already resolved current-month goal and applies from the next month unless the editor explicitly selects the current month. An explicit current-month change affects that entire month under GOALS-001 period semantics. There is no automatic proration or scheduler. New months resolve from current baselines, while past monthly goals remain preserved.

SCOPED_RULE:
Daily pyramid thresholds are Executive Service Manager 100 calls and Executive Account Manager 250 calls, with either position also able to hit 5 policy quotes OR 2 sold policies OR 180 talk-time minutes. Per-person exceptions follow GOALS-001's rep baseline pyramid override resolution. These are daily pyramid goals, distinct from monthly Sold Allstate Items targets. No quote-definition tooltip is added.

SCOPED_AMENDMENT:
This section amends only GOALS-001's stated baseline, resolution, monthly goal, pyramid, and coverage sections. Agency monthly VC goals are item counts and are distinct from Sold Allstate Items. Standard-role same-agency ADMIN writes are server authorized under AUTH-002. No holiday, OOO, weekend, half-day, or pacing calculation changes are adopted; weekend half-day scoring and holiday/PTO impact remain deferred.

---

SECTION_ID: B087_AGENCY_ACTUALS_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADOPTED_ALLSTATE_MONTH_TO_DATE_ACTUALS
- ADOPTED_VC_INDEPENDENCE
- ADOPTED_AUDIT_AND_CONCURRENCY

SCOPED_RULE:
The ADMIN-entered official Allstate month-to-date baseline is through yesterday in the agency calendar, never intraday. Select the latest valid coverage date in the current month, regardless of report submission or correction time; a correction replaces its own dated report and recomputes the selected baseline. The new agency Allstate actual adds current saved qualifying Sold Allstate Items Activity dated after that selected coverage date within the same month. A missed update uses the last available baseline and every subsequent eligible date. Repeated saves, edits, voids, and corrections resolve from current authoritative row versions, never by accumulating event deltas or counting a row twice. The value records baseline coverage and calculation provenance. A new month starts at zero actuals with no fabricated official report and no prior-month actual carry. Before that month's first official baseline, the actual equals the sum of current-month saved qualifying Activity and is explicitly marked non-report-derived; the system must not label it an official report. VC actual starts at zero until an ADMIN supplies a current-month independent item report. Targets and configured position and individual goals persist under their effective-period rules.

SCOPED_RULE:
Allow one ordinary submission per agency day per Allstate or VC report stream. Later changes to that stream and day are explicit audited corrections with a reason; typos remain correctable. VC manual actuals and monthly targets are item counts, independent of Allstate, with an independently entered reporting coverage date and no inferred VC sales from Activity. A compact icon explains on hover, focus, and tap when newer Allstate sales may not yet be reflected in the VC report. Do not add a verbose disclaimer.

SCOPED_AMENDMENT:
OUTPUT-003's existing display floor remains available only to separately labeled, explicitly approved legacy agency operating outputs with its provenance. It is not the official report baseline and must never feed or floor the new agency Allstate actual or its derived new progress. Where a Home surface shows the new agency actual, B064 consumes this dated reconciliation rather than presenting the old floor as that actual. ACTIVITY-006 defines Sold Allstate Items classification; ACTIVITY-004 current saved row correction and supersession govern eligible additions. TIME-001 governs coverage-date and month boundaries. TRUTH-001 and COMP-002 govern officiality, freshness, and recomputation. Every tracked Rep Home shows agency Allstate and VC actuals in the agency section. An ADMIN who is also a tracked Rep sees the same agency update controls; a non-Rep ADMIN sees agency controls without irrelevant personal widgets. Competition setup remains separate and no new Leaderboard feed, ranking, scoring input, or production consumption is authorized.

SCOPED_RULE:
Every goal, performance position, position assignment, holiday, and agency actual mutation added by this target requires server actor, server time, agency, entity, period, reason where relevant, immutable before/after history, atomicity with the authoritative write, and optimistic concurrency. Existing People mutations retain B077 and B084 audit protections. An audit UI is not required; authorized backend inspection must be possible. A failed or conflicting save leaves both value and history unchanged. All writes require standard-role same-agency server authorization; a Rep without ADMIN authority cannot mutate agency setup or actuals.

---

SECTION_ID: B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- LOCKED_ADMIN_TEMPLATE_ADDITIONS
- AGENCY_SETUP_MUTATION_PERMISSION_MAPPING

SCOPED_RULE:
For this target, ACTIVE B087 satisfies AUTH-004's future-source prerequisite for `EDIT_OFFICIAL_REP_GOALS` with `ALL_REPS` scope and `MANAGE_AGENCY_GOALS` with `AGENCY_AGGREGATE` scope. Include both and their AUTH-004 view prerequisites in the locked ADMIN template; they do not enter the REP or MANAGER templates. `EDIT_OFFICIAL_REP_GOALS` covers individual monthly baseline and daily pyramid exceptions, while `MANAGE_AGENCY_GOALS` covers Allstate and VC monthly targets. The existing `SET_AGENCY_ITEM_OVERRIDE` is the separate OUTPUT-003 display floor and never authorizes dated report submission.

SCOPED_RULE:
Add `MANAGE_PERFORMANCE_POSITIONS` at `SYSTEM` scope for same-agency position definitions and monthly/daily defaults, requiring `VIEW_AGENCY_SETUP`; `ASSIGN_PERFORMANCE_POSITION_TO_REP` at `ALL_REPS` scope for same-agency Rep assignments, requiring `VIEW_REP_PROFILE` at `ALL_REPS` and `VIEW_AGENCY_SETUP`; `MANAGE_AGENCY_HOLIDAY_LIST` at `SYSTEM` scope for informational named dates, requiring `VIEW_AGENCY_SETUP`; `SUBMIT_AGENCY_ALLSTATE_REPORT` and `SUBMIT_AGENCY_VC_REPORT` at `AGENCY_AGGREGATE` scope for each stream's dated ordinary submissions and reasoned corrections, requiring `VIEW_AGENCY_SETUP` and `VIEW_AGENCY_ITEM_TOTAL` at `AGENCY_AGGREGATE`. These five named actions are distinct AUTH-004 catalog entries for this target and belong only to the locked ADMIN template with the stated scopes. They grant no role-template editor, direct permission builder, cross-agency write, old display-floor mutation, Leaderboard feed, or general agency true-up.

SCOPED_RULE:
The B077 composite Save rule applies to each changed People, goal, or assignment facet. Resolve current active user, locked role template, permission, compatible scope, prerequisite, agency membership, entity eligibility, and expected version on the server for each write, including corrections. ADMIN title, page visibility, Rep participation, and position name alone grant no mutation. Reject unauthorized or conflicting writes before authoritative value and immutable audit history change.

---

SECTION_ID: B087_LEGACY_ADMIN_READ_COMPATIBILITY_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SAME_AGENCY_ADMIN_PERFORMANCE_READ_COMPATIBILITY
- LEGACY_LOCKED_ADMIN_ASSIGNMENT_BOUNDARY
- HOME_AGENCY_PAYLOAD_BOUNDARY

SCOPED_RULE:
Every currently valid, active, same-agency locked ADMIN assignment, including an existing version 1 assignment, may resolve `VIEW_REP_OFFICIAL_GOALS` with `ALL_REPS` scope and `VIEW_AGENCY_GOALS` and `VIEW_AGENCY_ITEM_TOTAL` with `AGENCY_AGGREGATE` scope for the B087 Setup and agency-performance reads. The server must verify the current user access state, identity, assignment, permission scopes, and agency context on each protected read. The ADMIN title or client-visible capability list alone is insufficient. REP access remains limited to the source-authorized agency Home summary and the Rep's own goal; neither this rule nor a performance position grants REP, MANAGER, or VIEWER access to ADMIN Setup or report detail.

SCOPED_RULE:
This version 1 read compatibility applies to the three named read permissions. The two agency-report permissions have the separate, narrow version 1 rule below. Other new performance writes and the B086 `VIEW_REP_ACTIVITY` and `AMEND_ACTIVITY` authority remain behind their separately required versioned ADMIN assignment transition and server authorization. No existing assignment is rewritten to version 2 by an unrelated People edit or by a read. Any later explicit version transition must audit only the permissions actually added at that transition.

SCOPED_RULE:
Home requests only the agency actuals, targets, and eligible own-Rep goal needed for its compact read presentation. An ADMIN report editor may additionally request the current-period report summaries it needs for submission or correction, without loading position definitions, all-Rep assignments, individual goal histories, or holidays into Home. The fuller same-agency Setup read remains available for ADMIN Setup pages. Dedicated immutable audit-event history is not included in those Home or Setup response payloads merely because an ADMIN can view performance configuration.

ADOPTION_BOUNDARY:
This version 1 read compatibility changes effective read access when an approved runtime release is deployed, without a stored assignment migration. This source-only amendment does not grant live access, approve deployment, change any assignment, or authorize runtime implementation before its separately reviewed source merge. The prior B087 adoption decision does not approve this later compatibility change.

---

SECTION_ID: B087_LEGACY_ADMIN_REPORT_SUBMISSION_COMPATIBILITY_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SAME_AGENCY_ADMIN_AGENCY_REPORT_SUBMISSION
- LEGACY_LOCKED_ADMIN_ASSIGNMENT_BOUNDARY
- VERSION_TRANSITION_PERMISSION_DELTA

SCOPED_RULE:
Every currently valid, active, same-agency locked ADMIN assignment, including an existing version 1 assignment, may resolve `SUBMIT_AGENCY_ALLSTATE_REPORT` and `SUBMIT_AGENCY_VC_REPORT` at `AGENCY_AGGREGATE` scope. The server must verify current user access state, identity, assignment, locked role, compatible scope, `VIEW_AGENCY_SETUP`, `VIEW_AGENCY_ITEM_TOTAL`, and agency context for each report write. ADMIN title or client-visible capabilities alone do not authorize a write. REP, MANAGER, and VIEWER assignments gain neither permission.

SCOPED_RULE:
This compatibility covers only dated ordinary submissions and reasoned corrections of agency Allstate and VC actuals. It preserves the B087 previous-day Allstate baseline, subsequent qualifying saved Activity additions, independent manual VC value and cutoff, expected-version concurrency, and atomic immutable before/after audit with actor, server time, entity, period, and correction reason. It grants no agency target, holiday, position, Rep-goal, People, Activity amendment, role-template, or cross-agency write authority.

SCOPED_RULE:
This compatibility does not rewrite a stored version 1 assignment. A later explicit version 1-to-version 2 ADMIN transition must audit only permissions newly effective at that transition; the two agency-report permissions already effective under this rule are excluded from its granted-permission delta.

ADOPTION_BOUNDARY:
This source amendment does not grant live report-editing access, approve deployment, change an assignment or actual, or authorize runtime implementation before its separately reviewed source merge. An approved runtime release would expand effective report-editing access for existing valid version 1 ADMIN assignments without a stored migration; that release requires its own explicit decision.

---

SECTION_ID: B087_SOURCE_ADOPTION_DEPENDENCIES
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- ADOPTED_SCOPE_CLASSIFICATION
- IMPLEMENTATION_PREREQUISITES

IMPLEMENTATION_PREREQUISITE:
- Human-reviewed source merge, exact-head governance validation, and explicit human invocation of the bounded implementation target are required.
- Implement only the enumerated three Setup pages, goals, holidays, agency actuals, audit, concurrency, Home consumption, and tab-only performance-editor draft continuity adopted here. Preserve B077 identity and access safety, existing records, Activity history, and historical attribution.
- Recheck current owning source, domain indexes, behavior-topic and authority-lane routes, build-readiness route, dependency map, and implementation evidence from current main before coding.
- Use synthetic records for tests and do not perform production migration, live writes, deployment, IAM or credential changes.

TARGET_ID: AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
TARGET_STATE: AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY_AFTER_HUMAN_REVIEWED_MERGE
TARGET_ARTIFACTS: Bounded frontend pages, server-authorized agency commands and reads, compatible persistence, audit, tests, and a separate draft implementation PR. No deployment, runtime merge, production migration or data write, IAM, credential, or security-rule change is authorized.

---

SECTION_ID: B087_REVIEW_AND_IMPLEMENTATION_GATE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- HUMAN_SOURCE_ADOPTION
- BOUNDED_IMPLEMENTATION_BOUNDARY

RULE_TYPE: REQUIREMENT
RULE_ID: B087_SOURCE_PR_CANNOT_CONTAIN_IMPLEMENTATION
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: This source PR contains no runtime implementation. Runtime work starts only after this scoped source amendment is human-reviewed, merged, routed, and the exact target is human-invoked.
RATIONALE: Source approval, execution, runtime merge and deployment are separate decisions.
ENFORCEMENT: Do not mix runtime artifacts into the source PR or treat CI as human review, merge, deployment, or production-data approval.

REVIEW_CHECK:
Owner approved next-month/no-proration position timing, persistent rep baseline classification, VC item units and independent cutoff, OUTPUT-003 separation, and qualifying saved Allstate Activity reconciliation. Independent read-only exact-head review must verify that the adopted text and routes reflect those decisions.

VALIDATION_NOTE:
No production migration, live write, fake preview data, deployment, IAM, credential change, Activity row visibility change, Leaderboard feed, or deferred pyramid/pace calculation change is authorized.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SCOPED_SOURCE_REVIEW

ACCEPTANCE_CRITERIA:
- The ACTIVE scoped CHANGE names its exact amendments and leaves unlisted authority unchanged.
- The one-workspace and goal-editing exclusions are replaced only for this bounded target.
- The new dated agency actual is distinct from OUTPUT-003's display floor; no Leaderboard feed is added.
- Routes name this target and preserve implementation, merge, deployment, and production-data gates.
- Existing valid same-agency version 1 ADMIN assignments receive only the three named B087 read capabilities without a stored assignment migration; writes and B086 Activity remain version gated, and Home payloads stay bounded.
- Performance editor drafts remain tab-only, actor-scoped and non-authoritative; stale versions require explicit review, and browser-mandated navigation does not falsely promise a Stay outcome. People and Activity recovery remain unchanged.
- No application code, production data, deployment, IAM, credential, or deferred calculation change accompanies this source PR.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SCOPED_AMENDMENT_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B087_CONTROLS_ONLY_DECLARED_AMENDMENTS_AFTER_MERGE
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: After human-reviewed source merge, B087 controls only the exact listed amendment scope and bounded future implementation target.
RATIONALE: Unlisted owner rules and source-only versus runtime boundaries must remain clear.
ENFORCEMENT: Read B087 with current owning sources and later amendments. Do not infer broader access, Competition, deferred calculations, runtime merge, or deployment authority.
