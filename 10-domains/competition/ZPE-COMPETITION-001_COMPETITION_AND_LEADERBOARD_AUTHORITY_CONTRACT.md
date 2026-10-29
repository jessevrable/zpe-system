DOC_ID: ZPE-COMPETITION-001
DOC_TITLE: Competition and Leaderboard Authority Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.3
CREATED_DATE: 2026-06-30
LAST_UPDATED: 2026-10-29
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- COMPETITION_ENGINE_AUTHORITY
- COMPETITION_AND_LEADERBOARD_BOUNDARY
- COMPETITION_SURFACE_FAMILY
- PARTICIPANT_ELIGIBILITY_BOUNDARY
- SCORING_INPUT_BOUNDARY
- SCORING_MODEL_FAMILY_BOUNDARY
- RANKING_AND_TIE_BOUNDARY
- HOME_PODIUM_PREVIEW_BOUNDARY
- HALL_OF_FAME_RESULT_BOUNDARY
- COMPETITION_FINALIZATION_LOCK_BOUNDARY
- COMPETITION_SETUP_AND_AUDIT_HISTORY_SOURCE_BOUNDARY
- SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY

OWNS:
- COMPETITION_AND_LEADERBOARD_AUTHORITY_PURPOSE
- COMPETITION_DOMAIN_SKELETON_CHECKPOINT
- COMPETITION_CORE_DEFINITIONS
- COMPETITION_SURFACE_FAMILY_BOUNDARY
- COMPETITION_PARTICIPANT_ELIGIBILITY_RULES
- COMPETITION_INPUT_METRIC_AUTHORITY_HANDOFF
- COMPETITION_SCORING_MODEL_FAMILY_BOUNDARY
- COMPETITION_PERIOD_AND_FINALIZATION_LOCK_RULES
- COMPETITION_STANDINGS_RANKING_TIE_BOUNDARY
- HOME_COMPETITION_PODIUM_PREVIEW_BOUNDARY
- HALL_OF_FAME_RESULT_BOUNDARY
- COMPETITION_SETUP_BOUNDARY
- COMPETITION_AUDIT_HISTORY_FUTURE_SOURCE_NEEDS
- COMPETITION_AUTHORIZATION_PERMISSION_HANDOFF
- COMPETITION_NON_OWNERSHIP_RULES
- COMPETITION_DRIFT_PREVENTION_RULES
- COMPETITION_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- ACTIVITY_METRIC_IDENTITY
- ACTIVITY_METRIC_BUSINESS_MEANING
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_AUDIT_TRACE_BEHAVIOR
- GOAL_AUTHORITY
- GOAL_TARGET_VALUES
- PYRAMID_DAILY_GOAL_DEFINITION
- FORMULA_SEMANTICS
- DERIVED_METRIC_FORMULA_DEFINITIONS
- TIME_PERIOD_KEY_SEMANTICS
- WORKDAY_CLASSIFICATION
- OPERATIONAL_TRUTH_SEMANTICS
- AUTHORITATIVE_STATE_LIFECYCLE
- SYNCHRONIZATION_TOPOLOGY
- OUTPUT_CONSUMPTION_AUTHORITY_OUTSIDE_COMPETITION
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- AUTHORIZATION_IMPLEMENTATION
- PERMISSION_SCHEMA
- ROLE_SCHEMA
- FIRESTORE_SCHEMA
- SECURITY_RULES
- ROUTE_GUARDS
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- PAGE_SHELL_IMPLEMENTATION
- NAVIGATION_IMPLEMENTATION
- REPORT_EXPORT_BEHAVIOR
- COMPENSATION_PAY_PLAN_BEHAVIOR
- TEST_CREATION
- GENERATED_INVENTORY
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-REGISTRY-5
- ZPE-DOMAINS-000
- ZPE-COMPETITION-000
- ZPE-ACTIVITY-000
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-ACTIVITY-006
- ZPE-TIME-001
- ZPE-COMP-001
- ZPE-COMP-002
- ZPE-GOALS-000
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-OUTPUT-000
- ZPE-OUTPUT-001
- ZPE-OUTPUT-002
- ZPE-OUTPUT-003
- ZPE-AUTH-000
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-BUILD-000
- ZPE-BUILD-052
- ZPE-BUILD-053
- ZPE-BUILD-055
- ZPE-BUILD-058
- ZPE-BUILD-059
- ZPE-BUILD-061
- ZPE-BUILD-062
- ZPE-BUILD-063
- ZPE-BUILD-064
- ZPE-BUILD-065
- ZPE-GRAPH-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-052_PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-053_REP_HOME_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-055_REP_HOME_FOCUS_AND_COACHING_INTERPRETATION_LAYER_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-058_REP_STATS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-061_ACTIVITY_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-063_HOME_SURFACE_IDENTITY_AND_ROLE_CAPABILITY_MODE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-088

TAGS:
- COMPETITION
- LEADERBOARD
- STANDINGS
- HOME_PODIUM
- HALL_OF_FAME
- PARTICIPANT_ELIGIBILITY
- SCORING_INPUTS
- SCORING_MODEL_FAMILIES
- FINALIZATION_LOCK
- SOURCE_ONLY
- NON_IMPLEMENTATION

---

SECTION_ID: COMPETITION_AND_LEADERBOARD_AUTHORITY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- COMPETITION_ENGINE_AUTHORITY
- COMPETITION_AND_LEADERBOARD_BOUNDARY

STATEMENT:
ZPE-COMPETITION-001 defines the source-only authority contract for competitions, leaderboards, standings, Home competition podium preview, Hall of Fame results, participant eligibility, scoring-input boundaries, scoring model families, ranking/tie boundaries, finalization locks, setup authority, and audit/history future-source needs.

GOALS:
- DEFINE_COMPETITION_ENGINE_AUTHORITY
- DEFINE_COMPETITION_SURFACE_FAMILY
- DEFINE_COMPETITION_PARTICIPANT_ELIGIBILITY_BOUNDARIES
- DEFINE_ALLOWED_SCORING_INPUT_CATEGORIES
- DEFINE_ALLOWED_SCORING_MODEL_FAMILIES_WITHOUT_FORMULAS
- DEFINE_STANDINGS_RANKING_TIE_BOUNDARIES
- DEFINE_HOME_COMPETITION_PODIUM_PREVIEW_BOUNDARY
- DEFINE_HALL_OF_FAME_RESULT_BOUNDARY
- DEFINE_FINALIZATION_LOCK_BEHAVIOR
- DEFINE_SETUP_AND_AUDIT_HISTORY_SOURCE_NEEDS
- PREVENT_IMPLEMENTATION_SMUGGLING

NON_GOALS:
- DEFINE_DATABASE_SCHEMA
- DEFINE_COLLECTIONS
- DEFINE_SECURITY_RULES
- DEFINE_AUTH_CLAIMS
- DEFINE_PAGE_ROUTES
- DEFINE_NAVIGATION
- DEFINE_PAGE_SHELLS
- DEFINE_FRONTEND_COMPONENTS
- DEFINE_BACKEND_SERVICES
- DEFINE_EXACT_SCORING_FORMULAS
- DEFINE_ACTIVITY_METRIC_MEANINGS
- DEFINE_GOAL_TARGET_VALUES
- DEFINE_COMPENSATION_RULES
- DEFINE_REPORTS_OR_EXPORTS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

DOCTRINE:
Competition source owns competition-specific behavior. It consumes activity metric truth, time periods, goal meanings, computation semantics, output consumption boundaries, authorization vocabulary, identity context, and lifecycle status without replacing those owning sources.

DOCTRINE:
Competition source approval is source-definition approval only. It does not authorize product implementation, build planning, code changes, schema, security, route creation, page shells, navigation, tests, generated inventory staging, deployment work, merge, auto-approval, or auto-merge.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_001_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- COMPETITION_ENGINE_AUTHORITY
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of ZPE-COMPETITION-001 does not authorize implementation planning, implementation execution, frontend implementation, backend implementation, schema design, security rules, route guards, navigation, tests, generated inventory staging, deployment, approval, merge, auto-approval, or auto-merge.
RATIONALE: Source authority and implementation approval are separate governance controls.
ENFORCEMENT: Stop at source-definition level unless future exact human approval and owning source authorize a defined implementation scope.

---

SECTION_ID: COMPETITION_DOMAIN_SKELETON_CHECKPOINT
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- SOURCE_DOCUMENT_CREATION
- COMPETITION_DOMAIN_SOURCE_CREATION

CHECKPOINT:
TARGET_DOC_ID: ZPE-COMPETITION-001
TARGET_PATH: 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
TARGET_WORK_TYPE: SOURCE_DOCUMENT_CREATION
DOC_ID_FAMILY: ZPE-COMPETITION
DOMAIN_ROUTE: 10-domains/competition/
SOURCE_FAMILY_STATUS: CREATED_CURRENT
HISTORICAL_APP_PATH: NONE
PRIMARY_AUTHORITY_CLAIM: Competition, leaderboard, standings, Home podium preview, Hall of Fame, participant eligibility, scoring-input, scoring-model-family, ranking/tie, finalization-lock, setup, and audit/history boundaries.
REQUIRED_INDEX_UPDATES:
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
RELATED_PERMISSION_ALIGNMENT:
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
NON_GOALS:
- app implementation
- runtime behavior implementation
- Firestore schema
- collection design
- security rules
- route guards
- navigation
- page shells
- reports/exports
- compensation
- implementation prompts
- tests
- generated inventory staging

RULE_TYPE: REQUIREMENT
RULE_ID: COMPETITION_SOURCE_CREATION_REQUIRES_INDEX_AND_ROUTE_ALIGNMENT
APPLIES_TO:
- ZPE-COMPETITION-001
- SOURCE_DOCUMENT_CREATION
STATEMENT: ZPE-COMPETITION-001 is created-current source only when the competition domain index, repository index, domain index, behavior topic route, authority lane route, and dependency map route this source consistently.
RATIONALE: New source families must be retrieval-first and discoverable before later interpretation.
ENFORCEMENT: If routing is incomplete, the source change remains review-blocked until routing is aligned.

---

SECTION_ID: COMPETITION_CORE_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- COMPETITION_ENGINE_AUTHORITY
- COMPETITION_AND_LEADERBOARD_BOUNDARY
- COMPETITION_SURFACE_FAMILY

TERM:
COMPETITION = A source-defined contest context that compares eligible participants over an approved period using approved scoring inputs and a future-source-defined scoring configuration.

TERM:
ACTIVE_COMPETITION = A competition whose lifecycle status makes it eligible for current standings, Home podium preview, or active competition visibility according to this contract and future setup source.

TERM:
PRIMARY_ACTIVE_COMPETITION = The one active competition selected as the default current competition for Home podium preview and default leaderboard context when multiple active competitions exist.

TERM:
COMPETITION_ENGINE = The bounded source authority that interprets participant eligibility, approved scoring inputs, scoring model family, standings, ranking/tie behavior, finalization, and result preservation for a competition.

TERM:
LEADERBOARD = A competition surface that displays current/live active competition standings only for one or more approved active/current competitions where future source allows, according to visibility authorization and competition source boundaries. Leaderboard does not own finalized history/archive, Hall of Fame results, Competition Setup, Competition Audit, full rep detail access, or finalized historical standings by default.

TERM:
STANDINGS = Ordered or grouped participant positions for a competition based on approved scoring output and tie behavior.

TERM:
RANKING = The standings position semantics for participants under a source-approved competition scoring model.

TERM:
TIE = A standings condition where two or more participants have equivalent rank-relevant scoring output under the active competition rules.

TERM:
PODIUM = A compact top-result display of competition standings, usually top three, that may be consumed by Home Operating Overview Mode when authorized.

TERM:
HOME_COMPETITION_PODIUM_PREVIEW = A shallow Home surface consumption of the primary active competition podium. It is context only and not a full leaderboard page, setup page, audit surface, report, export, or compensation source.

TERM:
HALL_OF_FAME = A historical display family for finalized competition results after finalization and preservation. It is not live standings, not an editable setup surface, not report/export authority, and not compensation authority.

TERM:
SCORING_INPUT = A source-approved operational value or derived value consumed by the competition engine to evaluate competition performance.

TERM:
SCORING_MODEL_FAMILY = A source-level category of possible scoring logic. It names the type of scoring model allowed for future competition configuration without defining exact formulas or implementation mechanics.

TERM:
COMPETITION_SETUP = Source-defined configuration authority for creating, editing, starting, pausing, ending, finalizing, archiving, and selecting competitions.

TERM:
COMPETITION_AUDIT = Source-defined admin review and reconstruction authority for competition setup, lifecycle, finalization, reopen/refinalize, permission-relevant, and result-preservation events. This term names future source needs only; it is not schema, report/export authority, UI, route, or implementation.

TERM:
COMPETITION_FINALIZATION = The source-defined event that converts provisional competition standings for a period into finalized results eligible for Hall of Fame preservation.

TERM:
FINALIZATION_LOCK = The rule that prevents later operational activity corrections or metric changes from automatically changing finalized competition standings or Hall of Fame results after the lock point.

TERM:
COMPETITION_AUDIT_HISTORY = Reconstructable source-required history for competition setup changes, lifecycle changes, finalization actions, reopen/refinalize actions, permission-relevant changes, and result preservation decisions. This term names future source needs only; it is not schema.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_TERMS_NOT_IMPLEMENTATION_SCHEMA
APPLIES_TO:
- COMPETITION_CORE_DEFINITIONS
- IMPLEMENTATION_CONTROL
STATEMENT: Competition vocabulary in this contract must not be interpreted as database schema, collection names, API payloads, route paths, component names, claims, ACLs, security rules, or implementation instructions.
RATIONALE: Source vocabulary and implementation structures are separate governance layers.
ENFORCEMENT: Future implementation requires exact human approval and owning implementation source.

---

SECTION_ID: COMPETITION_SURFACE_FAMILY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPETITION_SURFACE_FAMILY
- LEADERBOARD_BOUNDARY
- HOME_PODIUM_PREVIEW_BOUNDARY
- HALL_OF_FAME_RESULT_BOUNDARY

SURFACE_FAMILY_RULE:
The Competition surface family may include `Leaderboard`, `Hall of Fame`, `Competition Setup`, and `Competition Audit` conceptual surfaces. This source names the family and visibility vocabulary only; future page-definition and implementation source are required before routes, pages, tabs, dropdowns, navigation, page shells, admin UI, storage, security, or runtime behavior exist.

SURFACE_FAMILY_RULE:
A Leaderboard surface displays current/live active competition standings only. It may show one or more active/current competitions where future source allows, but it does not display finalized historical standings by default, does not own finalized history/archive, does not own Hall of Fame results, does not own setup or audit, does not grant full rep detail access, and does not define scoring formulas, participant eligibility, activity metric meaning, period-key semantics, visibility authorization, reports/exports, compensation, schema, or implementation.

SURFACE_FAMILY_RULE:
The Home competition podium preview may show a shallow current podium for the primary active competition where ZPE-BUILD-064, authorization source, and this competition source allow it.

SURFACE_FAMILY_RULE:
The Hall of Fame may preserve finalized competition results for historical recognition. It does not react to later current-period corrections unless a future source-defined reopen/refinalize workflow explicitly changes the finalized result.

SURFACE_FAMILY_RULE:
Competition setup and audit/history surfaces are future-source requirements. This contract names their authority boundaries but does not create routes, pages, shells, navigation, modal behavior, admin UI, storage, security, or runtime behavior.

SURFACE_VISIBILITY_DEFAULT:
ROLE_CONTEXT: REP_OR_DEFAULT_USER
VISIBLE_SURFACES:
- Leaderboard
- Hall of Fame
BOUNDARY: Rep/default user visibility is read-only competition visibility vocabulary and does not grant setup, audit, finalization, Activity detail, report/export, schema, security, or implementation authority.

SURFACE_VISIBILITY_DEFAULT:
ROLE_CONTEXT: ADMIN
VISIBLE_SURFACES:
- Leaderboard
- Hall of Fame
- Competition Setup
- Competition Audit
BOUNDARY: Admin visibility is source vocabulary only and remains subject to AUTH-004 permission mapping and future setup/audit/action source before implementation.

SURFACE_VISIBILITY_DEFAULT:
ROLE_CONTEXT: MANAGER
VISIBLE_SURFACES:
- Leaderboard where authorization source allows
- Hall of Fame where authorization source allows
- Competition Setup only if future custom role or permission source allows
- Competition Audit only if future custom role or permission source allows
BOUNDARY: Manager visibility must not be inferred as all-rep operational detail, setup management, audit access, report/export authority, or implementation authority.

SURFACE_VISIBILITY_DEFAULT:
ROLE_CONTEXT: VIEWER
VISIBLE_SURFACES:
- Leaderboard where authorization source allows
- Hall of Fame where authorization source allows
BOUNDARY: Viewer visibility is read-only and does not grant setup, audit, finalization, Activity detail, report/export, schema, security, or implementation authority.

SURFACE_VISIBILITY_DEFAULT:
ROLE_CONTEXT: CUSTOM_ROLE
VISIBLE_SURFACES:
- Future source-defined only after mapping to AUTH-004 permission vocabulary
BOUNDARY: Custom role competition visibility must map to AUTH-004 permission vocabulary before implementation planning and must not be inferred from role title, route presence, or participant eligibility.

SURFACE_FAMILY_RULE:
Seeing competition-visible metrics for another rep does not grant access to that rep's full Activity rows, notes, correction history, private planning, coaching detail, reports, exports, admin setup record, protected source details, or broader operational detail.

SURFACE_FAMILY_RULE:
Role-sensitive Competition surface visibility is source vocabulary only. It does not implement navigation, routes, UI, role rendering, claims, ACLs, route guards, security rules, permission checks, or runtime authorization behavior.

RULE_TYPE: INVARIANT
RULE_ID: LEADERBOARD_IS_CURRENT_ACTIVE_STANDINGS_ONLY
APPLIES_TO:
- LEADERBOARD_BOUNDARY
- HALL_OF_FAME_RESULT_BOUNDARY
STATEMENT: Leaderboard means current/live active competition standings only, while Hall of Fame means finalized historical recognition/results, Competition Audit means admin review/reconstruction, and Competition Setup means admin configuration.
RATIONALE: Current standings, finalized recognition, audit reconstruction, and setup configuration carry different authority and visibility boundaries.
ENFORCEMENT: Future source must not use Leaderboard as the owner of finalized historical standings, Hall of Fame results, setup, audit, or full rep detail access.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_SURFACES_REQUIRE_FUTURE_PAGE_SOURCE_FOR_IMPLEMENTATION
APPLIES_TO:
- COMPETITION_SURFACE_FAMILY
- IMPLEMENTATION_CONTROL
STATEMENT: Competition surface definitions in this contract do not authorize implementation of a Leaderboard page, Hall of Fame page, Competition Setup page, audit surface, Home component, route, shell, navigation, or UI state.
RATIONALE: Surface responsibility and implementation execution require separate build/page-definition authority.
ENFORCEMENT: Treat competition surfaces as source-defined conceptual surfaces until future exact human approval and owning page/build source authorize implementation.

---

SECTION_ID: COMPETITION_PARTICIPANT_ELIGIBILITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PARTICIPANT_ELIGIBILITY_BOUNDARY
- COMPETITION_ENGINE_AUTHORITY

PARTICIPANT_RULE:
Default competition participants are individual active reps.

PARTICIPANT_RULE:
`ACTIVE` status is consumed from lifecycle source. This contract does not redefine active, inactive, archived, deactivated, test, roster status, rep status, rep record, or read-model behavior.

PARTICIPANT_RULE:
Inactive, archived, deactivated, and test reps are not eligible for active competition participation unless future lifecycle and competition source explicitly create a bounded exception.

PARTICIPANT_RULE:
Historical finalized results may preserve participants who later become inactive, archived, deactivated, or otherwise non-current. Historical preservation must not reactivate the rep, create current visibility, or make the rep eligible for active competitions.

PARTICIPANT_RULE:
Managers and admins may participate only when they are also active reps in the participant pool. Manager/admin role alone does not create participant eligibility.

PARTICIPANT_RULE:
The default participant pool is all active reps for agency-wide competitions. A future source-defined admin-selected active-rep participant set may narrow a competition, but this must not be confused with authorization `SELECTED_REPS` scope.

PARTICIPANT_RULE:
Custom participant sets are competition configuration concepts only. They are not authorization scope vocabulary, role scope, permission schema, direct user permission grants, security rules, or ad hoc user-level access.

PARTICIPANT_RULE:
Team competitions, manager-team competitions, agency-vs-team competitions, admin-only competitions, external-public competitions, household/entity competitions, and cross-agency competitions are out of scope until future source explicitly authorizes them.

RULE_TYPE: INVARIANT
RULE_ID: PARTICIPANT_ELIGIBILITY_DOES_NOT_CREATE_AUTHORIZATION_SCOPE
APPLIES_TO:
- PARTICIPANT_ELIGIBILITY_BOUNDARY
- AUTHORIZATION_BOUNDARY
STATEMENT: Competition participant selection must not be interpreted as authorization scope, `SELECTED_REPS` permission scope, direct user permission grants, claims, ACLs, security rules, or route guards.
RATIONALE: Participant eligibility and authorization scope are separate source lanes.
ENFORCEMENT: Use competition source for participant eligibility and authorization source for visibility/action/scope claims.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVE_REP_STATUS_CONSUMED_NOT_REDEFINED
APPLIES_TO:
- PARTICIPANT_ELIGIBILITY_BOUNDARY
- LIFECYCLE_HANDOFF
STATEMENT: Competition source consumes lifecycle-owned active rep status and does not redefine lifecycle status meaning.
RATIONALE: Roster/rep status semantics must remain owned by lifecycle source.
ENFORCEMENT: If lifecycle status meaning is unclear, route to lifecycle source before answering participant eligibility questions.

---

SECTION_ID: COMPETITION_INPUT_METRIC_AUTHORITY_HANDOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SCORING_INPUT_BOUNDARY
- ACTIVITY_METRIC_AUTHORITY_HANDOFF
- COMPUTATION_HANDOFF
- GOALS_HANDOFF

INPUT_RULE:
Competition scoring inputs may consume approved operational values from Activity, approved derived values from Computation/Output, goal context from Goals, and period context from Time only where those owning sources allow consumption.

INPUT_RULE:
Activity metric identity and business meaning are controlled by Activity source, including ZPE-ACTIVITY-002 and ZPE-ACTIVITY-006.

INPUT_RULE:
Potential competition input metrics may include `CALLS`, `TALK_TIME_MINUTES`, `POLICY_QUOTES`, `SOLD_POLICIES`, `SOLD_ALLSTATE_ITEMS`, `SOLD_NON_ALLSTATE_ITEMS`, `TOTAL_HOUSEHOLDS_SOLD`, `BUNDLED_HOUSEHOLDS`, `FINANCIAL_SERVICES_REFERRALS`, and `PYRAMID_HIT_REFERENCE` where future scoring configuration selects them.

INPUT_RULE:
Premium metrics, including `SOLD_ALLSTATE_PREMIUM` and `SOLD_NON_ALLSTATE_PREMIUM`, are not default competition scoring inputs because they are compensation-adjacent. They require explicit future source approval before competition use.

INPUT_RULE:
Household and bundled-household threshold concepts may be competition inputs only where the owning activity/computation/goals source defines the underlying value and the competition source selects it.

INPUT_RULE:
`TOTAL_HOUSEHOLDS_SOLD` may be used as a competition scoring input when the source-resolved household count is available from owning Activity, Computation, Output, or future household source.

INPUT_RULE:
An admin may configure a `TOTAL_HOUSEHOLDS_SOLD` threshold such as `3 households sold in one day`; a rep earns configured points or qualification when the source-resolved household count meets or exceeds the configured threshold for the configured day or period.

INPUT_RULE:
Competition source does not define household matching, household deduplication, household grouping, household qualification, formula math, schema, or implementation for `TOTAL_HOUSEHOLDS_SOLD`.

INPUT_RULE:
`BUNDLED_HOUSEHOLDS` may be used as a competition scoring input when the source-resolved bundled-household count is available from owning Activity, Computation, Output, or future bundle/household source.

INPUT_RULE:
An admin may configure a bundled-household threshold; a rep earns configured points or qualification when the source-resolved bundled-household count meets or exceeds the configured threshold for the configured day or period.

INPUT_RULE:
Competition source does not define bundle qualification formula, bundle grouping, household matching, household deduplication, formula math, schema, or implementation for `BUNDLED_HOUSEHOLDS`.

INPUT_RULE:
Household and bundled-household metric identities route to Activity metric catalog source, and derivation/formula behavior routes to computation, household, or bundle-owning source before implementation.

INPUT_RULE:
Pyramid-related competition scoring may consume only approved pyramid goal status or pyramid-hit reference meaning from goals/activity source. This contract does not redefine pyramid daily goals, eligible pyramid days, weighted workday semantics, or pyramid-hit truth.

INPUT_RULE:
Private planning targets, projection sandbox values, saved private planning configurations, private baseline windows, and what-if values must not feed competitions or leaderboards by default.

INPUT_RULE:
Agency Allstate Item Override output values from ZPE-OUTPUT-003 are not competition scoring inputs by default and must not affect leaderboard, standings, podium, Hall of Fame, report/export, or compensation behavior unless future competition and output source explicitly authorize a bounded consumer.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_INPUTS_CONSUME_DO_NOT_REDEFINE_METRIC_TRUTH
APPLIES_TO:
- SCORING_INPUT_BOUNDARY
- ACTIVITY_METRIC_AUTHORITY_HANDOFF
STATEMENT: Competition scoring inputs may consume approved activity metric values but must not redefine activity metric identity, activity metric business meaning, activity correction workflow, activity truth, or activity audit behavior.
RATIONALE: Activity metrics and competition scoring are adjacent but separate source lanes.
ENFORCEMENT: Metric identity or metric meaning questions must route to Activity source before competition interpretation.

RULE_TYPE: INVARIANT
RULE_ID: PRIVATE_PLANNING_VALUES_NOT_COMPETITION_INPUTS_BY_DEFAULT
APPLIES_TO:
- SCORING_INPUT_BOUNDARY
- GOALS_HANDOFF
STATEMENT: Private planning targets, projection sandbox outputs, saved planning assumptions, and what-if values must not feed competition scoring, leaderboards, podiums, or Hall of Fame by default.
RATIONALE: Private planning source explicitly separates projection interpretation from shared competition behavior.
ENFORCEMENT: Future competition consumption of private planning values requires explicit future source authorization and privacy/authorization review.

---

SECTION_ID: COMPETITION_SCORING_MODEL_FAMILY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SCORING_MODEL_FAMILY_BOUNDARY
- COMPETITION_ENGINE_AUTHORITY

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: RAW_METRIC_RANKING
MEANING: Participants are ranked by an approved metric value for the competition period.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: THRESHOLD_SCORING
MEANING: Participants receive competition credit when approved metric thresholds are met.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: PYRAMID_LEVEL_THRESHOLD_SCORING
MEANING: Participants receive competition credit based on meeting source-approved pyramid-related threshold levels.
ADMIN_CONFIGURATION: Admin selects required pyramid level 1, 2, or 3.
QUALIFICATION_BEHAVIOR: A rep qualifies or earns configured competition credit when the source-defined pyramid level reached is greater than or equal to the selected required level.
THRESHOLD_BEHAVIOR: Higher levels qualify for lower required thresholds.
EXAMPLE: If required level is 2, then level 2 and level 3 qualify.
OWNERSHIP_BOUNDARY: Underlying pyramid level calculation remains owned by goals, pyramid, and computation source. ZPE-COMPETITION-001 owns only competition scoring usage of the source-defined level.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: PYRAMID_TIERED_CUMULATIVE_SCORING
MEANING: Participants receive competition credit from cumulative pyramid-related tier achievement.
ADMIN_CONFIGURATION: Admin may configure points for pyramid levels 1, 2, and 3.
CUMULATIVE_BEHAVIOR: A rep earns cumulative configured points for each source-defined level reached.
EXAMPLE: 50 points for level 1, additional 50 points for level 2, and additional 100 points for level 3.
LEVEL_3_BEHAVIOR: A level 3 result may receive level 1 plus level 2 plus level 3 configured points if admin configures cumulative scoring.
OWNERSHIP_BOUNDARY: Exact pyramid daily goal targets, eligible pyramid days, weighted workday interpretation, streaks, payout logic, and pyramid calculation implementation remain outside ZPE-COMPETITION-001.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: WEIGHTED_POINTS
MEANING: Multiple approved inputs contribute points with future-source-defined weights.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: COMPOSITE_SCORE
MEANING: Multiple approved metrics or derived values combine into a competition score under future-source-defined rules.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: GOAL_PROGRESS_SCORE
MEANING: Competition scoring references progress against approved official goals or approved goal-bearing values.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: RACE_TO_TARGET
MEANING: Participants compete toward reaching an approved target value first or within a source-defined period.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: CONSISTENCY_STREAK
MEANING: Participants receive competition credit for source-approved repeated period achievements.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

SCORING_MODEL_FAMILY:
MODEL_FAMILY_ID: IMPROVEMENT_SCORE
MEANING: Participants are compared against approved baseline performance or improvement criteria.
FORMULA_STATUS: FUTURE_SOURCE_REQUIRED

RULE_TYPE: REQUIREMENT
RULE_ID: SCORING_MODEL_FAMILIES_ARE_CATEGORIES_NOT_FORMULAS
APPLIES_TO:
- SCORING_MODEL_FAMILY_BOUNDARY
- COMPUTATION_HANDOFF
STATEMENT: Scoring model families name allowed categories for future scoring configuration but do not define exact formulas, weights, tie-breakers, configurable threshold values, baseline windows, smoothing behavior, implementation functions, storage schema, or UI controls.
RATIONALE: This source defines authority boundaries while leaving exact computation to future source.
ENFORCEMENT: Treat exact math as future-source-required unless a later ACTIVE source defines it.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_DOES_NOT_CREATE_HIDDEN_NEGATIVE_PENALTIES
APPLIES_TO:
- SCORING_MODEL_FAMILY_BOUNDARY
- COMPETITION_ENGINE_AUTHORITY
STATEMENT: Competition scoring must not introduce hidden penalties, hidden negative weights, hidden tie-breakers, or undisclosed participant-disadvantaging calculations.
RATIONALE: Competition scoring must remain inspectable and fair before implementation.
ENFORCEMENT: Future scoring source must make scoring inputs, weights, tie handling, protected states, and finalization behavior explicit.

---

SECTION_ID: COMPETITION_PERIOD_AND_FINALIZATION_LOCK_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPETITION_FINALIZATION_LOCK_BOUNDARY
- TIME_HANDOFF
- HALL_OF_FAME_RESULT_BOUNDARY

PERIOD_RULE:
Competition periods may be daily, weekly, monthly, or custom only where future competition setup source selects an approved period type and Time source defines the required period semantics.

PERIOD_RULE:
Time source controls daily, weekly, monthly, workday, holiday, non-working day, close-window, late-entry-window, reset-boundary, and agency operating time semantics.

PERIOD_RULE:
For weekly competitions, prior-week standings lock no later than Monday at 12:00 p.m. agency operating time unless future competition source defines a stricter earlier lock.

PERIOD_RULE:
After finalization lock, later Activity corrections, supersessions, late entries, source updates, or recalculations must not automatically change finalized competition standings, Hall of Fame records, or preserved podium results.

PERIOD_RULE:
Future source may define admin reopen, override, or refinalize behavior, but this contract does not authorize such implementation or workflow execution.

PERIOD_RULE:
Competition finalization must preserve enough source context to reconstruct participant pool, period, scoring model family, selected inputs, source values, scoring output, tie behavior, finalized ranking, finalization actor context, and finalization time.

RULE_TYPE: INVARIANT
RULE_ID: WEEKLY_COMPETITION_FINALIZATION_LOCK
APPLIES_TO:
- WEEKLY_COMPETITION
- FINALIZATION_LOCK
STATEMENT: Weekly competition standings for the prior week must lock no later than Monday at 12:00 p.m. agency operating time and must not automatically change after lock due to later operational activity edits unless future source-defined reopen/refinalize behavior applies.
RATIONALE: Competitions and Hall of Fame need stable historical recognition while Activity remains correctable.
ENFORCEMENT: Future implementation source must preserve the lock boundary and distinguish finalized results from mutable current operational truth.

RULE_TYPE: INVARIANT
RULE_ID: FINALIZED_COMPETITION_RESULTS_ARE_NOT_LIVE_ACTIVITY_TRUTH
APPLIES_TO:
- FINALIZATION_LOCK
- HALL_OF_FAME_RESULT_BOUNDARY
STATEMENT: Finalized competition results are preserved competition results, not live Activity truth, not report/export truth, not compensation truth, and not a replacement for corrected operational activity records.
RATIONALE: Finalized recognition and current operational truth serve different purposes.
ENFORCEMENT: Future displays must label or preserve finalization context instead of silently treating finalized results as live mutable activity state.

---

SECTION_ID: COMPETITION_STANDINGS_RANKING_TIE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RANKING_AND_TIE_BOUNDARY
- LEADERBOARD_BOUNDARY
- COMPETITION_ENGINE_AUTHORITY

STANDINGS_RULE:
Competition standings are provisional until finalization lock.

STANDINGS_RULE:
Competition standings may be current, provisional, stale, unavailable, not-computable, finalized, reopened, or refinalized only where future source defines exact state behavior.

STANDINGS_RULE:
Tie behavior must be explicit. When tie behavior is not defined, tied participants must remain visibly tied rather than being silently broken by hidden system order.

STANDINGS_RULE:
Future source may define shared rank, dense rank, competition rank, skip rank, head-to-head tie-breakers, earliest-achieved tie-breakers, or manual adjudication, but this contract does not define exact tie formulas.

STANDINGS_RULE:
Sorting by name, record order, storage order, timestamp order, or implementation artifact must not silently break ties.

STANDINGS_RULE:
Leaderboards must preserve protected states such as unavailable, stale, not-computable, unresolved, insufficient data, no eligible participants, and no finalized result where applicable.

RULE_TYPE: INVARIANT
RULE_ID: TIES_MUST_NOT_BE_SILENTLY_BROKEN
APPLIES_TO:
- RANKING_AND_TIE_BOUNDARY
- LEADERBOARD_BOUNDARY
STATEMENT: Competition standings must not silently break ties using hidden implementation order, storage order, record creation order, name sorting, or unapproved tie-breakers.
RATIONALE: Leaderboard fairness requires explicit tie behavior.
ENFORCEMENT: If no tie-breaker is approved, tied participants remain tied in the visible standings or result.

---

SECTION_ID: HOME_COMPETITION_PODIUM_PREVIEW_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_PODIUM_PREVIEW_BOUNDARY
- HOME_OPERATING_OVERVIEW_HANDOFF

HOME_PODIUM_RULE:
The Home competition podium preview may consume the primary active competition's current podium only where ZPE-BUILD-064 and authorization source allow the Home Operating Overview Mode surface to show it.

HOME_PODIUM_RULE:
The Home competition podium preview is shallow context only. It is not a full leaderboard, setup surface, standings audit, scoring explanation, report, export, compensation view, or implementation approval.

HOME_PODIUM_RULE:
The Home competition podium preview must not grant deeper all-rep detail access, Activity row visibility, Household Detail visibility, report/export visibility, competition management, setup authority, finalization authority, or audit authority.

HOME_PODIUM_RULE:
If no primary active competition exists, if no eligible standings exist, if standings are not-computable, or if visibility authorization is missing, Home must preserve a protected state rather than inventing podium content.

HOME_PODIUM_RULE:
The Home competition podium preview must not consume Agency Allstate Item Override output values by default.

RULE_TYPE: INVARIANT
RULE_ID: HOME_PODIUM_PREVIEW_IS_NOT_FULL_LEADERBOARD
APPLIES_TO:
- HOME_PODIUM_PREVIEW_BOUNDARY
- HOME_OPERATING_OVERVIEW_HANDOFF
STATEMENT: Home competition podium preview is a shallow contextual consumer of an authorized primary active competition podium and must not be treated as the full Leaderboard page, competition setup, all-rep data access, report/export, compensation, or implementation authority.
RATIONALE: B064 allows context while preserving surface and authority boundaries.
ENFORCEMENT: Future Home claims must route through B064, this competition source, and authorization source.

---

SECTION_ID: HALL_OF_FAME_RESULT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HALL_OF_FAME_RESULT_BOUNDARY
- FINALIZATION_LOCK

HALL_OF_FAME_RULE:
Hall of Fame results may display finalized competition outcomes after finalization lock and result preservation.

HALL_OF_FAME_RULE:
Hall of Fame may preserve historical winners, podium placements, score/result context, period, competition name, participant identity as of finalization, and finalization provenance where future source defines the exact display boundary.

HALL_OF_FAME_RULE:
Hall of Fame results must preserve historical competition recognition even when participant lifecycle status later changes, while avoiding active-rep reactivation or current visibility expansion.

HALL_OF_FAME_RULE:
Hall of Fame results must not mutate current activity truth, current standings, current goals, current output values, compensation, reports, exports, or CRM/Allstate state.

HALL_OF_FAME_RULE:
Hall of Fame implementation, page shell, filters, search, archive UI, export, public display, image/card rendering, and storage require future source and exact human approval.

RULE_TYPE: INVARIANT
RULE_ID: HALL_OF_FAME_USES_FINALIZED_RESULTS_ONLY
APPLIES_TO:
- HALL_OF_FAME_RESULT_BOUNDARY
- FINALIZATION_LOCK
STATEMENT: Hall of Fame must use finalized competition results only and must not display mutable provisional standings as preserved historical winners.
RATIONALE: Hall of Fame is historical recognition, not live leaderboard state.
ENFORCEMENT: Future Hall of Fame source must distinguish provisional standings from finalized preserved results.

---

SECTION_ID: COMPETITION_SETUP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPETITION_SETUP_BOUNDARY
- COMPETITION_ENGINE_AUTHORITY

SETUP_RULE:
Competition setup may include source-defined creation, edit, duplicate, pause, resume, start, end, archive, select-primary-active, finalization, reopen, and refinalization concepts only where future setup source authorizes them.

SETUP_RULE:
Competition setup may define competition name, description, participant pool, period, scoring model family, selected scoring inputs, protected state behavior, tie behavior, visibility, Home podium eligibility, Hall of Fame eligibility, lifecycle state, and audit/history requirements.

SETUP_RULE:
Competition setup must not be treated as Agency Setup page responsibility by default. B065 explicitly excludes competition setup.

SETUP_RULE:
Competition setup permission vocabulary belongs in authorization source. This contract may require permission concepts but does not implement roles, permissions, claims, ACLs, security rules, route guards, direct user grants, or schema.

SETUP_RULE:
Competition setup must not silently alter goals, goal profiles, role templates, custom roles, Activity truth, output authority, Agency Allstate Item Override values, reports, exports, compensation, or product implementation scope.

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_SETUP_DOES_NOT_OWN_COMPETITION_SETUP
APPLIES_TO:
- COMPETITION_SETUP_BOUNDARY
- AGENCY_SETUP_HANDOFF
STATEMENT: Competition setup is owned by competition source and future competition setup source, not by B065 Agency Setup by default.
RATIONALE: B065 explicitly excludes competition setup to prevent Agency Setup from becoming a generic admin input drawer.
ENFORCEMENT: Future competition setup claims must route through this competition source and any future competition setup/page-definition source.

---

SECTION_ID: COMPETITION_AUDIT_HISTORY_FUTURE_SOURCE_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPETITION_AUDIT_HISTORY_SOURCE_BOUNDARY
- FUTURE_SOURCE_REQUIREMENTS

FUTURE_SOURCE_NEED:
Competition setup changes require future source-defined audit/history behavior.

FUTURE_SOURCE_NEED:
Competition lifecycle changes, including start, pause, resume, end, archive, primary active selection, finalization, reopen, and refinalization, require future source-defined audit/history behavior.

FUTURE_SOURCE_NEED:
Competition scoring configuration changes require future source-defined affected-participant preview, high-impact confirmation, effective-period behavior, and audit/history behavior before implementation.

FUTURE_SOURCE_NEED:
Competition finalization, reopen, refinalization, and Hall of Fame preservation require future source-defined actor attribution, affected-result trace, reason capture, review boundaries, and protected state behavior.

FUTURE_SOURCE_NEED:
Competition visibility and permission-sensitive setup changes require future authorization, role/scope, audit/history, and implementation source before runtime behavior.

FUTURE_SOURCE_NEED:
Competition audit/history source may consume Activity audit/trace and Identity actor context but must not replace Activity audit authority, Identity actor authority, or Authorization authority.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_AUDIT_NEEDS_ARE_NOT_SCHEMA
APPLIES_TO:
- COMPETITION_AUDIT_HISTORY_SOURCE_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Audit/history needs named in this contract are blocker classification and future-source routing guidance only. They are not audit schema, audit UI, storage design, ledger implementation, report/export behavior, or execution approval.
RATIONALE: Audit requirements must be source-defined before technical design.
ENFORCEMENT: Future implementation must stop until exact audit/history source and human approval exist.

---

SECTION_ID: COMPETITION_AUTHORIZATION_PERMISSION_HANDOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORIZATION_HANDOFF
- PERMISSION_VOCABULARY_REQUIREMENTS
- COMPETITION_VISIBILITY_BOUNDARY

AUTHORIZATION_RULE:
Competition visibility and competition actions require authorization source. This contract defines competition behavior but does not grant permissions, implement authorization, define claims, define ACLs, define security rules, or define route guards.

AUTHORIZATION_RULE:
`VIEW_LEADERBOARD` remains a generic leaderboard visibility permission concept owned by authorization source.

AUTHORIZATION_RULE:
Competition-specific permission vocabulary expected by this contract includes `VIEW_COMPETITION_STANDINGS`, `VIEW_HALL_OF_FAME`, `VIEW_COMPETITION_SETUP`, `MANAGE_COMPETITION_SETUP`, `VIEW_COMPETITION_AUDIT`, and `MANAGE_COMPETITION_FINALIZATION`.

AUTHORIZATION_RULE:
Viewing competition standings may reveal rep-level competition results and selected scoring metric values only to the extent authorized by competition visibility source and authorization source. It must not grant broader Activity row detail, Household Detail, selected-rep management, reports, exports, compensation, or setup authority.

AUTHORIZATION_RULE:
Viewing Hall of Fame may reveal finalized historical competition recognition only to the extent authorized by competition visibility source and authorization source. It must not grant current all-rep detail access or active competition setup authority.

AUTHORIZATION_RULE:
Managing competition setup, finalization, reopen, refinalization, audit/history, or primary active competition selection requires future source-defined action authorization and must not be inferred from `VIEW_LEADERBOARD`.

AUTHORIZATION_RULE:
Default role inclusion, custom role inclusion, permission dependencies, permission scopes, locked role templates, direct user-level grant prohibition, and permission catalog update rules are owned by ZPE-AUTH-004.

RULE_TYPE: INVARIANT
RULE_ID: VIEW_LEADERBOARD_DOES_NOT_GRANT_MANAGE_COMPETITION
APPLIES_TO:
- AUTHORIZATION_HANDOFF
- COMPETITION_VISIBILITY_BOUNDARY
STATEMENT: Viewing a leaderboard, standings, podium, or Hall of Fame result must not grant competition setup, management, finalization, audit, export, report, Activity amendment, compensation, schema, security, or implementation authority.
RATIONALE: Visibility and action authority must remain separate.
ENFORCEMENT: Future permission handling must route through authorization source and preserve view/manage separation.

---

SECTION_ID: COMPETITION_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPETITION_NON_OWNERSHIP_RULES
- SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY

NON_OWNERSHIP_RULE:
This document does not define Activity metric identity, Activity business meaning, Activity entry workflow, Activity correction, Activity audit, or Activity trace behavior.

NON_OWNERSHIP_RULE:
This document does not define Time period-key semantics, agency workday semantics, holidays, non-working day classification, close windows, late-entry windows, reset boundaries, or operating time primitives.

NON_OWNERSHIP_RULE:
This document does not define goal target values, official goal setup, pyramid daily goal definitions, eligible pyramid days, weighted workday interpretation, private planning behavior, projection sandbox behavior, or what-if behavior.

NON_OWNERSHIP_RULE:
This document does not define formulas, exact scoring math, computation functions, derived metric formulas, aggregation algorithms, synchronization topology, refresh cadence, queue behavior, or implementation mechanics.

NON_OWNERSHIP_RULE:
This document does not define reports, exports, compensation, payroll, pay plans, commissions, agency true-up, Allstate systems, CRM behavior, external-public displays, or report/export audit.

NON_OWNERSHIP_RULE:
This document does not define schema, collections, APIs, backend services, frontend components, page shells, routes, navigation, modals, filters, saved views, security rules, route guards, claims, ACLs, tests, or generated inventory.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_SOURCE_DOES_NOT_APPROVE_RUNTIME_WORK
APPLIES_TO:
- SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: ZPE-COMPETITION-001 is not implementation planning approval and not implementation execution approval.
RATIONALE: Competition authority must be settled before technical execution.
ENFORCEMENT: Any future runtime work requires exact human approval and source support for the defined target scope.

---

SECTION_ID: COMPETITION_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPETITION_DRIFT_PREVENTION_RULES
- AI_RETRIEVAL_GUIDANCE

ANTI_DRIFT_RULE:
Do not infer competition behavior from Home podium UI, leaderboard wording, prior chat memory, generated inventory, implementation observations, or candidate page lists.

ANTI_DRIFT_RULE:
Do not infer scoring formulas from metric names, goal definitions, output display values, B064 Home podium context, B065 setup exclusion, or ZPE-OUTPUT-003 override behavior.

ANTI_DRIFT_RULE:
Do not infer participant eligibility from authorization role, manager/admin role, user-to-rep mapping, current UI visibility, selected rep state, or direct user permission assumptions.

ANTI_DRIFT_RULE:
Do not infer visibility authorization from participant eligibility, standings presence, Home podium preview, Hall of Fame presence, or route availability.

ANTI_DRIFT_RULE:
Do not infer competition finalization or Hall of Fame preservation from Activity source alone.

ANTI_DRIFT_RULE:
Do not allow Agency Allstate Item Override output authority to become competition scoring authority by default.

ANTI_DRIFT_RULE:
Do not treat B064 or B065 as implementation approval for leaderboard, Home podium, Hall of Fame, or competition setup behavior.

RULE_TYPE: REQUIREMENT
RULE_ID: COMPETITION_DRIFT_MUST_BE_NAMED_BEFORE_IMPLEMENTATION
APPLIES_TO:
- COMPETITION_ENGINE_AUTHORITY
- IMPLEMENTATION_CONTROL
STATEMENT: If competition behavior, leaderboard behavior, Home podium behavior, Hall of Fame behavior, participant eligibility, scoring input, scoring model family, finalization, authorization, setup, audit/history, output consumption, report/export, or compensation boundaries drift across source documents, the drift must be named and resolved before implementation approval.
RATIONALE: Competition behavior is high-risk for semantic collapse across adjacent domains.
ENFORCEMENT: Resolve through owning source clarification, amendment, supersession, or explicit bounded coexistence.

---

SECTION_ID: COMPETITION_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- COMPETITION_ACCEPTANCE_CHECK
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document exists as `ZPE-COMPETITION-001` under `10-domains/competition/`.
- The document is source-only and does not authorize implementation planning or execution.
- The document defines competition, leaderboard, standings, Home podium preview, Hall of Fame, scoring input, scoring model family, finalization lock, and competition audit/history vocabulary.
- The document defines default competition participants as individual active reps.
- The document states participant selection is not authorization scope and not `SELECTED_REPS`.
- The document preserves lifecycle ownership of active/inactive/archived/deactivated/test rep status.
- The document preserves Activity ownership of metric identity and metric business meaning.
- The document names approved candidate scoring input categories without defining exact scoring formulas.
- The document explicitly allows source-resolved `TOTAL_HOUSEHOLDS_SOLD` and `BUNDLED_HOUSEHOLDS` threshold scoring inputs while preserving Activity/computation/household/bundle ownership of metric identity, derivation, formula behavior, schema, and implementation.
- The document treats premium metrics as non-default competition scoring inputs requiring future source approval.
- The document states private planning/projection values do not feed competitions by default.
- The document states Agency Allstate Item Override output values do not feed competitions by default.
- The document names scoring model families without defining exact scoring formulas, weights, configurable threshold values, or implementation.
- The document defines `PYRAMID_LEVEL_THRESHOLD_SCORING` as greater-than-or-equal threshold behavior for selected pyramid levels 1, 2, or 3 while preserving goals/pyramid/computation ownership of underlying pyramid calculation.
- The document defines `PYRAMID_TIERED_CUMULATIVE_SCORING` as cumulative configured level points while preserving pyramid target, eligible-day, weighted-workday, streak, payout, and implementation ownership outside this contract.
- The document defines weekly competition finalization lock no later than Monday at 12:00 p.m. agency operating time.
- The document states finalized competition results and Hall of Fame records do not automatically change after later Activity edits.
- The document requires explicit tie behavior and prohibits silent hidden tie-breakers.
- The document defines Home podium preview as shallow context, not full leaderboard, setup, report/export, compensation, or implementation authority.
- The document defines Leaderboard as current/live active competition standings only and not finalized historical standings by default.
- The document defines Hall of Fame as finalized-result preservation, not live standings or Leaderboard behavior.
- The document distinguishes Leaderboard, Hall of Fame, Competition Audit, and Competition Setup authority.
- The document defines role-sensitive Competition surface family visibility as source vocabulary without implementing nav, routes, UI, role rendering, claims, ACLs, route guards, security rules, or permission checks.
- The document states B065 Agency Setup does not own competition setup.
- The document names competition setup and audit/history future-source needs without defining schema, UI, or implementation.
- The document routes competition visibility/action permission vocabulary through authorization source.
- The document does not authorize reports, exports, compensation, schema, app implementation, tests, generated inventory staging, approval, merge, auto-approval, or auto-merge.
- The document is routed through the competition domain index, repository source index, domain source index, behavior topic route, authority lane route, and dependency map.

VALIDATION_NOTE:
This document is valid when future AI sessions can define competition and leaderboard authority without turning adjacent Activity, Goals, Time, Computation, Output, Authorization, Home, Agency Setup, report/export, compensation, schema, or implementation source into competition authority by accident.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- COMPETITION_ENGINE_AUTHORITY
- COMPETITION_AND_LEADERBOARD_BOUNDARY
- SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_001_FINAL_RULE
APPLIES_TO:
- COMPETITION_ENGINE_AUTHORITY
- LEADERBOARD_BOUNDARY
- HOME_PODIUM_PREVIEW_BOUNDARY
- HALL_OF_FAME_RESULT_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: ZPE-COMPETITION-001 owns source-only competition, leaderboard, standings, Home competition podium preview, Hall of Fame, participant eligibility, scoring-input, scoring-model-family, ranking/tie, finalization-lock, setup, and audit/history boundaries; it consumes adjacent domain authority without replacing it and does not authorize schema, frontend, backend, auth/security, page shell, navigation, reports/exports, compensation, tests, generated inventory staging, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.
RATIONALE: Competition behavior needs a clear owning source before future product work, while preserving adjacent domain ownership and human review boundaries.
ENFORCEMENT: Future competition claims must route through this contract, the competition domain index, authorization source where permissions are involved, adjacent owning domain sources where consumed values are involved, and build/page-definition source before any implementation claim.
