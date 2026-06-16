DOC_ID: ZPE-BUILD-037
DOC_TITLE: Post B036 Production Authority Boundary Routing Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-16
LAST_UPDATED: 2026-06-16
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_ROUTING
- PRODUCTION_AUTHORITY_GAP_GROUPING
- NEXT_PRODUCTION_AUTHORITY_SOURCE_ROUTING
- FUTURE_IMPLEMENTATION_FAIL_CLOSED_ROUTING

OWNS:
- B037_PURPOSE
- POST_B036_PRODUCTION_AUTHORITY_SEQUENCING
- PRODUCTION_AUTHORITY_GAP_GROUPING
- NEXT_SOURCE_ROUTING_DECISION
- BLOCKER_CONTINUATION
- B037_NON_AUTHORIZATION_BOUNDARY
- B037_CURRENT_SOURCE_ONLY_CONTAINMENT
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_OR_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- REGISTRY_BEHAVIOR
- BUILD_TARGET_STATE_DEFINITIONS
- APPLICATION_RUNTIME_BEHAVIOR
- IDENTITY_DOMAIN_BEHAVIOR
- LIFECYCLE_DOMAIN_BEHAVIOR
- AUTHORIZATION_DOMAIN_BEHAVIOR
- GOALS_DOMAIN_BEHAVIOR
- ACTIVITY_DOMAIN_BEHAVIOR
- OUTPUT_DOMAIN_BEHAVIOR
- PRODUCTION_PERSISTENCE_IMPLEMENTATION
- FIRESTORE_SELECTION
- FIRESTORE_SCHEMA_OR_COLLECTION_DESIGN
- DATABASE_SCHEMA
- DTO_PAYLOAD_OR_API_CONTRACTS
- API_ROUTES
- SERVER_ACTIONS
- BACKEND_PERSISTENCE
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- ROLE_SCOPE_PERMISSION_IMPLEMENTATION
- ROUTE_GUARDS
- SECURITY_RULES
- DEPLOYMENT
- APP_CODE
- RUNTIME_IMPLEMENTATION
- ACTIVITY_TRACKING
- DASHBOARDS
- FORMULAS_OR_PROJECTION_ENGINES
- SCORING_RANKING_LEADERBOARD_OR_COMPENSATION
- CRM_OR_ALLSTATE_INTEGRATION
- PRODUCTION_DATA_INGESTION
- PACKAGE_LOCKFILE_CONFIG_DEPENDENCY_CHANGES
- GENERATED_ARTIFACT_COMMITS
- IMPLEMENTATION_PROMPT_CREATION
- APPROVAL_AUTO_APPROVAL_MERGE_OR_AUTO_MERGE

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-001
- ZPE-004
- ZPE-005
- ZPE-GIT-002
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-BUILD-036
- ZPE-GRAPH-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 00-source-control/ZPE-GIT-002_CODEX_RESOURCE_STEWARDSHIP_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-036_POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- POST_B036
- PRODUCTION_AUTHORITY_ROUTING
- SOURCE_GAP_ROUTING
- SOURCE_ONLY
- FAIL_CLOSED
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

---

SECTION_ID: B037_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_ROUTING
- NEXT_PRODUCTION_AUTHORITY_SOURCE_ROUTING

STATEMENT:
ZPE-BUILD-037 narrows the post-B036 production authority work into a source-only routing and blocker contract. It preserves B036's conclusion that post-B035 local/browser-only persistence learning must route next work toward production authority source definition before any implementation planning or execution.

GOALS:
- Preserve B036's local-versus-production authority distinction.
- Group the production authority gaps exposed by B036.
- Route future detailed production authority definition to later source targets.
- Keep future implementation-facing source fail-closed when production authority gaps remain unresolved.
- Preserve downstream blocker continuity and human review boundaries.

NON_GOALS:
- Define detailed production persistence rules.
- Define detailed write authority rules.
- Define backend/API/schema design.
- Define auth/security enforcement mechanics.
- Define official goal mutation workflow.
- Define private planning sharing, consumption, or output behavior.
- Choose Firestore.
- Define schema, collections, DTO payloads, API routes, backend storage, security rules, route guards, UI, deployment, implementation plans, or implementation prompts.
- Approve implementation planning, implementation execution, source promotion, PR approval, merge, auto-approval, or auto-merge.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_037_IS_SOURCE_ONLY_ROUTING_CONTRACT
APPLIES_TO:
- ZPE-BUILD-037
- FUTURE_PRODUCTION_AUTHORITY_WORK
STATEMENT: B037 routes production authority source definition after B036 and does not itself define detailed production sub-boundaries or authorize implementation planning or execution.
RATIONALE: The prior B037 draft became too broad by owning multiple detailed production authority surfaces.
ENFORCEMENT: Route detailed production persistence, write authority, schema/API/backend, auth/security enforcement, official goal mutation, and private planning visibility questions to future owning source before planning or implementation.

---

SECTION_ID: POST_B036_PRODUCTION_AUTHORITY_SEQUENCING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_ROUTING
- FUTURE_IMPLEMENTATION_FAIL_CLOSED_ROUTING

SEQUENCING_RULE:
B035 local/browser-only persistence is evidence only.

SEQUENCING_RULE:
`localStorage` is not production persistence.

SEQUENCING_RULE:
Local TypeScript record shapes are not DTOs, payload contracts, schema, database fields, API contracts, or backend storage design.

SEQUENCING_RULE:
Local create/read/update controls are not backend write authority.

SEQUENCING_RULE:
Local UI controls are not auth, permissions, route guards, security rules, workflow authority, operational truth, official mutation authority, or implementation authority.

SEQUENCING_RULE:
Future production persistence, schema/API/backend, auth/security/write authority, official goal mutation workflow, and private planning visibility or consumption must be source-defined before implementation planning or execution.

RULE_TYPE: REQUIREMENT
RULE_ID: POST_B036_SEQUENCE_REQUIRES_PRODUCTION_AUTHORITY_SOURCE_BEFORE_IMPLEMENTATION
APPLIES_TO:
- FUTURE_SOURCE_SELECTION
- BUILD_READINESS_REVIEW
- IMPLEMENTATION_CONTROL
STATEMENT: Post-B036 work must route production-facing authority gaps to source definition before any implementation planning or execution.
RATIONALE: B036 classified local persistence learning as evidence that exposes authority gaps rather than closing them.
ENFORCEMENT: Treat future production-facing requests that rely on B035 local evidence without source-defined authority as blocked by source or authority gap.

---

SECTION_ID: PRODUCTION_AUTHORITY_GAP_GROUPING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_AUTHORITY_GAP_GROUPING
- NEXT_PRODUCTION_AUTHORITY_SOURCE_ROUTING

PRODUCTION_AUTHORITY_GAP:
GAP_ID: PRODUCTION_PERSISTENCE_BOUNDARY_GAP
ROUTE_TO_FUTURE_SOURCE_TARGET: Future production persistence boundary source.
SUMMARY: Define what production persistence may exist, what remains local or non-production, what protects writes, and what downstream consumption remains blocked.

PRODUCTION_AUTHORITY_GAP:
GAP_ID: WRITE_AUTHORITY_AUTH_SECURITY_GAP
ROUTE_TO_FUTURE_SOURCE_TARGET: Future write authority / auth-security boundary source.
SUMMARY: Future write authority / auth-security source, not B037, must define actor, action, target, scope, mutation authority, enforcement boundary, failure behavior, and route/security protection before production writes.

PRODUCTION_AUTHORITY_GAP:
GAP_ID: BACKEND_API_SCHEMA_BOUNDARY_GAP
ROUTE_TO_FUTURE_SOURCE_TARGET: Future backend/API/schema boundary source.
SUMMARY: Define technical representation ownership before DTOs, payloads, API routes, server actions, backend persistence, database schema, or collection design.

PRODUCTION_AUTHORITY_GAP:
GAP_ID: OFFICIAL_GOAL_MUTATION_WORKFLOW_GAP
ROUTE_TO_FUTURE_SOURCE_TARGET: Future official goal mutation workflow source.
SUMMARY: Future official goal mutation workflow source, not B037, must define manager/admin authority, non-rep write constraints, audit expectations, official completion boundary, and authorization handoff before production goal mutation.

PRODUCTION_AUTHORITY_GAP:
GAP_ID: PRIVATE_PLANNING_VISIBILITY_CONSUMPTION_GAP
ROUTE_TO_FUTURE_SOURCE_TARGET: Future private planning visibility and consumption source.
SUMMARY: Define whether private planning targets or derived private planning outputs may ever be shared, consumed by managers, used in coaching, or routed to shared outputs.

GROUPING_RULE:
B037 names these gaps for routing only. It does not assign final future DOC_ID values, filenames, implementation scopes, provider choices, schemas, API surfaces, auth mechanics, or workflow details.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_037_GROUPS_GAPS_WITHOUT_DEFINING_SUB_BOUNDARIES
APPLIES_TO:
- FUTURE_PRODUCTION_AUTHORITY_SOURCE
- SOURCE_CREATION_ROUTING
STATEMENT: B037 groups production authority gaps and routes them to future source targets without owning the detailed definitions for those targets.
RATIONALE: Future detailed source must be separately scoped, routed, validated, and reviewed.
ENFORCEMENT: Do not treat B037 gap summaries as final production persistence, auth/security, schema/API/backend, official goal workflow, or private planning visibility doctrine.

---

SECTION_ID: NEXT_SOURCE_ROUTING_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NEXT_PRODUCTION_AUTHORITY_SOURCE_ROUTING
- FUTURE_IMPLEMENTATION_FAIL_CLOSED_ROUTING

NEXT_SOURCE_ROUTING_RULE:
The next source work after B036 and B037 should choose one bounded production authority source target from the gap grouping before implementation-facing work proceeds.

NEXT_SOURCE_ROUTING_RULE:
Candidate future source targets are sufficient at B037. B037 must not create those future sources or assign final B038/B039/B040/B041/B042 filenames unless a later source-creation run and current repository routing require that assignment.

NEXT_SOURCE_ROUTING_RULE:
If a future target touches more than one production authority gap, the future source run must either narrow to one owning source target or explicitly classify its broader source complexity before drafting.

NEXT_SOURCE_ROUTING_RULE:
Any future implementation-facing source must fail closed unless production persistence, write authority, schema/API/backend, and auth/security enforcement are sufficiently source-routed for the requested scope.

CONDITIONAL_ROUTING_RULE:
If a future target touches official goal production mutation, it must also route through goals source and authorization source before planning or implementation.

CONDITIONAL_ROUTING_RULE:
If a future target touches private planning visibility, managerial consumption, coaching consumption, dashboards, reports, exports, shared outputs, leaderboards, competitions, or compensation, it must also route through goals, outputs, and authorization source before planning or implementation.

RULE_TYPE: INVARIANT
RULE_ID: FUTURE_IMPLEMENTATION_SOURCE_FAILS_CLOSED_ON_UNROUTED_PRODUCTION_AUTHORITY
APPLIES_TO:
- FUTURE_IMPLEMENTATION_FACING_SOURCE
- BUILD_READINESS_REVIEW
- IMPLEMENTATION_CONTROL
STATEMENT: Future implementation-facing source must fail closed when production persistence, write authority, schema/API/backend, auth/security, official goal mutation, or private planning visibility remains unresolved.
RATIONALE: Production authority gaps are high-risk and must not be filled through implementation assumptions.
ENFORCEMENT: Classify unresolved gaps as blockers before producing implementation plans, schemas, code, deployment steps, or implementation prompts.

---

SECTION_ID: BLOCKER_CONTINUATION
SECTION_TYPE: EXCLUSION
SECTION_SCOPE:
- BLOCKER_CONTINUATION
- FUTURE_IMPLEMENTATION_FAIL_CLOSED_ROUTING

BLOCKED_SCOPE_REMAINS:
- Activity tracking.
- Activity submission.
- Activity correction.
- Activity audit.
- Official activity state.
- Dashboards.
- Shared dashboard topology.
- Formula implementation.
- Projection engines.
- What-it-takes calculations.
- Pace calculations.
- Close-ratio calculations.
- Derived metric calculation implementation.
- Shared output publication.
- Report implementation.
- Export implementation.
- Scoring.
- Ranking.
- Leaderboard.
- Competition.
- Compensation.
- CRM integration.
- Allstate integration.
- Production data ingestion.
- Coaching workflow implementation.
- Manager workflow implementation.

BLOCKER_RULE:
B037 does not reduce source requirements for activity, dashboard, formula, output, scoring, ranking, leaderboard, competition, compensation, integration, or production ingestion work.

BLOCKER_RULE:
Production authority routing is a prerequisite for production-facing expansion, not approval of downstream expansion.

RULE_TYPE: INVARIANT
RULE_ID: DOWNSTREAM_EXPANSION_REMAINS_BLOCKED_AFTER_B037
APPLIES_TO:
- FUTURE_PRODUCT_EXPANSION
- BUILD_PLANNING
- IMPLEMENTATION_CONTROL
STATEMENT: Activity, dashboard, formula, output, scoring, ranking, leaderboard, compensation, CRM/Allstate integration, and production data ingestion expansion remain blocked until directly owning source and exact human invocation authorize a defined scope.
RATIONALE: B037 routes production authority source definition; it does not define downstream product behavior.
ENFORCEMENT: Stop at blocker classification for downstream expansion requests that lack owning source and explicit approval.

---

SECTION_ID: B037_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

NON_AUTHORIZATION:
B037 does not authorize app code, runtime implementation, Firestore files, schema files, database schema, collection design, DTOs, API routes, server actions, backend persistence, auth implementation, authorization implementation, role/scope/permission implementation, route guards, security rules, deployment, package/config/dependency changes, generated artifacts, activity tracking, dashboards, formulas/projection engines, scoring/ranking/leaderboard/competition/compensation, CRM/Allstate integration, production data ingestion, implementation prompt creation, approval, auto-approval, merge, or auto-merge.

NON_AUTHORIZATION:
B037 does not choose Firestore, define schema, design collections, create API routes, define DTO payloads, implement auth, implement security rules, implement backend storage, implement UI, or approve future implementation.

NON_AUTHORIZATION:
B037 does not convert B035 localStorage evidence or B036 gap classification into implementation authority.

HUMAN_REVIEW_REQUIRED_FOR:
- Source changes.
- Branch or PR approval.
- Source promotion.
- Merge decisions.
- Implementation planning approval.
- Implementation execution approval.
- Any future production authority implementation-facing source or implementation PR review.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_037_EVIDENCE_NOT_APPROVAL
APPLIES_TO:
- HUMAN_REVIEW_BOUNDARY
STATEMENT: Workflow success, validation success, source maturity, B037 source existence, local implementation evidence, source readback, governance success, PR creation, or AI completion is evidence only and does not approve source promotion, implementation planning, implementation execution, PR approval, merge, auto-approval, or auto-merge.
RATIONALE: ZPE governance requires human review for approval and merge decisions.
ENFORCEMENT: Do not auto-approve, self-approve, mark ready for review, enable auto-merge, auto-merge, or merge.

---

SECTION_ID: B037_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CHANGE_CONTROL
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-037_POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_CONTRACT.md`
- `20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md`
- `20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md`
- `01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md`
- `03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md`

CURRENT_RUN_BLOCKED_CHANGED_FILES:
- `app/**`
- `tools/**`
- `.github/**`
- package manifests
- lockfiles
- config files
- generated inventories
- schema files
- Firestore files
- API routes
- auth files
- route guards
- security rules
- runtime implementation files
- test files
- generated artifacts
- implementation prompt files

VALIDATION_REQUIREMENTS:
- Read changed files back after edit.
- Run safe source validation, route verification, governance pipeline, source expansion preflight, authority boundary scan, and source complexity review when available and non-mutating.
- Run git diff whitespace validation.
- Confirm changed-file containment before commit and before PR creation.
- Confirm no generated artifacts are staged.
- Report unavailable commands explicitly.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_037_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- CURRENT_BRANCH
STATEMENT: The B037 source PR may change only B037 and required routing surfaces and must not include application, tooling, generated, package, config, schema, Firestore, API, auth, runtime, implementation, test, or implementation-prompt artifacts.
RATIONALE: The current work narrows production authority routing only.
ENFORCEMENT: Stage only the allowed source/routing files and stop if required routing demands broader changes.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B037_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B037 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B037 preserves B036's conclusion that the highest-risk next unlock is production authority source definition before implementation.
- B037 states that B035 local/browser-only persistence is evidence only.
- B037 states that `localStorage` is not production persistence.
- B037 states that local TypeScript record shapes are not DTOs, payload contracts, schema, database fields, API contracts, or backend storage design.
- B037 states that local create/read/update controls are not backend write authority.
- B037 states that local UI controls are not auth, permissions, route guards, security rules, workflow authority, operational truth, official mutation authority, or implementation authority.
- B037 groups production persistence, write authority/auth-security, backend/API/schema, official goal mutation workflow, and private planning visibility/consumption gaps.
- B037 routes detailed future source work to future source targets without creating those sources or assigning final future filenames.
- B037 requires production persistence, schema/API/backend, auth/security/write authority, official goal mutation workflow, and private planning visibility or consumption to be source-defined before implementation planning or execution.
- B037 keeps activity tracking, dashboards, formulas, projection engines, shared outputs, scoring, ranking, leaderboard, compensation, CRM/Allstate integration, and production data ingestion blocked.
- B037 does not choose Firestore, define schema, design collections, create API routes, define DTO payloads, implement auth, implement security rules, implement backend storage, implement UI, or approve future implementation.
- B037 blocks app/runtime/schema/API/auth/security/deployment/package/config/generated-artifact/test/implementation-prompt changes in the current source-only run.
- B037 preserves human review, PR approval, merge approval, implementation planning approval, and implementation execution approval boundaries.

VERIFICATION_METHOD:
- Source readback.
- Diff whitespace validation.
- Changed-file containment review.
- Source validation when available.
- Route verification when available.
- Governance validation when practical and available.
- Source expansion preflight when available.
- Authority boundary scan when available.
- Source complexity review when practical and available.
- Human review of the PR.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B037_FINAL_RULE
- POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_ROUTING
- FUTURE_IMPLEMENTATION_FAIL_CLOSED_ROUTING

RULE_TYPE: INVARIANT
RULE_ID: POST_B036_PRODUCTION_AUTHORITY_ROUTES_TO_FUTURE_SOURCE_BEFORE_IMPLEMENTATION
APPLIES_TO:
- ZPE-BUILD-037
- FUTURE_SOURCE_WORK
- FUTURE_IMPLEMENTATION_WORK
STATEMENT: After B036, future production persistence, backend/API/schema, auth/security/write authority, official goal mutation, private planning visibility or consumption, and downstream activity/dashboard/formula/output/scoring/compensation/integration work must route through future source-defined authority that B037 does not itself define, and must fail closed before implementation planning or execution.
RATIONALE: Local B035 evidence can guide source definition, but production authority must not be inferred from local storage, UI controls, TypeScript shapes, or prototype behavior.
ENFORCEMENT: Treat future work relying on local evidence without closing B037-routed production authority gaps as blocked by source or authority gap.
