DOC_ID: ZPE-BUILD-069
DOC_TITLE: Official Activity Persistence Implementation Authorization Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.2
CREATED_DATE: 2026-07-01
LAST_UPDATED: 2026-11-10
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT
- AUGUST_MVP_OFFICIAL_ACTIVITY_PERSISTENCE_TARGET
- PHASE_7D_ACTIVITY_PERSISTENCE_AUTHORIZATION
- PHASE_7E_APP_LOCAL_OFFICIAL_ACTIVITY_PERSISTENCE_HANDOFF
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY
- ACTIVITY_PERSISTENCE_VALIDATION_TRACE_BOUNDARY
- DOGFOOD_TO_OFFICIAL_ACTIVITY_SEPARATION
- STORAGE_TECHNOLOGY_DECISION_BOUNDARY
- SOURCE_ONLY_NON_RUNTIME_BOUNDARY

OWNS:
- OFFICIAL_ACTIVITY_PERSISTENCE_AUTHORIZATION_PURPOSE
- RELATIONSHIP_TO_B066_B067_B068_AND_PHASE_7C
- OFFICIAL_ACTIVITY_PERSISTENCE_TARGET_SCOPE
- FUTURE_ALLOWED_ACTIVITY_PERSISTENCE_ARTIFACT_CLASSES
- OFFICIAL_ACTIVITY_ROW_MINIMUM_BOUNDARY
- OFFICIAL_ACTIVITY_VALIDATION_REQUIREMENTS
- ACTOR_OWNER_AND_AUTHORITY_BOUNDARY
- OFFICIAL_ACTIVITY_TRACE_AND_PROVENANCE_BOUNDARY
- ACTIVITY_EDIT_REVIEW_AND_AMENDMENT_BOUNDARY
- STORAGE_TECHNOLOGY_DECISION_RULES
- OFFICIAL_ACTIVITY_READ_CONSUMPTION_BOUNDARY
- DOGFOOD_SESSION_MIGRATION_BOUNDARY
- BLOCKED_AND_DEFERRED_SCOPE
- CURRENT_RUN_CONTAINMENT
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- OFFICIAL_ACTIVITY_PERSISTENCE_ACCEPTANCE_CHECK
- OFFICIAL_ACTIVITY_PERSISTENCE_FINAL_RULE

DOES_NOT_OWN:
- ACTIVITY_DOMAIN_SOURCE_INDEX
- ACTIVITY_ENTRY_WORKFLOW_DOCTRINE
- ACTIVITY_METRIC_MEANING
- ACTIVITY_STATE_SOURCE_DOCTRINE
- ACTIVITY_CORRECTION_WORKFLOW_DOCTRINE
- ACTIVITY_AUDIT_AND_TRACE_DOMAIN_DOCTRINE
- ACTIVITY_BUSINESS_METRIC_CATALOG
- AUTHORIZATION_VISIBILITY_DOCTRINE
- AUTHORIZATION_ACTION_OR_MUTATION_DOCTRINE
- ROLE_SCOPE_PERMISSION_DOCTRINE
- ROLE_TEMPLATE_OR_PERMISSION_CATALOG_DOCTRINE
- IDENTITY_USER_REP_MAPPING_DOCTRINE
- LIFECYCLE_ROSTER_REP_DOCTRINE
- TIME_PERIOD_OR_CALENDAR_DOCTRINE
- TRUTH_OR_FRESHNESS_SEMANTICS
- COMPUTATION_OR_FORMULA_SEMANTICS
- OUTPUT_CONSUMPTION_BEHAVIOR
- COMPETITION_OR_LEADERBOARD_AUTHORITY
- GOALS_OR_PRIVATE_PLANNING_PERSISTENCE
- APPLICATION_RUNTIME_BEHAVIOR_IN_THIS_SOURCE_PR
- FRONTEND_IMPLEMENTATION_IN_THIS_SOURCE_PR
- BACKEND_IMPLEMENTATION
- FIRESTORE_PROVIDER_SELECTION
- DATABASE_PROVIDER_SELECTION
- STORAGE_PROVIDER_SELECTION
- DATABASE_SCHEMA
- FIRESTORE_SCHEMA
- COLLECTION_DESIGN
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
- GENERATED_INVENTORY
- TEST_INFRASTRUCTURE
- REPORTS
- EXPORTS
- COMPENSATION
- PAY_PLAN
- CRM_INTEGRATIONS
- ALLSTATE_INTEGRATIONS
- DATA_IMPORT_OR_MIGRATION_PIPELINES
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
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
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

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY
- SOURCE_ONLY_NON_RUNTIME_BOUNDARY

---

SECTION_ID: OFFICIAL_ACTIVITY_PERSISTENCE_AUTHORIZATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT
- PHASE_7D_ACTIVITY_PERSISTENCE_AUTHORIZATION

PURPOSE:
ZPE-BUILD-069 defines the source-only authorization boundary for the next official Activity persistence implementation handoff after ZPE-BUILD-068 and the Phase 7C app-local runtime model/storage-adapter skeleton.

PURPOSE_RULE:
B069 authorizes only a future, human-invoked implementation step for official Activity persistence boundary work. It does not itself create runtime artifacts, approve production storage technology, define schema, or approve merge.

PURPOSE_RULE:
B069 converts the B068 future Phase 7D concept into an inspectable Activity-only implementation authorization contract.

PURPOSE_RULE:
B069 keeps official Activity persistence separate from Goals persistence, private planning persistence, Leaderboard or Competition inputs, reports, exports, compensation, CRM/Allstate integrations, and production data import.

---

SECTION_ID: RELATIONSHIP_TO_B066_B067_B068_AND_PHASE_7C
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUGUST_MVP_OFFICIAL_ACTIVITY_PERSISTENCE_TARGET
- PHASE_7E_APP_LOCAL_OFFICIAL_ACTIVITY_PERSISTENCE_HANDOFF

RELATIONSHIP_RULE:
ZPE-BUILD-066 selects the August Team Rollout MVP target for future human-requested build-planning handoff only.

RELATIONSHIP_RULE:
ZPE-BUILD-067 routes official runtime truth and persistence handoff planning and distinguishes official runtime truth from local, session, optimistic, prototype, fixture, and page-shell state.

RELATIONSHIP_RULE:
ZPE-BUILD-068 classifies MVP runtime record families, official/private/dogfood/protected state categories, write/read boundaries, conceptual storage-interface constraints, and the future Phase 7C app-local runtime model/storage-adapter skeleton handoff.

RELATIONSHIP_RULE:
The Phase 7C app-local runtime model/storage-adapter skeleton is implementation evidence and routing context only. It does not become doctrine, production persistence, or approval authority.

RELATIONSHIP_RULE:
B069 is the controlling build-readiness source for future official Activity persistence implementation authorization claims after B068. Future sessions must read B069 before claiming that Activity persistence implementation is authorized.

---

SECTION_ID: OFFICIAL_ACTIVITY_PERSISTENCE_TARGET_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUGUST_MVP_OFFICIAL_ACTIVITY_PERSISTENCE_TARGET
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY

TARGET_ID:
AUGUST_MVP_OFFICIAL_ACTIVITY_PERSISTENCE

TARGET_STATE:
AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY

TARGET_SUMMARY:
Authorize a future implementation step that creates an app-local official Activity persistence boundary capable of accepting validated Activity rows into an official Activity state category through the existing August MVP runtime boundary. The target is Activity-only, non-production-storage-only unless future source selects a storage technology, and blocked from schema/API/auth/security/deployment/report/export/downstream-consumer expansion.

IMPLEMENTATION_ACTIVATION_CONDITIONS:
- B069 must be merged.
- The human must explicitly request implementation execution for `AUGUST_MVP_OFFICIAL_ACTIVITY_PERSISTENCE`.
- The future implementation session must repeat the repository bootstrap and read B069 with directly owning Activity, Authorization, Identity, Lifecycle, Time, Truth, Computation, Output, Competition, App Runtime, and build-readiness source.
- The future implementation must stay within the allowed artifact classes in this contract.
- Human review remains required after implementation.

TARGET_RULE:
The next implementation step may implement official Activity persistence boundary mechanics only. It must not implement all official persistence, Goals persistence, private planning persistence, production provider storage, backend APIs, auth/security, deployment, reports, exports, or leaderboard consumption.

TARGET_RULE:
The target is not selected for automatic execution by this source PR. Current-run work is documentation and routing only.

---

SECTION_ID: FUTURE_ALLOWED_ACTIVITY_PERSISTENCE_ARTIFACT_CLASSES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PHASE_7E_APP_LOCAL_OFFICIAL_ACTIVITY_PERSISTENCE_HANDOFF
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY

FUTURE_ALLOWED_ARTIFACT_CLASS:
Existing August MVP runtime boundary files may be modified only as needed to represent official Activity persistence boundary behavior:
- app/src/august-mvp-shell/runtime/storage-boundary.ts
- app/src/august-mvp-shell/runtime/record-families.ts
- app/src/august-mvp-shell/runtime/storage-adapters.ts
- app/src/august-mvp-shell/runtime/source-state.ts
- app/src/august-mvp-shell/runtime/README.md

FUTURE_ALLOWED_ARTIFACT_CLASS:
New app-local runtime helper files may be created under `app/src/august-mvp-shell/runtime/**` only when they are narrowly scoped to official Activity row validation, official Activity write boundary behavior, app-local official Activity state representation, or Activity trace/provenance skeleton behavior.

FUTURE_ALLOWED_ARTIFACT_CLASS:
The future implementation may add non-production, app-local official Activity persistence adapter behavior that uses in-memory or session-contained state and preserves a clear distinction between dogfood/session rows and official Activity rows.

FUTURE_ALLOWED_ARTIFACT_CLASS:
The future implementation may update runtime README/source comments to describe the B069 boundary, provided those comments do not become doctrine and do not claim production persistence.

FUTURE_BLOCKED_ARTIFACT_CLASS:
No future implementation under this authorization may create or modify provider configuration, database connection code, Firestore code, collection definitions, DTOs, API routes, server actions, auth claims, ACLs, security rules, route guards, deployment workflows, package manifests, lockfiles, generated inventory, reports, exports, compensation, CRM/Allstate integration, or broad UI/page-shell behavior.

FUTURE_BLOCKED_ARTIFACT_CLASS:
Test files and test infrastructure remain blocked under this contract unless a future exact human request and controlling source route explicitly authorize test work for this target.

---

SECTION_ID: OFFICIAL_ACTIVITY_ROW_MINIMUM_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OFFICIAL_ACTIVITY_ROW_MINIMUM_BOUNDARY
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY

MINIMUM_OFFICIAL_ACTIVITY_ROW_CONTEXT:
- activity row identity
- activity date
- acting user identity
- activity owner rep identity
- row status
- created timestamp
- updated timestamp
- edit or review state
- source/provenance state

MINIMUM_OFFICIAL_ACTIVITY_METRIC_FIELDS:
- Calls
- Talk Time
- Policy Quotes
- Sold Policies
- Sold Allstate Items
- Sold Non-Allstate Items
- Sold Allstate Premium
- Sold Non-Allstate Premium
- Total Households Sold
- Bundled Households
- Financial Services Referrals
- Household Detail

ROW_SCOPE_RULE:
The listed minimum fields are persistence boundary requirements, not schema names, database columns, DTO fields, or UI labels.

ROW_SCOPE_RULE:
This contract does not add new Activity metrics. Metric meaning remains controlled by Activity source.

ROW_SCOPE_RULE:
Derived values, formula outputs, leaderboard scoring inputs, report fields, export fields, compensation fields, and integration payloads must not be inferred from this minimum row boundary.

---

SECTION_ID: OFFICIAL_ACTIVITY_VALIDATION_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_PERSISTENCE_VALIDATION_TRACE_BOUNDARY
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY

VALIDATION_RULE:
An official Activity row must include an activity date.

VALIDATION_RULE:
An official Activity row must include an acting user.

VALIDATION_RULE:
An official Activity row must include an activity owner rep.

VALIDATION_RULE:
Self-entry must resolve the acting user to the relevant rep through approved user-to-rep mapping. Ambiguous mapping must not default to elevated access or silently choose a rep.

VALIDATION_RULE:
Numeric Activity metric values must be non-negative.

VALIDATION_RULE:
Count-like Activity metric values must be whole-number values.

VALIDATION_RULE:
Premium-like Activity metric values must be non-negative currency-like values without this contract defining currency storage format.

VALIDATION_RULE:
Talk Time must use one source-defined representation. For the current runtime boundary, minutes are the approved app-local representation; B069 does not create a second time unit.

VALIDATION_RULE:
Household Detail is required when the source-defined trigger is met. Under B061, the trigger is `Total Households Sold >= 3`.

VALIDATION_RULE:
Rows outside the current month plus previous two calendar months self-edit window must not be silently overwritten through ordinary self-entry. Such rows require protected handling and future admin/elevated amendment source authority before official mutation.

VALIDATION_RULE:
Invalid rows must not become official truth.

VALIDATION_RULE:
Validation failures must produce a bounded rejection/protected-state result rather than falling through to dogfood/session state as if official persistence succeeded.

---

SECTION_ID: ACTOR_OWNER_AND_AUTHORITY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTOR_OWNER_AND_AUTHORITY_BOUNDARY
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY

AUTHORITY_RULE:
Official Activity persistence must preserve acting user, activity owner rep, and affected row context as separate concepts.

AUTHORITY_RULE:
The acting user is the user identity initiating or performing the Activity action. The activity owner rep is the rep identity receiving Activity attribution. These may differ.

AUTHORITY_RULE:
User-to-rep mapping is identity context, not action authority. Action authority must come from Authorization source.

AUTHORITY_RULE:
Role title, display name, page route, selected rep, manager view, admin label, or visible UI affordance does not grant official Activity write authority.

AUTHORITY_RULE:
Self-entry authority, manager-assisted entry, admin amendment, review, correction, override, and protected-state mutation must remain distinct action categories unless future Authorization and Activity source merge them.

AUTHORITY_RULE:
Ambiguous identity, missing rep ownership, inactive/invalid lifecycle context, or absent action authority must fail closed.

---

SECTION_ID: OFFICIAL_ACTIVITY_TRACE_AND_PROVENANCE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_PERSISTENCE_VALIDATION_TRACE_BOUNDARY
- OFFICIAL_ACTIVITY_TRACE_AND_PROVENANCE_BOUNDARY

TRACE_MINIMUM_CONTEXT:
- acting user
- activity owner rep
- action type
- activity row identity
- activity date
- timestamp
- source channel or origin
- validation result
- row status transition
- prior state and new state where applicable
- edit count or amendment marker where applicable
- official versus dogfood/session source category

TRACE_RULE:
Official Activity persistence must preserve enough provenance to distinguish an ordinary create/update from review, correction, supersession, void, protected-state handling, or future admin amendment.

TRACE_RULE:
Dogfood/session traces must not be mixed into official Activity trace as if they were production audit events.

TRACE_RULE:
B069 trace requirements are minimum persistence-boundary requirements only. Audit-domain doctrine remains controlled by Activity source, Identity source, Authorization source, and Truth source.

TRACE_RULE:
This contract does not authorize production audit storage, report export, compliance reporting, or external integrations.

---

SECTION_ID: ACTIVITY_EDIT_REVIEW_AND_AMENDMENT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_EDIT_REVIEW_AND_AMENDMENT_BOUNDARY
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY

EDIT_RULE:
Ordinary rep self-edit may apply only within the source-defined self-edit window when validation, identity mapping, lifecycle context, and action authority pass.

EDIT_RULE:
The current source-defined self-edit window is the current calendar month plus the previous two calendar months.

EDIT_RULE:
Rows outside the ordinary self-edit window must enter protected handling and require future elevated amendment authority. They must not be overwritten by ordinary Activity entry.

EDIT_RULE:
Review state, amendment state, correction state, and supersession state must be explicit enough for future source-routed workflows to distinguish them.

EDIT_RULE:
B069 does not implement admin amendment workflows, correction approval, review queues, override authority, or historical migration.

---

SECTION_ID: STORAGE_TECHNOLOGY_DECISION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STORAGE_TECHNOLOGY_DECISION_BOUNDARY
- PHASE_7E_APP_LOCAL_OFFICIAL_ACTIVITY_PERSISTENCE_HANDOFF

STORAGE_RULE:
B069 does not select Firestore, any other database, any production storage provider, any collection model, any document path, any table, any index, any DTO, or any API transport.

STORAGE_RULE:
The future implementation authorized by B069 may use app-local in-memory or session-contained official Activity state only as a non-production implementation boundary.

STORAGE_RULE:
Production storage technology remains a source gap. It requires future ACTIVE source and exact human approval before provider, schema, collection, API, auth/security, security-rule, migration, deployment, or operational work begins.

STORAGE_RULE:
The existing `FUTURE_OFFICIAL_PERSISTENCE_PLACEHOLDER` runtime mode may be refined only to the extent necessary to express B069 Activity-only app-local behavior. It must not be treated as production storage approval.

STORAGE_RULE:
Official Activity state created under the future app-local target must carry clear non-production containment until production persistence source exists.

---

SECTION_ID: OFFICIAL_ACTIVITY_READ_CONSUMPTION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OFFICIAL_ACTIVITY_READ_CONSUMPTION_BOUNDARY
- ACTIVITY_ONLY_OFFICIAL_WRITE_BOUNDARY

READ_CONSUMPTION_RULE:
The Activity page may read official Activity rows only after the future official Activity read boundary is implemented inside the approved Activity target scope.

READ_CONSUMPTION_RULE:
Rep Stats may consume official Activity rows only after an official read boundary is implemented and Rep Stats consumption is source-supported.

READ_CONSUMPTION_RULE:
Home / Rep Home and Goals may consume official personal derived values from Activity only after an official read boundary and derived-value handoff are implemented and source-supported.

READ_CONSUMPTION_RULE:
Leaderboard and Competition must not consume official Activity rows under B069. Competition input, scoring, ranking, leaderboard freshness, and trace rules require separate Competition and build-readiness authorization.

READ_CONSUMPTION_RULE:
Operating Overview must not consume official Activity rows under B069 until aggregate/team read authority, visibility, scope, and protected-state boundaries are separately authorized.

READ_CONSUMPTION_RULE:
Reports, exports, compensation, pay-plan logic, CRM/Allstate integrations, and production ingestion remain blocked.

---

SECTION_ID: DOGFOOD_SESSION_MIGRATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOGFOOD_TO_OFFICIAL_ACTIVITY_SEPARATION

DOGFOOD_RULE:
Dogfood/session Activity rows do not automatically become official Activity rows.

DOGFOOD_RULE:
Session rows remain disposable unless future source and exact human approval authorize import or migration.

DOGFOOD_RULE:
Future UI or runtime surfaces must distinguish dogfood/session rows from official rows during transition.

DOGFOOD_RULE:
B069 does not authorize backfill, migration, reconciliation, production import, or conversion of existing local/session data into official truth.

---

SECTION_ID: BLOCKED_AND_DEFERRED_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BLOCKED_AND_DEFERRED_SCOPE
- SOURCE_ONLY_NON_RUNTIME_BOUNDARY

BLOCKED_SCOPE:
- runtime implementation in this source PR
- frontend implementation in this source PR
- backend implementation
- Firestore selection
- database provider selection
- production storage provider selection
- database schema
- collection design
- field schema
- DTOs
- API routes
- server actions
- auth claims
- ACL implementation
- security rules
- route guards
- deployment workflows
- package or lockfile changes
- generated inventory updates
- test infrastructure
- all official persistence beyond Activity
- Goals persistence
- private planning persistence
- Agency Setup mutation persistence
- Leaderboard or Competition consumption
- Operating Overview aggregate consumption
- reports
- exports
- compensation
- CRM/Allstate integrations
- data import
- migration
- approval
- merge
- auto-approval
- auto-merge

DEFERRED_SCOPE_RULE:
Any blocked scope requires later ACTIVE source support and exact human approval before work begins.

DEFERRED_SCOPE_RULE:
Storage provider selection is not implied by the word persistence in this contract.

---

SECTION_ID: CURRENT_RUN_CONTAINMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_RUNTIME_BOUNDARY

CURRENT_RUN_RULE:
The B069 source PR may create only this source contract and required routing/index updates.

CURRENT_RUN_RULE:
The B069 source PR must not modify app runtime files, frontend files, backend files, schema files, security files, deployment files, package files, lockfiles, generated inventory, or tests.

CURRENT_RUN_RULE:
Pre-existing generated inventory or app build artifacts in the working tree must remain out of the B069 commit.

CURRENT_RUN_RULE:
Validation for this source PR is limited to source/routing consistency, read-back verification, changed-file scope, and text-level boundary checks unless a non-mutating governance validation is available.

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
Before completing the B069 source PR, changed source files must be read back.

VALIDATION_RULE:
The changed-file set must be limited to B069 and required routing/index/map updates.

VALIDATION_RULE:
Validation must confirm that no app/runtime, frontend, backend, schema, security, deployment, package, lockfile, generated inventory, or test files are staged or committed for B069.

VALIDATION_RULE:
Validation must confirm that B069 does not authorize production storage provider selection.

VALIDATION_RULE:
Validation must confirm that B069 authorizes only future human-invoked official Activity persistence boundary implementation, not automatic execution.

HUMAN_REVIEW_RULE:
Human review remains required for B069 source approval, future implementation approval, branch/PR approval, source promotion, merge decisions, and any transition from source/governance work to runtime implementation.

HUMAN_REVIEW_RULE:
Workflow success is evidence only. It is not approval.

---

SECTION_ID: OFFICIAL_ACTIVITY_PERSISTENCE_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- OFFICIAL_ACTIVITY_PERSISTENCE_ACCEPTANCE_CHECK

ACCEPTANCE_CHECK:
- B069 exists at `20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md`.
- B069 is routed through ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B069 identifies `AUGUST_MVP_OFFICIAL_ACTIVITY_PERSISTENCE` as Activity-only future implementation authorization.
- B069 names minimum official Activity row context and metric fields.
- B069 requires identity, action authority, validation, trace, and edit-window boundaries.
- B069 preserves dogfood/session versus official Activity separation.
- B069 blocks production storage provider selection, schema, API, auth/security, route guards, deployment, packages, generated inventory, tests, reports, exports, integrations, approval, merge, auto-approval, and auto-merge.
- B069 requires future exact human invocation before implementation execution.
- B069 keeps current-run work source-only.

---

SECTION_ID: OFFICIAL_ACTIVITY_PERSISTENCE_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT

RULE_TYPE: INVARIANT
RULE_ID: OFFICIAL_ACTIVITY_PERSISTENCE_AUTHORIZED_ONLY_AS_BOUNDED_FUTURE_HANDOFF
APPLIES_TO:
- OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT
STATEMENT: B069 authorizes a future human-invoked, Activity-only, app-local official Activity persistence boundary implementation after B069 merge. It does not authorize production storage technology, schema, API, auth/security, deployment, downstream official consumers, reports, exports, integrations, approval, merge, or current-run runtime changes.
RATIONALE: Workflow success is evidence only. It is not approval.
ENFORCEMENT: Human review remains required for B069 source approval, future implementation approval, branch/PR approval, source promotion, merge decisions, and any transition from source/governance work to runtime implementation.
