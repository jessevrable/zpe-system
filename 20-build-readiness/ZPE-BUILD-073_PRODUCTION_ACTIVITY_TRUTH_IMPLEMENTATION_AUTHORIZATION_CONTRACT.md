DOC_ID: ZPE-BUILD-073
DOC_TITLE: Production Activity Truth Implementation Authorization Contract
DOC_TYPE: BUILD_READINESS_CONTRACT
STATUS: ACTIVE
VERSION: 1.5
CREATED_DATE: 2026-07-06
LAST_UPDATED: 2026-10-29
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE_IMPLEMENTATION_BOUNDARY
- FIRST_PRODUCTION_ACTIVITY_TRUTH_SLICE_ALLOWED_ARTIFACT_CLASSIFICATION
- FIRST_PRODUCTION_ACTIVITY_TRUTH_SLICE_BLOCKED_ARTIFACT_CLASSIFICATION
- FIRESTORE_IMPLEMENTATION_CONTAINMENT_BOUNDARY
- CURRENT_REP_SELF_ENTRY_PRODUCTION_WRITE_BOUNDARY
- CURRENT_REP_PERSONAL_PRODUCTION_READ_BOUNDARY
- PERSONAL_COMPUTE_ON_READ_IMPLEMENTATION_BOUNDARY
- PRODUCTION_PROTECTED_STATE_IMPLEMENTATION_EXPECTATIONS
- DOWNSTREAM_NON_CONSUMPTION_IMPLEMENTATION_BOUNDARY
- FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY

OWNS:
- B073_PURPOSE
- B073_SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY
- IMPLEMENTATION_AUTHORIZATION_DECISION
- FUTURE_ALLOWED_ARTIFACT_CLASS_BOUNDARY
- FUTURE_BLOCKED_ARTIFACT_CLASS_BOUNDARY
- FIRESTORE_CONTAINMENT_REQUIREMENTS
- CURRENT_REP_SELF_ENTRY_WRITE_REQUIREMENTS
- CURRENT_REP_PERSONAL_READ_REQUIREMENTS
- PERSONAL_CALCULATION_IMPLEMENTATION_REQUIREMENTS
- PROTECTED_STATE_IMPLEMENTATION_REQUIREMENTS
- DOWNSTREAM_NON_CONSUMPTION_REQUIREMENTS
- FUTURE_VALIDATION_EXPECTATIONS
- B073_SOURCE_PR_CONTAINMENT
- B073_ACCEPTANCE_CHECK
- B073_FINAL_RULE

DOES_NOT_OWN:
- CURRENT_RUN_IMPLEMENTATION_EXECUTION
- APPLICATION_RUNTIME_BEHAVIOR_IN_THIS_PR
- FRONTEND_IMPLEMENTATION_IN_THIS_PR
- BACKEND_IMPLEMENTATION_IN_THIS_PR
- DATABASE_IMPLEMENTATION_IN_THIS_PR
- FIRESTORE_COLLECTION_DESIGN
- FIRESTORE_DOCUMENT_PATH_DESIGN
- FIRESTORE_FIELD_DESIGN
- FIRESTORE_INDEX_DESIGN
- DTO_DESIGN
- API_DESIGN
- SERVER_ACTION_DESIGN
- AUTHENTICATION_IMPLEMENTATION_IN_THIS_PR
- AUTHORIZATION_IMPLEMENTATION_IN_THIS_PR
- SECURITY_RULE_IMPLEMENTATION_IN_THIS_PR
- ROUTE_GUARD_IMPLEMENTATION_IN_THIS_PR
- DEPLOYMENT_WORKFLOWS
- DATA_IMPORT_PIPELINES
- MIGRATION_SCRIPTS
- EXECUTABLE_TEST_IMPLEMENTATION_IN_THIS_PR
- PACKAGE_OR_DEPENDENCY_CHANGES_IN_THIS_PR
- GENERATED_INVENTORY
- LEADERBOARD_CONSUMPTION
- COMPETITION_CONSUMPTION
- OPERATING_OVERVIEW_OFFICIAL_METRICS_CONSUMPTION
- REPORTS
- EXPORTS
- COMPENSATION_OR_PAY_PLAN_BEHAVIOR
- CRM_INTEGRATIONS
- ALLSTATE_INTEGRATIONS
- IMPLEMENTATION_EXECUTION_APPROVAL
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
- ZPE-BUILD-038
- ZPE-BUILD-066
- ZPE-BUILD-067
- ZPE-BUILD-068
- ZPE-BUILD-069
- ZPE-BUILD-070
- ZPE-BUILD-071
- ZPE-BUILD-072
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
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- 20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md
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
- 20-build-readiness/ZPE-BUILD-071_PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md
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
- ZPE-BUILD-087
- ZPE-BUILD-084
- ZPE-BUILD-085
- ZPE-BUILD-086
- ZPE-BUILD-088

TAGS:
- BUILD_READINESS
- IMPLEMENTATION_AUTHORIZATION
- PRODUCTION_ACTIVITY_TRUTH
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
- FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY
- FIRESTORE
- AUTH_SECURITY_BOUNDARY
- CURRENT_REP_SELF_ENTRY
- PERSONAL_READBACK
- COMPUTE_ON_READ
- PROTECTED_STATE
- DOWNSTREAM_NON_CONSUMPTION
- SOURCE_ONLY
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B073_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION

STATEMENT:
ZPE-BUILD-073 defines the source-only implementation authorization boundary for the first production Activity truth slice after ZPE-BUILD-072 selected Firestore as the bounded provider and defined conceptual record-family, auth/security, write/read, calculation, protected-state, validation, and downstream non-expansion decisions.

SKELETON_CHECKPOINT:
DOC_ID `ZPE-BUILD-073`, target path `20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md`, source family `20-build-readiness`, work type `SOURCE_DOCUMENT_CREATION` with implementation-gate route update, source-only scope, status ACTIVE, LAST_APPROVED PENDING, target `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION`, routing impact to ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002, with no current-run app/runtime/schema/auth/security/deployment/generated/package/test changes.

DOCTRINE:
This document may authorize a future human-invoked implementation pass for `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE` only within the artifact classes, protected states, validation expectations, and downstream non-consumption boundaries defined here.

DOCTRINE:
This document does not execute implementation, approve its own merge, approve future PR merge, define exact Firestore collections, paths, fields, indexes, DTOs, API routes, server action signatures, auth claims, ACLs, security rules, route guards, deployment workflows, imports, migrations, or executable tests in this source PR.

DOCTRINE:
Implementation observations from current app-local Activity repository, browser-local durable storage, runtime placeholders, setup seed context, personal calculation helpers, and synthetic leaderboard are evidence only. They do not control production source truth or authorize widening the first production Activity truth slice.

RULE_TYPE: INVARIANT
RULE_ID: B073_IS_SOURCE_ONLY_IMPLEMENTATION_AUTHORIZATION
APPLIES_TO:
- B073
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION
STATEMENT: B073 is a source-only implementation authorization contract for future human-invoked implementation and must not modify runtime code, schema, auth/security rules, deployment, dependencies, generated inventory, or tests in the B073 source PR.
RATIONALE: The repository phase requires doctrine-first source routing before implementation execution.
ENFORCEMENT: If a B073 PR contains app/runtime/schema/auth/security/deployment/package/generated/test changes, treat the PR as outside B073 source containment.

---

SECTION_ID: B073_SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_BOUNDARY
- IMPLEMENTATION_EXECUTION_BOUNDARY

STATEMENT:
B073 closes the source handoff requested by B072 for implementation authorization. It does not perform or auto-start the authorized future implementation.

DOCTRINE:
Future implementation execution remains conditional on all of the following:
- B073 is reviewed and merged by a human.
- A future human request explicitly invokes implementation for `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE`.
- The implementation session re-reads the active source route set.
- The implementation stays inside B073 allowed artifact classes and blocked-scope constraints.
- Human review remains required for branch, PR, approval, promotion, and merge.

RULE_TYPE: INVARIANT
RULE_ID: B073_AUTHORIZATION_IS_NOT_EXECUTION
APPLIES_TO:
- IMPLEMENTATION_AUTHORIZATION_DECISION
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B073 authorization language must not be interpreted as current-run implementation execution, implementation approval without future human invocation, source promotion approval, PR approval, merge approval, auto-approval, or auto-merge.
RATIONALE: Source readiness and workflow success are evidence only; human review controls approval.
ENFORCEMENT: Any future implementation must cite the exact human implementation request and the active B073 route before changing runtime artifacts.

---

SECTION_ID: IMPLEMENTATION_AUTHORIZATION_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE

DECISION:
`AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION` is resolved by B073 as `AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY`.

DECISION:
After B073 is merged, `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE` may be implemented only when a future human explicitly requests implementation execution for that target and the implementation remains limited to current-rep self-entry official Activity row production persistence, trace/provenance, protected-state behavior, personal readback, and personal Home, Goals, and Rep Stats compute-on-read consumption.

DECISION:
The first production Activity truth slice must use Firestore only as the bounded provider selected by B072. Firestore selection is limited to this first Activity truth slice and does not create a general production provider decision for all ZPE data families.

RULE_TYPE: CONTRACT
RULE_ID: B073_AUTHORIZES_FUTURE_FIRST_PRODUCTION_ACTIVITY_TRUTH_SLICE_ONLY
APPLIES_TO:
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
- FUTURE_IMPLEMENTATION_EXECUTION
STATEMENT: A future human-invoked implementation may build the first production Activity truth slice only for current-rep self-entry writes, personal Activity readback, personal Home/Goals/Rep Stats compute-on-read consumption, trace/provenance, and protected-state behavior.
RATIONALE: B072 selected provider and conceptual boundaries only for this first bounded slice.
ENFORCEMENT: Any implementation outside the B073 artifact, behavior, and consumer boundaries requires new source before execution.

---

SECTION_ID: FUTURE_ALLOWED_ARTIFACT_CLASS_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_ALLOWED_ARTIFACT_CLASSES
- IMPLEMENTATION_CONTAINMENT

ACTIVE_SCOPED_AMENDMENT:
ZPE-BUILD-086 separately defines the server-authorized ADMIN selected-rep read, existing-row amendment and individually selected absent-day create artifact boundary once its revised source is adopted and merged to main. The B073 list below remains limited to the original current-Rep self-entry and personal-read slice; it must not be used as an ADMIN authorization shortcut. B086 permits an otherwise eligible ADMIN create on any valid past or current day without an extra historical cutoff; future dates remain blocked.

STATEMENT:
A future human-invoked B073 implementation may touch only artifact classes needed to implement the first production Activity truth slice.

ALLOWED_FUTURE_ARTIFACT_CLASSES:
- Firestore provider adapter artifacts required for the first production Activity truth slice.
- Activity production repository artifacts required to create, update, read, validate, and protect official Activity rows for current-rep self-entry.
- Runtime storage boundary and source-state artifacts required to distinguish production persisted Activity truth from app-local, dogfood, synthetic, private planning, and protected states.
- Activity validation, trace, provenance, and protected-state helper artifacts required by B069, B070, B071, B072, and B073.
- Personal read adapter artifacts required for Activity, Home, Goals, and Rep Stats current-rep personal consumption.
- Minimal server action or API route artifacts only if the future implementation determines they are required for safe production writes and they stay limited to current-rep self-entry Activity rows.
- Minimal auth/security boundary artifacts only if required to enforce current-rep self-entry, resolved identity, active primary mapping, active non-test owner rep, role/capability, and fail-closed protected states.
- Minimal config or environment artifacts only if required to connect the selected Firestore provider inside the first Activity truth slice boundary.
- Minimal package or dependency artifacts only if the Firestore SDK or equivalent required client dependency is absent and the future human implementation request explicitly permits dependency changes.
- Minimal executable validation artifacts only if the future implementation request authorizes tests/checks for the protected states and behavior classes listed in B073.

DOCTRINE:
Allowed future artifact classes are artifact classes only. B073 intentionally does not define exact files, folder names, collection names, document paths, fields, indexes, DTO shapes, route names, server-action signatures, auth claims, ACLs, security rules, or deployment steps.

RULE_TYPE: REQUIREMENT
RULE_ID: B073_ALLOWED_ARTIFACTS_ARE_MINIMAL_AND_SLICE_BOUND
APPLIES_TO:
- FUTURE_IMPLEMENTATION_EXECUTION
- ARTIFACT_CONTAINMENT
STATEMENT: Future implementation artifacts must be minimal, necessary for the first production Activity truth slice, and traceable to B073 allowed artifact classes.
RATIONALE: Source authorization must prevent broad provider, schema, app, or downstream expansion.
ENFORCEMENT: If an artifact class is not listed in B073 allowed future artifact classes, require new source before implementation.

---

SECTION_ID: FUTURE_BLOCKED_ARTIFACT_CLASS_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_BLOCKED_ARTIFACT_CLASSES
- DOWNSTREAM_SCOPE_CONTROL

ACTIVE_SCOPED_AMENDMENT:
ZPE-BUILD-086 narrows the ADMIN read and write exclusions below only for separately authorized same-agency ADMIN review of an eligible selected rep, revision-checked correction of an existing row and expected-absent creation of one selected nonfuture day after the revised source is adopted. Its source adoption does not grant live permission or implementation by itself. Bulk missing-day backfill, future dates, MANAGER expansion, shared outputs, imports, migrations, reports, exports and all other blocked classes remain blocked. B086 adds no historical cutoff for an otherwise eligible ADMIN create.

STATEMENT:
B073 does not authorize future implementation of artifacts or behavior outside the first production Activity truth slice.

BLOCKED_FUTURE_ARTIFACT_CLASSES:
- Leaderboard production Activity consumption.
- Competition production Activity consumption.
- Operating Overview official metric consumption.
- Reports, exports, compensation, pay plan, CRM, Allstate integration, public, or external consumption.
- Manager all-rep reads, admin all-rep reads, assigned-team shared views, selected-rep shared views, agency aggregates, or shared/team Activity outputs.
- Official goal mutation or goal persistence changes.
- Private planning persistence or shared private planning consumption.
- Competition setup, scoring, finalization, Hall of Fame, or audit/history behavior.
- Agency Allstate Item Override reads, writes, precedence, or display behavior.
- Bulk entry, import, backfill, migration, manager-assisted entry, admin amendment, older-row amendment, correction workflow, supersession workflow, or synthetic/dogfood/session row promotion.
- Broad Home, Activity, Goals, Rep Stats, Leaderboard, Competition, Operating Overview, Agency Setup, navigation, shell, or visual redesign.
- General provider abstraction, general Firestore platform foundation, or provider selection for data families outside the first production Activity truth slice.
- Deployment workflows, production operations runbooks, broad environment management, or external service integration beyond the minimum provider configuration required by the future implementation.

RULE_TYPE: INVARIANT
RULE_ID: B073_BLOCKS_DOWNSTREAM_AND_BROAD_ARTIFACT_EXPANSION
APPLIES_TO:
- FUTURE_IMPLEMENTATION_EXECUTION
- DOWNSTREAM_CONSUMERS
STATEMENT: B073 must not be used to implement downstream consumers, broad app surfaces, imports, migrations, manager/admin views, shared outputs, reports, integrations, compensation, competition, or provider-general platform behavior.
RATIONALE: B072 and B073 authorize only the first production Activity truth slice.
ENFORCEMENT: Future implementation PR review must reject or defer any blocked artifact class unless a later active source authorizes it.

---

SECTION_ID: FIRESTORE_CONTAINMENT_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FIRESTORE_IMPLEMENTATION_CONTAINMENT
- PRODUCTION_PROVIDER_BOUNDARY

STATEMENT:
The future implementation must keep Firestore contained to the first production Activity truth slice selected by B072.

REQUIREMENTS:
- Firestore usage must be explicitly described as first production Activity truth slice only.
- Supporting identity, rep, mapping, lifecycle, and role/capability contexts may be read or resolved only as required for current-rep self-entry authority and protected-state behavior.
- Supporting context representation must not become broad setup mutation, roster mutation, role mutation, team mutation, or manager/admin visibility behavior.
- Missing, unavailable, ambiguous, stale, unauthorized, inactive, test, or not-computable context must fail closed or render protected state.
- Firestore implementation constants, comments, or boundary names must prevent treating the slice as a general production persistence layer.

RULE_TYPE: INVARIANT
RULE_ID: B073_FIRESTORE_IS_FIRST_ACTIVITY_TRUTH_SLICE_ONLY
APPLIES_TO:
- FIRESTORE_IMPLEMENTATION
- PRODUCTION_ACTIVITY_TRUTH
STATEMENT: Firestore implementation authorized by B073 is limited to the first production Activity truth slice and must not be generalized to other data families or downstream consumers.
RATIONALE: B072 selected Firestore for a bounded provider decision only.
ENFORCEMENT: Future implementation that generalizes Firestore beyond this slice requires new source.

---

SECTION_ID: CURRENT_REP_SELF_ENTRY_WRITE_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CURRENT_REP_SELF_ENTRY_WRITE
- OFFICIAL_ACTIVITY_ROW_WRITE

ACTIVE_SCOPED_AMENDMENT:
ZPE-BUILD-085 extends entered-day and zero-as-blank meaning and confirmed autosave protection for this own-Rep path without erasing accepted zero-row history. ZPE-BUILD-086 defines separate same-agency ADMIN amendment of existing rows and expected-absent create of one selected nonfuture day, including any valid older date without an extra historical cutoff; it does not turn this self-entry path into an arbitrary selected-rep writer. Every B073 self-entry identity, mapping, lifecycle, validation, revision, trace, protected-state and B084 deletion-fence requirement remains applicable to self-entry.

STATEMENT:
The future production write path may create or update only the current mapped active non-test rep's own official Activity row.

REQUIREMENTS:
- The actor must be authenticated.
- The actor identity must resolve to a user identity.
- The user identity must resolve through one active primary user-to-rep mapping.
- The activity owner rep must be the mapped rep.
- The activity owner rep must be active and non-test.
- The actor must have the role/capability required for current-rep self-entry.
- The write action must be create or update for the current rep's own Activity row.
- The effective date must be inside the editable window: current month plus previous two calendar months.
- Future dates and dates outside the editable window must be blocked or protected.
- Activity metric values must be non-negative and match Activity metric meaning.
- Whole-count Activity metrics must remain whole counts.
- Premium values must remain currency-like non-negative values. For the B060 report-aligned extension after source adoption and separate implementation invocation, future premium entry preserves cents with at most two meaningful decimal places; reject excess precision rather than silently rounding. Preserve accepted cents through blur normalization, draft/change detection, save/readback, command equivalence and review/audit summaries. Existing stored whole-dollar values and prior revisions remain unchanged without inferred cents or migration; a later authorized correction may create a real new revision under the same write safeguards. COMP-002 owns exact monetary aggregation and final display rounding.
- Household Detail must remain required when Total Households Sold is 3 or more.
- Sold Allstate Premium and Sold Non-Allstate Premium detail completion must remain visible as completion/action-needed state rather than silently becoming final if missing.
- Accepted writes must preserve actor, owner rep, mapping, date, values, validation result, trace/provenance, created/updated timing, and edit/update distinction sufficient for reconstruction.
- Under ACTIVE B084, the authoritative current-Rep write transaction also rechecks the current user, Rep and mapping, shares the target deletion fence, records monotonic operational-Activity evidence on both user and Rep, and persists the indexed actor and owner references in the same transaction. This extends write protection without changing Activity values or meaning.
- Rejected writes must produce protected or rejection state and must not be stored or presented as successful official production truth.

DOCTRINE:
Blank or missing fields may support action-needed or protected completion state only where active source permits. Activity completion, saved-row absence and failed reads remain distinct. The expressly bounded B060/COMP-002 personal Stats consumption and B087 shared current-month official Home/Stats projected finish may use zero for unentered Activity after a successful authoritative read, including a confirmed empty result. This computes a statistical input; it does not create a stored zero row, clear missing premium detail, claim completed Activity or convert an unavailable read to zero. Outside those named consumers, missing or unavailable state remains protected unless owning source expressly permits another interpretation.

RULE_TYPE: INVARIANT
RULE_ID: B073_WRITE_PATH_IS_CURRENT_REP_SELF_ENTRY_ONLY
APPLIES_TO:
- OFFICIAL_ACTIVITY_ROW_WRITE
- AUTHORIZATION
STATEMENT: The first production Activity truth write path must be current-rep self-entry only and must fail closed for missing, ambiguous, inactive, test, unauthorized, unavailable, stale, invalid, or outside-window state.
RATIONALE: B072 permits only current-rep self-entry for the first write class.
ENFORCEMENT: Manager-assisted entry, admin amendment, older-row amendment, bulk entry, import, backfill, correction, supersession, or non-current-rep writes require later source.

SCOPED_AMENDMENT:
The B087 full-day OOO Activity editing candidate, only after separate adoption and bounded implementation invocation, adds a current scoped availability check inside the same authoritative own-Rep Activity write transaction. Exactly 0 working hours rejects creation or update as a business-state lock; positive hours or successful authoritative absence leave all ordinary write safeguards applicable. Failed, malformed, stale or foreign availability cannot become permission to write. Preserve accepted values, detail, revision, trace and operational history on rejection. B087 applies this same business condition to B086's separate ADMIN creation/amendment transactions without widening the own-Rep path or adding a permission. Availability restoration uses its existing authorized action, not an Activity write or a row rewrite.

---

SECTION_ID: CURRENT_REP_PERSONAL_READ_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CURRENT_REP_PERSONAL_READ
- PERSONAL_ACTIVITY_READBACK

ACTIVE_SCOPED_AMENDMENT:
ZPE-BUILD-086 defines a separate server-authorized ADMIN selected-rep read boundary, restricted to currently ACTIVE OPERATIONAL non-TEST reps in the actor's agency. This personal read path remains current mapped own-Rep only; the ADMIN overlay cannot be obtained by adding a selected owner parameter to it or by treating selected-rep rows as the ADMIN's personal Home, Goals or Stats identity. B073's downstream shared-output exclusions remain intact.

STATEMENT:
The future production read path may read production Activity truth only for the current authorized rep's personal Activity, Home, Goals, and Rep Stats surfaces.

REQUIREMENTS:
- Reads must resolve the authenticated actor and current rep context before returning production Activity rows.
- Reads must return only Activity rows owned by the current mapped active non-test rep.
- Missing identity/authority context, unavailable, unauthorized, stale, not-yet-loaded, invalid, not-computable or blocked reads must render protected state rather than zero, empty success or fallback shared data. A successfully verified own-Rep read with absent Activity is a distinct result: only B060/COMP-002 Stats and B087 shared current-month official Home/Stats projected finish may consume unentered Activity as zero without inventing a saved row.
- Activity readback may support Activity page saved-row display.
- Personal Home may consume current-rep Activity rows for personal progress and pace display only.
- Goals may consume current-rep Activity rows for official goal progress where official goal context is readable and for private planning display only where private planning remains private/non-shared.
- Rep Stats may consume current-rep Activity rows for personal day/week/month rollups and personal progress display only.

RULE_TYPE: INVARIANT
RULE_ID: B073_READ_PATH_IS_CURRENT_REP_PERSONAL_ONLY
APPLIES_TO:
- PRODUCTION_ACTIVITY_READ
- PERSONAL_OUTPUTS
STATEMENT: Production Activity rows authorized by B073 may be read only for current-rep personal Activity, Home, Goals, and Rep Stats behavior and must not feed shared, manager, admin, team, agency, public, report, export, competition, or integration outputs.
RATIONALE: B072 permits personal readback only for the first read class.
ENFORCEMENT: Broader reads require later source.

---

SECTION_ID: PERSONAL_CALCULATION_IMPLEMENTATION_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSONAL_COMPUTE_ON_READ
- DERIVED_VALUE_BOUNDARY

STATEMENT:
Personal calculations that consume the first production Activity truth slice must be compute-on-read unless later source authorizes materialization.

AUTHORIZED_PERSONAL_COMPUTE_ON_READ_AREAS:
- Monthly Sold Allstate Items total.
- Day, week, and month Activity rollups.
- Official goal progress where official goal context is readable.
- Pace, gap, and needed per remaining workday.
- Projected finish.
- Daily Activity goal hit display.
- Pyramid hit reference only where current Activity and daily goal context make it computable as personal display.

BLOCKED_CALCULATION_BEHAVIOR:
- Materialized production calculation cache.
- Shared derived outputs.
- Leaderboard scoring input.
- Competition scoring input.
- Operating Overview official metrics.
- Reports or exports.
- Compensation or pay-plan calculations.
- CRM or Allstate integration values.
- Private planning target persistence or shared private planning output.

RULE_TYPE: INVARIANT
RULE_ID: B073_PERSONAL_CALCULATIONS_ARE_COMPUTE_ON_READ
APPLIES_TO:
- PERSONAL_CALCULATIONS
- DERIVED_OUTPUTS
STATEMENT: B073-authorized calculations must remain current-rep personal compute-on-read values and must not create persisted derived truth or shared output.
RATIONALE: B072 selected compute-on-read posture for the first production Activity truth slice.
ENFORCEMENT: Any persisted derived output, cache, shared output, or downstream scoring use requires later source.

SCOPED_AMENDMENT:
The B060 report-aligned personal Stats extension and COMP-002 calculations may reuse the existing authorized own-Rep historical Activity read, selected-period calendar inputs and dated own-goal resolution. These remain personal compute-on-read outputs, not official Reports/Exports authority, cross-Rep analytics or persisted derived truth. B060/COMP-002 define zero-filled unentered statistical inputs and coverage, while B085 retains positive-only entered-day classification. Shared official Home/Stats projected finish remains current-month only; it uses zero after a successful confirmed-empty Activity read when required goal/calendar context and positive elapsed capacity are valid. Historical selected-month Stats may show actuals, the dated official goal, attainment and remaining, never a current-month forecast relabelled as historical. No new access right, presence metadata, backfill or history rewrite follows.

---

SECTION_ID: PROTECTED_STATE_IMPLEMENTATION_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_PROTECTED_STATE
- FAILURE_BEHAVIOR

STATEMENT:
The future implementation must preserve protected states instead of converting unavailable, unauthorized, invalid or not-computable state into success or zero. Confirmed missing Activity after a successful scoped read is zero only for the named B060/COMP-002 personal Stats consumption and B087 shared current-month official projected finish; it remains distinguishable from a saved zero row, failed read and missing required identity, goal or calendar context.

REQUIRED_PROTECTED_STATES:
- Firestore unavailable.
- Provider unavailable.
- Read failure.
- Write failure.
- Auth unavailable.
- Unauthorized actor.
- Unresolved user identity.
- Ambiguous user-to-rep mapping.
- Missing active primary user-to-rep mapping.
- Inactive rep.
- Test rep.
- Missing role or capability context.
- Invalid Activity row.
- Future date.
- Outside editable window.
- Stale or not-yet-loaded provider state.
- Missing lifecycle context.
- Missing official goal context.
- Missing Activity row where no accepted row exists, except its expressly sourced zero-valued computational use by B060/COMP-002 Stats and B087 shared current-month official projected finish after a successful read.
- Calculation not computable.
- Schema or version mismatch.
- Import, seed, or migration incomplete.
- Downstream consumer blocked by source.

DOCTRINE:
A missing official Activity row is not a persisted zero row. The implementation must distinguish successful absence from an accepted zero-valued row and from a failed read. B060/COMP-002 and B087 may compute the named zero-filled personal outputs from successful absence without writing a row or claiming saved Activity.

RULE_TYPE: INVARIANT
RULE_ID: B073_PROTECTED_STATES_MUST_NOT_COLLAPSE_TO_ZERO
APPLIES_TO:
- PRODUCTION_PROTECTED_STATE
- PERSONAL_READBACK
- PERSONAL_CALCULATIONS
STATEMENT: Unavailable, invalid, unauthorized, stale or not-computable production state and missing required context must remain protected or action-needed, never zero, success, fallback seed or shared output. The only confirmed-absence exception here is the explicit B060/COMP-002 Stats and B087 shared current-month official projected-finish zero input after a successful authoritative Activity read; Activity record and completion semantics are unchanged.
RATIONALE: Truth and freshness source requires protected-state preservation.
ENFORCEMENT: Future implementation validation must cover protected states that could otherwise collapse to zero or success.

SCOPED_AMENDMENT:
After adoption of B087's OOO editing consumer, distinguish a confirmed full-day OOO write lock from unknown required availability and from ordinary identity or permission denial. None becomes a successful Activity write or stored zero. A locked date remains readable under existing visibility authority, and its accepted Activity remains included in unchanged actuals and other authorized read consumers. Changing availability never erases the saved row or resolves an uncertain Activity write by assumption.

---

SECTION_ID: DOWNSTREAM_NON_CONSUMPTION_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOWNSTREAM_NON_CONSUMPTION
- OUTPUT_CONTROL

STATEMENT:
The future first production Activity truth slice must include explicit non-consumption boundaries for downstream surfaces and systems.

EXCLUDED_CONSUMERS:
- Leaderboard.
- Competition.
- Operating Overview official metrics.
- Reports.
- Exports.
- Compensation.
- Pay plan.
- CRM.
- Allstate integrations.
- Data import pipelines.
- Manager all-rep views.
- Admin all-rep views.
- Assigned-team shared views.
- Selected-rep shared views.
- Agency aggregates.
- Public or external views.
- Agency Allstate Item Override.
- Hall of Fame.

RULE_TYPE: INVARIANT
RULE_ID: B073_ACTIVITY_TRUTH_DOES_NOT_FEED_DOWNSTREAM_CONSUMERS
APPLIES_TO:
- PRODUCTION_ACTIVITY_TRUTH
- DOWNSTREAM_CONSUMERS
STATEMENT: First-slice production Activity truth must not feed downstream shared consumers unless a later active source authorizes that consumer.
RATIONALE: B072 explicitly blocks downstream expansion.
ENFORCEMENT: Future implementation must either omit downstream wiring or include explicit exclusion checks/comments/flags that prevent accidental consumption.

---

SECTION_ID: FUTURE_VALIDATION_EXPECTATIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_VALIDATION
- ACCEPTANCE_BEHAVIOR

STATEMENT:
Future implementation validation must prove the first production Activity truth slice preserves B073 boundaries.

VALIDATION_EXPECTATIONS:
- Current-rep self-entry create happy path.
- Current-rep self-entry update happy path.
- Write blocked outside editable window.
- Write blocked for future date.
- Write blocked for unauthenticated actor.
- Write blocked for unresolved identity.
- Write blocked for ambiguous, inactive, non-primary, or unavailable mapping.
- Write blocked for inactive or test rep.
- Write blocked for unauthorized role/capability.
- Invalid metric values rejected.
- Required Household Detail action-needed behavior preserved when Total Households Sold is 3 or more.
- Provider read failure and write failure produce protected state.
- Missing Activity row does not become zero unless an accepted row with zeros exists.
- Current-rep personal Activity readback works only for current rep.
- Home, Goals, and Rep Stats compute personal values on read only.
- Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, CRM, and Allstate integrations do not consume the production Activity rows.

DOCTRINE:
Executable tests or checks may be implemented only in a future human-invoked implementation PR if that future request permits validation artifacts. B073 source PR does not add executable tests.

RULE_TYPE: REQUIREMENT
RULE_ID: B073_FUTURE_IMPLEMENTATION_MUST_VALIDATE_PROTECTED_AND_EXCLUDED_STATES
APPLIES_TO:
- FUTURE_IMPLEMENTATION_VALIDATION
STATEMENT: Future implementation must validate protected-state behavior, personal-only read/write boundaries, compute-on-read behavior, and downstream non-consumption.
RATIONALE: The most likely failure mode is silent widening from personal Activity truth into shared or unavailable-as-zero behavior.
ENFORCEMENT: Future implementation PR review must identify validation evidence or the exact blocker.

VALIDATION_EXPECTATION:
For the report-aligned extension, confirm zero-filled successful empty Stats versus failed-read protection, current-month Home/Stats projected-finish agreement, unchanged B085 entered-day coverage and unchanged cross-agency denials. Premium fixtures preserve 0.01, distinguish 100.25 from 100.49 through dirty/save/reload/review paths, reject excess precision without rounding, and retain original whole-dollar histories. Source and synthetic validation authorize no production test write.

SCOPED_AMENDMENT:
For the separately adopted B087 editing consumer, validate current per-date availability reads inside own and ADMIN Activity transactions, unchanged identity/date/row-revision guards, both ordering outcomes of concurrent OOO and Activity commits, read failure versus authoritative absence, rejected-write non-mutation, saved actuals retention, and restoration through existing availability rights. These tests use isolated synthetic records; they do not authorize production writes or any new permission, schema or migration.

---

SECTION_ID: B073_SOURCE_PR_CONTAINMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_PR_CONTAINMENT
- CURRENT_PR_ALLOWED_FILES

STATEMENT:
The B073 source PR may contain only B073 and required routing/index/map updates.

ALLOWED_CURRENT_PR_FILES:
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

BLOCKED_CURRENT_PR_FILE_CLASSES:
- app runtime files.
- Firestore implementation files.
- Database/schema/index/security rule files.
- API or server-action files.
- Auth/security implementation files.
- Deployment files.
- Package or dependency files.
- Generated inventory or report files.
- Test implementation files.
- Leaderboard, Competition, Operating Overview, report, export, integration, compensation, or CRM implementation files.

RULE_TYPE: INVARIANT
RULE_ID: B073_SOURCE_PR_ALLOWED_FILES_ARE_FIXED
APPLIES_TO:
- B073_SOURCE_PR
STATEMENT: The B073 source PR must be limited to the B073 source document and required routing/index/map updates.
RATIONALE: B073 is a source-only implementation authorization contract.
ENFORCEMENT: If the B073 source PR includes blocked file classes, remove or defer them unless a human explicitly changes the request and active source supports that change.

---

SECTION_ID: B073_ACCEPTANCE_CHECK
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- B073_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B073 exists at `20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md`.
- B073 metadata identifies status ACTIVE and LAST_APPROVED PENDING.
- B073 defines `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION` as resolved to `AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY`.
- B073 limits future implementation to the first production Activity truth slice.
- B073 preserves Firestore containment from B072.
- B073 defines future allowed and blocked artifact classes.
- B073 requires current-rep self-entry only for production writes.
- B073 requires current-rep personal readback only for production reads.
- B073 requires personal compute-on-read calculations only.
- B073 requires protected-state behavior and downstream non-consumption.
- B073 blocks runtime/app/schema/auth/security/deployment/package/generated/test changes in the source PR.
- ZPE-BUILD-000 routes B073.
- ZPE-BUILD-002 routes B073 and updates the implementation authorization target state.
- ZPE-REGISTRY-1 routes B073.
- ZPE-GRAPH-002 routes B073.
- Changed files are read back after editing.
- Source validation is run on changed source files before PR.

UNIFIED_ACTIVITY_READBACK_ACCEPTANCE:
- The common Activity table uses the existing verified own/admin read and write lanes without personal-session spoofing or fallback from a denied own command. ADMIN historical/other-target corrections retain exact version/absence and actor-versus-owner trace.
- ADMIN readback accepts legitimate premium cents and existing preserved historical premium precision under the already adopted currency contract. Count/integer validation must not be applied indiscriminately to premium fields. A valid historical or saved 100.25 premium is not rejected merely for being fractional; invalid/nonfinite/negative inputs remain protected. No currency rewrite, inferred cents, schema or backfill is introduced.

---

SECTION_ID: B073_FINAL_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FINAL_AUTHORITY
- HUMAN_REVIEW_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B073_FINAL_RULE
APPLIES_TO:
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
STATEMENT: B073 authorizes only a future human-invoked implementation of the first production Activity truth slice within B073 boundaries; it does not authorize current-run implementation, exact schema/API/auth/security/deployment, downstream consumption, approval, merge, auto-approval, or auto-merge.
RATIONALE: Production truth implementation must remain bounded, inspectable, and human-reviewed.
ENFORCEMENT: Any implementation, consumer expansion, or approval claim outside B073 requires later active source and explicit human approval.
