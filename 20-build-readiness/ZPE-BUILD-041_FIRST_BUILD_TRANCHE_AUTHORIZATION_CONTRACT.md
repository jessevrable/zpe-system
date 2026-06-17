DOC_ID: ZPE-BUILD-041
DOC_TITLE: First Build Tranche Authorization Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-17
LAST_UPDATED: 2026-06-17
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- FIRST_BUILD_TRANCHE_AUTHORIZATION
- FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE
- B042_IMPLEMENTATION_HANDOFF
- LOCAL_PROTOTYPE_NON_PRODUCTION_BUILD_TRANCHE
- B039_SOURCE_BUDGET_SLOT_3_CLOSURE
- B040_COMPRESSION_USE
- B038_PERSISTENCE_BOUNDARY_PRESERVATION
- B034_BUILD_REVIEW_LEARN_LOOP_PRESERVATION
- SOURCE_ONLY_CURRENT_PR_CONTAINMENT

OWNS:
- FIRST_BUILD_TRANCHE_AUTHORIZATION_PURPOSE
- FIRST_BUILD_TRANCHE_AUTHORITY_DECISION
- FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE_OBJECTIVE
- B042_IMPLEMENTATION_HANDOFF_RULES
- EXACT_ALLOWED_IMPLEMENTATION_PATHS
- ALLOWED_IMPLEMENTATION_ARTIFACT_CLASSES
- BLOCKED_IMPLEMENTATION_ARTIFACT_CLASSES
- LOCAL_PROTOTYPE_CONTAINMENT_RULES
- PROTECTED_BOUNDARY_PRESERVATION_RULES
- B039_TIMELINE_CLOSURE_RULES
- B041_CURRENT_SOURCE_ONLY_CONTAINMENT
- B041_VALIDATION_AND_REVIEW_EXPECTATIONS
- B041_ACCEPTANCE_CHECK
- B041_FINAL_RULE

DOES_NOT_OWN:
- APPLICATION_RUNTIME_BEHAVIOR_IN_THIS_PR
- FRONTEND_IMPLEMENTATION_IN_THIS_PR
- BACKEND_IMPLEMENTATION
- FIRESTORE_PROVIDER_SELECTION
- FIRESTORE_SCHEMA
- DATABASE_SCHEMA
- COLLECTION_DESIGN
- DTO_OR_PAYLOAD_SCHEMA
- API_ROUTES
- SERVER_ACTIONS
- AUTH_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- ROUTE_GUARDS
- SECURITY_RULES
- DEPLOYMENT_WORKFLOWS
- PACKAGE_OR_CONFIG_CHANGES
- DEPENDENCY_CHANGES
- GENERATED_INVENTORY
- EXECUTABLE_TESTS
- OFFICIAL_GOAL_MUTATION
- OFFICIAL_ACTIVITY_TRACKING
- OFFICIAL_FORMULA_ENGINE
- SHARED_DASHBOARDS
- REPORTS_OR_EXPORTS
- COMPENSATION_LOGIC
- SCORING_LOGIC
- RANKING_OR_LEADERBOARD_LOGIC
- CRM_OR_ALLSTATE_INTEGRATION
- PRODUCTION_DATA_INGESTION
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
- ZPE-GIT-002
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-GRAPH-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-008
- ZPE-BUILD-034
- ZPE-BUILD-035
- ZPE-BUILD-036
- ZPE-BUILD-037
- ZPE-BUILD-038
- ZPE-BUILD-039
- ZPE-BUILD-040
- ZPE-APP-001
- ZPE-APP-002
- ZPE-AUTH-000
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-ACTIVITY-006
- ZPE-COMP-002
- ZPE-OUTPUT-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 00-source-control/ZPE-GIT-002_CODEX_RESOURCE_STEWARDSHIP_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-036_POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-037_POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-039_BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-040_MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- FIRST_BUILD_TRANCHE
- BUILD_MODE
- B042_HANDOFF
- LOCAL_PROTOTYPE
- NON_PRODUCTION
- SOURCE_ONLY
- MVP_AUTHORITY_COMPRESSION
- DRIFT_CONTROL

COMPLEXITY_PRESSURE_NOTE:
This contract intentionally carries a broad read set because it is the final pre-build-mode handoff from B039/B040 source compression into a contained B042 implementation tranche. The future tranche remains fail-closed because B041 confines it to local/prototype, non-production daily-action display work inside exact app paths and does not authorize production persistence, schema, API, backend, auth/security, package/config/dependency, generated inventory, tests, official formulas, shared outputs, compensation, scoring, ranking, integrations, approval, merge, or deployment.

---

SECTION_ID: FIRST_BUILD_TRANCHE_AUTHORIZATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- FIRST_BUILD_TRANCHE_AUTHORIZATION
- B039_SOURCE_BUDGET_SLOT_3_CLOSURE

STATEMENT:
ZPE-BUILD-041 defines the first contained MVP build tranche authorized after the B039 and B040 source sequence and closes the final planned pre-build-mode source slot.

GOALS:
- AUTHORIZE_FIRST_BUILD_TRANCHE_FOR_B042_AFTER_B041_MERGE
- DEFINE_EXACT_LOCAL_PROTOTYPE_MVP_TARGET
- DEFINE_EXACT_ALLOWED_PATHS
- DEFINE_ALLOWED_AND_BLOCKED_ARTIFACT_CLASSES
- PRESERVE_B040_COMPRESSED_LOCAL_PROTOTYPE_AUTHORITY
- PRESERVE_B038_NON_PRODUCTION_PERSISTENCE_BOUNDARY
- PRESERVE_B034_BUILD_LEARN_ARCHITECTURE_LOOP
- CLOSE_B039_SOURCE_BUDGET_SLOT_3

NON_GOALS:
- CREATE_OR_MODIFY_APP_ARTIFACTS_IN_THIS_PR
- CREATE_IMPLEMENTATION_PROMPT_IN_THIS_PR
- AUTHORIZE_PRODUCTION_PERSISTENCE
- AUTHORIZE_FIRESTORE_SCHEMA_OR_PROVIDER_SELECTION
- AUTHORIZE_BACKEND_API_AUTH_SECURITY_OR_DEPLOYMENT
- AUTHORIZE_PACKAGE_CONFIG_DEPENDENCY_GENERATED_TEST_OR_TOOLING_CHANGES
- AUTHORIZE_OFFICIAL_FORMULAS_GOALS_ACTIVITY_TRACKING_SHARED_OUTPUTS_OR_COMPENSATION
- AUTHORIZE_APPROVAL_MERGE_AUTO_APPROVAL_OR_AUTO_MERGE

RULE_TYPE: INVARIANT
RULE_ID: B041_IS_SOURCE_ONLY_FIRST_TRANCHE_AUTHORIZATION
APPLIES_TO:
- B041_CURRENT_PR
- B042_HANDOFF
STATEMENT: B041 is a source-only first build tranche authorization contract; it does not itself implement the tranche, create the implementation prompt, approve merge, approve deployment, or approve any production artifact.
RATIONALE: The repository is intentionally crossing from source definition into build mode only after the final bounded source contract is merged and explicitly invoked.
ENFORCEMENT: Any app, runtime, package, configuration, dependency, schema, API, auth, security, deployment, generated inventory, or executable-test change in the B041 PR is out of scope.

---

SECTION_ID: FIRST_BUILD_TRANCHE_AUTHORITY_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FIRST_BUILD_TRANCHE_AUTHORIZATION
- BUILD_TARGET_ROUTING

AUTHORITY_DECISION:
AUTHORIZED_TRANCHE_ID: FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE
AUTHORIZED_NEXT_PR_LABEL: B042
AUTHORIZATION_STATE: AUTHORIZED_AFTER_B041_MERGE_AND_EXACT_HUMAN_IMPLEMENTATION_INVOCATION
AUTHORIZATION_TYPE: LOCAL_PROTOTYPE_NON_PRODUCTION_IMPLEMENTATION_TRANCHE

RULE:
After B041 merges, the next ZPE PR must be an implementation/build PR for `FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE` unless a complete `SOURCE_BLOCKER_CLAIM` proves that implementation would violate ACTIVE source.

RULE:
B041 authorizes only the first contained local/prototype MVP build tranche. It does not authorize production persistence, provider selection, backend services, schema design, auth/security enforcement, official goal mutation, official activity tracking, shared dashboards, exports, reports, compensation, scoring, ranking, leaderboard, CRM/Allstate integration, or production data ingestion.

RULE:
B041 uses B040 compressed local/prototype allowances only inside the exact path and artifact-class boundaries defined here.

RULE:
If future work needs any artifact or behavior outside this document's allowed path and artifact-class boundary, the work must stop and either produce a complete `SOURCE_BLOCKER_CLAIM` or obtain later ACTIVE source and exact human approval.

---

SECTION_ID: FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE_OBJECTIVE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE
- B042_IMPLEMENTATION_HANDOFF

OBJECTIVE:
The B042 implementation/build PR should improve the existing local/prototype rep-facing product surface into a clearer "what do I do today?" MVP experience.

AUTHORIZED_USER_OUTCOME:
A rep-facing local/prototype view may show:
- selected local/prototype rep context
- current local/prototype goal or planning target context
- today-focused action guidance
- visible gap between current local/prototype state and target
- simple local/prototype display-assistance values
- clear local, prototype, synthetic, or non-production labeling

RULE:
The B042 surface may use compressed B040 local/prototype authority for display and interpretation only. It must not present the values as official operational truth, production persistence, shared output truth, official formula output, compensation input, leaderboard score, official goal mutation, activity workflow, or manager-approved state.

RULE:
The B042 surface should favor a small, inspectable product-visible improvement over new doctrine expansion.

RULE:
B042 implementation learning must be reviewed after the implementation PR under B034's Architecture -> Build -> Learn -> Architecture loop.

---

SECTION_ID: EXACT_ALLOWED_IMPLEMENTATION_PATHS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B042_IMPLEMENTATION_HANDOFF
- PATH_CONTAINMENT

ALLOWED_B042_IMPLEMENTATION_PATH:
- app/src/roster-rep-status/**

CONDITIONAL_ALLOWED_B042_IMPLEMENTATION_PATH:
- app/src/app/roster-rep-status/page.tsx

CONDITIONAL_PATH_RULE:
The dedicated route wrapper `app/src/app/roster-rep-status/page.tsx` may be modified only when necessary to render, import, or expose the approved `app/src/roster-rep-status/**` surface. It must not become a broad app-shell, navigation, routing-system, auth, persistence, or layout redesign surface.

RULE:
`app/src/roster-rep-status/**` is the primary implementation path for B042 because the current repository already contains the roster/rep status prototype module and the dedicated Next route imports from that module.

RULE:
B042 must not modify `app/src/app/page.tsx`, `app/src/app/globals.css`, `app/src/app/layout.tsx`, `app/src/rep-performance-snapshot/**`, `app/src/app/rep-performance-snapshot/page.tsx`, `app/src/app/persisted-rep-goal-foundation/page.tsx`, package manifests, lockfiles, dependency folders, configuration files, generated inventory, tools, workflow files, backend files, schema files, auth files, security files, deployment files, or test infrastructure unless a later ACTIVE source and exact human approval explicitly expand the path set.

---

SECTION_ID: ALLOWED_IMPLEMENTATION_ARTIFACT_CLASSES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B042_IMPLEMENTATION_HANDOFF
- LOCAL_PROTOTYPE_NON_PRODUCTION_BUILD_TRANCHE

ALLOWED_ARTIFACT_CLASS:
- local prototype UI composition inside the allowed path
- module-local TypeScript constants and types
- module-local static or synthetic data
- module-local deterministic helper functions
- module-local display-assistance calculations labeled as non-production
- module-local read-only or local-only presentation state when needed for the surface
- module-local browser-only persistence only if it remains non-production, local/prototype, and inside the allowed path boundary
- module-local documentation notes inside the allowed path when needed to preserve containment

RULE:
Display-assistance values may help the local/prototype surface communicate daily action guidance, target gap, or planning context, but they must remain distinguishable from official formulas, authoritative derived state, production truth, compensation logic, scoring, ranking, or shared output values.

RULE:
Static or synthetic data may support the B042 local/prototype surface only when visibly labeled and must not become seed data, migration data, production data, customer data, Allstate data, CRM data, schema fixtures, or test fixtures.

RULE:
Any local/browser-only persistence must preserve B038: it is non-production evidence only, not backend persistence, production persistence, provider readiness, schema readiness, API readiness, auth/security readiness, or deployment readiness.

---

SECTION_ID: BLOCKED_IMPLEMENTATION_ARTIFACT_CLASSES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B042_IMPLEMENTATION_HANDOFF
- NON_AUTHORIZATION_BOUNDARY

BLOCKED_ARTIFACT_CLASS:
- production persistence
- Firestore or provider selection
- database schema
- collection design
- DTOs or payload contracts
- API routes
- server actions
- backend persistence
- auth implementation
- authorization implementation
- route guards
- security rules
- deployment workflows
- package manifests
- lockfiles
- dependency changes
- generated inventory commits
- executable tests or test infrastructure
- official activity tracking
- official formulas or projection engines
- official goal mutation workflows
- shared dashboards
- reports or exports
- compensation logic
- scoring logic
- ranking or leaderboard logic
- competitions
- CRM or Allstate integration
- production ingestion
- real user, rep, customer, financial, CRM, or Allstate data
- auto-fix behavior
- auto-approval behavior
- auto-merge behavior

RULE:
If B042 cannot produce a useful local/prototype daily-action surface without a blocked artifact class, it must stop and report a blocker instead of expanding scope.

---

SECTION_ID: LOCAL_PROTOTYPE_CONTAINMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- LOCAL_PROTOTYPE_NON_PRODUCTION_BUILD_TRANCHE
- MVP_AUTHORITY_COMPRESSION

RULE:
B042 must label the surface and any visible values as local/prototype, synthetic, or non-production when values could otherwise be mistaken for official state.

RULE:
B042 must preserve the difference between selected local rep context, official identity authority, visibility authorization, action authorization, lifecycle status, goal/planning target interpretation, activity metric meaning, formula semantics, and downstream output consumption.

RULE:
B042 may make local/prototype daily guidance visible, but it must not create official task assignment, activity workflow, operational obligation, managerial commitment, or production action queue behavior.

RULE:
B042 must preserve unknown, unavailable, unresolved, ineligible, not-computable, and zero states when presenting local/prototype guidance or gap values.

---

SECTION_ID: PROTECTED_BOUNDARY_PRESERVATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B034_BUILD_REVIEW_LEARN_LOOP_PRESERVATION
- B038_PERSISTENCE_BOUNDARY_PRESERVATION
- B040_COMPRESSION_USE

RULE:
B040 allows B041 to compress local/prototype MVP authority for the first build tranche, but B040 and B041 do not grant production authority.

RULE:
B038 controls the persistence boundary. Local/browser-only persistence is non-production evidence only and does not establish backend truth, provider readiness, schema readiness, API readiness, auth/security readiness, deployment readiness, or production persistence readiness.

RULE:
B034 controls the build feedback loop. After B042, ZPE must review implementation learning and decide whether the next move is a build improvement or a small doctrine patch justified by a complete blocker.

RULE:
B041 does not supersede APP, identity, lifecycle, goals, activity, computation, output, authorization, truth, synchronization, exception, source-control, registry, or graph source. It only defines the first build tranche authorization boundary.

---

SECTION_ID: B039_TIMELINE_CLOSURE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B039_SOURCE_BUDGET_SLOT_3_CLOSURE
- TIMELINE_CONTROL

RULE:
B041 consumes source-budget slot 3 of 3 in the B039 final pre-build-mode source sequence.

RULE:
After B041, the default next ZPE PR is implementation/build for `FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE`.

RULE:
Any unsupported post-B041 doctrine PR before a B042 implementation/build PR must be labeled `TIMELINE_VIOLATION: BUILD_MODE_REQUIRES_IMPLEMENTATION_NEXT`.

RULE:
A post-B041 source-only PR before implementation/build is permitted only when it contains a complete `SOURCE_BLOCKER_CLAIM` that identifies the exact ACTIVE source gap, explains why B042 would violate source without it, names the smallest corrective source change, and preserves B039/B040/B041 boundaries.

---

SECTION_ID: B042_IMPLEMENTATION_HANDOFF_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B042_IMPLEMENTATION_HANDOFF
- HUMAN_APPROVAL_BOUNDARY

RULE:
After B041 is merged, the next implementation handoff should be a B042 implementation/build prompt for `FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE`, not another source-expansion prompt, unless the user explicitly invokes a complete source blocker review.

RULE:
The B042 prompt must cite B041, B040, B039, B038, B034, ZPE-APP-002, ZPE-IDENTITY-001, ZPE-LIFECYCLE-001, ZPE-LIFECYCLE-002, ZPE-GOALS-001, ZPE-GOALS-002, ZPE-ACTIVITY-006, ZPE-COMP-002, and ZPE-OUTPUT-002 before implementation.

RULE:
B041 merge is not automatic approval of any PR, implementation result, deployment, source promotion, or merge. Human review remains required.

---

SECTION_ID: B041_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B041_CURRENT_PR
- SOURCE_CHANGE_CONTAINMENT

ALLOWED_B041_CURRENT_PR_FILES:
- 20-build-readiness/ZPE-BUILD-041_FIRST_BUILD_TRANCHE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

RULE:
The B041 PR must not stage generated inventory, app artifacts, package/config/dependency artifacts, schema/API/backend/auth/security/deployment artifacts, tests, workflow changes, tooling changes, implementation prompt artifacts, or unrelated dirty worktree changes.

RULE:
If source-control doctrine requires another routing surface beyond the allowed B041 current PR files, the session must stop and report the required expansion before editing that surface.

---

SECTION_ID: B041_VALIDATION_AND_REVIEW_EXPECTATIONS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- B041_CURRENT_PR
- QUALITY_CONTROL

VALIDATION_EXPECTATION:
B041 review should include repository status and containment checks, source validation where available, route verification, non-mutating governance dry runs where available, source expansion preflight where available, authority boundary scans where available, source complexity checks where available, diff whitespace checks, changed-file readback, staged diff review, and explicit generated-inventory non-staging.

RULE:
Validation success is evidence only. It does not approve doctrine promotion, implementation execution, merge, or deployment.

RULE:
If validation creates or modifies `80-generated-inventory/**`, those artifacts must not be staged for B041.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- FIRST_BUILD_TRANCHE_AUTHORIZATION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- B041 defines the first build tranche as `FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE`.
- B041 defines B042 as the next implementation/build PR after B041 merge and exact human invocation.
- B041 consumes B039 source-budget slot 3 of 3.
- B041 preserves `TIMELINE_VIOLATION: BUILD_MODE_REQUIRES_IMPLEMENTATION_NEXT`.
- B041 uses B040 compressed local/prototype MVP authority without granting production authority.
- B041 preserves B038 local/browser-only persistence as non-production evidence only.
- B041 preserves B034 Architecture -> Build -> Learn -> Architecture review after implementation.
- B041 defines exact B042 allowed path containment.
- B041 defines B042 allowed artifact classes.
- B041 defines blocked artifact classes.
- B041 preserves source-only containment for the B041 PR.
- B041 does not modify app/runtime artifacts.
- B041 does not approve merge, auto-approval, auto-merge, deployment, production persistence, schema, API, backend, auth, security, package/config/dependency, generated inventory, tests, official formulas, activity tracking, shared outputs, compensation, scoring, ranking, or integrations.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can distinguish the authorized B042 local/prototype first build tranche from production authority, blocked artifact classes, and the B041 source-only PR boundary.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- FIRST_BUILD_TRANCHE_AUTHORIZATION
- BUILD_MODE_TRANSITION

RULE_TYPE: INVARIANT
RULE_ID: B041_AUTHORIZES_B042_ONLY_INSIDE_EXACT_LOCAL_PROTOTYPE_BOUNDARY
APPLIES_TO:
- B042_IMPLEMENTATION_HANDOFF
- AI_RESPONSES
- BUILD_MODE
STATEMENT: B041 authorizes only the next B042 local/prototype `FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE` implementation tranche after B041 merge and exact human invocation, inside the exact path and artifact-class boundaries defined here; after B041, unsupported source-only work before implementation is a timeline violation unless backed by a complete `SOURCE_BLOCKER_CLAIM`.
RATIONALE:
The project has reached the final planned pre-build-mode source slot and must now learn from a contained product-visible build rather than continue speculative doctrine.
ENFORCEMENT:
Route first build tranche, B042 handoff, B039 timeline closure, B040 local/prototype compression, and post-B041 source-only exceptions to this document before making build-mode claims.
