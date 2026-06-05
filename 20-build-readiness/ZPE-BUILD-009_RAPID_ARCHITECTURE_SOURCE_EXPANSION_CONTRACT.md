DOC_ID: ZPE-BUILD-009
DOC_TITLE: Rapid Architecture Source Expansion Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-06-02
LAST_UPDATED: 2026-06-05
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- CANDIDATE_SOURCE_BACKLOG_MODEL
- SOURCE_EXPANSION_BATCH_CONTROL
- SOURCE_EXPANSION_HANDOFF_BOUNDARY

OWNS:
- RAPID_SOURCE_EXPANSION_PURPOSE
- RAPID_SOURCE_EXPANSION_BOUNDARIES
- BACKLOG_ACTION_LABELS
- CANDIDATE_CLUSTER_BACKLOG
- PR_CONTAINMENT_RULES
- SOURCE_EXPANSION_DONE_RULES
- READINESS_HANDOFF_RULES

DOES_NOT_OWN:
- SOURCE_CREATION_MECHANICS
- DOCUMENT_GRAMMAR
- DOMAIN_BEHAVIOR_TRUTH
- BUILD_TARGET_SELECTION
- IMPLEMENTATION_READINESS_EVALUATION
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-003
- ZPE-BUILD-007
- ZPE-BUILD-008
- ZPE-GRAPH-002

RELATED_DOCS:
- README.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-003_SOURCE_DEFINITION_ROADMAP_HELPER_INDEX.md
- 20-build-readiness/ZPE-BUILD-007_GOVERNANCE_OPERATIONALIZATION_COMPLETION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/time/ZPE-TIME-000_TIME_DOMAIN_SOURCE_INDEX.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.9

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- RAPID_SOURCE_EXPANSION
- ARCHITECTURE_DEFINITION
- SOURCE_BACKLOG
- PR_CONTAINMENT
- BUILD_READINESS
- DRIFT_CONTROL

COMPLEXITY_PRESSURE_NOTE:
This contract intentionally contains a compact candidate cluster backlog because it owns rapid source-expansion lane control. The backlog is non-binding, low-detail, and must be reclassified through owning source before any source document is created or modified.

---

SECTION_ID: RAPID_SOURCE_EXPANSION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION

STATEMENT:
ZPE-BUILD-009 defines the operating lane for fast, contained architecture source expansion after governance operationalization completion and before implementation planning or execution.

DOCTRINE:
Rapid source expansion means repeated, bounded, source-routed PRs that create, review, extend, split, route, or defer architecture source without bypassing source-control foundation, source-creation protocol, governance evidence, or human review.

DOCTRINE:
ZPE-BUILD-003 remains the thin orientation helper for likely source areas. ZPE-BUILD-009 controls batch discipline, backlog action labels, PR containment, and handoff boundaries for rapid expansion work.

RULE_TYPE: INVARIANT
RULE_ID: RAPID_EXPANSION_IS_NOT_BUILD_AUTHORITY
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- IMPLEMENTATION_CONTROL
STATEMENT: Rapid architecture source expansion is source-definition control, not build planning approval, implementation approval, schema approval, code approval, or deployment approval.
RATIONALE: Fast architecture work must not collapse source definition into execution authority.
ENFORCEMENT: Stop at source definition, route/index/map updates, readiness evidence, or blocker classification unless a separate approved target scope authorizes planning or execution.

---

SECTION_ID: RAPID_SOURCE_EXPANSION_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EXPANSION_BATCH_CONTROL
- DRIFT_CONTROL

BOUNDARY_RULE:
Candidate backlog entries are planning aids, not source-creation commands, exclusive roadmap entries, mandatory sequence, build target selection, or implementation approval.

BOUNDARY_RULE:
Each backlog item must be reclassified through current source, routing, overlap, authority, and dependency review before source work begins.

BOUNDARY_RULE:
Create-new is allowed only after source review confirms no ACTIVE owning source already controls the required scope.

BOUNDARY_RULE:
A rapid expansion PR must remain small enough that ownership, routing impact, overlap risk, dependency impact, and review surfaces are inspectable.

BOUNDARY_RULE:
Implementation details discovered during source expansion become blockers, non-goals, or future readiness inputs; they do not become implementation tasks inside the source expansion PR.

---

SECTION_ID: BACKLOG_ACTION_LABELS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- CANDIDATE_SOURCE_BACKLOG_MODEL

ACTION_LABEL:
CREATE_NEW = No ACTIVE owning source controls the required scope after review.

ACTION_LABEL:
REVIEW_EXISTING = Current source appears to exist and needs sufficiency review.

ACTION_LABEL:
EXTEND_EXISTING = Current source owns the scope but may need narrower rules, examples, dependencies, or final-rule clarification.

ACTION_LABEL:
SPLIT_EXISTING = Current source may contain separable concerns requiring source-placement review before any split.

ACTION_LABEL:
ROUTE_UPDATE_ONLY = Doctrine appears sufficient, but index, behavior-topic, authority-lane, dependency-map, or build-readiness routing may need updates.

ACTION_LABEL:
SOURCE_PLACEMENT_REVIEW = The concern is valid, but controlling domain, source family, DOC_ID family, or route lane is not yet settled.

ACTION_LABEL:
DEFER_UNTIL_DEPENDENCY_DEFINED = The concern should wait for upstream source, route, dependency, or target clarity.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTION_LABELS_REQUIRE_RECLASSIFICATION
APPLIES_TO:
- CANDIDATE_SOURCE_BACKLOG
- SOURCE_DOCUMENT_WORK
STATEMENT: Backlog action labels are initial classification aids and must be confirmed or changed after reading current owning and related source.
RATIONALE: Candidate labels become stale as source expands.
ENFORCEMENT: Do not create or modify source based only on an action label.

---

SECTION_ID: CANDIDATE_CLUSTER_BACKLOG
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- CANDIDATE_SOURCE_BACKLOG_MODEL

CLUSTER_RULE:
Cluster order is not priority, dependency order, implementation order, or approval order.

CLUSTER_RULE:
Clusters may be added, removed, split, merged, extended, or deferred when source review justifies the change.

CLUSTER_RULE:
Each cluster should identify action hint, likely source family, required precheck, PR size guidance, and non-goals before source work starts.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: IDENTITY_USER_REP_MAPPING
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: IDENTITY_DOMAIN | AUTHORIZATION_DOMAIN_CONSUMER
WHY_IT_MATTERS: Activity entry, audit trails, manager scope, dashboard ownership, and authorization decisions require stable user-to-rep semantics.
PLACEMENT_NOTE: Current source routes user-to-rep mapping and actor context through ZPE-IDENTITY-001; authorization source consumes identity handoff for authority decisions.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: AUTHORIZATION_ROLE_SCOPE_ACTIONS
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: AUTHORIZATION_DOMAIN | AUTHORITY_LANE_ROUTES
WHY_IT_MATTERS: Manager, admin, rep, and viewer boundaries must be stable before controlled actions or app surfaces are planned.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: TIME_CALENDAR_PERIODS_WORKDAYS
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: TIME_DOMAIN | GOALS_DOMAIN_CONSUMER | ACTIVITY_DOMAIN_CONSUMER | TRUTH_DOMAIN_CONSUMER | SYNCHRONIZATION_DOMAIN_CONSUMER | COMPUTATION_DOMAIN_CONSUMER | OUTPUT_DOMAIN_CONSUMER | AUTHORIZATION_DOMAIN_CONSUMER
WHY_IT_MATTERS: Daily, weekly, monthly, workday, OOO, late-entry, close-window, and reset semantics affect nearly every runtime surface.
PLACEMENT_NOTE: Placement review resolved this cluster to the created time domain source family under `10-domains/time/`. ZPE-TIME-001 owns underlying calendar primitives, agency workday semantics, holiday/non-working-day classification, daily/weekly/monthly period-key semantics, close-window boundaries, late-entry-window boundaries, reset boundaries, OOO marker/workday-state semantics, and temporal handoff boundaries. Goals source remains owner for goal-specific interpretation, weighted workday use in goals/projections, eligible pyramid day logic, period-goal behavior, projection reset behavior, and what-it-takes interpretation; activity, truth, synchronization, computation, output, and authorization consume time boundaries only within their own authority lanes.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: ACTIVITY_STATE_SUBMISSION_OFFICIAL_RECORDS
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: ACTIVITY_DOMAIN | TRUTH_DOMAIN | OUTPUT_DOMAIN
WHY_IT_MATTERS: Activity input, draft state, official records, corrections, audit, and output consumption depend on stable official-state boundaries.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: ACTIVITY_METRICS_BUSINESS_METRIC_CATALOG
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: ACTIVITY_DOMAIN | COMPUTATION_DOMAIN_CONSUMER | GOALS_DOMAIN_CONSUMER | OUTPUT_DOMAIN_CONSUMER
WHY_IT_MATTERS: Calls, talk time, quotes, policies, items, premium, households, bundles, referrals, and pyramid hits need stable semantics.
PLACEMENT_NOTE: Placement review resolved the canonical activity/business metric catalog and specific metric business meanings to ZPE-ACTIVITY-006. ZPE-ACTIVITY-002 remains the general metric boundary framework source. ZPE-ACTIVITY-006 does not own formulas, derived calculation paths, aggregation math, official goal-bearing status, current manager goals, pyramid daily goal rules, pyramid-hit scoring semantics, weighted-workday goal interpretation, output/display/export/report behavior, compensation payout logic, leaderboard/competition/badge/recognition/gamification scoring, schema, or implementation. Computation, goals, output, and future compensation/scoring sources remain downstream consumers or adjacent authorities.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: GOALS_TARGETS_PROJECTIONS_WHAT_IT_TAKES
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: GOALS_DOMAIN | COMPUTATION_DOMAIN | OUTPUT_DOMAIN
WHY_IT_MATTERS: Rep home and management views depend on goal targets, projection boundaries, and what-it-takes interpretation.
PLACEMENT_NOTE: Placement review resolved formula and derived metric calculation semantics to `10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md`. Goals source remains owner for official goals, goal target values, goal resolution, planning target boundaries, projection sandbox behavior, weighted-workday interpretation for goals, and what-it-takes interpretation boundaries. ZPE-COMP-002 owns pace, projection, needed-per-day, what-it-takes, close-ratio, projected finish, projected gap, projected surplus, and related formula semantics without defining implementation, schema, compensation, competition, leaderboard, security, deployment, or route-guard behavior.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: TRUTH_FRESHNESS_OFFICIALITY_INVALIDATION
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: TRUTH_DOMAIN
WHY_IT_MATTERS: Users must know whether visible state is official, stale, optimistic, invalidated, recomputed, or pending propagation.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: SYNCHRONIZATION_QUEUE_PROPAGATION_REFRESH
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: SYNCHRONIZATION_DOMAIN | TRUTH_DOMAIN | COMPUTATION_DOMAIN
WHY_IT_MATTERS: Shared outputs, dashboards, live tracker, recalculation, and correction propagation require clear completion boundaries.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: COMPUTATION_AGGREGATION_DERIVED_STATE
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: COMPUTATION_DOMAIN | ACTIVITY_DOMAIN | GOALS_DOMAIN | OUTPUT_DOMAIN
WHY_IT_MATTERS: Official activity must become daily, weekly, monthly, rep, agency, goal-progress, and output state without authority drift.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: SHARED_OUTPUTS_FEEDS_CONSUMPTION
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: OUTPUT_DOMAIN | AUTHORIZATION_DOMAIN | TRUTH_DOMAIN | COMPUTATION_DOMAIN
WHY_IT_MATTERS: Dashboard, leaderboard, live tracker, exports, reports, notifications, and manager views consume shared output state.
PLACEMENT_NOTE: Derived-value shared output consumption now routes to 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md. Dashboard/page/view/live tracker topology, report/export format semantics, notifications/chat, manager workflow topology, leaderboard ranking, scoring, compensation, and full shared-surface topology remain separate source-placement gaps.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: PAGE_VIEW_SURFACE_TOPOLOGY
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
LIKELY_SOURCE_FAMILY: APP_DOMAIN | OUTPUT_DOMAIN | AUTHORIZATION_DOMAIN
WHY_IT_MATTERS: Future frontend work needs page responsibilities, actors, authorized viewers, consumed state, allowed actions, and navigation boundaries.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: ADMIN_CONFIGURATION_MANAGER_OPERATIONS
ACTION_HINT: REVIEW_EXISTING
LIKELY_SOURCE_FAMILY: AUTHORIZATION_DOMAIN | ACTIVITY_DOMAIN | GOALS_DOMAIN | EXCEPTION_DOMAIN | APP_DOMAIN
WHY_IT_MATTERS: User management, reps, goals, competitions, bonuses, OOO, corrections, and overrides require explicit operational authority.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: COMPETITION_OVERLAYS_BONUSES_SCORING
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
LIKELY_SOURCE_FAMILY: POSSIBLE_COMPETITION_DOMAIN | ACTIVITY_DOMAIN | OUTPUT_DOMAIN | COMPUTATION_DOMAIN | TRUTH_DOMAIN
WHY_IT_MATTERS: Competitions are overlays and must depend on official activity, metric boundaries, computation, output timing, and bonus eligibility.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: NOTIFICATIONS_CHAT_OUTPUTS
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
LIKELY_SOURCE_FAMILY: OUTPUT_DOMAIN | EXCEPTION_DOMAIN | TRUTH_DOMAIN | SYNCHRONIZATION_DOMAIN | POSSIBLE_NOTIFICATION_DOMAIN
WHY_IT_MATTERS: Hat trick alerts, pyramid hits, manager nudges, agency pulse, and chat outputs require timing, visibility, and anti-spam boundaries.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: DIAGNOSTICS_AUDIT_RECONSTRUCTION_SELF_HEALING
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
LIKELY_SOURCE_FAMILY: ACTIVITY_DOMAIN | TRUTH_DOMAIN | SYNCHRONIZATION_DOMAIN | COMPUTATION_DOMAIN | EXCEPTION_DOMAIN | POSSIBLE_DIAGNOSTICS_DOMAIN
WHY_IT_MATTERS: Long-term trust requires explainable state, audit reconstruction, diagnostics, and bounded self-healing semantics.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: TEST_FIXTURE_ACCEPTANCE_DATA_SCENARIOS
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
LIKELY_SOURCE_FAMILY: BUILD_READINESS | DOMAIN_FIXTURE_SOURCE | TESTING_REFERENCE
WHY_IT_MATTERS: Future implementation needs stable acceptance scenarios for reps, activity, goals, OOO, corrections, stale output, scope, and leaderboard state.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: IMPLEMENTATION_READINESS_HANDOFF_PACKETS
ACTION_HINT: DEFER_UNTIL_DEPENDENCY_DEFINED
LIKELY_SOURCE_FAMILY: BUILD_READINESS
WHY_IT_MATTERS: After source clusters mature, target-specific handoff packets can identify required reads, blockers, non-goals, and approval needed before planning.

---

SECTION_ID: PR_CONTAINMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EXPANSION_BATCH_CONTROL

PR_RULE:
A rapid expansion PR should contain one coherent source cluster, one skeleton packet, one full source packet, one route/index/map update set, one blocker correction, or one readiness handoff packet.

PR_RULE:
Required index, route, and dependency-map updates for the same cluster are allowed in the same PR.

PR_RULE:
Do not combine unrelated source clusters, implementation plans, schema, frontend/backend code, or deployment steps in a rapid source-expansion PR.

PR_RULE:
Material full-document generation is not authorized by this contract alone; it must follow source-creation protocol and normal review boundaries.

RULE_TYPE: REQUIREMENT
RULE_ID: RAPID_EXPANSION_PRS_MUST_REMAIN_CONTAINED
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- PULL_REQUEST_REVIEW
STATEMENT: Rapid expansion PRs must remain small enough for ownership, routing, overlap, dependency, and review surfaces to remain inspectable.
RATIONALE: Large mixed source PRs increase drift.
ENFORCEMENT: Split PRs when unrelated clusters or implementation details appear in one change.

---

SECTION_ID: DOMAIN_SOURCE_PREFLIGHT_REVIEW_ACCEPTANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EXPANSION_COMPLETION
- PR_CONTAINMENT
- GOVERNANCE_EVIDENCE_REVIEW

DOCTRINE:
The `source_expansion_preflight` domain-placement `REVIEW` status is review evidence, not approval, and may be treated as acceptable for a domain-source rapid-expansion PR only under the narrow conditions defined in this section.

DOCTRINE:
This section does not waive `BLOCKED` governance, authority-boundary findings, overlap findings, vocabulary findings, stale-route findings, route-verification findings, source-complexity actionable surfaces, generated-artifact containment failures, changed-file containment failures, or any warning-gated surface other than the exact domain-placement source-expansion preflight review described here.

ACCEPTABLE_DOMAIN_PREFLIGHT_REVIEW_CONDITIONS:
- The PR is a source-definition or source-expansion PR.
- The changed source is under `10-domains/`.
- The only remaining warning-gated surface is `source_expansion_preflight`.
- The `source_expansion_preflight` warning reason is limited to domain source placement requiring domain-index and authority-lane review.
- Domain index impact has been reviewed and updated, or explicitly reported as no update needed.
- Authority-lane impact has been reviewed and updated, or explicitly reported as no update needed.
- Behavior-topic route impact has been reviewed and updated, or explicitly reported as no update needed.
- Repository source index impact has been reviewed and updated, or explicitly reported as no update needed.
- Dependency-map impact has been reviewed and updated, or explicitly reported as no update needed.
- Build-readiness routing impact has been reviewed and updated, or explicitly reported as no update needed.
- Changed-file containment is clean.
- Generated governance artifacts have been removed unless explicitly approved as artifact-scope evidence only.
- Source complexity has zero actionable surfaces, or actionable surfaces were resolved by one narrow correction pass.
- Governance aggregate status is not `BLOCKED`.
- The PR body reports the remaining `source_expansion_preflight` `REVIEW` and explains why this doctrine treats it as acceptable for the approved scope.

RULE_TYPE: REQUIREMENT
RULE_ID: DOMAIN_PREFLIGHT_REVIEW_ACCEPTANCE_REQUIRES_EXPLICIT_EVIDENCE
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- SOURCE_DOCUMENT_CREATION
- PULL_REQUEST_REVIEW
STATEMENT: A domain-placement `source_expansion_preflight` `REVIEW` may be accepted for a domain-source rapid-expansion PR only when every acceptable-condition item is verified and reported.
RATIONALE: The preflight review exists to force domain-index and authority-lane review, not to permanently block a correctly routed domain-source PR after that review is complete.
ENFORCEMENT: If any acceptable-condition item is missing, if governance is `BLOCKED`, if any other warning-gated surface remains, or if generated artifacts or changed files escape approved scope, stop and report instead of opening the PR.

RULE_TYPE: ANTI_PATTERN
RULE_ID: DOMAIN_PREFLIGHT_REVIEW_AS_BLANKET_WARNING_WAIVER
APPLIES_TO:
- GOVERNANCE_EVIDENCE_REVIEW
- PULL_REQUEST_REVIEW
STATEMENT: Treating this section as a blanket waiver for governance `WARNING` status, non-domain source warnings, implementation work, source promotion, approval, or merge is prohibited.
RATIONALE: Rapid source expansion needs narrow review-evidence handling without weakening repository governance.
ENFORCEMENT: Use this rule only for the exact domain-placement `source_expansion_preflight` review condition and preserve the human review boundary.

---

SECTION_ID: RAPID_EXPANSION_HISTORY_WATCH_REVIEW_ACCEPTANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EXPANSION_COMPLETION
- PR_CONTAINMENT
- GOVERNANCE_EVIDENCE_REVIEW

DOCTRINE:
A governance history report `WATCH` status is observability evidence, not source approval. For a rapid source-expansion PR, a history `WATCH` caused only by source inventory growth or route-impact surface growth may be treated as review evidence rather than a blocking warning only under the narrow conditions defined in this section. Any accompanying high mutation blast-radius note remains review evidence and does not satisfy this section unless mutation-plan blocking surfaces are 0.

DOCTRINE:
This section does not waive `BLOCKED` governance, authority-boundary findings, overlap findings, vocabulary findings, stale-route findings, route-verification findings, source-complexity actionable surfaces, mutation-plan blocking surfaces, generated-artifact containment failures, changed-file containment failures, or any history `WATCH` caused by regression, actionable overlap growth, actionable vocabulary growth, unsafe snapshot status, unstable trends, unsafe AI packet status, or unverified routes.

ACCEPTABLE_HISTORY_WATCH_REVIEW_CONDITIONS:
- The PR is a source-definition or source-expansion PR.
- The governance history report status is `WATCH`.
- The history risk notes are limited to source inventory growth or route-impact surface growth caused by source expansion.
- Any accompanying mutation blast-radius risk note is limited to review evidence and mutation-plan blocking surfaces are 0.
- Governance snapshot status is `SAFE`.
- Governance trends status is `STABLE`.
- AI packet status is `SAFE`.
- Mutation-plan blocking surfaces are 0.
- Route verification is `VERIFIED` with 0 findings.
- Source expansion preflight is `READY` with 0 findings, or any remaining source expansion preflight `REVIEW` is separately accepted by ACTIVE source doctrine for the approved scope.
- Authority-boundary scan is `READY` with 0 findings.
- Source complexity actionable surfaces are 0.
- Actionable overlap collisions are 0.
- Actionable vocabulary findings are 0.
- Stale route review findings are 0.
- Changed-file containment is clean.
- Generated governance artifacts have been removed unless explicitly approved as artifact-scope evidence only.
- No warning-gated surface remains except the accepted governance history `WATCH` and any separately accepted source-expansion preflight `REVIEW`.
- The PR body reports the governance history `WATCH` status and risk notes as review evidence.
- Human review remains required.

RULE_TYPE: REQUIREMENT
RULE_ID: HISTORY_WATCH_ACCEPTANCE_REQUIRES_CLEAN_CURRENT_GOVERNANCE
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- SOURCE_DOCUMENT_CREATION
- PULL_REQUEST_REVIEW
STATEMENT: Governance history `WATCH` caused only by rapid source-expansion growth pressure may be accepted as review evidence only when current governance surfaces remain clean under the acceptable-history-watch conditions.
RATIONALE: Rapid source expansion can legitimately increase inventory, route-impact surface, and blast radius while still preserving current-source safety when routing, complexity, overlap, vocabulary, stale-route, mutation-plan, and containment evidence are clean.
ENFORCEMENT: If any acceptable-condition item is missing, if governance is `BLOCKED` for a non-warning reason, if history risk notes include regression or actionable finding growth, or if any non-accepted warning-gated surface remains, stop and report instead of treating the history `WATCH` as acceptable.

RULE_TYPE: ANTI_PATTERN
RULE_ID: HISTORY_WATCH_AS_GENERAL_GOVERNANCE_WAIVER
APPLIES_TO:
- GOVERNANCE_EVIDENCE_REVIEW
- PULL_REQUEST_REVIEW
STATEMENT: Treating this section as a blanket waiver for governance `WARNING`, history `WATCH`, fail-on-warning behavior, source promotion, approval, implementation work, or merge is prohibited.
RATIONALE: History WATCH acceptance is narrow review-evidence classification for rapid source-expansion growth pressure, not a weakening of governance.
ENFORCEMENT: Use this rule only for the exact rapid source-expansion history-watch pattern and preserve fail-on-warning review, generated evidence review, and human merge authority.

---

SECTION_ID: SOURCE_EXPANSION_DONE_RULES
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_EXPANSION_COMPLETION

DONE_RULE:
A rapid expansion item is done only when work type and cluster are classified, owning source is read, overlap is checked, route/index/map impact is handled or explicitly deferred, files are read back, governance evidence is reviewed, and no implementation approval is inferred.

RULE_TYPE: REQUIREMENT
RULE_ID: RAPID_EXPANSION_DONE_REQUIRES_ROUTED_SOURCE
APPLIES_TO:
- SOURCE_EXPANSION_REVIEW
- SOURCE_DOCUMENT_WORK
STATEMENT: A rapid expansion item is not done until the resulting source state is discoverable, routed, verified, and bounded by explicit non-goals or documented deferrals.
RATIONALE: Unrouted or unverified source creates hidden doctrine.
ENFORCEMENT: Treat missing read-back, missing affected routing, unresolved overlap, or implied implementation authority as blockers.

---

SECTION_ID: READINESS_HANDOFF_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EXPANSION_HANDOFF_BOUNDARY

HANDOFF_RULE:
Rapid source expansion may produce readiness evidence, but readiness outcomes must be classified through ZPE-BUILD-008.

HANDOFF_RULE:
A cluster may be recommended for readiness evaluation only after owning source coverage, route coverage, authority boundaries, truth/workflow boundaries, dependency relationships, and non-goals are sufficiently defined for the target.

HANDOFF_RULE:
Missing schema, code, deployment, security-rule, or runtime detail must be named as a blocker or source-definition follow-up, not converted into implementation tasks inside this lane.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- DRIFT_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: RAPID_SOURCE_EXPANSION_IS_BACKLOG_CONTROL_NOT_BUILD_AUTHORITY
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- SOURCE_DOCUMENT_WORK
- IMPLEMENTATION_CONTROL
STATEMENT: The rapid architecture source-expansion backlog is a non-binding control surface for fast, contained source-definition work; it is not a source-creation command, exclusive roadmap, required sequence, implementation plan, or approval to build software.
RATIONALE: The repository must move quickly without allowing backlog entries to become hidden authority or implementation shortcuts.
ENFORCEMENT: Before acting on any cluster, reclassify work through current source, source-creation protocol, routing, overlap review, dependency review, and explicit approval boundaries.
