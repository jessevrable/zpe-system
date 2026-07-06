DOC_ID: ZPE-BUILD-071
DOC_TITLE: Production Data Foundation and Calculation Readiness Contract
DOC_TYPE: BUILD_READINESS_CONTRACT
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-07-06
LAST_UPDATED: 2026-07-06
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE_SOURCE_CLASSIFICATION
- PRODUCTION_DATA_FAMILY_READINESS_CLASSIFICATION
- PRODUCTION_CALCULATION_READINESS_CLASSIFICATION
- APP_LOCAL_DURABLE_ACTIVITY_EVIDENCE_BOUNDARY
- PRODUCTION_PROVIDER_SCHEMA_AUTH_DECISION_HANDOFF
- SOURCE_ONLY_BLOCKER_CLASSIFICATION

OWNS:
- PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS_PURPOSE
- CURRENT_IMPLEMENTATION_EVIDENCE_BOUNDARY
- PRODUCTION_DATA_FAMILY_CLASSIFICATION
- PRODUCTION_CALCULATION_CLASSIFICATION
- FIRST_PRODUCTION_VERTICAL_SLICE_CANDIDATE
- SOURCE_BLOCKERS_BEFORE_PRODUCTION_IMPLEMENTATION
- NEXT_SOURCE_HANDOFF
- B071_SOURCE_ONLY_CONTAINMENT
- B071_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- APPLICATION_RUNTIME_BEHAVIOR
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- DATABASE_PROVIDER_SELECTION
- FIRESTORE_SCHEMA
- COLLECTION_DESIGN
- TABLE_DESIGN
- FIELD_DESIGN
- DTO_DESIGN
- API_DESIGN
- SERVER_ACTION_DESIGN
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- SECURITY_RULES
- ROUTE_GUARDS
- DEPLOYMENT_WORKFLOWS
- TEST_IMPLEMENTATION
- DATA_IMPORT_EXECUTION
- PACKAGE_OR_DEPENDENCY_CHANGES
- GENERATED_INVENTORY
- REPORTS
- EXPORTS
- COMPENSATION_INTEGRATIONS
- CRM_INTEGRATIONS
- ALLSTATE_INTEGRATIONS
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION_APPROVAL

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-GRAPH-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-038
- ZPE-BUILD-066
- ZPE-BUILD-067
- ZPE-BUILD-068
- ZPE-BUILD-069
- ZPE-BUILD-070
- ZPE-APP-001
- ZPE-APP-002
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-ACTIVITY-006
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-TIME-001
- ZPE-SYNC-001
- ZPE-COMP-001
- ZPE-COMP-002
- ZPE-OUTPUT-001
- ZPE-OUTPUT-002
- ZPE-OUTPUT-003
- ZPE-COMPETITION-001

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
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-067_OFFICIAL_RUNTIME_TRUTH_AND_PERSISTENCE_HANDOFF_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-068_MVP_RUNTIME_DATA_MODEL_AND_STORAGE_BOUNDARY_PLAN.md
- 20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-070_ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- PRODUCTION_DATA_FOUNDATION
- CALCULATION_READINESS
- AUGUST_MVP
- PRODUCTION_ACTIVITY_TRUTH
- ACTIVITY_PERSISTENCE
- OFFICIAL_RUNTIME_TRUTH
- PROVIDER_SCHEMA_AUTH_HANDOFF
- SOURCE_ONLY
- IMPLEMENTATION_BLOCKER_CLASSIFICATION
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE_SOURCE_CLASSIFICATION

STATEMENT:
ZPE-BUILD-071 classifies the production data foundation and calculation readiness state after the B070 durable local Activity slice and PR #213 implementation evidence.

DOCTRINE:
The B070 durable local Activity implementation is useful implementation evidence for Activity row shape, validation, app-local trace, protected storage failure behavior, and personal readback. It is not production persistence, shared operational truth, provider selection, schema design, API design, auth design, deployment approval, or downstream shared-output authorization.

DOCTRINE:
This document is source-only. It does not authorize runtime code, database provider selection, schema, collections, tables, fields, DTOs, APIs, server actions, auth/security implementation, route guards, deployment, executable tests, generated inventory updates, package/config/dependency changes, reports, exports, integrations, approval, merge, auto-approval, or auto-merge.

DOCTRINE:
Production implementation can begin only after a future exact human request identifies a defined target and current controlling source approves the provider, schema, auth/security, mutation, read, calculation, validation, and deployment boundaries needed for that target.

---

SECTION_ID: CURRENT_IMPLEMENTATION_EVIDENCE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_LOCAL_DURABLE_ACTIVITY_EVIDENCE_BOUNDARY
- PR_213_IMPLEMENTATION_EVIDENCE

EVIDENCE_SUMMARY:
The current app-local durable Activity implementation preserves browser-local official Activity rows behind the Activity repository/runtime storage boundary, validates current-rep self-entry Activity rows, records local trace/provenance, handles protected read/write failures, and feeds personal Home, Goals, and Rep Stats surfaces only.

EVIDENCE_LIMIT:
Local browser durability does not prove production persistence readiness.

EVIDENCE_LIMIT:
The local Activity repository does not select a production provider, production schema, collection or table design, production API, server action, authentication mechanism, security rule, route guard, deployment path, import path, report, export, compensation integration, CRM integration, or Allstate integration.

EVIDENCE_LIMIT:
Rows stored under app-local durable Activity boundaries must not feed Leaderboard, Competition standings, Operating Overview official metrics, reports, exports, compensation, CRM, Allstate integrations, or agency-wide shared truth unless future source explicitly authorizes that consumer and its calculation boundary.

EVIDENCE_LIMIT:
Implementation observations are non-controlling evidence. Active source documents remain controlling for production truth, authority, computation, output eligibility, and implementation approval.

---

SECTION_ID: PRODUCTION_DATA_FAMILY_CLASSIFICATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_DATA_FAMILY_READINESS_CLASSIFICATION
- MVP_RUNTIME_RECORD_FAMILY_CLASSIFICATION

DATA_FAMILY:
FAMILY_ID: USER_IDENTITY
LAUNCH_CRITICALITY: LAUNCH_CRITICAL
DATA_CLASS: OFFICIAL_TRUTH
FIRST_PRODUCTION_SLICE_ACCESS: READ_CAPABLE_AND_WRITE_CAPABLE_ONLY_IF_PROVIDER_SCHEMA_AUTH_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-IDENTITY-001; ZPE-AUTH-001; ZPE-AUTH-002; ZPE-AUTH-003; ZPE-AUTH-004
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production identity provider binding, account-to-user record representation, authenticated actor context, auth/session failure behavior, role assignment persistence, and route guard/security rule design remain unresolved.
MAY_FEED_SURFACES: Home, Activity, Rep Stats, Goals, Leaderboard, Competition, Operating Overview only as identity context after future auth/source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: REP_IDENTITY
LAUNCH_CRITICALITY: LAUNCH_CRITICAL
DATA_CLASS: OFFICIAL_TRUTH
FIRST_PRODUCTION_SLICE_ACCESS: READ_CAPABLE_AND_WRITE_CAPABLE_ONLY_IF_PROVIDER_SCHEMA_AUTH_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-IDENTITY-001; ZPE-LIFECYCLE-001; ZPE-LIFECYCLE-002
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production rep record representation, immutable rep identifier handling, test/non-test status handling, archived history preservation, and import/initialization route remain unresolved.
MAY_FEED_SURFACES: Home, Activity, Rep Stats, Goals, Leaderboard, Competition, Operating Overview after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: USER_TO_REP_MAPPING
LAUNCH_CRITICALITY: LAUNCH_CRITICAL
DATA_CLASS: OFFICIAL_TRUTH
FIRST_PRODUCTION_SLICE_ACCESS: READ_CAPABLE_AND_WRITE_CAPABLE_ONLY_IF_PROVIDER_SCHEMA_AUTH_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-IDENTITY-001; ZPE-AUTH-002; ZPE-AUTH-003; ZPE-AUTH-004
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production mapping persistence, ambiguity handling, mapping history, actor-versus-owner resolution, active primary mapping enforcement, and failure states remain unresolved.
MAY_FEED_SURFACES: Activity self-entry, Home current-rep context, Rep Stats, Goals after future source approval.
MUST_NOT_FEED_SURFACES: Leaderboard, Competition, Operating Overview, reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: REP_LIFECYCLE_STATUS
LAUNCH_CRITICALITY: LAUNCH_CRITICAL
DATA_CLASS: OFFICIAL_TRUTH
FIRST_PRODUCTION_SLICE_ACCESS: READ_CAPABLE_AND_WRITE_CAPABLE_ONLY_IF_PROVIDER_SCHEMA_AUTH_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-LIFECYCLE-001; ZPE-LIFECYCLE-002
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production lifecycle state storage, status transition workflow, historical preservation, active/test filtering, and import/initialization handling remain unresolved.
MAY_FEED_SURFACES: Home, Activity, Rep Stats, Goals, Leaderboard, Competition, Operating Overview after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: TEAM_MANAGER_SCOPE
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_TEAM_AND_MANAGER_SURFACES
DATA_CLASS: OFFICIAL_TRUTH
FIRST_PRODUCTION_SLICE_ACCESS: READ_ONLY_FOR_ACTIVITY_SELF_ENTRY_SLICE_UNLESS_FUTURE_SOURCE_APPROVES_WRITES
CURRENT_OWNING_SOURCE: ZPE-AUTH-003; ZPE-AUTH-004; ZPE-LIFECYCLE-002
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production team membership representation, manager scope assignment, history, authorization dependency, and no-assigned-team protected states remain unresolved.
MAY_FEED_SURFACES: Manager Home, Operating Overview, Leaderboard eligibility only after future source approval.
MUST_NOT_FEED_SURFACES: Activity self-entry authority, reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: ROLE_CAPABILITY_SETUP
LAUNCH_CRITICALITY: LAUNCH_CRITICAL
DATA_CLASS: SETUP_CONFIG_WITH_AUTHORITY_DEPENDENCY
FIRST_PRODUCTION_SLICE_ACCESS: READ_ONLY_FOR_FIRST_ACTIVITY_TRUTH_SLICE_UNLESS_AUTH_SOURCE_APPROVES_WRITES
CURRENT_OWNING_SOURCE: ZPE-AUTH-001; ZPE-AUTH-002; ZPE-AUTH-003; ZPE-AUTH-004
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production role storage, permission catalog persistence, default role binding, custom role persistence, actor/action/target/context enforcement, and security rule mapping remain unresolved.
MAY_FEED_SURFACES: Home mode, Activity action eligibility, Goals setup, Agency Setup, Operating Overview after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: OFFICIAL_ACTIVITY_ROWS
LAUNCH_CRITICALITY: LAUNCH_CRITICAL
DATA_CLASS: OFFICIAL_TRUTH_INPUT
FIRST_PRODUCTION_SLICE_ACCESS: WRITE_CAPABLE_CANDIDATE_FOR_CURRENT_REP_SELF_ENTRY_ONLY_AFTER_PROVIDER_SCHEMA_AUTH_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-ACTIVITY-001; ZPE-ACTIVITY-002; ZPE-ACTIVITY-003; ZPE-ACTIVITY-004; ZPE-ACTIVITY-006; ZPE-BUILD-069; ZPE-BUILD-070
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production provider selection, schema/record representation, write API/server action, auth/security enforcement, trace persistence, mutation workflow, failure behavior, migration/import, and validation test strategy remain unresolved.
MAY_FEED_SURFACES: Activity, personal Home, personal Goals, personal Rep Stats only after future source approves production Activity truth read boundaries.
MUST_NOT_FEED_SURFACES: Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: ACTIVITY_TRACE_PROVENANCE
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_ACTIVITY_TRUST
DATA_CLASS: TRACE_AND_PROVENANCE
FIRST_PRODUCTION_SLICE_ACCESS: WRITE_CAPABLE_WITH_ACTIVITY_ROWS_ONLY_AFTER_PROVIDER_SCHEMA_AUTH_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-ACTIVITY-005; ZPE-ACTIVITY-003; ZPE-ACTIVITY-004; ZPE-BUILD-069; ZPE-BUILD-070
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production trace representation, reconstructability requirements, retention, actor/target context, failure behavior, and correction lineage remain unresolved.
MAY_FEED_SURFACES: Activity audit display and protected diagnostics after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: OFFICIAL_GOALS
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_GOALS_AND_GOAL_PROGRESS
DATA_CLASS: OFFICIAL_TRUTH_INPUT
FIRST_PRODUCTION_SLICE_ACCESS: READ_ONLY_FOR_ACTIVITY_TRUTH_SLICE_UNLESS_GOAL_MUTATION_SOURCE_APPROVES_WRITES
CURRENT_OWNING_SOURCE: ZPE-GOALS-001; ZPE-TRUTH-001; ZPE-AUTH-002
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production goal representation, goal mutation authority, assignment workflow, history, effective-period handling, and setup authorization remain unresolved.
MAY_FEED_SURFACES: Goals, Home, Rep Stats after future source approval.
MUST_NOT_FEED_SURFACES: Leaderboard, Competition, reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: PRIVATE_PLANNING_TARGETS
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_REP_PLANNING_EXPERIENCE
DATA_CLASS: PRIVATE_STATE
FIRST_PRODUCTION_SLICE_ACCESS: DEFERRED_WRITE_CAPABLE_UNLESS_PRIVATE_PLANNING_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-GOALS-002; ZPE-BUILD-067; ZPE-BUILD-068
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production private persistence, privacy/visibility boundary, reset behavior, carry-forward behavior, and shared-consumer exclusion remain unresolved.
MAY_FEED_SURFACES: Personal Home, personal Goals, personal Rep Stats after future source approval.
MUST_NOT_FEED_SURFACES: Leaderboard, Competition, Operating Overview, reports, exports, compensation, CRM, Allstate integrations by default.

DATA_FAMILY:
FAMILY_ID: PERSONAL_DERIVED_VALUES
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_HOME_GOALS_REP_STATS
DATA_CLASS: COMPUTED_OUTPUT
FIRST_PRODUCTION_SLICE_ACCESS: COMPUTE_ON_READ_CANDIDATE_AFTER_UPSTREAM_TRUTH_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002; ZPE-BUILD-068; ZPE-BUILD-070
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production upstream official row availability, canonical formula authority, protected-state/freshness representation, read-model decision, cache/materialization policy, and validation test strategy remain unresolved.
MAY_FEED_SURFACES: Personal Home, Goals, Rep Stats after future source approval.
MUST_NOT_FEED_SURFACES: Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: SHARED_DERIVED_VALUES
LAUNCH_CRITICALITY: DEFERRED_FOR_FIRST_PRODUCTION_ACTIVITY_TRUTH_SLICE
DATA_CLASS: COMPUTED_SHARED_OUTPUT
FIRST_PRODUCTION_SLICE_ACCESS: DEFERRED
CURRENT_OWNING_SOURCE: ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-001; ZPE-OUTPUT-002; ZPE-COMPETITION-001
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Shared-output eligibility, canonical calculation, freshness, materialization/caching, protected states, authorization, and downstream consumption remain unresolved.
MAY_FEED_SURFACES: Leaderboard, Competition, Operating Overview only after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: LEADERBOARD_COMPETITION_SETUP
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_REQUIRED_MVP_SURFACE_BUT_DEFERRED_FOR_FIRST_ACTIVITY_TRUTH_SLICE
DATA_CLASS: SETUP_CONFIG
FIRST_PRODUCTION_SLICE_ACCESS: DEFERRED
CURRENT_OWNING_SOURCE: ZPE-COMPETITION-001; ZPE-AUTH-002; ZPE-AUTH-004
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Competition setup persistence, participant eligibility, scoring input source, scoring formula authority, schedule/period binding, and management permissions remain unresolved.
MAY_FEED_SURFACES: Leaderboard, Competition after future source approval.
MUST_NOT_FEED_SURFACES: Activity, personal Goals, reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: LEADERBOARD_COMPETITION_STANDINGS
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_REQUIRED_MVP_SURFACE_BUT_DEFERRED_FOR_FIRST_ACTIVITY_TRUTH_SLICE
DATA_CLASS: COMPUTED_SHARED_OUTPUT
FIRST_PRODUCTION_SLICE_ACCESS: DEFERRED
CURRENT_OWNING_SOURCE: ZPE-COMPETITION-001; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Official scoring input, scoring model, rank/tie logic, materialization/read-model decision, freshness/protected states, and authorization remain unresolved.
MAY_FEED_SURFACES: Leaderboard, Competition after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: AGENCY_SETUP_CONFIGURATION
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_AGENCY_SETUP_AND_OPERATING_OVERVIEW
DATA_CLASS: SETUP_CONFIG
FIRST_PRODUCTION_SLICE_ACCESS: READ_ONLY_OR_DEFERRED_FOR_ACTIVITY_TRUTH_SLICE
CURRENT_OWNING_SOURCE: ZPE-BUILD-065; ZPE-AUTH-004; ZPE-GOALS-001; ZPE-OUTPUT-003
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production setup record representation, setup mutation authority, audit/history, role dependency, goal template assignment, and validation remain unresolved.
MAY_FEED_SURFACES: Agency Setup, Home, Goals, Operating Overview after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: AGENCY_ALLSTATE_ITEM_OVERRIDE_VALUES
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_AGENCY_PROGRESS_DISPLAY_WHEN_USED
DATA_CLASS: SETUP_CONFIG_AND_DISPLAY_OUTPUT_OVERRIDE
FIRST_PRODUCTION_SLICE_ACCESS: DEFERRED
CURRENT_OWNING_SOURCE: ZPE-OUTPUT-003; ZPE-BUILD-065; ZPE-AUTH-004
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production override persistence, admin mutation authority, current-period binding, provenance/audit/history, and downstream exclusion enforcement remain unresolved.
MAY_FEED_SURFACES: Agency-level Home/Operating Overview display after future source approval.
MUST_NOT_FEED_SURFACES: Activity rows, Rep Stats, Leaderboard, Competition, reports, exports, compensation, CRM, Allstate integrations by default.

DATA_FAMILY:
FAMILY_ID: PROTECTED_STATE_FRESHNESS_METADATA
LAUNCH_CRITICALITY: LAUNCH_CRITICAL
DATA_CLASS: PROTECTED_STATE_AND_FRESHNESS_METADATA
FIRST_PRODUCTION_SLICE_ACCESS: WRITE_CAPABLE_ONLY_AS_PART_OF_APPROVED_PRODUCTION_BOUNDARY
CURRENT_OWNING_SOURCE: ZPE-TRUTH-001; ZPE-TRUTH-002; ZPE-SYNC-001; ZPE-BUILD-067; ZPE-BUILD-068
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production protected-state representation, freshness/invalidation semantics per consumer, propagation boundaries, stale versus invalid classification, and user-facing display policy remain unresolved.
MAY_FEED_SURFACES: All MVP surfaces after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

DATA_FAMILY:
FAMILY_ID: DATA_IMPORT_INITIALIZATION_SEED_STATE
LAUNCH_CRITICALITY: LAUNCH_CRITICAL_FOR_PRODUCTION_BOOTSTRAP
DATA_CLASS: SEED_REFERENCE_AND_INITIALIZATION_STATE
FIRST_PRODUCTION_SLICE_ACCESS: DEFERRED_UNTIL_IMPORT_SOURCE_APPROVES
CURRENT_OWNING_SOURCE: ZPE-BUILD-066; ZPE-BUILD-067; ZPE-BUILD-068; ZPE-BUILD-038
SOURCE_SUFFICIENT_FOR_IMPLEMENTATION_PLANNING: NO
BLOCKERS: Production seed source, import authority, fixture-to-production separation, idempotency, rollback, audit, environment separation, and human approval remain unresolved.
MAY_FEED_SURFACES: All MVP surfaces only after future source approval.
MUST_NOT_FEED_SURFACES: Reports, exports, compensation, CRM, Allstate integrations before future source approval.

---

SECTION_ID: PRODUCTION_CALCULATION_CLASSIFICATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_CALCULATION_READINESS_CLASSIFICATION
- COMPUTED_OUTPUT_BOUNDARY

CALCULATION_AREA:
CALCULATION_ID: MONTHLY_SAI_TOTAL
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Local personal calculations can sum app-local Activity rows for Sold Allstate Items.
OWNING_COMPUTATION_SOURCE: ZPE-ACTIVITY-002; ZPE-ACTIVITY-006; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: COMPUTE_ON_READ_CANDIDATE
SURFACE_SCOPE: Personal Home, Goals, Rep Stats only after future source approval.
BLOCKERS: Production official Activity rows, canonical metric identity binding, formula authority, protected-state/freshness metadata, and validation tests remain unresolved.

CALCULATION_AREA:
CALCULATION_ID: DAY_WEEK_MONTH_ROLLUPS
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Local personal rollups can summarize app-local Activity rows by day, week, and month.
OWNING_COMPUTATION_SOURCE: ZPE-TIME-001; ZPE-ACTIVITY-002; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: COMPUTE_ON_READ_CANDIDATE
SURFACE_SCOPE: Personal Rep Stats, Home, Activity summaries only after future source approval.
BLOCKERS: Production period/workday binding, official row availability, timezone/date handling, freshness state, and canonical rollup rules remain unresolved.

CALCULATION_AREA:
CALCULATION_ID: OFFICIAL_GOAL_PROGRESS
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Local personal progress can compare Activity SAI totals with goal values.
OWNING_COMPUTATION_SOURCE: ZPE-GOALS-001; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: COMPUTE_ON_READ_CANDIDATE
SURFACE_SCOPE: Goals, Home, Rep Stats only after future source approval.
BLOCKERS: Production official goals, effective-period handling, unresolved-goal protected states, and canonical formula authority remain unresolved.

CALCULATION_AREA:
CALCULATION_ID: PRIVATE_PLANNING_TARGET_PROGRESS
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Local personal planning values can drive private what-it-takes style displays.
OWNING_COMPUTATION_SOURCE: ZPE-GOALS-002; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: COMPUTE_ON_READ_CANDIDATE
SURFACE_SCOPE: Personal Home, Goals, Rep Stats only after future source approval.
BLOCKERS: Production private target persistence, privacy/visibility boundary, carry-forward/reset semantics, and shared-output exclusion remain unresolved.

CALCULATION_AREA:
CALCULATION_ID: PACE_GAP_NEEDED_PER_WORKDAY
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Local personal logic can compute pace, gap, surplus, remaining workdays, and needed per remaining workday.
OWNING_COMPUTATION_SOURCE: ZPE-TIME-001; ZPE-GOALS-001; ZPE-GOALS-002; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: COMPUTE_ON_READ_CANDIDATE
SURFACE_SCOPE: Personal Home, Goals, Rep Stats only after future source approval.
BLOCKERS: Production calendar/workday source, official/private target source, canonical formula authority, zero/blank/unresolved semantics, and protected-state display remain unresolved.

CALCULATION_AREA:
CALCULATION_ID: PROJECTED_FINISH
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Local personal projected finish values can be derived from current pace.
OWNING_COMPUTATION_SOURCE: ZPE-TIME-001; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: COMPUTE_ON_READ_CANDIDATE
SURFACE_SCOPE: Personal Home, Goals, Rep Stats only after future source approval.
BLOCKERS: Projection formula authority, partial-period handling, non-working day semantics, unresolved target semantics, freshness, and validation remain unresolved.

CALCULATION_AREA:
CALCULATION_ID: DAILY_ACTIVITY_GOAL_HIT
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Local personal goal-hit indicators can be derived from daily Activity and target thresholds where available.
OWNING_COMPUTATION_SOURCE: ZPE-ACTIVITY-001; ZPE-GOALS-001; ZPE-GOALS-002; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: COMPUTE_ON_READ_CANDIDATE
SURFACE_SCOPE: Personal Activity, Home, Rep Stats only after future source approval.
BLOCKERS: Daily threshold source, target source, formula semantics, unresolved/blank handling, and official/private distinction remain unresolved.

CALCULATION_AREA:
CALCULATION_ID: LEADERBOARD_SCORE_RANK
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Current Leaderboard is synthetic and not fed by app-local Activity rows.
OWNING_COMPUTATION_SOURCE: ZPE-COMPETITION-001; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: DEFERRED
SURFACE_SCOPE: Leaderboard and Competition only after future source approval.
BLOCKERS: Competition setup, participant eligibility, official scoring inputs, scoring formula, tie rules, rank materialization, freshness/protected states, and authorization remain unresolved.

CALCULATION_AREA:
CALCULATION_ID: OPERATING_OVERVIEW_AGGREGATE_METRICS
CURRENT_LOCAL_IMPLEMENTATION_EVIDENCE: Current local personal Activity rows do not authorize agency/team Operating Overview official aggregates.
OWNING_COMPUTATION_SOURCE: ZPE-BUILD-064; ZPE-AUTH-003; ZPE-AUTH-004; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002; ZPE-OUTPUT-003
PRODUCTION_COMPUTATION_AUTHORIZED: NO
PRODUCTION_MODE: DEFERRED
SURFACE_SCOPE: Operating Overview only after future source approval.
BLOCKERS: Team/manager scope, agency setup, official input availability, agency override semantics, aggregate formula authority, materialization/freshness, and authorization remain unresolved.

---

SECTION_ID: FIRST_PRODUCTION_VERTICAL_SLICE_CANDIDATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE_SOURCE_CLASSIFICATION

CANDIDATE_TARGET:
TARGET_ID: AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
TARGET_STATE: CANDIDATE_TARGET_SOURCE_ONLY
TARGET_SUMMARY: The recommended first production vertical-slice candidate is an official production Activity-row truth slice for current-rep self-entry, with production save/readback, validation, actor/owner/mapping context, trace/provenance sufficient for product trust, and personal Home, Goals, and Rep Stats read consumption only after future source approves the production provider, schema, auth/security, mutation, calculation, and validation boundaries.

ALLOWED_CANDIDATE_SCOPE_AFTER_FUTURE_SOURCE_APPROVAL:
- Production official Activity row persistence for current-rep self-entry.
- Production Activity row readback for the same actor/owner context.
- Activity validation equivalent in meaning to current Activity source.
- Actor, owner, action, mapping, lifecycle, period, metric, and trace context needed for trustworthy product behavior.
- Personal Home, Goals, and Rep Stats read consumption from official production Activity rows only if future source authorizes the read and calculation boundaries.
- Protected state behavior for unavailable, unauthorized, invalid, stale, ambiguous, or write-failed production Activity data.

BLOCKED_CANDIDATE_SCOPE:
- Broader actor-target entry, manager/admin amendment, or bulk entry unless future authorization and Activity source approve it.
- Leaderboard or Competition consumption of production Activity rows.
- Operating Overview official aggregate consumption of production Activity rows.
- Reports, exports, compensation, CRM, or Allstate integrations.
- Provider selection, schema, collections, tables, fields, DTOs, APIs, server actions, auth/security, route guards, deployment, tests, generated inventory, package/config/dependency changes, approval, merge, auto-approval, or auto-merge inside this B071 source PR.

DOCTRINE:
`AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE` is a candidate target, not an implementation task. It must not be executed until future source closes the provider/schema/auth/security/write/read/calculation blockers and the human explicitly approves implementation execution for that exact scope.

---

SECTION_ID: SOURCE_BLOCKERS_BEFORE_PRODUCTION_IMPLEMENTATION
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_ONLY_BLOCKER_CLASSIFICATION
- PRODUCTION_PROVIDER_SCHEMA_AUTH_DECISION_HANDOFF

BLOCKER:
BLOCKER_ID: PRODUCTION_PROVIDER_SELECTION_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: No production data provider, persistence technology, environment, or external storage service is selected by B071.

BLOCKER:
BLOCKER_ID: PRODUCTION_SCHEMA_REPRESENTATION_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: No production collection, table, document, field, index, DTO, or migration representation is authorized by B071.

BLOCKER:
BLOCKER_ID: PRODUCTION_API_WRITE_BOUNDARY_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: No backend API, server action, write endpoint, request shape, response shape, error shape, or idempotency boundary is authorized by B071.

BLOCKER:
BLOCKER_ID: PRODUCTION_AUTH_SECURITY_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: Authentication, authorization enforcement, security rules, route guards, claims/ACL mapping, and actor/action/target/context checks remain unresolved for production implementation.

BLOCKER:
BLOCKER_ID: PRODUCTION_IDENTITY_MAPPING_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: Production user identity, rep identity, user-to-rep mapping, role assignment, lifecycle filtering, ambiguity handling, and history preservation remain unresolved.

BLOCKER:
BLOCKER_ID: ACTIVITY_PRODUCTION_MUTATION_WORKFLOW_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: Production Activity row mutation workflow, correction/supersession, protected failures, recent self-edit enforcement, amendment authority, and trace reconstruction remain unresolved.

BLOCKER:
BLOCKER_ID: PRODUCTION_CALCULATION_READ_MODEL_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: Production compute-on-read, materialized read model, cache, freshness, invalidation, and canonical formula test boundaries remain unresolved for derived values.

BLOCKER:
BLOCKER_ID: DOWNSTREAM_SHARED_CONSUMER_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, CRM, and Allstate integrations remain blocked from consuming production Activity rows until future source authorizes each consumer.

BLOCKER:
BLOCKER_ID: PRODUCTION_IMPORT_DEPLOYMENT_TEST_OPS_UNRESOLVED
BLOCKER_TYPE: SOURCE_BLOCKER
STATEMENT: Production data import, initialization, deployment, environment, executable test, observability, backup, rollback, and operations boundaries remain unresolved.

---

SECTION_ID: NEXT_SOURCE_HANDOFF
SECTION_TYPE: HANDOFF
SECTION_SCOPE:
- PRODUCTION_PROVIDER_SCHEMA_AUTH_DECISION_HANDOFF

NEXT_SOURCE_TARGET:
TARGET_ID: AUGUST_MVP_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION
TARGET_STATE: RECOMMENDED_NEXT_SOURCE_ONLY_HANDOFF
HANDOFF_PURPOSE: Define the provider, schema representation, auth/security boundary, write/read path class, protected state behavior, validation strategy, and no-downstream-expansion constraints required before `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE` can become an implementation-planning or implementation-execution candidate.

REQUIRED_DECISION_AREAS:
- Production provider selection or explicit provider non-selection.
- Production Activity row record representation.
- Production Activity trace/provenance representation.
- User identity, rep identity, user-to-rep mapping, lifecycle, role, and capability records required for current-rep self-entry.
- API/server-action/write boundary class and failure behavior.
- Auth/security enforcement model and route guard/security rule expectations.
- Personal Home, Goals, and Rep Stats read and calculation boundary.
- Protected-state/freshness metadata boundary.
- Test, import, deployment, and generated-artifact containment.
- Explicit non-authorization for Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, CRM, and Allstate integrations.

HANDOFF_LIMIT:
This handoff is source-only. It does not approve implementation planning or implementation execution by itself.

---

SECTION_ID: B071_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_BLOCKER_CLASSIFICATION
- HUMAN_REVIEW_REQUIRED

CURRENT_PR_ALLOWED_FILES:
- 20-build-readiness/ZPE-BUILD-071_PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

CURRENT_PR_BLOCKED_FILES:
- app/**
- app/src/**
- app/package.json
- app/pnpm-lock.yaml
- app/tsconfig.tsbuildinfo
- .github/workflows/**
- tools/**
- 80-generated-inventory/**
- Generated artifacts
- Runtime implementation files

DOCTRINE:
Workflow success, validation success, branch creation, commit creation, push success, and draft PR creation are evidence only. They do not approve doctrine, source promotion, implementation planning, implementation execution, or merge.

---

SECTION_ID: B071_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- B071_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B071 is created as a source-only build-readiness contract.
- B071 classifies local durable Activity persistence evidence without treating it as production persistence.
- B071 classifies production data families by criticality, data class, first-slice access, owning source, planning sufficiency, blockers, and downstream consumers.
- B071 classifies calculation areas by local evidence, owning computation source, production authorization, compute/materialization posture, surface scope, and blockers.
- B071 identifies `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE` as a candidate target only.
- B071 recommends `AUGUST_MVP_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION` as the next source-only handoff.
- B071 blocks provider selection, schema, API/server action, auth/security, route guards, deployment, tests, generated inventory, package/dependency changes, runtime implementation, shared downstream consumption, approval, merge, auto-approval, and auto-merge.
- B071 is routed through ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- Changed files are read back after editing.
- Human review remains required.
