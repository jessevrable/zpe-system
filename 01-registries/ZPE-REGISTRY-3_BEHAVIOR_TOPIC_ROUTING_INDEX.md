DOC_ID: ZPE-REGISTRY-3
DOC_TITLE: Behavior Topic Routing Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.21
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-11-04
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- BEHAVIOR_TOPIC_ROUTING_INDEX
- BEHAVIOR_EXPLANATION_ROUTING
- NATURAL_LANGUAGE_BEHAVIOR_QUESTION_ROUTING
- CONTROLLING_BEHAVIOR_SOURCE_SELECTION
- CROSS_DOMAIN_BEHAVIOR_READING_ROUTES
- COMPETITION_BEHAVIOR_ROUTING
- AGENCY_SETUP_UNIFIED_USER_AND_FIRST_SIGN_IN_BEHAVIOR_ROUTING

OWNS:
- BEHAVIOR_TOPIC_ROUTE_INDEX
- BEHAVIOR_QUESTION_PATTERN_FAMILIES
- BEHAVIOR_ROUTE_MINIMUM_READING
- BEHAVIOR_ROUTE_VERIFICATION_RULES
- BEHAVIOR_NON_CONTROLLING_CONTEXT_RULES
- BEHAVIOR_ROUTE_MAINTENANCE_RULES

DOES_NOT_OWN:
- WORK_TYPE_ROUTING_INDEX
- AUTHORITY_LANE_ROUTING_INDEX
- SOURCE_CREATION_PROTOCOL_STEPS
- DOMAIN_ARCHITECTURE_CONTRACTS
- APPLICATION_RUNTIME_BEHAVIOR
- BUSINESS_RULES
- FIRESTORE_SCHEMA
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
- ZPE-REGISTRY-2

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
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/time/ZPE-TIME-000_TIME_DOMAIN_SOURCE_INDEX.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.8

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BEHAVIOR_ROUTING
- QUESTION_ROUTING
- AI_RETRIEVAL
- SOURCE_DISCOVERY
- BEHAVIOR_EXPLANATION
- AGENCY_ITEM_OVERRIDE
- OUTPUT_PRECEDENCE
- COMPETITION
- LEADERBOARD
- HALL_OF_FAME
- DRIFT_CONTROL

---

SECTION_ID: BEHAVIOR_TOPIC_ROUTING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- BEHAVIOR_TOPIC_ROUTING_INDEX
- BEHAVIOR_EXPLANATION_ROUTING

STATEMENT:
ZPE-REGISTRY-3 maps natural-language behavior questions to controlling source documents, verifying source documents, supporting source families, and non-controlling context so AI systems can explain why the system behaves a certain way without relying on memory, UI observation, implementation inference, or title guessing.

DOCTRINE:
Behavior explanations must route through controlling source documents before explanation.

DOCTRINE:
Behavior-topic routes identify what to read when the user asks why something appears, updates, waits, differs, goes stale, becomes official, becomes export-safe, is calculated, or is visible but not actionable.

DOCTRINE:
Behavior-topic routing does not replace work-type routing, authority-lane routing, domain indexes, vocabulary source, or owning behavior source documents.

RULE_TYPE: INVARIANT
RULE_ID: BEHAVIOR_EXPLANATIONS_REQUIRE_CONTROLLING_SOURCE
APPLIES_TO:
- BEHAVIOR_QUESTION
- AI_RESPONSES
STATEMENT: AI systems must explain behavior from controlling source documents, not from UI observation, implementation memory, prior chat memory, or plausible adjacent documents.
RATIONALE: Behavior claims are high-risk for architecture drift.
ENFORCEMENT: If no behavior route exists, name the route gap before giving any binding explanation.

---

SECTION_ID: BEHAVIOR_QUESTION_PATTERN_FAMILIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NATURAL_LANGUAGE_BEHAVIOR_QUESTION_ROUTING

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHY_BEHAVIOR_HAPPENS
PATTERNS:
- why does this happen
- why does this show
- why does this appear here
- why is this allowed
ROUTE_BY:
- affected domain
- affected state type
- affected actor
- output consumer
- authority lane if permission is involved

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHY_BEHAVIOR_DOES_NOT_HAPPEN
PATTERNS:
- why does this not happen
- why does this not update
- why is this blocked
- why is this delayed
ROUTE_BY:
- workflow boundary
- official completion boundary
- synchronization or propagation boundary
- authorization boundary

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHY_OUTPUT_DIFFERS
PATTERNS:
- why is this number different
- why does this report not match
- why does this page show a different value
- why does this export differ
ROUTE_BY:
- source truth
- derived computation
- synchronization state
- output consumption boundary
- export-safe state boundary

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHY_STATE_IS_STALE_OR_NOT_FINAL
PATTERNS:
- why is this stale
- why is this not final
- why is this not synchronized
- why is this waiting
ROUTE_BY:
- truth/freshness source
- synchronization source
- output source
- vocabulary verification

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHY_USER_CAN_SEE_BUT_NOT_ACT
PATTERNS:
- why can they see this but not edit
- why can a rep view this but not change it
- why can a manager see but not approve
- why is the button hidden or disabled
ROUTE_BY:
- authorization source
- authority-lane route
- role and scope boundary
- workflow source if action-specific

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHERE_BEHAVIOR_IS_DEFINED
PATTERNS:
- where is this behavior defined
- what doc controls this
- what source owns this behavior
- where do we define this rule
ROUTE_BY:
- work type route
- repository source family route
- behavior-topic route
- domain index

---

SECTION_ID: BEHAVIOR_TOPIC_ROUTES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- BEHAVIOR_TOPIC_ROUTE_INDEX
- BEHAVIOR_ROUTE_MINIMUM_READING

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_ACTIVITY_METRIC_CATALOG_AND_BUSINESS_MEANING
QUESTION_PATTERNS:
- what does this activity metric mean
- where is this activity metric defined
- why is this an Allstate item
- why is this a non-Allstate item
- what owns calls, talk time, quotes, policies, items, premium, households, bundles, referrals, or pyramid-hit references
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_SOURCE_PLACEMENT_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when goal-bearing status, current goals, pyramid daily goals, or weighted-workday interpretation is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formulas, pace, projection, close-ratio, needed-per-day, what-it-takes, projected finish, projected gap, projected surplus, or what-if math semantics are affected.
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when derived-state paths, aggregation authority, or computational authority topology are affected.
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when activity shared-output behavior is affected.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when derived-value, formula-output, or goal-progress shared-output consumption is affected.
ANSWER_LIMIT:
Explain metric identity and business meaning separately from formulas, goal status, pyramid rules, weighted-workday interpretation, output behavior, compensation payout, scoring, schema, or implementation.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_ACTIVITY_OPTIMISTIC_VISIBILITY
QUESTION_PATTERNS:
- why does activity show immediately
- why does my activity update before shared pages
- why does the rep see activity before leaderboard updates
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
READ_CONTROLLING_SOURCE:
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Explain optimistic/local visibility separately from official/shared output update. Do not claim implementation mechanics unless implementation source exists.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_SHARED_OUTPUT_WAITS_FOR_OFFICIAL_STATE
QUESTION_PATTERNS:
- why doesn't leaderboard update right away
- why do team pages wait
- why does shared output lag after entry
- why does the public board not update from draft or optimistic state
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
READ_CONTROLLING_SOURCE:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Separate visible state, official state, shared-visible output, synchronization, and finalization.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_ACTIVITY_CORRECTION_REPLACES_CURRENT_TRUTH
QUESTION_PATTERNS:
- why did corrected activity replace the old value
- why is previous activity not current anymore
- why does correction not delete history
- why does audit still show the old submission
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
READ_CONTROLLING_SOURCE:
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Explain correction, replacement, supersession, audit lineage, and current-truth selection separately.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_OUTPUT_DIFFERS_FROM_SOURCE_OR_EXPORT
QUESTION_PATTERNS:
- why does this output differ
- why does this export not match the screen
- why is the report different from live view
- why is this number different
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
READ_CONTROLLING_SOURCE:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when derived values, goal progress, pace, projection, what-it-takes, needed-per-day, projected finish, projected gap, projected surplus, stale derived values, invalidated derived values, private planning derived values, or not-computable derived values are affected.
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula meaning is affected.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Separate source truth, derived state, visible output, export-safe state, stale output, and recalculation/reconciliation.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION
QUESTION_PATTERNS:
- why does this pace, projection, or needed-per-day value show here
- why does this projected finish, projected gap, or projected surplus differ across shared outputs
- why does this goal progress output look stale
- why is this derived value private, shared, official, stale, invalidated, or not computable
- why can this dashboard, report, export, leaderboard, live tracker, or manager view consume this derived value
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_COMPUTATION_REVIEW
- WT_FRESHNESS_OR_SYNC_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when official activity-state consumption or shared output scope separation is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula semantics, pace, projection, what-it-takes, needed-per-day, close-ratio, projected finish, projected gap, or projected surplus meaning is affected.
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when canonical derivative ownership, shared computation reuse, or authoritative aggregation is affected.
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when official goals, target values, planning target boundaries, unresolved-vs-zero goals, or goal consumption eligibility are affected.
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md when private planning projection outputs or saved planning configuration behavior is affected.
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md when invalidation or supersession affects derived output trust.
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md when actor, role, scope, or shared visibility eligibility is affected.
ANSWER_LIMIT:
Explain shared consumption eligibility for derived values separately from formula meaning, goal authority, operational truth, synchronization topology, authorization, UI topology, report/export format, leaderboard ranking, compensation, schema, or implementation.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_AGENCY_ALLSTATE_ITEM_OVERRIDE_DISPLAY_PRECEDENCE
QUESTION_PATTERNS:
- why is the agency Allstate item total higher than calculated
- why is agency Sold Allstate Items using an override
- why did the agency item override stop applying
- why did a caught-up override not reactivate
- why does Home agency progress use an effective displayed item total
- why is the override provenance calculated, active, caught up, cleared, expired, invalid, unavailable, or future-source-required
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_COMPUTATION_REVIEW
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when official activity-state consumption or shared output scope separation is affected.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when goal progress, gap, pace, projection, or needed-per-day derived output consumption is affected.
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md when Sold Allstate Items metric meaning or Allstate item classification is affected.
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when canonical calculation or derived-state authority is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula semantics, goal progress, gap, pace, projection, or needed-per-day meaning is affected.
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when official agency goals, goal periods, unresolved-vs-zero goals, or agency goal authority are affected.
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md when current goal period or eligible workday meaning is affected.
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md when permission vocabulary, default-role inclusion, permission dependency, or scope compatibility is affected.
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md when Home Operating Overview agency progress responsibility is affected.
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md when Agency Setup entry-point visibility or non-ownership boundaries are affected.
ANSWER_LIMIT:
Explain Agency Allstate Item Override as agency-level current-period Sold Allstate Items output display precedence with provenance. Do not treat it as raw Activity correction, rep/team output mutation, report/export truth, leaderboard/competition behavior, compensation/pay-plan truth, schema, UI, or implementation.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_COMPETITION_LEADERBOARD_STANDINGS_AND_FINALIZATION
QUESTION_PATTERNS:
- why does this leaderboard show these standings
- why does this competition include or exclude a participant
- why did the Home competition podium show this result
- why did Hall of Fame preserve this winner
- why did the leaderboard not change after an Activity correction
- why did weekly competition results lock on Monday
- why does Agency Allstate Item Override not affect competition
- why can this role see standings but not manage competition setup
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_AUTHORIZATION_REVIEW
- WT_COMPUTATION_REVIEW
- WT_FRESHNESS_OR_SYNC_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md when metric identity, metric meaning, Allstate/non-Allstate classification, premium metric use, household metric use, referral metric use, or pyramid-hit reference meaning is affected.
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md when later Activity corrections, supersession, voiding, or historical preservation affects leaderboard questions.
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md when reconstructable history, audit context, or traceability is affected.
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md when daily, weekly, monthly, workday, period key, close-window, reset-boundary, or agency operating time semantics are affected.
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when official goals, pyramid daily goals, eligible pyramid days, weighted workdays, or goal-bearing status is affected.
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md when private planning, projection sandbox, saved planning configuration, or what-if values are being confused with competition inputs.
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when derived-state authority, canonical calculation ownership, or authoritative aggregation is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula semantics, pace, projection, goal progress, or derived metric calculation meaning is affected.
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when official activity-state shared output consumption is affected.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when derived-value shared output consumption is affected.
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md when Agency Allstate Item Override output authority, display precedence, or non-consumer boundaries are affected.
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md when visibility eligibility is affected.
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md when setup, manage, finalization, reopen, refinalization, or audit action authority is affected.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md when role/scope meaning is affected.
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md when competition permission vocabulary, default-role profile inclusion, custom-role inclusion, permission dependency, or scope compatibility is affected.
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, affected rep, or finalization actor attribution is affected.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when active, inactive, archived, deactivated, or test rep status affects participant eligibility or historical preservation.
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md when Home competition podium preview context is affected.
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md when Agency Setup non-ownership of competition setup is affected.
ANSWER_LIMIT:
Explain competition behavior from competition source and separate it from Activity metric truth, Activity corrections, Time periods, Goals, private planning, computation formulas, output consumption, Agency Allstate Item Override, authorization, Home page context, Agency Setup, reports/exports, compensation, schema, UI, or implementation.
ACTIVE_AMENDMENT_CONTEXT: 20-build-readiness/ZPE-BUILD-088_COMPETITION_SETUP_SCORING_AND_RESULTS_IMPLEMENTATION_SCOPE_AMENDMENT.md controls only its declared first-workflow exceptions for exact points, contest-local counts, snapshots and Results after its approved activation merge. Read it with the named owning contracts; unlisted scope remains with those owners. Source adoption does not invoke runtime implementation or deployment.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_USER_CAN_SEE_BUT_NOT_ACT
QUESTION_PATTERNS:
- why can they see but not edit
- why does role allow view but not action
- why is action blocked even though data is visible
- why is a button hidden or disabled
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Do not infer action authorization from visibility authorization, role, route access, or UI visibility.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_STATE_STALE_BUT_NOT_INVALID
QUESTION_PATTERNS:
- why is this stale but still usable
- why is stale not invalid
- why does lag not mean wrong
- why is old output still visible
WORK_TYPE_ROUTE:
- WT_FRESHNESS_OR_SYNC_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Separate stale, invalid, official, synchronized, propagated, and export-safe state.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_DERIVED_NUMBER_OWNED_BY_CANONICAL_CALCULATION
QUESTION_PATTERNS:
- why is this calculated this way
- why can't each page calculate this independently
- why should views use the same data
- who owns this calculation
WORK_TYPE_ROUTE:
- WT_COMPUTATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when shared output consumption, display eligibility, or private-planning/shared boundary is affected.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Separate computational authority, source truth, derived state, local display logic, and shared output consumption.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_EXCEPTION_DOES_NOT_CHANGE_BASELINE_BEHAVIOR
QUESTION_PATTERNS:
- why was this exception allowed
- does this override change the normal rule
- why can this bypass normal workflow
- is this now default behavior
WORK_TYPE_ROUTE:
- WT_EXCEPTION_OR_OVERRIDE_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Explain exception/override as bounded, traceable, and non-baseline unless owning source explicitly changes baseline behavior.


BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_CALENDAR_PERIOD_WORKDAY_AND_TEMPORAL_WINDOWS
QUESTION_PATTERNS:
- which timezone defines the agency date
- why does Central midnight define this period boundary
- why is this a workday
- why is this not a workday
- why did this holiday count as non-working
- why is a holiday or weekend Activity date hidden by default
- why did an added Rep working date not change the agency calendar
- why did OOO change calendar interpretation
- why did this period key reset
- why did this weekly period start here
- why did this month boundary matter
- why is this late entry classified as late
- why is this date closed
- why did this reset at the new period
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_DATA_TRUTH_REVIEW
- WT_FRESHNESS_OR_SYNC_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md for the proposed scoped holiday/weekend visibility and Rep projection-calendar exception after separate source adoption and merge.
- 10-domains/time/ZPE-TIME-000_TIME_DOMAIN_SOURCE_INDEX.md
- 10-domains/time/ZPE-TIME-002_CENTRAL_AGENCY_CALENDAR_AMENDMENT.md for non-controlling integration trace only.
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md when activity entry, effective-date, late-entry, or close-window workflow consequences are affected.
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when goal-specific weighted workday use, eligible pyramid day logic, or period-goal behavior is affected.
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md when projection reset or planning configuration behavior is affected.
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md when actor action authority is affected.
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md when officiality, freshness, or trust semantics are affected.
ANSWER_LIMIT:
Explain underlying calendar, period-key, workday-state, OOO marker, close-window, late-entry-window, and reset-boundary semantics separately from goals interpretation, activity workflow outcomes, authorization, truth semantics, formulas, schema, or implementation. Read the proposed B087 holiday/weekend visibility and Rep projection-calendar exception only after separate adoption and merge; Rep selections do not change agency default days, pyramid eligibility, OOO or future Activity restrictions.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_GOAL_RESOLUTION_AND_TARGET_VALUE
QUESTION_PATTERNS:
- why is this goal value used
- why did this goal resolve to this number
- why is the rep goal different this month
- why did the monthly goal reset
- why does the agency goal not equal rep goals
- why does zero not fall through to the role goal
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_EXCEPTION_OR_OVERRIDE_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md when monthly period-key semantics or reset boundary interpretation affects the answer.
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md for its scoped fixed launch-month individual daily-override cutoff and agency-goal retirement after adoption merge; GOALS-001 controls unrelated scope.
ANSWER_LIMIT:
Explain baseline goal, period goal, period override, role fallback, unresolved goal, intentionally zero-valued goal, and agency-goal independence separately. Do not define formulas or implementation mechanics.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_PYRAMID_ELIGIBLE_DAY_AND_WEIGHTED_WORKDAY
QUESTION_PATTERNS:
- why did this day count for pyramid
- why did this day not count for pyramid
- why did the weekend not break the streak
- why did the holiday not break the streak
- why does a half day still require full pyramid production
- why did OOO change the workday count
- why are weighted workdays used
- why did a saved added working date change only the Rep projection count
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_COMPUTATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md for the proposed Rep projection-only added-working-date exception after separate source adoption and merge.
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when derived state authority or aggregation topology is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when pace, projection, needed-per-day, or what-it-takes formula semantics are affected.
ANSWER_LIMIT:
Explain eligible pyramid day separately from weighted workday. Do not reduce pyramid targets for half days. Do not treat OOO as HR approval. The proposed B087 exception separates Rep projection working-date selections from agency default capacity and entered Activity; preserve existing numerator, elapsed-through-today policy, arithmetic, historical pyramid weights and OOO. Numeric agency forecasts remain deferred.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_PLANNING_TARGET_AND_WHAT_IF_NOT_OFFICIAL
QUESTION_PATTERNS:
- why did my what-if target not change my goal
- why can I change this target but not my official goal
- why is my planning target private
- why does the manager not see my what-if
- why can what-if change one metric at a time
- why do projections change but goals do not
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_AUTHORIZATION_REVIEW
- WT_COMPUTATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when computational authority topology is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when projection, what-if, gap, surplus, or needed value semantics are affected.
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md for the scoped ten-entered-date gate in the selected complete-month history window, today-inclusive planning capacity and agency surface retirement after adoption merge.
ANSWER_LIMIT:
Explain official goals separately from private planning targets and what-if scenario outputs. Do not treat planning targets as shared output, compensation input, or official goal truth.
MIGRATION_NOTE:
App runtime, activity, output, authorization, truth, synchronization, computation, and exception paths are migrated current. Goals paths are created current.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_AGENCY_SETUP_UNIFIED_USER_AND_FIRST_SIGN_IN_LINKING
QUESTION_PATTERNS:
- why is Agency Setup one user workflow instead of separate technical records
- why does REP require a Rep Profile but ADMIN, MANAGER, and VIEWER do not
- why is this user Draft, Awaiting first sign-in, Active, Inactive, or Setup issue
- why did matching verified Google sign-in link and activate automatically
- why did a zero, duplicate, conflicting, inactive, or incomplete match fail
- why did Save remain dirty after failure
- why did deactivation preserve the provider, rep, and history
- how is the first ADMIN created
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_WORKFLOW_REVIEW
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
ANSWER_LIMIT:
Explain the B077 unified-user workflow, exact-one linking transition, saved-state derivation, consistency boundary, and deactivation/bootstrap/audit behavior without collapsing authentication into authority, user into rep, materialized state into access, or B077 into custom-role, Teams, Goals, Competition, downstream, deployment, approval, or merge authority.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_ADMIN_PERSONAL_REP_PARTICIPATION_CANDIDATE
QUESTION_PATTERNS:
- can an Admin explicitly participate as their own Rep while keeping Agency Setup
- why does optional Rep failure preserve Admin access
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-063_HOME_SURFACE_IDENTITY_AND_ROLE_CAPABILITY_MODE_BOUNDARY_CONTRACT.md
ANSWER_LIMIT: Read B077 and AUTH-004 with ACTIVE B083 for explicit eligible Admin participation under one ADMIN role and a separately scoped own-Rep context. Preserve base Admin admission when optional personal eligibility fails. No role union, impersonation, custom editor, migration or independent implementation/deployment approval is implied.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_AGENCY_SETUP_POSITIONS_GOALS_AND_DATED_ACTUALS
QUESTION_PATTERNS:
- why does Setup have People, Positions & goals, and Agency settings pages
- how do persistent individual goals, position defaults, and current-month edits resolve
- how does a dated official Allstate report combine with later saved Activity
- why are VC item actuals independent of Allstate and its reporting cutoff
- why are agency Home results read-only and actuals edited in Setup
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_WORKFLOW_REVIEW
- WT_DATA_TRUTH_REVIEW
READ_CONTROLLING_SOURCE:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md as the scoped agency scorecard/target/override retirement and coordinated daily-goal cutoff after its adoption merge; B087 remains controlling outside B089's declared replacement.
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
ANSWER_LIMIT: Read B089's exact scoped retirement and cutoff with B087's remaining Setup, position, holiday, and calendar rules and the Time, Goals and authorization owners. This provisional branch changes no main behavior. Existing agency report and target history remains retained while new writes and current scorecard surfaces retire only after adoption and implementation. Source adoption and merge precede bounded runtime work; unlisted authority remains excluded.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_PEOPLE_PROFILE_AND_MANAGER_OWN_REP_SCOPED_AMENDMENT
QUESTION_PATTERNS:
- how would the People table and Profile, Access and Goals dialog work
- why are access role and position separate
- how would hire date, pronouns, linked email and Rep participation appear
- when would a Manager see only their own Rep surfaces
- why would only monthly Allstate items be individually overridden
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_WORKFLOW_REVIEW
- WT_SOURCE_DOCUMENT_MODIFICATION
READ_CONTROLLING_SOURCE:
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-090_PEOPLE_PROFILE_AND_MANAGER_REP_SCOPED_SOURCE_CANDIDATE.md as scoped People source after its adoption merge
- 20-build-readiness/ZPE-BUILD-091_PEOPLE_DIALOG_SAVE_AND_POSITION_TIMING_AMENDMENT.md as the scoped ACTIVE People dialog Save and person Position timing amendment after its approved reviewed adoption merge; current main remains controlling before that merge.
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md as scoped owner of private planning and the frozen daily-goal cutoff after its adoption merge
READ_VERIFY_WITH:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md for unchanged same-user mapping and provider boundaries
ANSWER_LIMIT: After their separately approved adoption merge, B090 controls only the People table/dialog, all-user hire-date and Manager conditional own-Rep scope it declares; B089 controls the fixed current-at-launch daily-override cutoff and private saved-planning boundary. Before that merge, main's current owners remain controlling. Do not infer Manager team powers, linked-account changes, runtime authority or a production data migration from this route.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_AGENCY_SETUP_RELIABILITY_AND_NO_HISTORY_DELETION_CANDIDATE
QUESTION_PATTERNS:
- why would Agency Setup create a complete user with one Save
- how should uncertain create or Save responses and concurrent edits behave
- when could an owner-restricted command delete an account and exclusive Rep with no operational history from ZPE
- how do Activity writes and old sessions remain fenced during deletion and email reuse
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_WORKFLOW_REVIEW
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md as the ACTIVE scoped amendment
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-075_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY_CONTRACT.md
ANSWER_LIMIT: Explain ACTIVE B084's scoped complete-create, recovery, accessible workspace, safe deactivation and owner-restricted command-only no-history deletion with Activity/session fences alongside its ACTIVE owners. No app Delete UI or ordinary ADMIN API deletion authority exists; owner identity and scope pins remain unset and the gate closed. Source adoption does not authorize deleting actual users or erasing operational or smoke history; merge, deployment and live enablement remain separate.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_ACTIVITY_ZERO_AS_BLANK_AND_AUTOSAVE
QUESTION_PATTERNS:
- when is an Activity day entered if values are zero
- how should a cleared value affect a saved row or personal totals
- when may autosave say Saved and recover pending edits
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_WORKFLOW_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md as ACTIVE scoped amendment once merged to main
READ_VERIFY_WITH:
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
ANSWER_LIMIT: Apply B085's entered-day, confirmed-autosave and pending-recovery rules only within its declared Activity/B073 amendment scope after merge. Accepted zero-only rows retain identity, revision and trace; status alone does not authorize implementation, overwrite history, alter scheduled workdays or change pyramid calculations.

BEHAVIOR_TOPIC_ROUTE:
ROUTE_ID: BTR_AGENCY_ADMIN_ACTIVITY_AMENDMENT
QUESTION_PATTERNS:
- can an Admin view or amend another rep's Activity
- can an Admin correct an older locked Activity month
- can an Admin create an absent older Activity day for an eligible rep
- how should actor and affected rep appear in an Activity amendment
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-086_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT.md as ACTIVE scoped amendment once merged to main
READ_VERIFY_WITH:
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md
ANSWER_LIMIT: Revised B086 allows separate server-authorized same-agency ADMIN review, audited amendment of an eligible existing row and bounded expected-absent creation of one selected nonfuture day, including any valid older date without an extra historical cutoff only after source adoption and required implementation. REP self-only and B073 personal paths remain unchanged. Source status does not grant live permission, implementation or merge authority.

SCOPED_AMENDMENT_REFERENCE: 20-build-readiness/ZPE-BUILD-092_HOME_COMPLETED_WORKDAY_PROJECTION_AMENDMENT.md
SCOPED_AMENDMENT_LIMIT: After its approved reviewed adoption merge, B092 controls only Home personal Projected Finish using matching Activity/capacity dates through yesterday before the owner-confirmed 17:00 America/Chicago cutoff and through today at or after it, with floor-only whole-item display. Read B053, B087, B060, TIME-001 and COMP-002 first. Stats and all unlisted consumers retain current semantics. Current main controls before merge; source adoption grants no runtime merge, deployment or live-data authority.

SCOPED_AMENDMENT_REFERENCE: 20-build-readiness/ZPE-BUILD-093_HOME_REDESIGN_AND_ADMIN_OPERATING_OVERVIEW_AMENDMENT.md
SCOPED_AMENDMENT_LIMIT: After reviewed adoption merge, B093 controls the bounded Home first-draft composition, Admin mode, period coverage and selected-Rep privacy. Read B053/B055/B063/B064, B089/B092 and unchanged authorization and data owners. No retired agency scorecard, runtime merge or deployment follows.

---
SECTION_ID: BEHAVIOR_ROUTE_VERIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BEHAVIOR_ROUTE_VERIFICATION_RULES

VERIFY_WITH_RULE:
Use vocabulary source when behavior explanation depends on semantic distinctions such as official versus finalized, visible versus official, stale versus invalid, restoration versus rollback, or recalculation versus reconciliation.

VERIFY_WITH_RULE:
Use authority-lane routing when behavior explanation depends on who can see, act, mutate, approve, submit, override, calculate, or execute workflow.

VERIFY_WITH_RULE:
Use system graph or dependency maps as routing and review evidence only when behavior crosses source families, workflow boundaries, authority boundaries, computation boundaries, or synchronization boundaries.

VERIFY_WITH_RULE:
Use status and supersession doctrine when behavior explanation requires deciding current controlling source.

RULE_TYPE: REQUIREMENT
RULE_ID: BEHAVIOR_ROUTE_MUST_VERIFY_ADJACENT_SEMANTICS
APPLIES_TO:
- BEHAVIOR_QUESTION
- AI_RESPONSES
STATEMENT: Behavior routes must verify adjacent semantic, authority, lifecycle, synchronization, computation, or dependency distinctions when those distinctions affect the answer.
RATIONALE: Many behavior errors come from collapsing adjacent concepts.
ENFORCEMENT: Use vocabulary, authority-lane, graph, domain index, or status source as needed before answering.

---

SECTION_ID: BEHAVIOR_NON_CONTROLLING_CONTEXT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BEHAVIOR_NON_CONTROLLING_CONTEXT_RULES

NON_CONTROLLING_FOR_BEHAVIOR:
- UI screenshots
- visible UI state
- cache state
- export existence
- report output
- implementation observation
- prior chat memory
- generated inventory
- pending-migration path alone
- file title alone
- historical trace source

CONTEXT_RULE:
Non-controlling context may help identify the behavior topic but must not define the behavior.

CONTEXT_RULE:
Implementation observation may reveal mismatch or bug but does not override owning behavior source.

CONTEXT_RULE:
Pending-migration paths remain usable for reading current content during migration but must not be treated as final retrieval-first placement.

CONTEXT_RULE:
Historical trace source may be used to audit migration history but must not be treated as current controlling behavior source.

RULE_TYPE: INVARIANT
RULE_ID: BEHAVIOR_CONTEXT_CANNOT_OVERRIDE_SOURCE
APPLIES_TO:
- BEHAVIOR_QUESTION
- AI_RESPONSES
STATEMENT: Behavior context must not override controlling behavior source.
RATIONALE: Behavior should be explained from source doctrine, not observations or memory.
ENFORCEMENT: If observed behavior conflicts with source, classify as bug/drift investigation rather than rewriting the source in the answer.

---

SECTION_ID: BEHAVIOR_ROUTE_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BEHAVIOR_ROUTE_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- a source change defines or changes system behavior
- a source change moves a behavior-controlling document
- a source change reclassifies a behavior-controlling DOC_ID
- a recurring behavior question has no route
- a behavior explanation requires multiple source families
- behavior source is migrated from old path to retrieval-first path
- vocabulary changes affect behavior explanation semantics
- authority-lane routing changes affect behavior explanation

DO_NOT_UPDATE_THIS_INDEX_FOR:
- wording edits that do not affect behavior or route
- typo fixes
- implementation changes that do not affect source-controlled behavior routes
- generated inventory changes

RULE_TYPE: REQUIREMENT
RULE_ID: BEHAVIOR_ROUTE_UPDATES_REQUIRED_FOR_BEHAVIOR_SOURCE_CHANGES
APPLIES_TO:
- BEHAVIOR_TOPIC_ROUTING_INDEX
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Behavior routes must be updated when behavior-controlling source paths, DOC_IDs, ownership, semantics, or route requirements change.
RATIONALE: Behavior routes are only useful when they point to current controlling source.
ENFORCEMENT: Treat stale behavior routes as source-routing drift.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- BEHAVIOR_TOPIC_ROUTING_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index defines behavior-question pattern families.
- The index routes major existing behavior topics.
- The index distinguishes controlling source from verifying source.
- The index includes routes for optimistic visibility, shared output timing, correction/audit, output differences, see-but-not-act behavior, stale/not-invalid state, canonical calculation, exceptions, and goals-domain behavior.
- The index includes a route for derived-value shared output consumption.
- The index includes a route for activity business metric catalog and metric business meaning questions.
- The index includes a route for time-domain calendar, period-key, workday-state, OOO marker, close-window, late-entry-window, and reset-boundary behavior.
- The index includes a route for competition, leaderboard, standings, Home competition podium preview, Hall of Fame, participant eligibility, scoring input, scoring model family, finalization lock, setup, and audit/history behavior.
- The index includes a route for Agency Setup unified user setup, optional Rep Profile, saved state, atomic Save, verified first-sign-in linking, deactivation, first-ADMIN bootstrap, and minimal setup audit behavior.
- The index routes migrated app runtime, activity, output, authorization, truth, synchronization, computation, exception, and goals behavior source through retrieval-first paths.
- The index defines verification rules.
- The index defines non-controlling behavior context.
- The index defines maintenance triggers.
- The index does not define domain behavior.
- The index does not authorize implementation work.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- BEHAVIOR_TOPIC_ROUTING_INDEX
- BEHAVIOR_EXPLANATION_ROUTING

RULE_TYPE: INVARIANT
RULE_ID: BEHAVIOR_ROUTE_BEFORE_BEHAVIOR_CLAIM
APPLIES_TO:
- BEHAVIOR_QUESTION
- AI_RESPONSES
STATEMENT: AI systems must route behavior questions through behavior-topic routing or directly owning behavior source before making behavior claims.
RATIONALE: Behavior explanations become unreliable when based on memory, UI observation, or adjacent source.
ENFORCEMENT: If no route exists, name the missing behavior route and use source-control limits before answering.

RULE_TYPE: INVARIANT
RULE_ID: BEHAVIOR_ROUTE_DOES_NOT_REPLACE_OWNING_SOURCE
APPLIES_TO:
- BEHAVIOR_TOPIC_ROUTING_INDEX
- AI_RESPONSES
STATEMENT: Behavior-topic routes identify what to read; they do not replace the owning source documents.
RATIONALE: Routing must not become duplicate behavior doctrine.
ENFORCEMENT: Binding behavior explanations must cite or rely on owning source documents after route selection.
