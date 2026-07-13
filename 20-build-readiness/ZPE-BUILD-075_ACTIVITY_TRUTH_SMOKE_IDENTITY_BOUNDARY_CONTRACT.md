DOC_ID: ZPE-BUILD-075
DOC_TITLE: Activity Truth Smoke Identity Boundary Contract
DOC_TYPE: BUILD_READINESS_CONTRACT
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-07-13
LAST_UPDATED: 2026-07-13
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE_BOUNDARY
- ROUTE_LIMITED_SMOKE_IDENTITY_BEHAVIOR
- SMOKE_ROW_DOWNSTREAM_ISOLATION
- SOURCE_ONLY_SMOKE_IMPLEMENTATION_AUTHORIZATION_BOUNDARY

OWNS:
- B075_PURPOSE
- B075_SOURCE_ROUTING
- DEDICATED_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY
- EXISTING_ACTIVITY_TRUTH_ROUTE_ONLY_RULE
- ROUTE_LIMITED_SMOKE_IDENTITY_EXCEPTION
- EXPLICIT_SMOKE_DATE_REQUIREMENT
- DEDICATED_SMOKE_ROW_OVERWRITE_RULE
- NO_DELETE_OR_CLEANUP_RULE
- SMOKE_IDENTITY_AND_ROW_DOWNSTREAM_ISOLATION
- SMOKE_EVIDENCE_ONLY_RULE
- FUTURE_IMPLEMENTATION_STOP_CONDITIONS
- B075_AUTHORIZATION_BOUNDARY
- B075_NON_AUTHORIZATION_BOUNDARY
- B075_SOURCE_PR_CONTAINMENT
- B075_ACCEPTANCE_CHECK
- B075_FINAL_RULE

DOES_NOT_OWN:
- CURRENT_RUN_IMPLEMENTATION_EXECUTION
- APPLICATION_RUNTIME_BEHAVIOR
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_SCHEMA
- FIRESTORE_COLLECTION_DESIGN
- FIRESTORE_DOCUMENT_PATH_DESIGN
- FIRESTORE_FIELD_DESIGN
- FIRESTORE_INDEX_DESIGN
- ACTIVITY_ROW_SCHEMA
- API_ROUTE_DESIGN
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- SESSION_IMPLEMENTATION
- FIRESTORE_SECURITY_RULES
- ROUTE_GUARDS
- DEPLOYMENT_WORKFLOWS
- EXECUTABLE_SMOKE_IMPLEMENTATION
- LIVE_FIRESTORE_CALLS
- LIVE_FIRESTORE_DATA_CREATION
- DELETE_OR_CLEANUP_IMPLEMENTATION
- DOWNSTREAM_CONSUMER_IMPLEMENTATION
- FORMULA_OR_COMPUTATION_CHANGES
- REPORTS_OR_EXPORTS
- COMPENSATION_OR_PAY_PLAN_BEHAVIOR
- CRM_INTEGRATIONS
- ALLSTATE_INTEGRATIONS
- SOURCE_PROMOTION_APPROVAL
- BRANCH_APPROVAL
- PR_APPROVAL
- MERGE_APPROVAL
- AUTO_APPROVAL
- AUTO_MERGE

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
- ZPE-BUILD-066
- ZPE-BUILD-071
- ZPE-BUILD-072
- ZPE-BUILD-073
- ZPE-BUILD-074
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-006
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-COMP-001
- ZPE-OUTPUT-001
- ZPE-OUTPUT-002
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
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-071_PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-074_FIRESTORE_ACTIVITY_TRUTH_VERIFICATION_EVIDENCE.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- SOURCE_ONLY
- ACTIVITY_TRUTH
- FIRESTORE
- SMOKE_IDENTITY
- WRITE_READBACK_VERIFICATION
- ROUTE_ONLY
- EXPLICIT_SMOKE_DATE
- DOWNSTREAM_ISOLATION
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B075_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE_BOUNDARY

STATEMENT:
ZPE-BUILD-075 authorizes a dedicated, non-operational Activity Truth smoke identity boundary solely so a future human-invoked implementation may perform bounded live Firestore write/readback verification for the first Activity Truth slice without writing against an operational rep.

DOCTRINE:
B075 is source authorization only. It does not implement the smoke, call Firestore, create a row, change runtime behavior, change the existing Activity Truth route, or approve production rollout.

RULE_TYPE: INVARIANT
RULE_ID: B075_SOURCE_AUTHORIZATION_PRECEDES_WRITE_SMOKE_IMPLEMENTATION
APPLIES_TO:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE
STATEMENT: Future live Firestore Activity Truth write/readback smoke must not be implemented or run until this source boundary is merged and a human separately invokes implementation within its limits.
RATIONALE: Live verification must not acquire mutation authority from implementation convenience or existing read-only smoke evidence.
ENFORCEMENT: Stop before smoke implementation or live mutation when active source authorization or exact human implementation approval is absent.

---

SECTION_ID: B075_SOURCE_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B075_SOURCE_ROUTING

WORK_TYPE_CLASSIFICATION: SOURCE_DOCUMENT_CREATION
SOURCE_CHANGE_CLASSIFICATION: INDEX_ROUTE_MAP_UPDATE_WITH_NEW_SOURCE_DOCUMENT
TARGET_PATH: 20-build-readiness/ZPE-BUILD-075_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY_CONTRACT.md
DOC_ID_FAMILY: ZPE-BUILD
ROUTING_CONFIDENCE: INDEX_ROUTED

ROUTE:
- B075 is the next active build-readiness source number after ZPE-BUILD-074.
- B075 belongs in `20-build-readiness/` because it defines the source-only verification and future implementation authorization boundary after B074 evidence and PR #235 read-only smoke.
- B075 must be routed through ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B075 must be read with B071 through B074, directly owning Activity, Identity, Lifecycle, Computation, Output, and Competition source, and current Activity Truth route and smoke implementation evidence.

---

SECTION_ID: DEDICATED_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY
- IDENTITY_AND_LIFECYCLE_HANDOFF

CANONICAL_SOURCE_IDENTITY: ACTIVITY_TRUTH_SMOKE_IDENTITY

IDENTITY_RULE:
`ACTIVITY_TRUTH_SMOKE_IDENTITY` is a dedicated source concept for future Activity Truth write/readback verification. It is not an operational rep, must not represent Ava, Ben, Carmen, Devon, or any other operational rep, and must not become a normal active operational rep.

IDENTITY_RULE:
The future implementation must resolve a stable smoke/test identity and its owner context server-side. Exact runtime identifiers, mapping records, field names, auth claims, schema, and provisioning behavior are not defined or approved by B075.

IDENTITY_RULE:
The smoke identity and rows written under it are verification material, not production performance data, official operational Activity truth, rep performance history, or evidence of operational rep activity.

RULE_TYPE: INVARIANT
RULE_ID: DEDICATED_SMOKE_IDENTITY_IS_NOT_OPERATIONAL_REP
APPLIES_TO:
- ACTIVITY_TRUTH_SMOKE_IDENTITY
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE
STATEMENT: The dedicated Activity Truth smoke identity must remain non-operational, test/smoke-limited, and isolated from all normal rep participation and performance interpretation.
RATIONALE: Reusing an operational rep would allow a rep-plus-date write to overwrite real Activity data.
ENFORCEMENT: Stop if future smoke execution resolves to an operational rep or if the smoke identity becomes eligible for normal operational behavior.

---

SECTION_ID: EXISTING_ACTIVITY_TRUTH_ROUTE_ONLY_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE_BOUNDARY
- ACTIVITY_TRUTH_ROUTE_AUTHORITY

EXISTING_ROUTE: /api/august-mvp/activity-truth

ROUTE_RULE:
Future live write/readback smoke must use the existing Activity Truth API route for the first production Activity Truth slice.

ROUTE_RULE:
Direct Firestore mutation is not approved. The smoke harness must not call Firestore document mutation endpoints, SDK mutation methods, admin mutation methods, or any equivalent storage-bypass path.

ROUTE_RULE:
Direct Firestore delete or cleanup is not approved.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_TRUTH_WRITE_SMOKE_USES_EXISTING_ROUTE_ONLY
APPLIES_TO:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE
STATEMENT: Future Activity Truth write/readback smoke must submit and read verification data only through the existing Activity Truth API route and must not mutate Firestore directly.
RATIONALE: Route-only verification preserves the existing validation, identity, protected-state, and row-shape boundary under test.
ENFORCEMENT: Stop if successful verification would require direct Firestore access or a new mutation route.

---

SECTION_ID: ROUTE_LIMITED_SMOKE_IDENTITY_EXCEPTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROUTE_LIMITED_SMOKE_IDENTITY_BEHAVIOR
- PROTECTED_STATE_PRESERVATION

EXCEPTION_RULE:
A future implementation may allow the dedicated blocked/test/smoke identity through the existing Activity Truth route only when explicit smoke opt-in flags are enabled and the request is executing the bounded write/readback smoke.

EXCEPTION_RULE:
During normal runtime, when any required smoke opt-in is absent, malformed, or disabled, the smoke identity must remain blocked by protected-state behavior.

EXCEPTION_RULE:
This verification-only exception does not weaken or supersede B073's active non-test current-rep rule for normal operational production Activity writes. It creates no manager, admin, team, agency, cross-rep, or all-rep mutation authority.

EXCEPTION_RULE:
The future route must resolve the smoke identity server-side and must not trust a client-supplied rep id, user id, role, capability, lifecycle status, or smoke authority assertion.

RULE_TYPE: INVARIANT
RULE_ID: SMOKE_IDENTITY_EXCEPTION_IS_EXPLICIT_AND_ROUTE_LIMITED
APPLIES_TO:
- ACTIVITY_TRUTH_SMOKE_IDENTITY
- EXISTING_ACTIVITY_TRUTH_API_ROUTE
STATEMENT: The smoke identity may cross the existing route's normal test-identity block only inside an explicitly enabled smoke execution and must remain protected in every normal runtime path.
RATIONALE: A narrowly gated verification exception must not reactivate a test identity as an operational rep.
ENFORCEMENT: Fail closed when smoke flags, server-side identity resolution, or bounded smoke context are missing or ambiguous.

---

SECTION_ID: EXPLICIT_SMOKE_DATE_REQUIREMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE_BOUNDARY
- SMOKE_DATE_CONTROL

APPROVED_ENV_NAME: ZPE_ACTIVITY_TRUTH_SMOKE_DATE

DATE_RULE:
Future write/readback smoke must require an explicit, non-empty `ZPE_ACTIVITY_TRUTH_SMOKE_DATE` value. No default, current-date fallback, generated date, inferred date, or persisted prior value is approved.

DATE_RULE:
The smoke date must satisfy the existing Activity Truth route's date validation and editable-window behavior. Future dates are not approved.

DATE_RULE:
If the explicit date is missing, malformed, future-dated, or outside the route's existing editable window, the smoke must stop without writing.

RULE_TYPE: REQUIREMENT
RULE_ID: WRITE_READBACK_SMOKE_REQUIRES_EXPLICIT_ALLOWED_DATE
APPLIES_TO:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE
STATEMENT: A future live write/readback smoke must use only the explicit `ZPE_ACTIVITY_TRUTH_SMOKE_DATE` value and must not invent or default the target date.
RATIONALE: An explicit route-valid date makes the only overwrite target inspectable before mutation.
ENFORCEMENT: Missing or route-invalid smoke date is a terminal protected smoke result.

---

SECTION_ID: DEDICATED_SMOKE_ROW_OVERWRITE_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SMOKE_ROW_IDENTITY_AND_DATE_BOUNDARY
- REPEATED_SMOKE_EXECUTION

OVERWRITE_RULE:
Repeated smoke runs may create or overwrite only the dedicated smoke identity's Activity row for the explicit smoke date.

OVERWRITE_RULE:
Repeated smoke runs must not write or overwrite a row for Ava, Ben, Carmen, Devon, another operational rep, an unresolved rep, or any identity other than the dedicated smoke identity.

OVERWRITE_RULE:
The smoke may use the normal first-slice Activity Truth collection path only under the dedicated smoke identity and explicit smoke date. B075 does not approve a new collection path or row schema.

RULE_TYPE: INVARIANT
RULE_ID: SMOKE_OVERWRITE_TARGET_IS_IDENTITY_PLUS_EXPLICIT_DATE
APPLIES_TO:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE
STATEMENT: The maximum approved mutation scope is one Activity row addressed by the dedicated smoke identity and the explicit smoke date.
RATIONALE: The existing persistence key is rep plus date, so both dimensions must be isolated from real rep data.
ENFORCEMENT: Stop before mutation if the resolved identity or date differs from the dedicated smoke target.

---

SECTION_ID: NO_DELETE_OR_CLEANUP_RULE
SECTION_TYPE: PROHIBITION
SECTION_SCOPE:
- SMOKE_ROW_CLEANUP_BOUNDARY

NOT_AUTHORIZED:
- Direct Firestore deletion
- Route-based deletion
- Cleanup endpoint creation
- Cleanup script creation
- Automatic cleanup
- Post-smoke row deletion
- Trace deletion
- History rewriting

RULE:
Smoke rows may remain as verification evidence until a separate active source boundary and exact human approval authorize cleanup behavior.

RULE_TYPE: INVARIANT
RULE_ID: SMOKE_CLEANUP_REQUIRES_SEPARATE_SOURCE
APPLIES_TO:
- ACTIVITY_TRUTH_SMOKE_ROWS
STATEMENT: B075 authorizes no delete or cleanup path for smoke rows or their trace evidence.
RATIONALE: Cleanup is a distinct mutation authority with audit, trace, and protected-state implications.
ENFORCEMENT: Stop if future write/readback smoke requires deletion or cleanup to be considered successful.

---

SECTION_ID: SMOKE_IDENTITY_AND_ROW_DOWNSTREAM_ISOLATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SMOKE_ROW_DOWNSTREAM_ISOLATION
- OFFICIAL_OUTPUT_NON_CONSUMPTION

PROHIBITED_CONSUMERS_AND_USES:
- Leaderboard
- Active Competition Standings
- Competition shared standings
- Home competition podium
- Hall of Fame
- Operating Overview official metrics
- Manager surfaces
- Admin surfaces
- Team surfaces
- Shared surfaces
- Reports
- Exports
- Compensation
- Pay plans
- CRM integrations
- Allstate integrations
- Agency aggregates
- Rep aggregates
- Official metrics
- Any future official or shared output

ISOLATION_RULE:
The smoke identity must be excluded from participant pools, roster-derived operational lists, manager/admin/team/shared views, aggregates, official output selection, reports, exports, compensation, and integrations.

ISOLATION_RULE:
Rows under the smoke identity must preserve all existing downstream non-consumption flags and must not be treated as official production performance data even though they traverse the normal Activity Truth route and collection path for verification.

RULE_TYPE: INVARIANT
RULE_ID: SMOKE_IDENTITY_AND_ROWS_NEVER_FEED_OFFICIAL_OUTPUTS
APPLIES_TO:
- ACTIVITY_TRUTH_SMOKE_IDENTITY
- ACTIVITY_TRUTH_SMOKE_ROWS
STATEMENT: The dedicated smoke identity and every row written under it must remain excluded from all downstream, shared, aggregate, official, reporting, export, compensation, CRM, Allstate, Competition, Leaderboard, and Operating Overview consumption.
RATIONALE: Verification material cannot become operational performance truth by sharing a storage path.
ENFORCEMENT: Stop if future smoke implementation requires any downstream consumer or cannot prove fail-closed isolation from official and shared outputs.

---

SECTION_ID: SMOKE_EVIDENCE_ONLY_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_SMOKE_EVIDENCE_CLASSIFICATION

EVIDENCE_ONLY:
A successful future live write/readback smoke is evidence only that the existing route accepted a bounded smoke row and returned the expected row under the explicit smoke context.

DOES_NOT_APPROVE:
- Production rollout
- Default Firestore mode
- Production authentication design
- Production session design
- Production credential strategy
- Firestore security rules
- Route guards
- Downstream consumption
- Official metric use
- Schema expansion
- Collection-path expansion
- New write classes
- New read classes
- Manager, admin, team, agency, cross-rep, or all-rep access

RULE_TYPE: INVARIANT
RULE_ID: WRITE_READBACK_SMOKE_SUCCESS_IS_EVIDENCE_ONLY
APPLIES_TO:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE_RESULT
STATEMENT: Smoke success must not be converted into rollout, security, auth/session, schema, consumer, metric, or broader implementation approval.
RATIONALE: A bounded verification result proves only the bounded path exercised.
ENFORCEMENT: Route every broader claim to owning source and separate human approval.

---

SECTION_ID: FUTURE_IMPLEMENTATION_STOP_CONDITIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE
- IMPLEMENTATION_STOP_CONDITIONS

STOP_CONDITIONS:
- The smoke requires writing to a normal operational rep.
- The smoke requires writing to Ava, Ben, Carmen, Devon, or any other operational rep.
- The smoke requires direct Firestore mutation.
- The smoke requires a new mutation route.
- The smoke requires delete or cleanup behavior.
- The smoke requires schema fields not approved by active source.
- The smoke requires a new collection path.
- The smoke requires downstream consumption.
- The smoke weakens normal protected-state behavior.
- The smoke allows the smoke identity during normal runtime.
- The smoke treats smoke data as official production data.
- The smoke date is missing, defaulted, future-dated, or outside the existing editable window.
- The smoke cannot prove that only the dedicated identity-plus-date row may be overwritten.

RULE_TYPE: REQUIREMENT
RULE_ID: WRITE_READBACK_SMOKE_STOPS_ON_BOUNDARY_EXPANSION
APPLIES_TO:
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE_IMPLEMENTATION
STATEMENT: Future implementation must stop and return findings whenever any B075 stop condition is present.
RATIONALE: A smoke is not a safe justification for widening identity, storage, deletion, schema, or consumer authority.
ENFORCEMENT: Boundary expansion requires a separate source-routed request and exact human approval.

---

SECTION_ID: B075_AUTHORIZATION_BOUNDARY
SECTION_TYPE: AUTHORIZATION
SECTION_SCOPE:
- WHAT_B075_AUTHORIZES

AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY:
- A dedicated non-operational Activity Truth smoke identity concept.
- A future route-limited smoke identity exception under explicit smoke opt-in flags.
- A future live write/readback smoke using only the existing Activity Truth API route.
- The explicit `ZPE_ACTIVITY_TRUTH_SMOKE_DATE` environment name with no default.
- Repeated overwrite of only the dedicated smoke identity's row for the explicit smoke date.
- Use of the normal first-slice Activity Truth collection path only under the dedicated smoke identity.
- Preservation of smoke rows and trace as evidence without cleanup.
- Required downstream isolation and evidence-only classification.

BOUNDARY:
Future implementation remains separately human-invoked. B075 does not itself authorize current-run implementation execution or live smoke execution.

---

SECTION_ID: B075_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: PROHIBITION
SECTION_SCOPE:
- WHAT_B075_DOES_NOT_AUTHORIZE

NOT_AUTHORIZED:
- Current-run runtime implementation
- Current-run executable smoke changes
- Current-run Firestore route changes
- Current-run live Firestore calls
- Current-run smoke row creation
- Application runtime behavior changes
- Firestore schema, collection, path, field, or index changes
- Activity row schema changes
- Authentication or session implementation
- Firestore security rules or route guards
- Deployment workflows
- Package or dependency changes
- Generated inventory changes
- Committed secrets or `.env.local`
- Direct Firestore mutation
- Delete or cleanup implementation
- Downstream consumers
- Formula or computation changes
- Page or UI changes
- Production rollout
- Default Firestore mode
- Source promotion, approval, merge, auto-approval, or auto-merge

---

SECTION_ID: B075_SOURCE_PR_CONTAINMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B075_SOURCE_PR_CONTAINMENT

ALLOWED_FILES_FOR_B075_SOURCE_PR:
- 20-build-readiness/ZPE-BUILD-075_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

BLOCKED_FILES_FOR_B075_SOURCE_PR:
- app/**
- .env*
- package.json
- package-lock.json
- pnpm-lock.yaml
- yarn.lock
- generated inventory artifacts
- deployment workflows
- runtime tests
- frontend implementation files
- backend implementation files
- Firestore schema, collection, index, or security-rule files

RULE_TYPE: INVARIANT
RULE_ID: B075_SOURCE_PR_STAYS_SOURCE_ONLY
APPLIES_TO:
- B075_SOURCE_PR
STATEMENT: The B075 PR must contain only the B075 source document and its required index, target-route, registry, and dependency-map updates.
RATIONALE: Source authorization must remain inspectable and must precede implementation.
ENFORCEMENT: Remove or defer every blocked file class from the B075 PR.

---

SECTION_ID: B075_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B075_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B075 defines a dedicated non-operational Activity Truth smoke identity.
- B075 states the smoke identity is not an operational rep or production performance data.
- B075 requires future write/readback smoke to use the existing Activity Truth API route only.
- B075 prohibits direct Firestore mutation and delete or cleanup behavior.
- B075 permits a route-limited smoke identity exception only under explicit smoke opt-in flags.
- B075 preserves normal runtime blocking and B073 active non-test current-rep behavior.
- B075 requires explicit `ZPE_ACTIVITY_TRUTH_SMOKE_DATE` with no default and no future date.
- B075 limits repeated overwrite to the dedicated smoke identity and explicit date.
- B075 excludes the smoke identity and rows from every downstream, shared, aggregate, official, report, export, compensation, CRM, Allstate, Competition, Leaderboard, and Operating Overview consumer.
- B075 classifies successful smoke as evidence only.
- B075 names terminal stop conditions.
- B075 blocks runtime, smoke, route, schema, auth/session, security-rule, deployment, package, generated, environment, cleanup, consumer, formula, and UI changes in this source PR.
- ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002 route B075.
- Changed files are read back and source validation is run before PR.

---

SECTION_ID: B075_FINAL_RULE
SECTION_TYPE: FINAL
SECTION_SCOPE:
- ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE_BOUNDARY

RULE_TYPE: FINAL
RULE_ID: B075_FINAL_RULE
APPLIES_TO:
- ACTIVITY_TRUTH_SMOKE_IDENTITY
- FUTURE_LIVE_FIRESTORE_WRITE_READBACK_SMOKE
STATEMENT: B075 authorizes only a future human-invoked, existing-route-only Activity Truth write/readback smoke under an explicit non-operational smoke identity and explicit route-valid smoke date; the smoke may overwrite only that identity-plus-date row, may not delete or clean up, must remain isolated from every downstream or official output, and yields evidence only without authorizing current implementation, rollout, auth/session, security, schema expansion, consumer expansion, approval, or merge.
RATIONALE: A dedicated identity boundary makes future write/readback verification possible without risking operational rep data or downstream truth contamination.
ENFORCEMENT: Any implementation or execution outside this boundary requires separate active source and exact human approval.
