DOC_ID: ZPE-BUILD-009
DOC_TITLE: Rapid Architecture Source Expansion Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-02
LAST_UPDATED: 2026-06-02
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- SOURCE_EXPANSION_OPERATING_LANE
- CANDIDATE_SOURCE_BACKLOG_MODEL
- SOURCE_EXPANSION_BATCH_CONTROL
- SOURCE_EXPANSION_TO_IMPLEMENTATION_READINESS_HANDOFF

OWNS:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION_PURPOSE
- SOURCE_EXPANSION_OPERATING_MODEL
- CANDIDATE_CLUSTER_MODEL
- BACKLOG_ACTION_LABELS
- PR_CONTAINMENT_RULES
- SOURCE_EXPANSION_DEFINITION_OF_DONE
- BACKLOG_CHANGE_CONTROL_RULES
- SOURCE_EXPANSION_HANDOFF_BOUNDARY

DOES_NOT_OWN:
- SOURCE_CREATION_MECHANICS
- SOURCE_MODIFICATION_MECHANICS
- DOC_ID_ASSIGNMENT_PROTOCOL
- FOLDER_SELECTION_PROTOCOL
- DOCUMENT_GRAMMAR
- DOMAIN_BEHAVIOR_TRUTH
- BUILD_TARGET_SELECTION
- IMPLEMENTATION_READINESS_EVALUATION
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- DEPLOYMENT_PLANNING
- RUNTIME_BEHAVIOR

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-REGISTRY-5
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-003
- ZPE-BUILD-007
- ZPE-BUILD-008
- ZPE-GRAPH-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-003_SOURCE_DEFINITION_ROADMAP_HELPER_INDEX.md
- 20-build-readiness/ZPE-BUILD-007_GOVERNANCE_OPERATIONALIZATION_COMPLETION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- NONE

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
- IMPLEMENTATION_HANDOFF
- DRIFT_CONTROL

---

SECTION_ID: RAPID_ARCHITECTURE_SOURCE_EXPANSION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- ARCHITECTURE_DEFINITION

STATEMENT:
ZPE-BUILD-009 defines the operating lane for fast, controlled expansion of Zimmerman Performance Engine architecture source after governance operationalization completion and before implementation planning or execution.

DOCTRINE:
Rapid source expansion means repeated, bounded, source-routed PRs that create, review, extend, split, route, or defer architecture source without bypassing source-control foundation, source-creation protocol, governance evidence, or human review.

DOCTRINE:
Rapid source expansion is intended to make future software implementation safer and faster by defining runtime-adjacent doctrine, domain boundaries, page/surface responsibilities, state semantics, output consumption, and implementation-readiness handoff material before code or schema work begins.

DOCTRINE:
This document creates an operating lane and candidate cluster model. It does not approve any specific source document, enforce a mandatory source sequence, approve implementation planning, or approve implementation execution.

---

SECTION_ID: SOURCE_EXPANSION_OPERATING_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EXPANSION_OPERATING_LANE
- SOURCE_DOCUMENT_WORK

OPERATING_RULE:
ZPE-BUILD-003 remains the lightweight orientation helper for likely source areas. ZPE-BUILD-009 controls how rapid expansion work is batched, contained, checked, and handed off.

OPERATING_RULE:
Every expansion item must be reclassified through current source, routing, overlap, authority, and dependency review before a source document is created or modified.

OPERATING_RULE:
Candidate backlog entries are planning aids, not source-creation commands, exclusive roadmap entries, required sequence, or implementation approval.

OPERATING_RULE:
Expansion work must preserve small PR boundaries. A PR should create or modify one coherent source cluster, one route/index update set, one blocker correction, or one readiness handoff packet.

OPERATING_RULE:
Expansion work must use existing owning source when it exists. Create-new should be selected only after review confirms no ACTIVE source already owns the required scope.

RULE_TYPE: INVARIANT
RULE_ID: RAPID_EXPANSION_IS_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- IMPLEMENTATION_CONTROL
STATEMENT: Rapid source expansion may prepare the repository for implementation planning, but it does not authorize implementation planning, schema design, frontend code, backend code, deployment planning, or implementation execution.
RATIONALE: Fast source expansion must not collapse architecture definition into uncontrolled build execution.
ENFORCEMENT: Stop at source definition, skeleton checkpoints, route/index/map updates, readiness classification, or handoff recommendations unless the user separately approves implementation planning or execution for a defined target scope.

---

SECTION_ID: BACKLOG_ACTION_LABELS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- CANDIDATE_SOURCE_BACKLOG_MODEL
- SOURCE_EXPANSION_CLASSIFICATION

ACTION_LABEL:
CREATE_NEW = Candidate review indicates no ACTIVE owning source controls the required scope and a new source document may be appropriate after skeleton alignment.

ACTION_LABEL:
REVIEW_EXISTING = Current source appears to exist, but sufficiency must be reviewed before later planning or implementation-readiness evaluation.

ACTION_LABEL:
EXTEND_EXISTING = Current source owns the scope but may need narrower sections, rules, dependencies, examples, or final-rule clarification.

ACTION_LABEL:
SPLIT_EXISTING = Current source may contain multiple separable authority, behavior, domain, or output concerns that need source-placement review before splitting.

ACTION_LABEL:
ROUTE_UPDATE_ONLY = Doctrine appears sufficient, but index, behavior-topic, authority-lane, dependency-map, or build-readiness routing may need updates.

ACTION_LABEL:
SOURCE_PLACEMENT_REVIEW = The concern is valid, but the controlling domain, source family, DOC_ID family, or route lane must be decided before source work.

ACTION_LABEL:
DEFER_UNTIL_DEPENDENCY_DEFINED = The concern should not be defined until upstream domain, authority, truth, synchronization, computation, output, or target-selection dependencies are clearer.

RULE_TYPE: REQUIREMENT
RULE_ID: BACKLOG_ACTION_LABELS_REQUIRE_RECLASSIFICATION
APPLIES_TO:
- CANDIDATE_SOURCE_BACKLOG
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Backlog action labels are initial classification aids and must be confirmed or changed after reading current owning and related source.
RATIONALE: Candidate labels become stale as source expands.
ENFORCEMENT: Do not create or modify source based only on a candidate action label.

---

SECTION_ID: CANDIDATE_CLUSTER_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CANDIDATE_SOURCE_BACKLOG_MODEL
- SOURCE_EXPANSION_BATCH_CONTROL

CLUSTER_FIELD:
CLUSTER_ID = Stable identifier for the candidate source expansion area.

CLUSTER_FIELD:
STATUS_HINT = Informal current orientation only, such as CANDIDATE_CLUSTER, SOURCE_BACKED_REVIEW, FUTURE_SOURCE_GAP, or DEFERRED_CLUSTER.

CLUSTER_FIELD:
ACTION_HINT = Initial candidate action label that must be reclassified before source work.

CLUSTER_FIELD:
WHY_IT_MATTERS = Build-readiness reason the source area may be important.

CLUSTER_FIELD:
LIKELY_SOURCE_FAMILY = Candidate source family, domain, or route lane to inspect first.

CLUSTER_FIELD:
REQUIRED_PRECHECK = Minimum source, route, overlap, and dependency checks before source creation or modification.

CLUSTER_FIELD:
PR_SIZE_GUIDANCE = Containment guidance for how small future PRs should remain.

CLUSTER_FIELD:
NON_GOALS = Scope that must not be included in that cluster.

RULE_TYPE: REQUIREMENT
RULE_ID: CLUSTERS_ARE_BACKLOG_NOT_SEQUENCE
APPLIES_TO:
- CANDIDATE_SOURCE_BACKLOG
- SOURCE_EXPANSION_PLANNING
STATEMENT: Candidate clusters are non-binding backlog entries and must not be treated as mandatory sequence, priority order, exclusive scope, source approval, build-planning approval, or implementation approval.
RATIONALE: Architecture source expansion must adapt as current source review reveals new gaps, overlaps, or dependency blockers.
ENFORCEMENT: Reorder, add, remove, split, merge, extend, or defer clusters when source review justifies the change.

---

SECTION_ID: CANDIDATE_SOURCE_EXPANSION_CLUSTERS
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- CANDIDATE_SOURCE_BACKLOG_MODEL
- RAPID_ARCHITECTURE_SOURCE_EXPANSION

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: IDENTITY_USER_REP_MAPPING
STATUS_HINT: CANDIDATE_CLUSTER
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
WHY_IT_MATTERS: Activity entry, audit trails, manager scope, dashboard ownership, and authorization decisions require stable user-to-rep identity semantics.
LIKELY_SOURCE_FAMILY: IDENTITY_DOMAIN | AUTHORIZATION_DOMAIN
REQUIRED_PRECHECK: Read identity and authorization domain indexes, role/scope contracts, vocabulary authority definitions, and dependency map before deciding whether to create or extend source.
PR_SIZE_GUIDANCE: one identity/rep mapping concern per PR after skeleton alignment.
NON_GOALS: authentication implementation, security rules, Firestore schema, frontend account UI.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: AUTHORIZATION_ROLE_SCOPE_ACTIONS
STATUS_HINT: SOURCE_BACKED_REVIEW
ACTION_HINT: REVIEW_EXISTING
WHY_IT_MATTERS: Manager/admin/rep visibility and action authority must be stable before app surfaces or controlled mutations are planned.
LIKELY_SOURCE_FAMILY: AUTHORIZATION_DOMAIN | AUTHORITY_LANE_ROUTES
REQUIRED_PRECHECK: Confirm whether current visibility, action, role, and scope contracts already own the concern before extending.
PR_SIZE_GUIDANCE: one role/scope/action surface or authority gap per PR.
NON_GOALS: security rules implementation, frontend enforcement code, backend middleware.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: TIME_CALENDAR_PERIODS_WORKDAYS
STATUS_HINT: CANDIDATE_CLUSTER
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
WHY_IT_MATTERS: Daily, weekly, monthly, eligible workday, weekend-added day, OOO, late entry, close-window, and reset semantics affect activity, goals, competitions, outputs, and projections.
LIKELY_SOURCE_FAMILY: LIFECYCLE_DOMAIN | GOALS_DOMAIN | ACTIVITY_DOMAIN | TRUTH_DOMAIN
REQUIRED_PRECHECK: Determine controlling source family before creating or extending period/workday doctrine.
PR_SIZE_GUIDANCE: separate period semantics from competition close-window specifics unless a source review proves they belong together.
NON_GOALS: date-picker UI, cron implementation, scheduler implementation.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: ACTIVITY_STATE_SUBMISSION_OFFICIAL_RECORDS
STATUS_HINT: SOURCE_BACKED_REVIEW
ACTION_HINT: REVIEW_EXISTING
WHY_IT_MATTERS: Activity input, draft/optimistic state, official records, corrections, audit, and output consumption depend on stable official-state boundaries.
LIKELY_SOURCE_FAMILY: ACTIVITY_DOMAIN | TRUTH_DOMAIN | OUTPUT_DOMAIN
REQUIRED_PRECHECK: Review existing activity state, correction, audit, truth, and shared-output source before creating any new activity lifecycle source.
PR_SIZE_GUIDANCE: prefer extending existing activity contracts unless source placement review proves a new document is required.
NON_GOALS: form implementation, Firestore ledger schema, queue workers.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: ACTIVITY_METRICS_BUSINESS_METRIC_CATALOG
STATUS_HINT: SOURCE_BACKED_REVIEW
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
WHY_IT_MATTERS: Calls, talk time, quotes, policies, Allstate items, non-Allstate items, premium, households, bundles, referrals, and pyramid hits need stable semantics before dashboards, goals, projections, and competitions are planned.
LIKELY_SOURCE_FAMILY: ACTIVITY_DOMAIN | COMPUTATION_DOMAIN | GOALS_DOMAIN | VOCABULARY
REQUIRED_PRECHECK: Confirm whether existing activity metric boundary source is sufficient or whether a separate business metric catalog is justified.
PR_SIZE_GUIDANCE: one metric family or catalog boundary per PR.
NON_GOALS: calculation formulas, compensation formulas, implementation schema.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: GOALS_TARGETS_PROJECTIONS_WHAT_IT_TAKES
STATUS_HINT: SOURCE_BACKED_REVIEW
ACTION_HINT: REVIEW_EXISTING
WHY_IT_MATTERS: Rep home and management views depend on goal targets, projection sandbox boundaries, and what-it-takes interpretation.
LIKELY_SOURCE_FAMILY: GOALS_DOMAIN | COMPUTATION_DOMAIN | OUTPUT_DOMAIN
REQUIRED_PRECHECK: Review goals domain source before creating any projection or what-it-takes refinement.
PR_SIZE_GUIDANCE: separate target semantics, projection interpretation, and output consumption unless directly coupled.
NON_GOALS: exact UI widget design, calculation implementation, schema.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: TRUTH_FRESHNESS_OFFICIALITY_INVALIDATION
STATUS_HINT: SOURCE_BACKED_REVIEW
ACTION_HINT: REVIEW_EXISTING
WHY_IT_MATTERS: Users must know whether visible state is official, stale, optimistic, invalidated, recomputed, or pending propagation.
LIKELY_SOURCE_FAMILY: TRUTH_DOMAIN
REQUIRED_PRECHECK: Review existing truth and authoritative lifecycle source before adding narrower officiality/freshness source.
PR_SIZE_GUIDANCE: one truth-state ambiguity per PR unless a broader contract update is cleaner.
NON_GOALS: UI badges, polling implementation, database listeners.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: SYNCHRONIZATION_QUEUE_PROPAGATION_REFRESH
STATUS_HINT: SOURCE_BACKED_REVIEW
ACTION_HINT: REVIEW_EXISTING
WHY_IT_MATTERS: Shared outputs, dashboards, live tracker, recalculation, and correction propagation require clear refresh and official-completion boundaries.
LIKELY_SOURCE_FAMILY: SYNCHRONIZATION_DOMAIN | TRUTH_DOMAIN | COMPUTATION_DOMAIN
REQUIRED_PRECHECK: Review synchronization topology source and dependency map before creating queue or refresh boundary source.
PR_SIZE_GUIDANCE: separate queue lifecycle, propagation, refresh, and failure handling if needed.
NON_GOALS: worker code, scheduler code, Firebase implementation.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: COMPUTATION_AGGREGATION_DERIVED_STATE
STATUS_HINT: SOURCE_BACKED_REVIEW
ACTION_HINT: REVIEW_EXISTING
WHY_IT_MATTERS: Official activity must become daily, weekly, monthly, rep, agency, goal-progress, and shared-output derived state without authority drift.
LIKELY_SOURCE_FAMILY: COMPUTATION_DOMAIN | ACTIVITY_DOMAIN | GOALS_DOMAIN | OUTPUT_DOMAIN
REQUIRED_PRECHECK: Review current derived-state and computational-authority topology before adding aggregation-specific source.
PR_SIZE_GUIDANCE: one aggregation concern or derived-state family per PR.
NON_GOALS: formula code, Firestore aggregation implementation, scheduled jobs.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: SHARED_OUTPUTS_FEEDS_CONSUMPTION
STATUS_HINT: PARTIALLY_SOURCE_BACKED
ACTION_HINT: REVIEW_EXISTING
WHY_IT_MATTERS: Rep dashboard, leaderboard, live tracker, exports, reports, notifications, and manager views consume shared output state and must respect officiality, freshness, visibility, and computation boundaries.
LIKELY_SOURCE_FAMILY: OUTPUT_DOMAIN | AUTHORIZATION_DOMAIN | TRUTH_DOMAIN | COMPUTATION_DOMAIN
REQUIRED_PRECHECK: Review existing shared-output consumption source before creating narrower output feed contracts.
PR_SIZE_GUIDANCE: one consumer family per PR.
NON_GOALS: data fetching implementation, component rendering, schema.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: PAGE_VIEW_SURFACE_TOPOLOGY
STATUS_HINT: CANDIDATE_CLUSTER
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
WHY_IT_MATTERS: Frontend work needs page responsibilities, actors, authorized viewers, consumed official/derived state, allowed actions, empty/stale/error states, and navigation relationships before implementation planning.
LIKELY_SOURCE_FAMILY: APP_DOMAIN | OUTPUT_DOMAIN | AUTHORIZATION_DOMAIN
REQUIRED_PRECHECK: Confirm no ACTIVE app or output source already owns the specific page or surface boundary before creating page topology source.
PR_SIZE_GUIDANCE: one page family or surface group per PR.
NON_GOALS: CSS, React components, exact visual design, Firestore schema, deployment.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: ADMIN_CONFIGURATION_MANAGER_OPERATIONS
STATUS_HINT: SOURCE_BACKED_REVIEW
ACTION_HINT: REVIEW_EXISTING
WHY_IT_MATTERS: Managing users, reps, goals, competitions, bonuses, OOO/extra days, corrections, and overrides requires explicit authority and operational boundary source.
LIKELY_SOURCE_FAMILY: AUTHORIZATION_DOMAIN | ACTIVITY_DOMAIN | GOALS_DOMAIN | EXCEPTION_DOMAIN | APP_DOMAIN
REQUIRED_PRECHECK: Review authority, correction, exception, goals, and app runtime source before extending manager/admin operations.
PR_SIZE_GUIDANCE: one admin operation family per PR.
NON_GOALS: admin UI implementation, backend enforcement, security rules.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: COMPETITION_OVERLAYS_BONUSES_SCORING
STATUS_HINT: FUTURE_SOURCE_GAP
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
WHY_IT_MATTERS: Competitions are overlays, not core truth, and depend on official activity, metric boundaries, computation, output timing, and bonus eligibility.
LIKELY_SOURCE_FAMILY: POSSIBLE_COMPETITION_DOMAIN | ACTIVITY_DOMAIN | OUTPUT_DOMAIN | COMPUTATION_DOMAIN | TRUTH_DOMAIN
REQUIRED_PRECHECK: Decide whether competition overlays need their own source family or belong under existing domains.
PR_SIZE_GUIDANCE: placement review first; do not combine with core activity truth.
NON_GOALS: scoring engine implementation, UI bracket/leaderboard code.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: NOTIFICATIONS_CHAT_OUTPUTS
STATUS_HINT: FUTURE_SOURCE_GAP
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
WHY_IT_MATTERS: Hat trick alerts, pyramid hits, manager nudges, agency pulse, and chat outputs require official-state timing, anti-spam, visibility, and exception boundaries.
LIKELY_SOURCE_FAMILY: OUTPUT_DOMAIN | EXCEPTION_DOMAIN | TRUTH_DOMAIN | SYNCHRONIZATION_DOMAIN | POSSIBLE_NOTIFICATION_DOMAIN
REQUIRED_PRECHECK: Review shared output, truth, sync, and exception source before deciding whether a notification/chat source family is justified.
PR_SIZE_GUIDANCE: source-placement review before behavior contracts.
NON_GOALS: Google Chat implementation, templates, webhooks, notification scheduling code.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: DIAGNOSTICS_AUDIT_RECONSTRUCTION_SELF_HEALING
STATUS_HINT: FUTURE_SOURCE_GAP
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
WHY_IT_MATTERS: Long-term trust and maintainability require explainable state, audit reconstruction, queue/state diagnostics, and bounded self-healing semantics.
LIKELY_SOURCE_FAMILY: ACTIVITY_DOMAIN | TRUTH_DOMAIN | SYNCHRONIZATION_DOMAIN | COMPUTATION_DOMAIN | EXCEPTION_DOMAIN | POSSIBLE_DIAGNOSTICS_DOMAIN
REQUIRED_PRECHECK: Review audit, truth, sync, computation, and exception source before creating diagnostics source.
PR_SIZE_GUIDANCE: placement review first; separate diagnostics, reconstruction, and self-healing if needed.
NON_GOALS: debugger UI, repair scripts, automated mutation, background jobs.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: TEST_FIXTURE_ACCEPTANCE_DATA_SCENARIOS
STATUS_HINT: CANDIDATE_CLUSTER
ACTION_HINT: SOURCE_PLACEMENT_REVIEW
WHY_IT_MATTERS: Future implementation needs stable acceptance scenarios for sample reps, activity, goals, OOO, corrections, stale output, manager scope, and leaderboard/live-tracker state.
LIKELY_SOURCE_FAMILY: BUILD_READINESS | DOMAIN_FIXTURE_SOURCE | TESTING_REFERENCE
REQUIRED_PRECHECK: Decide whether acceptance data belongs in build-readiness source, domain-specific source, or non-doctrine reference fixtures.
PR_SIZE_GUIDANCE: one acceptance scenario family per PR.
NON_GOALS: automated tests, app code, fixture loaders, production seed data.

SOURCE_EXPANSION_CLUSTER:
CLUSTER_ID: IMPLEMENTATION_READINESS_HANDOFF_PACKETS
STATUS_HINT: DEFERRED_CLUSTER
ACTION_HINT: DEFER_UNTIL_DEPENDENCY_DEFINED
WHY_IT_MATTERS: After enough source clusters are defined, the repo needs target-specific handoff packets that identify required reads, blockers, non-goals, and approval needed before build planning.
LIKELY_SOURCE_FAMILY: BUILD_READINESS
REQUIRED_PRECHECK: Run ZPE-BUILD-008 readiness evaluation and confirm owning source coverage before handoff packet creation.
PR_SIZE_GUIDANCE: one target readiness packet per PR.
NON_GOALS: implementation plan, schema design, code tasks, deployment steps.

---

SECTION_ID: PR_CONTAINMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EXPANSION_BATCH_CONTROL
- PULL_REQUEST_BOUNDARIES

PR_RULE:
A rapid expansion PR should contain one coherent source cluster, one skeleton packet, one full source packet, one route/index/map update set, one blocker correction, or one readiness handoff packet.

PR_RULE:
A PR may include required index, route, and dependency-map updates for the same cluster. Those updates are not scope creep when required for deterministic retrieval.

PR_RULE:
A PR should not combine unrelated source clusters, create implementation plans, define Firestore schema, write frontend/backend code, or introduce deployment steps.

PR_RULE:
A material new source document should use skeleton-first workflow unless the user explicitly approves full-document generation under source-control limits.

RULE_TYPE: REQUIREMENT
RULE_ID: RAPID_EXPANSION_PRS_MUST_REMAIN_CONTAINED
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- PULL_REQUEST_REVIEW
STATEMENT: Rapid expansion PRs must be small enough that ownership, routing, overlap, dependency impact, and review surfaces remain inspectable.
RATIONALE: Large mixed source PRs increase drift and make governance evidence harder to review.
ENFORCEMENT: Split PRs when unrelated clusters, implementation details, or multiple unresolved placement decisions appear in one change.

---

SECTION_ID: SOURCE_EXPANSION_DEFINITION_OF_DONE
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_EXPANSION_COMPLETION
- QUALITY_CONTROL

DONE_CRITERIA:
- Work type and cluster are classified.
- Owning and related source documents are read.
- Existing-source overlap is checked before create-new action.
- Source family, folder, DOC_ID, status, scope, ownership, dependencies, related docs, and non-goals are identified.
- Skeleton checkpoint is produced for material new source.
- Full document, extension, split, route update, or deferral follows confirmed action label.
- Affected repository index, domain index, behavior route, authority route, dependency map, and build-readiness route updates are completed or explicitly deferred with reason.
- Modified or new files are read back from the repository.
- Governance pipeline evidence is reviewed before merge.
- No implementation planning or execution is inferred from source expansion.

RULE_TYPE: REQUIREMENT
RULE_ID: RAPID_EXPANSION_DONE_REQUIRES_ROUTED_SOURCE
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_EXPANSION_REVIEW
STATEMENT: A rapid source expansion item is not done until the resulting source state is discoverable, routed, verified, and bounded by explicit non-goals or documented deferrals.
RATIONALE: Unrouted or unverified source expansion creates hidden doctrine and future implementation drift.
ENFORCEMENT: Treat missing read-back, missing affected routing, unresolved overlap, or implicit implementation approval as blockers.

---

SECTION_ID: BACKLOG_CHANGE_CONTROL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CANDIDATE_SOURCE_BACKLOG_MODEL
- SOURCE_EXPANSION_CHANGE_CONTROL

CHANGE_RULE:
Candidate clusters may be added when source review reveals a recurring architecture concern, missing domain boundary, missing route, missing dependency relationship, or implementation-readiness blocker.

CHANGE_RULE:
Candidate clusters may be removed when the area becomes fully owned and easy to discover through existing repository, domain, behavior, authority, graph, or build-readiness routing.

CHANGE_RULE:
Candidate clusters may be split when a cluster contains separable source families, authority lanes, page families, output consumers, or dependency groups.

CHANGE_RULE:
Candidate clusters may be merged when source review proves that separate backlog entries are the same owning concern.

CHANGE_RULE:
Candidate cluster order is not priority, dependency order, implementation order, or approval order.

---

SECTION_ID: SOURCE_EXPANSION_HANDOFF_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EXPANSION_TO_IMPLEMENTATION_READINESS_HANDOFF
- IMPLEMENTATION_GATING

HANDOFF_RULE:
Rapid source expansion may produce target-specific readiness evidence, but implementation-readiness outcomes must be classified through ZPE-BUILD-008.

HANDOFF_RULE:
A source cluster may be recommended for implementation-readiness evaluation only after owning source coverage, route coverage, authority boundaries, truth/workflow boundaries, dependency relationships, and known non-goals are sufficiently defined for the target.

HANDOFF_RULE:
If a source cluster identifies missing schema, code, deployment, security-rule, or runtime detail, the correct output is a readiness blocker or source-definition follow-up, not an implementation plan.

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_EXPANSION_HANDOFF_REQUIRES_READINESS_GATE
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- IMPLEMENTATION_READINESS_EVALUATION
- BUILD_PLANNING
STATEMENT: Rapid source expansion may prepare a target for readiness evaluation, but only ZPE-BUILD-008 readiness review and explicit user approval may move a target toward implementation planning or implementation execution.
RATIONALE: Source maturity and implementation authority are separate controls.
ENFORCEMENT: Require target-specific readiness evaluation and approval before build planning or execution.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- DRIFT_CONTROL
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: RAPID_SOURCE_EXPANSION_IS_BACKLOG_CONTROL_NOT_BUILD_AUTHORITY
APPLIES_TO:
- RAPID_ARCHITECTURE_SOURCE_EXPANSION
- SOURCE_DOCUMENT_WORK
- IMPLEMENTATION_CONTROL
STATEMENT: The rapid architecture source expansion backlog is a non-binding control surface for fast, contained source-definition work; it is not a source-creation command, exclusive roadmap, required sequence, implementation plan, or approval to build software.
RATIONALE: The repository must move quickly without allowing backlog entries to become hidden authority or implementation shortcuts.
ENFORCEMENT: Before acting on any cluster, reclassify the work through current source, source-creation protocol, routing, overlap review, dependency review, and explicit user approval boundaries.
