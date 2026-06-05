DOC_ID: ZPE-OUTPUT-002
DOC_TITLE: Derived Value Shared Output Consumption Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-06-05
LAST_UPDATED: 2026-06-05
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION
- GOAL_PROGRESS_SHARED_OUTPUT_CONSUMPTION
- FORMULA_OUTPUT_CONSUMPTION_BOUNDARY
- DERIVED_VALUE_OUTPUT_FRESHNESS_LABELING
- PRIVATE_PLANNING_DERIVED_OUTPUT_BOUNDARY
- SHARED_OUTPUT_CONSUMPTION_HANDOFFS

OWNS:
- DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT
- DERIVED_VALUE_OUTPUT_CATEGORY_BOUNDARIES
- FORMULA_VALUE_OUTPUT_CONSUMPTION_ELIGIBILITY
- GOAL_PROGRESS_OUTPUT_CONSUMPTION_BOUNDARY
- DERIVED_OUTPUT_OFFICIALITY_AND_FRESHNESS_DISPLAY_BOUNDARY
- PRIVATE_PLANNING_OUTPUT_CONSUMPTION_BOUNDARY
- DERIVED_OUTPUT_HANDOFF_TO_AUTHORIZATION_TRUTH_SYNC_AND_COMPUTATION
- DERIVED_OUTPUT_NON_OWNERSHIP_RULES

DOES_NOT_OWN:
- ACTIVITY_STATE_SOURCE
- ACTIVITY_METRIC_IDENTITY
- ACTIVITY_BUSINESS_METRIC_MEANING
- ACTIVITY_SHARED_OUTPUT_CONSUMPTION
- GOAL_TARGET_VALUES
- GOAL_MUTATION_AUTHORITY
- PLANNING_TARGET_FORMULA_SEMANTICS
- FORMULA_DEFINITION
- DERIVED_METRIC_CALCULATION
- COMPUTATIONAL_AUTHORITY_TOPOLOGY
- OPERATIONAL_TRUTH_SEMANTICS
- AUTHORITATIVE_STATE_LIFECYCLE
- SYNCHRONIZATION_TOPOLOGY
- AUTHORIZATION_RULES
- DASHBOARD_TOPOLOGY
- PAGE_OR_VIEW_TOPOLOGY
- LIVE_TRACKER_TOPOLOGY
- REPORT_FORMATS
- EXPORT_FORMATS
- NOTIFICATION_RULES
- CHAT_OUTPUT_RULES
- MANAGER_WORKFLOW_TOPOLOGY
- LEADERBOARD_RANKING
- COMPETITION_SCORING
- COMPENSATION_OR_BONUS_RULES
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- SECURITY_IMPLEMENTATION
- DEPLOYMENT
- ROUTE_GUARDS
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-OUTPUT-000
- ZPE-OUTPUT-001
- ZPE-COMP-002

RELATED_DOCS:
- README.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- OUTPUT_DOMAIN
- DERIVED_VALUES
- SHARED_OUTPUTS
- GOAL_PROGRESS
- FORMULA_OUTPUTS
- FRESHNESS
- PRIVATE_PLANNING
- SOURCE_OF_TRUTH

---

SECTION_ID: PURPOSE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION
- SOURCE_PLACEMENT

STATEMENT: This document defines the output-domain contract for shared consumption of derived values after upstream sources have defined the source truth, formula meaning, goal authority, freshness state, synchronization topology, and visibility authorization.
RATIONALE: Formula and goal sources define what derived values mean, but shared outputs also need a bounded source for whether those values can be consumed, labeled, suppressed, or separated in shared output contexts.
NON_GOAL: This document does not define formulas, goals, freshness semantics, synchronization topology, authorization, UI surface topology, reports, exports, leaderboards, scoring, compensation, schema, or implementation.

---

SECTION_ID: DERIVED_OUTPUT_CATEGORY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DERIVED_VALUE_CATEGORIES
- OUTPUT_CONSUMPTION

RULE_TYPE: REQUIREMENT
RULE_ID: DERIVED_OUTPUT_CATEGORY_MUST_BE_PRESERVED
APPLIES_TO:
- SHARED_OUTPUTS
- DERIVED_VALUES
- GOAL_PROGRESS_OUTPUTS
STATEMENT: Shared outputs that consume derived values must preserve the source category of the consumed value, including whether the value is official goal progress, formula-derived operational value, private planning value, stale value, invalidated value, or not-computable value.
RATIONALE: Output consumers must not flatten materially different derived-value categories into the same trust or visibility meaning.
ENFORCEMENT: If a shared output cannot preserve the category of a derived value, it must not present that value as official shared output state.

RULE_TYPE: INVARIANT
RULE_ID: DERIVED_VALUE_OUTPUT_CONSUMPTION_NOT_AUTHORITY_TRANSFER
APPLIES_TO:
- SHARED_OUTPUTS
- FORMULA_VALUES
- GOAL_PROGRESS_VALUES
STATEMENT: Shared output consumption of a derived value does not transfer formula authority, goal authority, truth authority, synchronization authority, or authorization authority into the output domain.
RATIONALE: Output source controls consumption behavior only; upstream authority remains with the source domain that owns the value or state.
ENFORCEMENT: Any source or implementation claim that uses shared output presence to redefine an upstream value is source drift.

---

SECTION_ID: FORMULA_OUTPUT_CONSUMPTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FORMULA_VALUES
- DERIVED_METRICS
- SHARED_OUTPUT_CONSUMPTION

RULE_TYPE: REQUIREMENT
RULE_ID: SHARED_OUTPUTS_DO_NOT_RECOMPUTE_OFFICIAL_DERIVED_MEANING
APPLIES_TO:
- PACE_OUTPUTS
- PROJECTION_OUTPUTS
- WHAT_IT_TAKES_OUTPUTS
- NEEDED_PER_DAY_OUTPUTS
- CLOSE_RATIO_OUTPUTS
- PROJECTED_FINISH_OUTPUTS
- PROJECTED_GAP_OUTPUTS
- PROJECTED_SURPLUS_OUTPUTS
STATEMENT: Shared outputs must consume source-defined derived values or source-defined formula semantics; they must not define independent formula meaning for pace, projection, what-it-takes, needed-per-day, close-ratio, projected finish, projected gap, or projected surplus.
RATIONALE: Computation source owns formula semantics and derived metric calculation meaning.
ENFORCEMENT: If a shared output needs a formula meaning that is not source-defined, route to computation source placement before output consumption is approved.

RULE_TYPE: REQUIREMENT
RULE_ID: FORMULA_OUTPUTS_REQUIRE_SOURCE_DEFINED_CONSUMPTION_ELIGIBILITY
APPLIES_TO:
- FORMULA_VALUES
- SHARED_OUTPUTS
STATEMENT: A formula-derived value may be consumed by a shared output only when the upstream formula meaning is source-defined and the output can preserve the required status, scope, and freshness context.
RATIONALE: Shared output consumers need enough context to distinguish official, stale, invalidated, private, and not-computable formula values.
ENFORCEMENT: If status, scope, or freshness context cannot be preserved, the output must suppress the value or route the gap to the owning source before presenting it.

---

SECTION_ID: GOAL_PROGRESS_OUTPUT_CONSUMPTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_PROGRESS_OUTPUTS
- GOAL_DERIVED_VALUES

RULE_TYPE: REQUIREMENT
RULE_ID: GOAL_PROGRESS_OUTPUTS_CONSUME_GOALS_AND_FORMULAS_SEPARATELY
APPLIES_TO:
- GOAL_PROGRESS_OUTPUTS
- PROJECTED_GOAL_OUTPUTS
- SHARED_OUTPUTS
STATEMENT: Shared goal-progress outputs must consume goal authority from goals source and formula meaning from computation source separately before presenting a combined derived output.
RATIONALE: Goal target values and formula calculations are different authorities even when a shared output presents them together.
ENFORCEMENT: If a goal-progress output cannot identify both the goal authority and formula meaning it consumes, the output must be treated as insufficiently source-backed.

RULE_TYPE: REQUIREMENT
RULE_ID: UNRESOLVED_GOAL_VALUES_NOT_ZERO_OUTPUTS
APPLIES_TO:
- GOAL_PROGRESS_OUTPUTS
- SHARED_OUTPUTS
STATEMENT: Shared outputs must not present unresolved, unavailable, or ineligible goal values as zero progress unless the goals source explicitly defines that interpretation.
RATIONALE: Zero, unresolved, unavailable, and ineligible goal states have different operational meanings.
ENFORCEMENT: If the goal state is unresolved or ineligible, the shared output must preserve that state or suppress the derived progress value.

---

SECTION_ID: FRESHNESS_AND_OFFICIALITY_LABELING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DERIVED_OUTPUT_FRESHNESS
- DERIVED_OUTPUT_TRUST

RULE_TYPE: REQUIREMENT
RULE_ID: DERIVED_VALUE_STATUS_LABELS_MUST_BE_SEMANTICALLY_HONEST
APPLIES_TO:
- SHARED_OUTPUTS
- STALE_DERIVED_VALUES
- INVALIDATED_DERIVED_VALUES
- RECALC_PENDING_VALUES
STATEMENT: Shared outputs that expose derived values must label or suppress derived values according to their source-defined officiality, freshness, invalidation, recalculation-pending, and not-computable state.
RATIONALE: Derived values can be stale, invalidated, official, finalized, recalculation-pending, or not computable independently of whether an output surface can display them.
ENFORCEMENT: A stale, invalidated, recalculation-pending, or not-computable derived value must not be presented as current official shared truth.

RULE_TYPE: INVARIANT
RULE_ID: OUTPUT_PRESENCE_NOT_SYNC_COMPLETION
APPLIES_TO:
- SHARED_OUTPUTS
- SYNCHRONIZED_STATE
- DERIVED_VALUES
STATEMENT: The presence of a derived value in a shared output does not prove synchronization, propagation, or recalculation completion.
RATIONALE: Synchronization source owns propagation and recalculation topology.
ENFORCEMENT: Output claims about sync completion must verify with synchronization and truth source.

---

SECTION_ID: PRIVATE_PLANNING_OUTPUT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_PLANNING_VALUES
- SHARED_OUTPUTS

RULE_TYPE: DEFAULT
RULE_ID: PRIVATE_PLANNING_DERIVED_VALUES_NOT_SHARED_BY_DEFAULT
APPLIES_TO:
- PLANNING_TARGETS
- WHAT_IF_PROJECTIONS
- SAVED_PLANNING_CONFIGURATIONS
- SHARED_OUTPUTS
STATEMENT: Derived values produced from private planning targets, what-if projections, or saved planning configurations are not shared output values by default.
RATIONALE: Planning source owns privacy and sandbox boundaries for planning target and projection behavior.
ENFORCEMENT: A shared output may consume a private planning derived value only when planning source and authorization source allow that consumption.

---

SECTION_ID: AUTHORIZATION_HANDOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OUTPUT_VISIBILITY
- AUTHORIZATION_HANDOFF

RULE_TYPE: REQUIREMENT
RULE_ID: DERIVED_OUTPUT_CONSUMPTION_NOT_VISIBILITY_AUTHORIZATION
APPLIES_TO:
- SHARED_OUTPUTS
- DERIVED_VALUES
- AUTHORIZATION
STATEMENT: Output eligibility for a derived value does not grant any actor, role, or scope permission to view that value.
RATIONALE: Authorization source owns visibility eligibility and scope.
ENFORCEMENT: Shared derived output consumption must verify with authorization source whenever actor, role, scope, or audience boundaries are affected.

---

SECTION_ID: FOLLOW_UP_SOURCE_GAPS
SECTION_TYPE: NOTES
SECTION_SCOPE:
- SOURCE_PLACEMENT_GAPS
- NON_GOALS

NOTE: This document intentionally does not define dashboard, page, view, live tracker, report, export, notification, chat, or manager workflow topology.
NOTE: This document intentionally does not define leaderboard ranking, competition scoring, badges, recognition, compensation, bonuses, or payout behavior.
NOTE: This document intentionally does not define report or export format semantics beyond the derived-value consumption boundary.
NOTE: If future work needs surface-specific behavior, create or extend a bounded source for that surface instead of expanding this document into full UI or workflow topology.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The contract defines shared output consumption boundaries for derived values.
- The contract separates output consumption from formula semantics.
- The contract separates output consumption from goal target authority.
- The contract separates output consumption from truth and freshness semantics.
- The contract separates output consumption from synchronization topology.
- The contract separates output consumption from visibility authorization.
- The contract preserves private planning boundaries.
- The contract names unresolved surface-topology, report/export, notification, leaderboard, scoring, compensation, and implementation gaps.
- The contract does not authorize implementation work.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION
- SOURCE_OF_TRUTH

RULE_TYPE: INVARIANT
RULE_ID: DERIVED_VALUE_SHARED_OUTPUTS_CONSUME_NOT_DEFINE_UPSTREAM_TRUTH
APPLIES_TO:
- SHARED_OUTPUTS
- DERIVED_VALUES
- AI_RESPONSES
STATEMENT: Shared outputs may consume source-defined derived values but must not define upstream truth, formulas, goals, synchronization, or authorization through output presence.
RATIONALE: Output consumption is a downstream behavior boundary.
ENFORCEMENT: If output behavior requires upstream meaning that source does not define, route to the owning upstream source before expanding shared output consumption.

RULE_TYPE: INVARIANT
RULE_ID: OUTPUT_002_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- ZPE-OUTPUT-002
- AI_RESPONSES
- FUTURE_WORK
STATEMENT: This contract is source doctrine only and does not approve frontend, backend, schema, security, deployment, route guard, report, export, notification, leaderboard, scoring, compensation, or workflow implementation.
RATIONALE: The repository remains repo-first and source-controlled until implementation approval exists.
ENFORCEMENT: Treat implementation work based only on this source as out of scope.
