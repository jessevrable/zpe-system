DOC_ID: ZPE-BUILD-070
DOC_TITLE: Activity Durable Persistence Vertical Slice Contract
DOC_TYPE: BUILD_READINESS_CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-07-06
LAST_UPDATED: 2026-07-06
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT
- AUGUST_MVP_ACTIVITY_DURABLE_PERSISTENCE_SLICE_TARGET
- DEV_LOCAL_ACTIVITY_DURABLE_STORAGE_BOUNDARY
- ACTIVITY_ONLY_DURABLE_READ_WRITE_BOUNDARY
- ACTIVITY_SESSION_TO_DURABLE_LOCAL_SEPARATION
- ACTIVITY_DURABLE_ROW_MINIMUM_SHAPE
- ACTIVITY_DURABLE_FAILURE_BEHAVIOR
- SOURCE_ONLY_NON_RUNTIME_BOUNDARY

OWNS:
- ACTIVITY_DURABLE_PERSISTENCE_PURPOSE
- RELATIONSHIP_TO_B067_B068_B069_AND_RUNTIME_CONTEXT
- ACTIVITY_DURABLE_TARGET_STATE
- DEV_LOCAL_DURABLE_STORAGE_AUTHORIZATION_BOUNDARY
- FIRST_DURABLE_VERTICAL_SLICE_SCOPE
- DURABLE_ACTIVITY_ROW_MINIMUM_SHAPE
- OFFICIALITY_AND_VISIBILITY_BOUNDARY
- SESSION_TO_DURABLE_LOCAL_MIGRATION_BOUNDARY
- DURABLE_ACTIVITY_FAILURE_BEHAVIOR
- FUTURE_ARTIFACT_ROUTING
- BLOCKED_AND_DEFERRED_SCOPE
- CURRENT_RUN_CONTAINMENT
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACTIVITY_DURABLE_PERSISTENCE_ACCEPTANCE_CHECK
- ACTIVITY_DURABLE_PERSISTENCE_FINAL_RULE

DOES_NOT_OWN:
- ACTIVITY_DOMAIN_SOURCE_INDEX
- ACTIVITY_ENTRY_WORKFLOW_DOCTRINE
- ACTIVITY_METRIC_MEANING
- ACTIVITY_STATE_SOURCE_DOCTRINE
- ACTIVITY_CORRECTION_WORKFLOW_DOCTRINE
- ACTIVITY_AUDIT_AND_TRACE_DOMAIN_DOCTRINE
- ACTIVITY_BUSINESS_METRIC_CATALOG
- APPLICATION_RUNTIME_BEHAVIOR_IN_THIS_SOURCE_PR
- FRONTEND_IMPLEMENTATION_IN_THIS_SOURCE_PR
- BACKEND_IMPLEMENTATION
- PRODUCTION_PERSISTENCE_PROVIDER_SELECTION
- EXTERNAL_DATABASE_PROVIDER_SELECTION
- FIRESTORE_PROVIDER_SELECTION
- SUPABASE_PROVIDER_SELECTION
- POSTGRES_PROVIDER_SELECTION
- SQLITE_PROVIDER_SELECTION
- DATABASE_SCHEMA
- FIRESTORE_SCHEMA
- COLLECTION_DESIGN
- TABLE_DESIGN
- FIELD_SCHEMA
- DTO_SCHEMA
- API_ROUTES
- SERVER_ACTIONS
- AUTH_CLAIMS
- ACL_IMPLEMENTATION
- SECURITY_RULES
- ROUTE_GUARDS
- DEPLOYMENT_WORKFLOWS
- PACKAGE_OR_LOCKFILE_CHANGES
- NEW_RUNTIME_DEPENDENCIES
- GENERATED_INVENTORY
- TEST_INFRASTRUCTURE_IN_THIS_SOURCE_PR
- LEADERBOARD_ACTIVITY_CONSUMPTION
- COMPETITION_ACTIVITY_CONSUMPTION
- OPERATING_OVERVIEW_OFFICIAL_ACTIVITY_CONSUMPTION
- REPORTS
- EXPORTS
- COMPENSATION
- PAY_PLAN
- CRM_INTEGRATIONS
- ALLSTATE_INTEGRATIONS
- DATA_IMPORT_OR_MIGRATION_PIPELINES
- GOALS_OR_PRIVATE_PLANNING_PERSISTENCE
- MANAGER_OR_ADMIN_ALL_REP_ACTIVITY_PERSISTENCE
- APPROVAL
- MERGE
- AUTO_APPROVAL
- AUTO_MERGE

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
- ZPE-GRAPH-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-038
- ZPE-BUILD-061
- ZPE-BUILD-062
- ZPE-BUILD-066
- ZPE-BUILD-067
- ZPE-BUILD-068
- ZPE-BUILD-069
- ZPE-APP-001
- ZPE-APP-002
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-ACTIVITY-000
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-ACTIVITY-006
- ZPE-AUTH-000
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-IDENTITY-000
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-000
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-TIME-000
- ZPE-TIME-001
- ZPE-COMP-000
- ZPE-COMP-001
- ZPE-COMP-002
- ZPE-OUTPUT-000
- ZPE-OUTPUT-001
- ZPE-OUTPUT-002
- ZPE-OUTPUT-003
- ZPE-COMPETITION-000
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
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-061_ACTIVITY_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-067_OFFICIAL_RUNTIME_TRUTH_AND_PERSISTENCE_HANDOFF_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-068_MVP_RUNTIME_DATA_MODEL_AND_STORAGE_BOUNDARY_PLAN.md
- 20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-000_IDENTITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-000_TIME_DOMAIN_SOURCE_INDEX.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
- app/src/august-mvp-shell/runtime/README.md
- app/src/august-mvp-shell/runtime/storage-boundary.ts
- app/src/august-mvp-shell/runtime/record-families.ts
- app/src/august-mvp-shell/runtime/storage-adapters.ts
- app/src/august-mvp-shell/runtime/source-state.ts
- app/src/august-mvp-shell/activity/activity-repository.tsx
- app/src/august-mvp-shell/activity/activity-session-state.tsx
- app/src/august-mvp-shell/activity/types.ts
- app/src/august-mvp-shell/activity/validation.ts

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- IMPLEMENTATION_GATE
- AUGUST_MVP
- ACTIVITY_DURABLE_PERSISTENCE
- ACTIVITY_ONLY
- DEV_LOCAL_PERSISTENCE
- APP_LOCAL_STORAGE_BOUNDARY
- PRODUCTION_PROVIDER_BLOCKED
- SOURCE_ONLY
- HUMAN_REVIEW_REQUIRED
- DRIFT_CONTROL

---

SECTION_ID: ACTIVITY_DURABLE_PERSISTENCE_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT
- AUGUST_MVP_ACTIVITY_DURABLE_PERSISTENCE_SLICE_TARGET

PURPOSE:
ZPE-BUILD-070 defines the next narrow source contract for a future human-invoked durable Activity persistence vertical slice.

DOCTRINE:
This document authorizes future implementation consideration only for `AUGUST_MVP_ACTIVITY_DURABLE_PERSISTENCE_SLICE`.

DOCTRINE:
This source PR does not implement runtime behavior.

DOCTRINE:
Durable Activity persistence under this contract means a dev/local MVP Activity-row storage path that can survive ordinary page refresh and, when the selected dev/local storage primitive supports it, local app restart.

DOCTRINE:
Durable Activity persistence under this contract is not production persistence, shared truth, external-provider persistence, deployment readiness, auth enforcement, schema approval, report authority, export authority, Leaderboard authority, Competition authority, compensation authority, CRM authority, or Allstate integration authority.

---

SECTION_ID: RELATIONSHIP_TO_B067_B068_B069_AND_RUNTIME_CONTEXT
SECTION_TYPE: RELATIONSHIP
SECTION_SCOPE:
- ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT
- BUILD_READINESS_SOURCE_DEPENDENCY

RELATIONSHIP:
ZPE-BUILD-067 separates official runtime truth from local, session, optimistic, fixture, prototype, and display state.

RELATIONSHIP:
ZPE-BUILD-068 classifies MVP runtime record families and storage boundaries, and preserves production provider, schema, API, auth, security, deployment, dependency, test, import, and generated-artifact gaps.

RELATIONSHIP:
ZPE-BUILD-069 authorizes a future human-invoked app-local Activity-only official write/validation/trace boundary while keeping production storage technology unresolved and blocking API, server action, auth/security, route guard, deployment, dependency, generated, report, export, integration, and downstream consumer expansion.

RELATIONSHIP:
ZPE-BUILD-070 narrows the next future target to durable local Activity row persistence only, after B069, without promoting that local durable state into production official truth or shared output input.

DOCTRINE:
Where B069 and B070 differ, B070 may authorize only the additional dev/local durable Activity-row storage behavior explicitly named here.

DOCTRINE:
B070 does not supersede B069.

DOCTRINE:
B070 must be read after B069 for Activity durable persistence, durable local Activity rows, session-to-durable Activity migration, Activity readback after refresh or restart, or provider-selection claims.

---

SECTION_ID: ACTIVITY_DURABLE_TARGET_STATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUGUST_MVP_ACTIVITY_DURABLE_PERSISTENCE_SLICE_TARGET
- BUILD_TARGET_APPROVAL_STATE

TARGET_STATE:
TARGET_ID: AUGUST_MVP_ACTIVITY_DURABLE_PERSISTENCE_SLICE
TARGET_STATE: AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY
TARGET_SUMMARY: Future human-invoked implementation may add a narrow dev/local durable Activity-row storage path behind the existing Activity repository/runtime storage boundary so current-rep Activity rows can be saved, read back, and used by existing personal MVP Activity/Home/Rep Stats paths without external provider selection, production schema, API/server-action authority, auth/security enforcement, deployment assumptions, new package dependencies, generated artifact staging, downstream shared-output consumption, or current source-run runtime edits.

DOCTRINE:
The target state is not automatic implementation approval.

DOCTRINE:
The target state is not production readiness approval.

DOCTRINE:
The target state is not approval to merge or self-approve.

DOCTRINE:
Future implementation must still be explicitly requested by the human and must stay inside the exact scope of this contract.

---

SECTION_ID: DEV_LOCAL_DURABLE_STORAGE_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEV_LOCAL_ACTIVITY_DURABLE_STORAGE_BOUNDARY
- PRODUCTION_PROVIDER_BLOCKED

AUTHORIZED_FOR_FUTURE_IMPLEMENTATION:
- An Activity-only dev/local durable storage adapter or repository implementation path.
- Storage behind the existing Activity repository and runtime storage boundary.
- Local durable row save and read behavior for Activity rows only.
- Preservation of app-local source provenance and non-production flags.
- No external provider.
- No new package or dependency.
- No deployment assumption.
- No package manifest or lockfile change.

BLOCKED:
- Firestore provider selection.
- Supabase provider selection.
- Postgres provider selection.
- SQLite provider selection.
- Any external database provider selection.
- Production persistence provider selection.
- Production schema.
- Collection, table, index, DTO, API, or server-action design.
- Auth, ACL, route guard, or security-rule implementation.
- Deployment workflow or environment design.

DOCTRINE:
If a future implementation cannot deliver durable local Activity readback without creating API routes, server actions, production provider selection, new dependencies, or deployment assumptions, the implementation must stop and report a source/approval gap.

DOCTRINE:
A simple app-local storage primitive may be used only when it stays dev/local, Activity-only, repository-bounded, non-production, dependency-free, and explicitly marked as local durable MVP state rather than production official truth.

DOCTRINE:
This contract does not choose the storage primitive.

---

SECTION_ID: FIRST_DURABLE_VERTICAL_SLICE_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_ONLY_DURABLE_READ_WRITE_BOUNDARY
- FIRST_DURABLE_VERTICAL_SLICE_SCOPE

AUTHORIZED_SCOPE:
- Activity rows only.
- Current MVP Activity entry flow only.
- Current rep or currently resolved self-entry rep context only.
- Durable save of valid Activity rows.
- Durable readback of saved Activity rows through the existing Activity repository boundary.
- Durable readback after page refresh.
- Durable readback after local app restart only when supported by the selected dev/local primitive without new dependency or deployment scope.
- Existing personal Home, Goals, Activity, and Rep Stats display paths may continue to consume app-local Activity rows only within their already-approved personal MVP display boundary.
- Household Detail status and detail text for Activity rows.
- Sold Allstate premium and sold Non-Allstate premium detail fields.
- Validation, rejection, trace/provenance, and edit-window behavior already defined by Activity source and B069.

DOCTRINE:
The first durable slice is a vertical slice because save, read, validation, provenance, and existing personal read consumption must remain connected through the same Activity repository boundary.

DOCTRINE:
The first durable slice is not a platform persistence layer.

DOCTRINE:
The first durable slice is not a generalized CRUD framework.

DOCTRINE:
The first durable slice is not a persistence solution for Goals, identity, roster, setup, competition, leaderboard, reports, exports, private planning, or manager/admin all-rep views.

---

SECTION_ID: DURABLE_ACTIVITY_ROW_MINIMUM_SHAPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_DURABLE_ROW_MINIMUM_SHAPE
- ACTIVITY_ROW_RECORD_BOUNDARY

MINIMUM_DURABLE_ROW_FIELDS:
- Row identity.
- Rep identity or display context.
- Activity date.
- Actor context when available.
- Activity owner rep context.
- Calls.
- Talk time minutes.
- Policy quotes.
- Sold policies.
- Sold Allstate items.
- Sold Non-Allstate items.
- Sold Allstate premium.
- Sold Non-Allstate premium.
- Total households sold.
- Bundled households.
- Financial services referrals.
- Household Detail value.
- Household Detail completion/status.
- Row status.
- Created trace.
- Updated trace.
- Source-state or provenance marker distinguishing durable local MVP state from production official state.

DOCTRINE:
The minimum row shape is a contract boundary, not database schema.

DOCTRINE:
The minimum row shape does not define collections, tables, fields, indexes, DTOs, API request shapes, or provider schema.

DOCTRINE:
Blank optional detail must remain distinguishable from a typed numeric zero where the current Activity validation model distinguishes blank from zero.

DOCTRINE:
Missing Household Detail, missing premium detail, unresolved identity, invalid date, or invalid metric input must not be silently promoted into durable saved success.

---

SECTION_ID: OFFICIALITY_AND_VISIBILITY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT
- OFFICIALITY_AND_VISIBILITY_BOUNDARY

DOCTRINE:
Durable local MVP Activity rows under B070 remain non-production.

DOCTRINE:
Durable local MVP Activity rows under B070 are not automatically official production truth.

DOCTRINE:
Durable local MVP Activity rows under B070 are not shared-visible Activity state.

DOCTRINE:
Durable local MVP Activity rows under B070 must not feed Leaderboard, Competition standings, Operating Overview official metrics, reports, exports, compensation, pay plan, CRM, Allstate integrations, team shared views, manager all-rep views, or admin all-rep outputs.

DOCTRINE:
Personal Activity, Home, Goals, and Rep Stats surfaces may use B070 rows only through already-approved personal MVP app-local display paths and only while preserving non-production and non-shared flags.

DOCTRINE:
Visibility of a durable local row does not grant action authority, role authority, shared-output authority, production officiality, or persistence provider approval.

---

SECTION_ID: SESSION_TO_DURABLE_LOCAL_MIGRATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_SESSION_TO_DURABLE_LOCAL_SEPARATION
- DOGFOOD_SESSION_MIGRATION_BOUNDARY

DOCTRINE:
Existing dogfood/session rows must remain separate from durable local MVP Activity rows unless a future implementation provides an explicit user action or source-approved migration step.

DOCTRINE:
No future implementation may silently promote synthetic seed rows, dogfood session rows, prototype rows, fixture rows, or rejected rows into durable local MVP Activity rows.

DOCTRINE:
Any migration from session state to durable local state must preserve source provenance, actor context when available, owner rep context, validation status, created/updated trace, and local non-production flags.

DOCTRINE:
If provenance cannot be preserved, migration must be blocked or marked as needing review rather than treated as accepted durable Activity state.

---

SECTION_ID: DURABLE_ACTIVITY_FAILURE_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_DURABLE_FAILURE_BEHAVIOR
- PROTECTED_STATE_BEHAVIOR

FAILURE_RULE:
Save failure must not present as successful durable save.

FAILURE_RULE:
Read failure must present as unavailable or protected state, not zero Activity.

FAILURE_RULE:
Invalid Activity input must not be durable-saved.

FAILURE_RULE:
Missing required identity context must not default to authority.

FAILURE_RULE:
Missing Household Detail or premium detail may remain action-needed/protected according to Activity validation rules, but it must not be silently converted into completed detail.

FAILURE_RULE:
Storage unavailability must preserve existing in-page user work when reasonable, and must describe the local durable storage as unavailable rather than as production persistence failure.

FAILURE_RULE:
Refresh or restart readback absence must not be interpreted as zero performance unless a valid durable row explicitly stores zero values.

---

SECTION_ID: FUTURE_ARTIFACT_ROUTING
SECTION_TYPE: ROUTING
SECTION_SCOPE:
- FUTURE_ARTIFACT_ROUTING
- SOURCE_ONLY_NON_RUNTIME_BOUNDARY

FUTURE_ALLOWED_ARTIFACT_CLASSES:
- `app/src/august-mvp-shell/runtime/**` Activity storage-boundary or adapter files only as needed.
- `app/src/august-mvp-shell/activity/**` Activity repository, type, validation, or provenance files only as needed.
- Existing personal Home, Goals, or Rep Stats adapter wiring only if required to keep existing personal app-local Activity consumption intact.
- `app/src/app/**` only if the future implementation proves it is strictly necessary and remains inside B070 scope without API route or server-action expansion.

FUTURE_BLOCKED_ARTIFACT_CLASSES:
- Source-document edits outside an exact future source request.
- Generated inventory or report staging.
- Package manifests and lockfiles.
- Database configuration.
- Deployment configuration.
- Auth, ACL, route guard, or security-rule files.
- API route files.
- Server action files.
- Leaderboard or Competition consumption files.
- Report, export, compensation, pay-plan, CRM, Allstate, import, or integration files.
- Broad UI redesign or product-surface expansion.

DOCTRINE:
Future artifact routing must be read as a maximum boundary, not a required edit list.

DOCTRINE:
Future implementation must prefer the smallest artifact set that satisfies the durable Activity slice.

---

SECTION_ID: BLOCKED_AND_DEFERRED_SCOPE
SECTION_TYPE: BOUNDARY
SECTION_SCOPE:
- BLOCKED_AND_DEFERRED_SCOPE
- PRODUCTION_PROVIDER_BLOCKED

BLOCKED_SCOPE:
- Application runtime edits in this source PR.
- Frontend implementation in this source PR.
- Backend implementation.
- External provider selection.
- Production persistence.
- Firestore, Supabase, Postgres, SQLite, or other database selection.
- Schema, collection, table, field, index, DTO, API, or server-action design.
- Auth enforcement.
- Security rules.
- Route guards.
- Deployment.
- Package or dependency changes.
- New tests in this source PR.
- Generated artifacts.
- Data import or migration pipeline.
- Leaderboard consumption.
- Competition consumption.
- Operating Overview official consumption.
- Reports.
- Exports.
- Compensation.
- Pay plan.
- CRM.
- Allstate integration.
- Goals persistence.
- Private planning persistence.
- Manager/admin all-rep Activity persistence.
- Auto-fix behavior.
- Auto-approval.
- Auto-merge.

DOCTRINE:
B070 does not convert provider choice, schema design, backend work, API work, auth work, tests, deployment, or downstream consumers into implementation tasks.

DOCTRINE:
Any future request that names blocked scope must route to a new source decision or implementation authorization before work begins.

---

SECTION_ID: CURRENT_RUN_CONTAINMENT
SECTION_TYPE: BOUNDARY
SECTION_SCOPE:
- SOURCE_ONLY_NON_RUNTIME_BOUNDARY
- CURRENT_RUN_CONTAINMENT

CURRENT_RUN_ALLOWED_CHANGES:
- 20-build-readiness/ZPE-BUILD-070_ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

CURRENT_RUN_BLOCKED_CHANGES:
- `app/src/**`
- `app/package.json`
- `app/package-lock.json`
- Generated inventory artifacts.
- Build artifacts.
- Runtime tests.
- Deployment files.
- Security-rule files.
- Database config files.

DOCTRINE:
This current run is source-only.

DOCTRINE:
Validation success for this source PR is evidence only and does not approve future implementation or merge.

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- HUMAN_REVIEW_REQUIRED

VALIDATION_REQUIRED:
- Confirm target repository and branch.
- Confirm PR #211 is merged into main before branch creation.
- Read README and source-control bootstrap.
- Read build-readiness routing and directly owning Activity/runtime source.
- Verify B070 number availability before source creation.
- Read changed files back after edits.
- Run git status short.
- Run git diff --check.
- Run git diff --cached --check when staged.
- Run available source grammar validation.
- Run available route verification or vocabulary validation when present.

DOCTRINE:
Validation success does not approve doctrine.

DOCTRINE:
Validation success does not approve implementation.

DOCTRINE:
Human review remains required for this source contract, future implementation, merge, promotion, and any later production-provider decision.

---

SECTION_ID: ACTIVITY_DURABLE_PERSISTENCE_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE
SECTION_SCOPE:
- ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT
- AUGUST_MVP_ACTIVITY_DURABLE_PERSISTENCE_SLICE_TARGET

ACCEPTANCE_CRITERIA:
- The document defines `AUGUST_MVP_ACTIVITY_DURABLE_PERSISTENCE_SLICE`.
- The document authorizes only future human-invoked implementation.
- The document keeps this PR source-only.
- The document authorizes only Activity-row durable local MVP persistence.
- The document keeps production and external provider selection blocked.
- The document blocks schema, collection, table, field, DTO, API, server-action, auth/security, route guard, deployment, package/dependency, generated artifact, and test expansion in this source PR.
- The document defines the minimum durable Activity row shape.
- The document distinguishes durable local MVP Activity state from production official state.
- The document blocks Leaderboard and Competition consumption.
- The document blocks Operating Overview official metrics, reports, exports, compensation, pay plan, CRM, Allstate, import, and integration consumption.
- The document preserves personal app-local read consumption only for already-approved MVP personal Activity/Home/Goals/Rep Stats paths.
- The document defines session-to-durable migration limits.
- The document defines failure behavior for save failure, read failure, invalid input, unavailable storage, missing detail, and zero-versus-blank handling.
- The document routes future artifacts narrowly.
- The document requires human review and does not approve merge or auto-merge.

---

SECTION_ID: ACTIVITY_DURABLE_PERSISTENCE_FINAL_RULE
SECTION_TYPE: FINAL_RULE
SECTION_SCOPE:
- ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT
- DRIFT_CONTROL

FINAL_RULE:
B070 authorizes a future human-invoked dev/local durable Activity-row vertical slice only.

FINAL_RULE:
B070 does not authorize runtime edits in this source PR.

FINAL_RULE:
B070 does not authorize production provider selection, schema, API, server action, auth/security, deployment, package/dependency, generated-artifact, Leaderboard, Competition, shared-output, report, export, compensation, CRM, Allstate, import, approval, merge, auto-approval, or auto-merge work.
