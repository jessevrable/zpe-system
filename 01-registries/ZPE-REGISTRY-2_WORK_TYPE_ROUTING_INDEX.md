DOC_ID: ZPE-REGISTRY-2
DOC_TITLE: Work Type Routing Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.10
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-11-04
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- WORK_TYPE_ROUTING_INDEX
- AI_REQUEST_CLASSIFICATION
- TASK_BASED_SOURCE_DISCOVERY
- REQUIRED_READING_BY_WORK_TYPE
- ROUTING_CONFIDENCE_CONTROL
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_WORK_TYPE_ROUTING

OWNS:
- WORK_TYPE_ROUTE_INDEX
- REQUEST_CLASSIFICATION_RULES
- MINIMUM_REQUIRED_READING_BY_WORK_TYPE
- ROUTING_CONFIDENCE_BY_WORK_TYPE
- WORK_TYPE_ESCALATION_RULES
- NON_CONTROLLING_CONTEXT_RULES

DOES_NOT_OWN:
- REPOSITORY_SOURCE_FAMILY_INDEX
- BEHAVIOR_TOPIC_ROUTING_INDEX
- AUTHORITY_LANE_ROUTING_INDEX
- SOURCE_CREATION_PROTOCOL_STEPS
- DOMAIN_ARCHITECTURE_CONTRACTS
- APPLICATION_RUNTIME_BEHAVIOR
- BUSINESS_RULES
- FIRESTORE_SCHEMA
- SECURITY_RULES
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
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

RELATED_DOCS:
- 00-source-control/ZPE-GIT-003_STANDING_BOUNDED_AGENT_TEAM_MISSION_AUTHORIZATION_AMENDMENT.md
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-003_SOURCE_DEFINITION_ROADMAP_HELPER_INDEX.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-082_B078_RUNTIME_FIREBASE_AUTHENTICATION_IAM_SCOPE_AMENDMENT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.9

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- WORK_TYPE_ROUTING
- REQUEST_CLASSIFICATION
- AI_RETRIEVAL
- REQUIRED_READING
- ROUTING_CONFIDENCE
- DRIFT_CONTROL

---

SECTION_ID: WORK_TYPE_ROUTING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- WORK_TYPE_ROUTING_INDEX
- AI_REQUEST_CLASSIFICATION

STATEMENT:
ZPE-REGISTRY-2 maps user request types to required source-reading routes so AI systems can determine what to read before answering questions, creating source, modifying source, explaining behavior, planning build work, doing implementation work, or investigating drift.

DOCTRINE:
AI systems must classify the work type before selecting source documents when a user request affects architecture, behavior explanation, source changes, build planning, implementation, or drift investigation.

DOCTRINE:
Work-type routing determines the minimum required reading set for the kind of work being requested.

DOCTRINE:
Work-type routing does not replace behavior-topic routing, authority-lane routing, domain source indexes, build-readiness indexes, source-creation protocol, source-definition helper indexes, or owning source documents.

RULE_TYPE: INVARIANT
RULE_ID: WORK_TYPE_ROUTE_BEFORE_SOURCE_SELECTION
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DISCOVERY
- SOURCE_WORK
STATEMENT: AI systems must determine the work type before selecting source documents for source, architecture, behavior, build, implementation, or drift work.
RATIONALE: The same source document may be relevant differently depending on requested work type.
ENFORCEMENT: If work type cannot be classified, name the routing gap before making binding claims.

---

SECTION_ID: REQUEST_CLASSIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AI_REQUEST_CLASSIFICATION
- SOURCE_READING_ROUTES

APPROVED_WORK_TYPES:
- SESSION_BOOTSTRAP
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
- BEHAVIOR_QUESTION
- AUTHORIZATION_REVIEW
- ROSTER_OR_REP_STATUS_REVIEW
- WORKFLOW_REVIEW
- DATA_TRUTH_REVIEW
- FRESHNESS_OR_SYNC_REVIEW
- COMPUTATION_REVIEW
- EXCEPTION_OR_OVERRIDE_REVIEW
- BUG_OR_DRIFT_INVESTIGATION
- BUILD_PLANNING
- IMPLEMENTATION_EXECUTION
- README_OR_BOOTSTRAP_UPDATE
- DEPENDENCY_MAP_REVIEW
- VOCABULARY_REVIEW

CLASSIFICATION_RULE:
Classify by requested outcome, not by keywords alone.

CLASSIFICATION_RULE:
If the user asks to create, rewrite, move, rename, reclassify, supersede, archive, or approve source, classify as source work before behavior-specific work.

CLASSIFICATION_RULE:
If the user asks which source area, source gap, source document, or repository source target should be considered next, classify through source work first and treat ZPE-BUILD-003 as optional helper context only.

CLASSIFICATION_RULE:
If the user asks why something behaves a certain way, classify as BEHAVIOR_QUESTION even when the question mentions a domain, UI surface, or implementation symptom.

CLASSIFICATION_RULE:
If the user asks who can see, edit, approve, submit, mutate, calculate, synchronize, or control truth, classify as AUTHORIZATION_REVIEW or the narrower authority-adjacent work type when applicable.

CLASSIFICATION_RULE:
If the user asks whether a rep is active, inactive, archived, test, deletable, reusable, historically preserved, or eligible for roster/rep status interpretation, classify as ROSTER_OR_REP_STATUS_REVIEW unless source creation, source modification, or source migration is requested.

CLASSIFICATION_RULE:
If the user asks what to build next, classify as BUILD_PLANNING unless a specific implementation target is already explicitly approved.

CLASSIFICATION_RULE:
If the user asks to perform runtime implementation work, classify as IMPLEMENTATION_EXECUTION.

HIGH_CONTROL_ORDER:
1. SOURCE_MIGRATION
2. SOURCE_DOCUMENT_CREATION
3. SOURCE_DOCUMENT_MODIFICATION
4. IMPLEMENTATION_EXECUTION
5. BUILD_PLANNING
6. BUG_OR_DRIFT_INVESTIGATION
7. BEHAVIOR_QUESTION
8. AUTHORIZATION_REVIEW
9. ROSTER_OR_REP_STATUS_REVIEW
10. WORKFLOW_REVIEW
11. DATA_TRUTH_REVIEW
12. FRESHNESS_OR_SYNC_REVIEW
13. COMPUTATION_REVIEW
14. EXCEPTION_OR_OVERRIDE_REVIEW
15. VOCABULARY_REVIEW
16. DEPENDENCY_MAP_REVIEW
17. SESSION_BOOTSTRAP

RULE_TYPE: REQUIREMENT
RULE_ID: CLASSIFY_BY_REQUESTED_OUTCOME
APPLIES_TO:
- AI_REQUEST_CLASSIFICATION
STATEMENT: Work type must be classified by the user's requested outcome, not by surface keywords alone.
RATIONALE: Keyword routing can select adjacent but non-controlling source.
ENFORCEMENT: If requested outcome is ambiguous, name the ambiguity and use the safest high-control route.

---

SECTION_ID: GLOBAL_MINIMUM_READING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_READING_ROUTES
- AI_SESSION_SOURCE_ROUTING

GLOBAL_READ_FIRST:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md

GLOBAL_RULE:
For source work, migration work, behavior explanations, authority reviews, build planning, implementation work, and drift investigation, read the source-control foundation and repository source index before domain or build-readiness source.

GLOBAL_RULE:
If the user provides a direct repository path, read that path, but still apply source-control doctrine before making binding claims.

GLOBAL_RULE:
If a required route document has not yet been created, name the missing route and proceed only within the limits allowed by source-control doctrine.

MISSION_OPERATING_MODE_READING:
For a scoped owner task, additionally read ACTIVE ZPE-GIT-001 CODEX_AI_AGENT_OPERATING_PROTOCOL and CODEX_PRE_PR_HARD_STOP_RULES, ACTIVE ZPE-GIT-002 resource guidance, and ACTIVE ZPE-PATCH-001 WRITE_APPROVAL_BOUNDARIES before patch writes. Classify each work type and read its normal directly owning target source. This operating mode is not a new product authorization route. Owner task records are approval evidence, not new source documents, and CI cannot authenticate a caller-supplied reference.

MISSION_ADOPTION_CONTEXT:
ZPE-GIT-003 is optional DRAFT context for reviewing the one-time operating-policy amendment. It is not required current authority for mission execution and cannot supply owner approval.

---

SECTION_ID: WORK_TYPE_ROUTES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- WORK_TYPE_ROUTE_INDEX
- MINIMUM_REQUIRED_READING_BY_WORK_TYPE

WORK_TYPE_ROUTE:
ROUTE_ID: WT_SESSION_BOOTSTRAP
WORK_TYPE: SESSION_BOOTSTRAP
READ_WHEN:
- start from repo
- continue project
- bootstrap session
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
OUTPUT_REQUIREMENT:
State routing confidence and name missing required indexes.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_SOURCE_DOCUMENT_CREATION
WORK_TYPE: SOURCE_DOCUMENT_CREATION
READ_WHEN:
- create source doc
- create next doc
- generate full doc
- add doctrine, registry, index, contract, map, or checklist
- ask what source area should be considered next
- ask what source gap should be reviewed next
- ask what source document should be defined next
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- applicable domain or build-readiness source index
- applicable source family route in ZPE-REGISTRY-1
CONDITIONAL_REQUIRED_READING:
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md when creating or changing source for Cloud Run hosting, build or runtime service identity, regional source transport, hosted verification, or main-only deployment.
- 20-build-readiness/ZPE-BUILD-082_B078_RUNTIME_FIREBASE_AUTHENTICATION_IAM_SCOPE_AMENDMENT.md when reviewing the proposed B078 runtime Firebase Auth IAM amendment; DRAFT and non-controlling until separately promoted.
OPTIONAL_ORIENTATION_READ:
- 20-build-readiness/ZPE-BUILD-003_SOURCE_DEFINITION_ROADMAP_HELPER_INDEX.md when the user asks what source area, source gap, source document, or repository source target should be considered next.
REQUIRED_ACTIONS:
- classify change under ZPE-004
- confirm target folder under ZPE-003 and ZPE-005
- confirm DOC_ID family and next number
- produce skeleton checkpoint when scope is material
- verify created file by reading it back
- update affected indexes, routes, and maps
RESPONSE_RULE:
ZPE-BUILD-003 may orient next-source discussion but does not replace ZPE-REGISTRY-5 source creation mechanics.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_SOURCE_DOCUMENT_MODIFICATION
WORK_TYPE: SOURCE_DOCUMENT_MODIFICATION
READ_WHEN:
- update source doc
- revise source
- amend contract
- tighten doctrine
- change wording in source
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- target source document
- applicable source family, domain index, or build-readiness index
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
CONDITIONAL_REQUIRED_READING:
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md when modifying the adopted Goals private-scenario, ten-entered-date, frozen daily-goal cutoff or agency retirement scope after its approved merge. Read GOALS-001/002, COMP-002, B059/B064/B065/B087 and their input/authority owners; B089 status alone grants no runtime authority.
- 20-build-readiness/ZPE-BUILD-090_PEOPLE_PROFILE_AND_MANAGER_REP_SCOPED_SOURCE_CANDIDATE.md when modifying the adopted People table, person profile, hire date, access role, Manager own-Rep or Goals entry scope after its approved merge. Read B065/B077/B083/B084/B087, AUTH-004 and GOALS-001; B090 status alone grants no runtime authority.
- 20-build-readiness/ZPE-BUILD-091_PEOPLE_DIALOG_SAVE_AND_POSITION_TIMING_AMENDMENT.md as the scoped ACTIVE People dialog Save and person Position timing amendment after its approved reviewed adoption merge; current main remains controlling before that merge.
REQUIRED_ACTIONS:
- classify change before editing
- identify direct edit, scoped CHANGE, migration, or cleanup path
- update indexes, routes, and maps when routing changes
- verify modified file by reading it back

WORK_TYPE_ROUTE:
ROUTE_ID: WT_SOURCE_MIGRATION
WORK_TYPE: SOURCE_MIGRATION
READ_WHEN:
- migrate repo
- move files
- rename docs
- reclassify docs
- Option B
- retrieval-first structure
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- target old source document
- target source family or domain index when available
REQUIRED_ACTIONS:
- classify migration action
- preserve traceability from old DOC_ID/path to new DOC_ID/path
- avoid duplicate active truth
- verify new path
- remove, supersede, archive, or exclude old path from current routing
- update repository index and domain index

WORK_TYPE_ROUTE:
ROUTE_ID: WT_BEHAVIOR_QUESTION
WORK_TYPE: BEHAVIOR_QUESTION
READ_WHEN:
- why does this behave this way
- why does this update or not update
- why is this visible
- why is this stale
- why does this output differ
- where is this behavior defined
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- applicable repository source family route
- directly owning behavior source document
RESPONSE_RULE:
Explain behavior from owning source documents only. Use implementation observations as non-controlling context unless implementation source owns the behavior.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_AUTHORIZATION_REVIEW
WORK_TYPE: AUTHORIZATION_REVIEW
READ_WHEN:
- who can see this
- who can edit this
- who can approve this
- who can submit this
- role and scope questions
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- authorization source family route in ZPE-REGISTRY-1
- directly owning authorization source document
RESPONSE_RULE:
Do not infer action authority from visibility, role, route access, UI button visibility, authentication, or roster/rep status.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_ROSTER_OR_REP_STATUS_REVIEW
WORK_TYPE: ROSTER_OR_REP_STATUS_REVIEW
READ_WHEN:
- roster status
- rep status
- active rep
- inactive rep
- archived rep
- test rep
- historical rep preservation
- rep deletion
- rep id reuse
- roster/rep status transition
- roster/rep record
- rep record
- roster read model
- roster/rep read model
- roster/rep display projection
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- lifecycle source family route in ZPE-REGISTRY-1
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
CONDITIONAL_REQUIRED_READING:
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md when status affects or is confused with authorization, role/scope, truth validity, sync, computation, or exception authority.
RESPONSE_RULE:
Separate roster/rep status and record/read-model interpretation from identity mapping, authorization, authoritative-state validity/invalidation, synchronization topology, computation authority, schema, payloads, APIs, UI state, auth claims, and implementation behavior.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_WORKFLOW_REVIEW
WORK_TYPE: WORKFLOW_REVIEW
READ_WHEN:
- how does workflow run
- official completion point
- workflow trigger
- what happens after submission
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- applicable source family route in ZPE-REGISTRY-1
- applicable domain source index
- directly owning workflow source document
RESPONSE_RULE:
Identify trigger, validation boundary, official completion boundary, downstream propagation, and owning source.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_DATA_TRUTH_REVIEW
WORK_TYPE: DATA_TRUTH_REVIEW
READ_WHEN:
- source of truth
- official state
- correct value
- trusted number
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- truth source family route in ZPE-REGISTRY-1
- directly owning truth source document
- applicable vocabulary source
RESPONSE_RULE:
Separate operational source of truth, visible state, official state, synchronized state, stale state, export-safe state, derived state, roster/rep status, and authoritative-state lifecycle validity.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_FRESHNESS_OR_SYNC_REVIEW
WORK_TYPE: FRESHNESS_OR_SYNC_REVIEW
READ_WHEN:
- stale state
- sync lag
- propagation
- refresh behavior
- recalculation behavior
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- synchronization source family route in ZPE-REGISTRY-1
- directly owning synchronization source document
- truth/freshness source
- applicable vocabulary source
RESPONSE_RULE:
Separate propagation, synchronization, recalculation, reconciliation, refresh, officiality, finalization, and roster/rep status transition meaning.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_COMPUTATION_REVIEW
WORK_TYPE: COMPUTATION_REVIEW
READ_WHEN:
- how is this calculated
- why is this total different
- canonical calculation
- derived state
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- computation source family route in ZPE-REGISTRY-1
- directly owning computation source document
RESPONSE_RULE:
Separate canonical calculation authority from local display formulas, source truth, and roster/rep status interpretation.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_EXCEPTION_OR_OVERRIDE_REVIEW
WORK_TYPE: EXCEPTION_OR_OVERRIDE_REVIEW
READ_WHEN:
- exception
- override
- temporary deviation
- emergency deviation
- normal workflow deviation
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- exception source family route in ZPE-REGISTRY-1
- directly owning exception or override source document
- applicable authorization source when actors/actions are involved
RESPONSE_RULE:
Do not treat exceptions or overrides as baseline behavior or roster/rep status ownership.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_BUG_OR_DRIFT_INVESTIGATION
WORK_TYPE: BUG_OR_DRIFT_INVESTIGATION
READ_WHEN:
- something seems wrong
- contradiction
- docs aligned
- audit this
- verify upload
- check drift
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- affected source documents
RESPONSE_RULE:
Name whether issue is content conflict, path mismatch, status mismatch, missing index, stale route, duplicate truth, or implementation mismatch.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_BUILD_PLANNING
WORK_TYPE: BUILD_PLANNING
READ_WHEN:
- what should we build next
- ready to build
- build sequence
- plan next build
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
CONDITIONAL_REQUIRED_READING:
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md when Agency Setup unified user setup, ADMIN authority, verified first-sign-in linking, optional Rep Profile, unified save, deactivation, bootstrap, setup audit, or the B077 implementation target is affected.
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md when Cloud Run hosting, build identity and IAM, regional source transport, runtime service identity, ADC, Firebase authorized domains, hosted verification, continuous deployment, or CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING is affected.
- 20-build-readiness/ZPE-BUILD-082_B078_RUNTIME_FIREBASE_AUTHENTICATION_IAM_SCOPE_AMENDMENT.md when planning the proposed runtime Firebase session IAM role; DRAFT review context only until a separate source decision.
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md for the scoped Goals source after its separately approved adoption merge and its shared People handoff. Source status does not authorize runtime.
- 20-build-readiness/ZPE-BUILD-090_PEOPLE_PROFILE_AND_MANAGER_REP_SCOPED_SOURCE_CANDIDATE.md for the scoped People source after its separately approved adoption merge, read with B065/B077/B083/B084/B087, AUTH-004 and GOALS-001. Source status does not authorize runtime.
OPTIONAL_ORIENTATION_READ:
- 20-build-readiness/ZPE-BUILD-003_SOURCE_DEFINITION_ROADMAP_HELPER_INDEX.md when the user asks about source-definition order, source gaps, or next-source-area orientation rather than runtime implementation planning.
RESPONSE_RULE:
Do not claim to know the next build target unless a build-readiness or build-target route identifies it, or the user explicitly specifies the target. If current target state is NO_APPROVED_TARGET, provide readiness state and candidate target options only. ZPE-BUILD-003 may provide source-definition orientation only and does not select or approve build targets.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_IMPLEMENTATION_EXECUTION
WORK_TYPE: IMPLEMENTATION_EXECUTION
READ_WHEN:
- runtime implementation is requested
- deployment work is requested
- runtime schema work is requested
- application changes are requested
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- directly owning source documents for target
CONDITIONAL_REQUIRED_READING:
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md for `AUGUST_MVP_AGENCY_SETUP_UNIFIED_USER_AND_FIRST_SIGN_IN_TRANCHE`. Include the bounded allowed-user app-admission, Login and account-presentation scope without expanding role authority.
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md when Agency Setup reliability or no-history deletion is affected. Read this ACTIVE scoped amendment with B077, B083, AUTH-004, IDENTITY-001, LIFECYCLE-001, B073 and B075; it controls only its declared AMENDS scope and does not authorize merge, deployment or live deletion.
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md for `CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING`, including explicit manual and trigger build identity and exact regional source transport.
- 20-build-readiness/ZPE-BUILD-082_B078_RUNTIME_FIREBASE_AUTHENTICATION_IAM_SCOPE_AMENDMENT.md for any runtime Firebase Auth IAM execution proposal under that target, as DRAFT non-controlling review context until separately promoted; no IAM action is authorized by this route.
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md for zero-as-blank and autosave work, as an ACTIVE scoped amendment to ACTIVITY-001/003 and B073 once merged to main; read with TIME-001. This route grants no implementation, migration or production-write authority by itself.
- 20-build-readiness/ZPE-BUILD-086_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT.md for ADMIN selected-rep Activity reads, existing-row amendment or bounded absent-day create, as an ACTIVE scoped amendment to AUTH-004, B062, B073 and B077 once its revised source is adopted and merged to main; read with AUTH-001/002, ACTIVITY-001/004/005, B083 and B085. This route grants no live cross-rep permission or implementation authority by itself; an otherwise eligible ADMIN create has no extra historical cutoff, and future dates remain blocked.
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md for the bounded Setup/goals/actuals target and proposed Home/calendar extension. After separate source adoption and merge, invoke the compact read-only Home/Setup editor/People presentation/Activity visibility slice separately from durable per-Rep added-working-date intent for Rep projection counts. Read with B053/B059/B060/B061/B063/B064/B065/B077/B083/B085/B086, GOALS-001, TIME-001, AUTH-002/003/004, ACTIVITY-004/006, OUTPUT-003, TRUTH-001 and COMP-002. Preserve existing Rep numerator, elapsed-through-today policy and arithmetic; no numeric agency forecast, historical pyramid/OOO change, future Activity, Leaderboard feed, runtime merge, deployment or production-data authority follows.
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md when reviewing Goals private planning, the shared daily-goal cutoff or agency retirement runtime work. B089 controls only its declared scope after separately approved adoption merge; implementation remains blocked until that merge, a concrete shared launch month, and refreshed bounded runtime authority.
- 20-build-readiness/ZPE-BUILD-090_PEOPLE_PROFILE_AND_MANAGER_REP_SCOPED_SOURCE_CANDIDATE.md when reviewing People runtime work. B090 controls only its declared scope after separately approved adoption merge; implementation remains blocked until that merge, the coordinated B089 handoff, and refreshed bounded runtime authority.
RESPONSE_RULE:
Implementation execution requires explicit approval. Source approval and target routing alone are not implementation approval.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_README_OR_BOOTSTRAP_UPDATE
WORK_TYPE: README_OR_BOOTSTRAP_UPDATE
READ_WHEN:
- update README
- change startup sequence
- bootstrap protocol
- new session prompt
MINIMUM_REQUIRED_READING:
- README.md
- GLOBAL_READ_FIRST
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
RESPONSE_RULE:
README controls bootstrap protocol but must not become a complete duplicate source index.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_DEPENDENCY_MAP_REVIEW
WORK_TYPE: DEPENDENCY_MAP_REVIEW
READ_WHEN:
- dependency map
- impact analysis
- relationship graph
- what depends on what
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- system graph source family route in ZPE-REGISTRY-1
- applicable dependency map
RESPONSE_RULE:
Dependency maps route and clarify relationships but do not replace owning source documents.

WORK_TYPE_ROUTE:
ROUTE_ID: WT_VOCABULARY_REVIEW
WORK_TYPE: VOCABULARY_REVIEW
READ_WHEN:
- define term
- vocabulary
- semantic distinction
- does this term contradict
MINIMUM_REQUIRED_READING:
- GLOBAL_READ_FIRST
- vocabulary source family route in ZPE-REGISTRY-1
- applicable vocabulary source document
RESPONSE_RULE:
Vocabulary clarifies meaning; owning behavior docs control behavior.

SCOPED_AMENDMENT_REFERENCE: 20-build-readiness/ZPE-BUILD-092_HOME_COMPLETED_WORKDAY_PROJECTION_AMENDMENT.md
SCOPED_AMENDMENT_LIMIT: After its approved reviewed adoption merge, B092 controls only Home personal Projected Finish using matching Activity/capacity dates through yesterday before the owner-confirmed 17:00 America/Chicago cutoff and through today at or after it, with floor-only whole-item display. Read B053, B087, B060, TIME-001 and COMP-002 first. Stats and all unlisted consumers retain current semantics. Current main controls before merge; source adoption grants no runtime merge, deployment or live-data authority.

SCOPED_AMENDMENT_REFERENCE: 20-build-readiness/ZPE-BUILD-093_HOME_REDESIGN_AND_ADMIN_OPERATING_OVERVIEW_AMENDMENT.md
SCOPED_AMENDMENT_LIMIT: After reviewed adoption merge, B093 controls the bounded Rep Home first draft and Admin operating overview/selected-Rep display. Read B053/B055/B063/B064, B089/B092 and unchanged owners first. No private-plan sharing, retired agency scorecard, runtime merge or deployment follows.

---
SECTION_ID: ROUTING_ESCALATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- WORK_TYPE_ESCALATION_RULES

ESCALATION_RULE:
When multiple work types apply, route through the highest-control applicable work type first.

ESCALATION_RULE:
Source migration outranks source creation, source modification, behavior explanation, and build planning.

ESCALATION_RULE:
Implementation execution outranks build planning and requires explicit implementation approval.

ESCALATION_RULE:
Behavior questions that involve authority must also route through authority-lane routing.

ESCALATION_RULE:
Behavior questions that involve roster/rep status, historical rep preservation, or active/inactive/archived/test interpretation must also route through lifecycle source.

ESCALATION_RULE:
Behavior questions that involve truth, freshness, synchronization, computation, or exceptions must also route through the matching source family.

RULE_TYPE: REQUIREMENT
RULE_ID: ESCALATE_TO_HIGHER_CONTROL_WORK_TYPE
APPLIES_TO:
- AI_REQUEST_CLASSIFICATION
STATEMENT: When a request fits multiple work types, AI systems must route through the highest-control applicable work type first.
RATIONALE: High-control work types carry stricter source, approval, and update requirements.
ENFORCEMENT: Do not answer through a lower-control route when a higher-control route is triggered.

---

SECTION_ID: NON_CONTROLLING_CONTEXT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- WORK_TYPE_NON_CONTROLLING_CONTEXT_RULES

NON_CONTROLLING_CONTEXT:
- prior chat memory
- implementation observation
- UI screenshots
- generated inventory
- old-path pending migration entries
- historical documents
- superseded documents
- rejected documents
- exports or reports
- visible UI state
- cache state

CONTEXT_RULE:
Non-controlling context may help locate or explain issues but must not control source truth.

CONTEXT_RULE:
Prior chat memory must not override repository source.

CONTEXT_RULE:
Implementation observation must not override owning source documents unless implementation source is explicitly controlling for the requested scope.

CONTEXT_RULE:
Generated inventory may locate files but must not define source authority.

RULE_TYPE: INVARIANT
RULE_ID: NON_CONTROLLING_CONTEXT_CANNOT_DEFINE_SOURCE_TRUTH
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DISCOVERY
STATEMENT: Non-controlling context must not define current source truth.
RATIONALE: Context can assist retrieval but cannot replace controlled source.
ENFORCEMENT: Use source status, scope, metadata, indexes, and owning documents for binding claims.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- WORK_TYPE_ROUTING_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index defines request classification rules.
- The index defines approved work types.
- The index defines global minimum reading.
- The index defines routes for source creation, modification, and migration.
- The index allows optional helper orientation for next-source-area and source-gap questions without replacing source-creation protocol.
- The index defines routes for behavior, authorization, roster/rep status, workflow, data truth, freshness/sync, computation, and exception reviews.
- The index defines routes for bug/drift investigation.
- The index defines routes for build planning and implementation execution using current build-readiness source.
- The index requires B077 for Agency Setup unified-user and first-sign-in build or implementation work.
- The index requires B078 for current-main Cloud Run continuous-hosting, explicit build identity, and regional source-transport build or implementation work.
- The index defines routes for README/bootstrap updates, dependency map review, and vocabulary review.
- The index defines escalation rules.
- The index defines non-controlling context rules.
- The index does not define domain behavior.
- The index does not authorize implementation execution.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- WORK_TYPE_ROUTING_INDEX
- AI_RETRIEVAL

RULE_TYPE: INVARIANT
RULE_ID: WORK_TYPE_ROUTING_PRECEDES_DOMAIN_SELECTION
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DISCOVERY
STATEMENT: Work-type routing must precede domain source selection when the user request involves source creation, source modification, source migration, behavior explanation, authority review, roster/rep status review, build planning, implementation execution, or drift investigation.
RATIONALE: Work type determines required reading and update obligations.
ENFORCEMENT: Domain selection without work-type routing is provisional unless the user provides a direct path and asks for limited inspection.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_AND_IMPLEMENTATION_REQUIRE_SOURCE_CONTROLLED_ROUTES
APPLIES_TO:
- BUILD_PLANNING
- IMPLEMENTATION_EXECUTION
STATEMENT: Build planning and implementation execution must not proceed from memory, title guessing, or apparent document order; they require source-controlled build/readiness routes or explicit user-specified implementation target and approval.
RATIONALE: Build sequencing is high-risk and must be source-controlled.
ENFORCEMENT: If build or implementation routes are missing, name the gap before recommending or executing work.
