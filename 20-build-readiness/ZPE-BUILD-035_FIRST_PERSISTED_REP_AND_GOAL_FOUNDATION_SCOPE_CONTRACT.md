DOC_ID: ZPE-BUILD-035
DOC_TITLE: First Persisted Rep and Goal Foundation Scope Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-15
LAST_UPDATED: 2026-06-15
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION
- PERSISTED_REP_RECORD_FOUNDATION_BOUNDARY
- PERSISTED_GOAL_RECORD_FOUNDATION_BOUNDARY
- PRIVATE_PLANNING_TARGET_RECORD_FOUNDATION_BOUNDARY
- ROSTER_REP_LIFECYCLE_CONTEXT_PERSISTENCE_BOUNDARY
- MINIMAL_BOUNDED_CREATE_READ_UPDATE_SCOPE
- FIRST_PRODUCT_FOUNDATION_IMPLEMENTATION_TRANCHE_EXPECTATIONS
- B034_IMPLEMENTATION_LEARNING_REPORT_HANDOFF
- BLOCKED_ACTIVITY_AND_DASHBOARD_SCOPE
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

OWNS:
- B035_PURPOSE
- POST_B034_PHASE_CONTEXT
- PRODUCT_FOUNDATION_RATIONALE
- FUTURE_AUTHORITY_DECISION
- EXACT_FUTURE_SCOPE_BOUNDARY
- REP_RECORD_FOUNDATION_RULES
- GOAL_RECORD_FOUNDATION_RULES
- PRIVATE_PLANNING_TARGET_FOUNDATION_RULES
- MINIMAL_CREATE_READ_UPDATE_SCOPE_RULES
- ACTIVITY_DASHBOARD_COMPUTATION_BLOCKED_SCOPE_RULES
- B034_LEARNING_REPORT_HANDOFF_REQUIREMENTS
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS
- CURRENT_SOURCE_ONLY_CONTAINMENT
- B035_ACCEPTANCE_CHECK
- B035_FINAL_RULE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_OR_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- REGISTRY_BEHAVIOR
- BUILD_TARGET_STATE_DEFINITIONS
- LIFECYCLE_DOMAIN_BEHAVIOR
- REP_IDENTITY_MEANING
- USER_TO_REP_MAPPING_BEHAVIOR
- OFFICIAL_GOAL_MEANING
- PRIVATE_PLANNING_TARGET_MEANING
- FORMULA_DEFINITIONS_OR_PROJECTION_MATH
- ACTIVITY_METRIC_BUSINESS_MEANING
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_AUDIT_WORKFLOW
- OUTPUT_CONSUMPTION_BEHAVIOR
- OFFICIAL_DASHBOARD_TOPOLOGY
- IMPLEMENTATION_EXECUTION_IN_CURRENT_RUN
- APP_CODE_IN_CURRENT_RUN
- FIRESTORE_FILES_IN_CURRENT_RUN
- FIRESTORE_SCHEMA_OR_COLLECTION_DESIGN
- DATABASE_SCHEMA
- DTO_PAYLOAD_OR_API_CONTRACTS
- API_ROUTES
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- PERMISSIONS_IMPLEMENTATION
- ROUTE_GUARDS
- SECURITY_RULES
- DEPLOYMENT
- EXTERNAL_INTEGRATIONS
- CUSTOMER_DATA_HANDLING
- PRODUCTION_DATA_INGESTION
- CRM_OR_ALLSTATE_DATA_INTEGRATION
- PERFORMANCE_FORMULAS
- PROJECTION_ENGINES
- WHAT_IT_TAKES_CALCULATIONS
- PACE_CALCULATIONS
- COACHING_WORKFLOWS
- NEXT_ACTION_AUTOMATION
- ALERTS
- PRIORITIZATION_ALGORITHMS
- MANAGER_TASKS
- LEAD_ROUTING
- SHARED_OUTPUT_GENERATION
- EXPORTS
- SCORECARDS
- RANKING
- LEADERBOARD
- COMPENSATION_LOGIC
- PACKAGE_LOCKFILE_CONFIG_DEPENDENCY_CHANGES
- GENERATED_ARTIFACT_COMMITS
- B035_IMPLEMENTATION_PROMPT
- APPROVAL_AUTO_APPROVAL_MERGE_OR_AUTO_MERGE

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
- ZPE-REGISTRY-5
- ZPE-GIT-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-008
- ZPE-BUILD-014
- ZPE-BUILD-034
- ZPE-GRAPH-002
- ZPE-APP-002
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-IDENTITY-001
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
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-014_FIRST_RUNTIME_BUILD_TARGET_SELECTION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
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
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION
- PERSISTED_PRODUCT_FOUNDATION
- REP_RECORD_FOUNDATION
- GOAL_RECORD_FOUNDATION
- PLANNING_TARGET_FOUNDATION
- B034_LEARNING_LOOP
- SOURCE_ONLY
- IMPLEMENTATION_GATE
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

COMPLEXITY_PRESSURE_NOTE:
This contract intentionally authorizes a larger later product-foundation tranche than the static prototype contracts because B034 establishes the Architecture -> Build -> Learn -> Architecture loop. The future tranche remains fail-closed because it is limited to rep context, official goal records, private planning target records, lifecycle context preservation, minimal create/read/update behavior, and implementation learning report handoff.

---

SECTION_ID: B035_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE
- FIRST_PRODUCT_FOUNDATION_IMPLEMENTATION_TRANCHE_EXPECTATIONS

STATEMENT:
ZPE-BUILD-035 creates the source-only implementation gate for a future first persisted rep and goal foundation implementation tranche.

GOALS:
- Authorize a future exact-human-invoked FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION tranche.
- Move from static prototype surfaces toward the first bounded living product foundation.
- Combine persisted rep context, roster/rep lifecycle context, official goal records, and private planning target records.
- Preserve minimal create/read/update scope without authorizing activity tracking, dashboards, formulas, scoring, compensation, CRM integration, or production workflow.
- Require B034-style implementation learning and source-gap reporting after any future implementation PR.

NON_GOALS:
- Implement app code in this run.
- Create Firestore files, schema files, API routes, auth, permissions, route guards, runtime code, UI forms, or product implementation artifacts in this run.
- Create a B035 implementation prompt.
- Decide final collection names, database schema, DTO shapes, API route shapes, security rules, auth implementation, deployment, integrations, customer-data handling, or production-data ingestion.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_035_IS_SOURCE_ONLY_CURRENT_RUN
APPLIES_TO:
- CURRENT_RUN
- B035_SOURCE_PR
STATEMENT: B035 is a source-only future-scope contract and does not itself implement product behavior or create runtime artifacts in the current run.
RATIONALE: The repository may define the first persisted product foundation gate without executing it in the same PR.
ENFORCEMENT: Stop before modifying `app/**`, schema, API, auth, Firestore, package/config, generated, tooling, deployment, or runtime files during the B035 source-only PR.

---

SECTION_ID: POST_B034_PHASE_CONTEXT
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- POST_B034_PHASE_CONTEXT
- B034_IMPLEMENTATION_LEARNING_REPORT_HANDOFF

PHASE_CONTEXT:
B034 transitioned ZPE from mostly architecture-definition-first work into an architecture-guided product implementation feedback loop.

DOCTRINE:
B034 did not authorize a concrete implementation target, but it did establish that controlled implementation may be used as architecture discovery when ACTIVE source and exact human invocation authorize a defined tranche.

DOCTRINE:
B035 is the first proposed product-foundation implementation scope after B034.

DOCTRINE:
B035 must preserve architecture authority, source routing, exact human invocation, changed-file containment, validation, and human review while allowing a future first persisted foundation to teach the architecture.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_035_CONSUMES_B034_FEEDBACK_LOOP
APPLIES_TO:
- FUTURE_B035_INVOCATION
- SOURCE_REVIEW
STATEMENT: Any future B035 implementation run must operate under the B034 Architecture -> Build -> Learn -> Architecture loop.
RATIONALE: The first persisted product foundation should produce implementation learning without converting implementation evidence into doctrine.
ENFORCEMENT: Future B035 implementation PRs must report source confirmations, source gaps, product uncertainty, validation evidence, changed-file containment, and human review boundaries.

---

SECTION_ID: PRODUCT_FOUNDATION_RATIONALE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- PRODUCT_FOUNDATION_RATIONALE
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION

RATIONALE:
A rep without goals is not meaningful enough as a first persisted product foundation.

RATIONALE:
Goals without a rep float without operational context.

RATIONALE:
Rep plus goals creates the first real product concept of a person with a target.

RATIONALE:
Private planning target context belongs in the same first persisted foundation because goals source already separates official goals from private planning targets, and a useful personal product foundation needs both official target context and private planning target context.

RATIONALE:
Activity tracking should come later because it pulls broader concerns: activity workflows, correction, audit, authoritative state, synchronization, computation, projections, outputs, dashboard surfaces, shared visibility, and activity-state semantics.

RULE_TYPE: REQUIREMENT
RULE_ID: FIRST_PERSISTED_FOUNDATION_COMBINES_REP_AND_GOALS
APPLIES_TO:
- FUTURE_B035_INVOCATION
STATEMENT: The first persisted product foundation must combine rep context and goal/planning-target context rather than implementing either as an isolated foundation.
RATIONALE: Rep context and target context together create the first meaningful persisted ZPE product state.
ENFORCEMENT: If a future implementation request isolates only reps or only goals, route the request back through B035 scope review before implementation.

---

SECTION_ID: B035_AUTHORITY_DECISION
SECTION_TYPE: AUTHORITY
SECTION_SCOPE:
- FUTURE_AUTHORITY_DECISION
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE

AUTHORITY_DECISION:
FUTURE_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_STATUS: AUTHORIZED_PENDING_LATER_EXACT_HUMAN_INVOCATION

AUTHORIZED_FUTURE_IMPLEMENTATION_TRANCHE:
FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION

STATEMENT:
A later exact-human-invoked implementation run may create a bounded persistence-backed foundation for rep records, roster/rep lifecycle status context, official goal records, private planning target records, and minimal create/read/update behavior when the implementation remains inside the exact future scope, path classes, validation requirements, and blocked-scope rules named by B035 and by the later invocation.

INVOCATION_CONDITIONS:
- The human explicitly invokes B035 implementation scope in a later run.
- The future branch is dedicated to the B035 persisted foundation tranche.
- Current `origin/main` and B035 inclusion are verified at implementation time.
- The required source read set is re-read at implementation time.
- The future invocation identifies exact changed-file containment and artifact classes before editing.
- The future implementation remains limited to rep record foundation, roster/rep lifecycle context, official goal records, private planning target records, and minimal create/read/update behavior.
- No blocked activity, dashboard, computation, auth, security-rule, deployment, CRM, scoring, compensation, or package/config scope is added.
- The future PR includes B034 implementation learning report handoff.
- Human review remains required after any future implementation PR.

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_035_REQUIRES_LATER_EXACT_HUMAN_INVOCATION
APPLIES_TO:
- CODEX_FUTURE_IMPLEMENTATION_RUNS
STATEMENT: B035 authorizes only a future possible implementation tranche and cannot be used as current-run implementation approval.
RATIONALE: Source authorization, exact human invocation, implementation execution, and merge approval are separate controls.
ENFORCEMENT: Treat any attempt to implement B035 scope without later exact human invocation as blocked.

---

SECTION_ID: B035_EXACT_FUTURE_SCOPE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_FUTURE_SCOPE_BOUNDARY
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE

FUTURE_ALLOWED_SCOPE:
- Persistence-backed rep record representation.
- Persistence-backed roster/rep lifecycle status context.
- Persistence-backed official goal record representation.
- Persistence-backed private planning target representation.
- Minimal create/read/update operations for the authorized record foundations.
- Minimal app surface to create, view, or edit those records only when the later exact B035 invocation separately permits the path and artifact classes.
- Source-grounded path classes for persistence, domain, and app artifacts only when named by the later invocation and supported by current source.
- Validation appropriate to the chosen persistence/runtime stack without adding new tooling unless separately authorized.
- B034-style implementation learning report.

FUTURE_SCOPE_RULE:
B035 authorizes a bounded foundation. It does not require or decide every final schema, collection, field, DTO, API, auth, security-rule, or UI detail.

FUTURE_SCOPE_RULE:
The future implementation must derive technical representation from current ACTIVE source at implementation time and must report any source gaps rather than inventing missing doctrine.

FUTURE_SCOPE_RULE:
If the later implementation cannot preserve rep identity, lifecycle status context, official goal separation, private planning target privacy, and minimal create/read/update containment without unapproved adjacent scope, it must fail closed.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_035_SCOPE_IS_FOUNDATION_NOT_SCHEMA_FINALIZATION
APPLIES_TO:
- FUTURE_B035_INVOCATION
STATEMENT: B035 authorizes a first persisted product foundation but does not finalize unbounded schema, API, auth, UI, dashboard, workflow, activity, formula, output, scoring, compensation, or integration design.
RATIONALE: A persisted foundation should enable real product learning without collapsing into full product architecture.
ENFORCEMENT: Route missing technical or domain decisions to owning source and B034 learning feedback instead of widening implementation scope.

---

SECTION_ID: REP_RECORD_FOUNDATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSISTED_REP_RECORD_FOUNDATION_BOUNDARY
- ROSTER_REP_LIFECYCLE_CONTEXT_PERSISTENCE_BOUNDARY

REP_FOUNDATION_MAY_PERSIST:
- Stable rep identity reference consumed from identity source.
- Lifecycle-owned roster/rep status context consumed from ZPE-LIFECYCLE-001.
- Lifecycle-owned roster/rep record context consumed from ZPE-LIFECYCLE-002.
- Production versus test lifecycle distinction.
- Active, inactive, archived, pending, or historical lifecycle interpretation context when supported by lifecycle source.
- Historical preservation and rep ID non-reuse constraints as implementation requirements.

REP_FOUNDATION_MUST_PRESERVE:
- Rep identity remains identity-owned.
- Roster/rep lifecycle status remains lifecycle-owned.
- Roster/rep status is not authorization, truth validity, synchronization topology, computation authority, schema authority, or implementation authority.
- Rep records with operational history must not be deleted.
- Rep IDs must not be reused.

REP_FOUNDATION_MUST_NOT_CREATE:
- User-to-rep mapping implementation.
- Authentication implementation.
- Authorization implementation.
- Role, scope, permission, claim, or ACL schema.
- Manager hierarchy.
- Activity ownership workflow.
- Audit workflow.
- Firestore schema in the current source-only run.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_035_REP_FOUNDATION_PRESERVES_IDENTITY_AND_LIFECYCLE_BOUNDARIES
APPLIES_TO:
- FUTURE_B035_INVOCATION
STATEMENT: Future B035 rep record implementation must preserve identity-owned rep identity and lifecycle-owned roster/rep interpretation without converting either into authorization, schema, or workflow authority.
RATIONALE: The first persisted rep foundation is useful only if it protects historical interpretation and adjacent source ownership.
ENFORCEMENT: Stop and route to identity, lifecycle, authorization, truth, synchronization, computation, or app source if implementation needs authority outside the rep foundation boundary.

---

SECTION_ID: GOAL_RECORD_FOUNDATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSISTED_GOAL_RECORD_FOUNDATION_BOUNDARY

GOAL_FOUNDATION_MAY_PERSIST:
- Official goal record representation.
- Goal target value context.
- Baseline goal context.
- Period goal context.
- Rep monthly goal context.
- Agency monthly goal context only when exact later invocation permits it.
- Pyramid daily goal context only when exact later invocation permits it.
- Unresolved versus intentionally zero goal distinction.
- Audit-oriented goal change context only at the minimal foundation level when exact later invocation permits create/read/update behavior.

GOAL_FOUNDATION_MUST_PRESERVE:
- Official goals are manager/admin-controlled business expectations.
- Reps must not create, modify, or override official goals.
- Planning targets must not mutate official goals.
- Period overrides must not mutate baseline goals.
- Unresolved goal state is not the same as intentionally zero-valued goal state.
- Goal source owns goal meaning, not formulas.

GOAL_FOUNDATION_MUST_NOT_CREATE:
- Goal formula math.
- Projection math.
- Pace calculations.
- What-it-takes calculations.
- Close-ratio calculations.
- Pyramid hit scoring semantics beyond goals-owned source meaning.
- Compensation, competition, ranking, leaderboard, or scorecard logic.
- Shared dashboard topology.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_035_GOAL_FOUNDATION_PRESERVES_OFFICIAL_GOAL_BOUNDARY
APPLIES_TO:
- FUTURE_B035_INVOCATION
STATEMENT: Future B035 official goal implementation must preserve official goal meaning and authority boundaries without creating formulas, scoring, compensation, dashboards, or shared output behavior.
RATIONALE: Persisted official goals are foundational configuration, not downstream calculation or display authority.
ENFORCEMENT: If future implementation needs formulas, shared outputs, manager dashboards, compensation, scoring, ranking, or leaderboard behavior, stop and route to owning source before expanding B035.

---

SECTION_ID: PRIVATE_PLANNING_TARGET_FOUNDATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_PLANNING_TARGET_RECORD_FOUNDATION_BOUNDARY

PLANNING_TARGET_FOUNDATION_MAY_PERSIST:
- Private planning target record representation.
- User-controlled target value context.
- Period-scoped planning target context.
- One saved planning configuration per period only when supported by ZPE-GOALS-002 and exact later invocation.
- Baseline-window preference only when exact later invocation permits it and computation formulas remain out of scope.
- Manual reset marker only if exact later invocation permits it and no operational truth mutation occurs.

PLANNING_TARGET_FOUNDATION_MUST_PRESERVE:
- Planning targets are private by default.
- Planning targets are user-controlled.
- Planning targets are non-official.
- Planning targets may default from official period goals but must not mutate official goals.
- Planning targets and saved planning configurations must not mutate operational truth.
- Private planning values must not feed shared outputs by default.

PLANNING_TARGET_FOUNDATION_MUST_NOT_CREATE:
- Projection engine.
- What-if calculation engine.
- Multi-variable unrestricted simulation.
- Shared output consumption of private planning values.
- Managerial commitment behavior.
- Compensation, competition, leaderboard, or official reporting behavior.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_035_PLANNING_TARGET_FOUNDATION_REMAINS_PRIVATE_AND_NON_OFFICIAL
APPLIES_TO:
- FUTURE_B035_INVOCATION
STATEMENT: Future B035 planning target implementation must preserve private, user-controlled, non-official planning target semantics without mutating official goals or operational truth.
RATIONALE: Private planning targets are part of the first useful product foundation only while they remain separate from official goals and shared outputs.
ENFORCEMENT: Stop and route to goals, computation, output, authorization, or app source if future work needs shared planning values, projection formulas, managerial consumption, or operational truth mutation.

---

SECTION_ID: MINIMAL_CREATE_READ_UPDATE_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MINIMAL_BOUNDED_CREATE_READ_UPDATE_SCOPE

MINIMAL_CRU_SCOPE:
- Create persisted rep records only where the future invocation and current source define safe identity/lifecycle handoff.
- Read persisted rep records, lifecycle context, official goals, and private planning targets.
- Update persisted rep record foundation fields only where lifecycle and identity boundaries permit.
- Create and update official goal records only where goals source and later invocation preserve goal authority boundaries.
- Create and update private planning target records only for the owning private planning context and period.
- No delete behavior is authorized by B035.

CRU_RULE:
Create/read/update behavior must remain basic foundation behavior. It must not become workflow execution, activity submission, correction, approval, audit workflow, shared output publication, formula recalculation, compensation, scoring, or dashboard operation.

CRU_RULE:
If minimal write behavior requires auth, role, scope, permission, security-rule, route-guard, or production enforcement that is not separately authorized, the future implementation must fail closed, narrow the write surface, or create a source-gap report under B034.

CRU_RULE:
Later implementation may create a minimal read/write product surface only if the exact B035 implementation invocation permits that surface and current source verifies the allowed path and artifact classes.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_035_DOES_NOT_AUTHORIZE_DELETE_OR_WORKFLOW_BEHAVIOR
APPLIES_TO:
- FUTURE_B035_INVOCATION
STATEMENT: B035 authorizes only basic create/read/update foundation behavior and does not authorize delete behavior, workflow execution, activity submission, correction, audit, shared output publication, dashboards, formulas, scoring, compensation, or CRM integration.
RATIONALE: Minimal persisted foundation should not pull broader operational workflow and output authority into the first tranche.
ENFORCEMENT: Reject future B035 implementation expansion beyond minimal CRU unless a separate ACTIVE source and exact human invocation authorize it.

---

SECTION_ID: ACTIVITY_DASHBOARD_COMPUTATION_BLOCKED_SCOPE_RULES
SECTION_TYPE: EXCLUSION
SECTION_SCOPE:
- BLOCKED_ACTIVITY_AND_DASHBOARD_SCOPE

BLOCKED_SCOPE:
- Activity submission.
- Activity correction.
- Activity audit.
- Activity workflow.
- Official activity state.
- Activity tracking.
- Performance formulas.
- Projection engines.
- What-it-takes calculations.
- Pace calculations.
- Close-ratio calculations.
- Derived metric calculation implementation.
- Dashboard topology.
- Rep dashboard implementation.
- Manager dashboard implementation.
- Shared output generation.
- Output freshness, officiality, or shared visibility implementation.
- Coaching workflows.
- Next-action automation.
- Alerts.
- Prioritization algorithms.
- Manager tasks.
- Lead routing.
- Exports.
- Reports.
- Scorecards.
- Ranking.
- Leaderboard.
- Compensation logic.
- CRM integration.
- Allstate data integration.
- Production data ingestion.

BLOCKED_SCOPE_RULE:
Activity remains blocked because it pulls broader state, correction, audit, computation, output, dashboard, shared visibility, workflow, and activity-state semantics.

BLOCKED_SCOPE_RULE:
Dashboard and performance snapshot language may appear only as blocked or future adjacent context in B035. B035 does not define official dashboard topology or implementation.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_035_BLOCKS_ACTIVITY_DASHBOARD_AND_COMPUTATION_SCOPE
APPLIES_TO:
- FUTURE_B035_INVOCATION
STATEMENT: B035 must not be used to implement activity tracking, dashboards, formulas, projection engines, shared outputs, coaching workflows, scoring, ranking, compensation, CRM integration, or Allstate integration.
RATIONALE: Those concerns require owning activity, computation, output, authorization, truth, synchronization, integration, or future product-surface source before implementation.
ENFORCEMENT: Stop at blocker classification if the future requested scope touches blocked activity, dashboard, computation, scoring, compensation, or integration behavior.

---

SECTION_ID: B034_LEARNING_REPORT_HANDOFF_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B034_IMPLEMENTATION_LEARNING_REPORT_HANDOFF

FUTURE_B035_PR_MUST_REPORT:
- Current source read set used to guide implementation.
- Exact human invocation and implementation scope.
- Exact changed-file containment.
- Persistence/runtime stack actually used.
- What implementation confirmed about rep, lifecycle, goal, and planning-target source.
- Source friction, missing source, stale routes, overdefined boundaries, or product-experience uncertainty.
- Validation evidence.
- Generated artifact handling.
- Blocked or deferred source questions.
- Human review boundary.

LEARNING_REPORT_RULE:
Implementation learning is evidence only until accepted through source-control rules.

LEARNING_REPORT_RULE:
Implementation observations must not become schema, domain doctrine, route authority, product behavior, or future implementation permission by implication.

LEARNING_REPORT_RULE:
If implementation reveals missing source required for safety, the future B035 implementation must fail closed or stop at source-gap reporting.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_035_IMPLEMENTATION_REQUIRES_B034_LEARNING_REPORT
APPLIES_TO:
- FUTURE_B035_IMPLEMENTATION_PRS
STATEMENT: Future B035 implementation PRs must include a B034-aligned implementation learning and source feedback section.
RATIONALE: The first persisted product foundation should actively feed architecture quality rather than hiding product-learning evidence in code.
ENFORCEMENT: Treat missing learning handoff as a review gap for any future B035 implementation PR.

---

SECTION_ID: B035_VALIDATION_AND_CONTAINMENT_REQUIREMENTS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS

FUTURE_REQUIRED_SOURCE_READS_BEFORE_B035_IMPLEMENTATION:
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
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-014_FIRST_RUNTIME_BUILD_TARGET_SELECTION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md when activity metric identity is referenced only as adjacent context.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula or projection concerns are encountered as blockers.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when shared output or dashboard concerns are encountered as blockers.

FUTURE_VALIDATION_REQUIREMENTS:
- Verify repository, target branch, current `origin/main`, and B035 inclusion before editing.
- Confirm tracked working tree containment before editing.
- Read changed files back after editing.
- Confirm changed-file containment before commit and before PR creation.
- Run existing validation appropriate to source and implementation artifacts without adding tooling unless separately authorized.
- Run source validation for any modified source documents.
- Run route verification when routing documents are modified.
- Run governance pipeline when practical and available.
- Run source complexity review when practical and available.
- Run git diff whitespace validation.
- Report unavailable commands explicitly.
- Remove or restore generated artifacts unless a later exact approval authorizes retention.

VALIDATION_RULE:
Validation success, workflow success, app build success, source readback, clean diffs, governance success, PR creation, or AI completion are evidence only and do not approve source promotion, implementation expansion, PR approval, merge, auto-approval, or auto-merge.

---

SECTION_ID: B035_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CHANGE_CONTROL
SECTION_SCOPE:
- CURRENT_SOURCE_ONLY_CONTAINMENT

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md`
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
- configs
- generated inventories
- schema files
- Firestore files
- API routes
- auth files
- runtime files
- implementation files
- test files
- B035 implementation prompt files

VALIDATION_REQUIREMENTS:
- Read changed files back after edit.
- Run source validation for B035 and every changed existing source document when available.
- Run route verification and governance pipeline when available.
- Run source complexity review when practical and available.
- Run git diff whitespace validation.
- Confirm changed-file containment before commit and before PR creation.
- Report review-level governance findings as evidence only.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_035_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- CURRENT_BRANCH
STATEMENT: The B035 source PR may change only B035 and required routing surfaces and must not include application, tooling, generated, package, config, schema, Firestore, API, auth, runtime, implementation, or test artifacts.
RATIONALE: The current work defines future authority; it does not execute it.
ENFORCEMENT: Exclude unrelated or blocked files from staging and stop if required routing demands broader changes.

---

SECTION_ID: B035_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: REVIEW_BOUNDARY
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

STATEMENT:
Workflow success, validation success, source maturity, B035 source existence, future implementation learning, or PR creation is evidence only. None of those signals approve source promotion, implementation execution, PR approval, merge, or future build execution.

HUMAN_REVIEW_REQUIRED_FOR:
- Source changes.
- Branch or PR approval.
- Source promotion.
- Merge decisions.
- Implementation planning approval.
- Implementation execution approval.
- Any future B035 implementation PR review.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_035_EVIDENCE_NOT_APPROVAL
APPLIES_TO:
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B035 preserves human review for all approval, promotion, implementation, and merge decisions.
RATIONALE: ZPE governance does not allow Codex to convert evidence into approval.
ENFORCEMENT: Do not auto-approve, self-approve, mark ready for review, auto-merge, enable auto-merge, or merge.

---

SECTION_ID: B035_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B035_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B035 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B035 states that B034 transitioned ZPE into architecture-guided product implementation.
- B035 identifies FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION as the first proposed product-foundation implementation scope after B034.
- B035 explains why the first persisted capability combines rep context and goal/planning-target context.
- B035 authorizes only a later exact-human-invoked persisted foundation tranche.
- B035 allows future persistence-backed rep records, roster/rep lifecycle status context, official goal records, private planning target records, and minimal create/read/update behavior.
- B035 does not decide final unbounded schema, API, auth, UI, dashboard, computation, workflow, deployment, integration, package, or generated-artifact detail.
- B035 blocks current-run app code, Firestore files, schema files, API routes, auth, runtime code, UI forms, product implementation artifacts, and B035 implementation prompt creation.
- B035 blocks activity tracking, activity correction, activity audit, dashboards, formulas, projection engines, what-it-takes calculations, pace calculations, scoring, compensation, CRM integration, Allstate integration, shared outputs, exports, ranking, and leaderboard behavior.
- B035 requires B034 implementation learning report handoff for any future implementation PR.
- B035 preserves human review and merge boundaries.
- Current-run changed files remain limited to the five source files listed in `B035_CURRENT_SOURCE_ONLY_CONTAINMENT`.

VERIFICATION_METHOD:
- Source readback.
- Source validator execution when available.
- Route verification review when available.
- Governance validation when practical and available.
- Source complexity review when practical and available.
- Diff whitespace validation.
- Changed-file containment review.
- Human review of any review-level governance findings.

---

SECTION_ID: B035_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B035_FINAL_RULE
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE

RULE_TYPE: INVARIANT
RULE_ID: BUILD_035_AUTHORIZES_LATER_PERSISTED_FOUNDATION_ONLY
APPLIES_TO:
- ZPE-BUILD-035
- FUTURE_B035_INVOCATION
- CURRENT_SOURCE_ONLY_PR
STATEMENT: B035 authorizes only a later exact-human-invoked first persisted rep and goal foundation tranche and does not authorize current-run app changes, Firestore files, schema, API, auth, security rules, route guards, deployment, activity tracking, dashboards, formulas, scoring, compensation, CRM integration, package/config/generated-artifact work, implementation prompt creation, approval, or merge.
RATIONALE: The first living ZPE product foundation should persist a person with a target while preserving source authority, implementation containment, B034 learning feedback, and human review.
ENFORCEMENT: If a requested change exceeds B035, stop and route the new work through current ACTIVE source before planning or implementing.
