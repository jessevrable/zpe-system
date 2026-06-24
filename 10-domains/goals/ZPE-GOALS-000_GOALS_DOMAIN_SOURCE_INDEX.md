DOC_ID: ZPE-GOALS-000
DOC_TITLE: Goals Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.3
CREATED_DATE: 2026-05-21
LAST_UPDATED: 2026-06-24
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- GOALS_DOMAIN_SOURCE_INDEX
- GOALS_DOMAIN_SOURCE_DISCOVERY
- GOALS_DOC_ID_FAMILY_ROUTING
- GOALS_SOURCE_ROUTING
- GOALS_DOMAIN_INDEX_MAINTENANCE
- GOALS_DOMAIN_PROMOTION_ROUTING

OWNS:
- GOALS_DOMAIN_SOURCE_INDEX_PURPOSE
- GOALS_DOMAIN_DISCOVERY_ROUTING
- GOALS_DOMAIN_CONTRACT_INDEX_ENTRIES
- GOALS_DOMAIN_NUMBERING_STATUS_ENTRIES
- GOALS_DOMAIN_INDEX_MAINTENANCE_RULES
- GOALS_DOMAIN_INDEX_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- GOAL_BEHAVIOR_DETAILS
- GOAL_AUTHORIZATION_IMPLEMENTATION
- FORMULA_DEFINITIONS
- PACE_FORMULAS
- PROJECTION_FORMULAS
- WHAT_IT_TAKES_FORMULAS
- WHAT_IF_PROJECTION_MATH
- SCORING_RULES
- LEADERBOARD_RANKING_RULES
- COMPETITION_RULES
- BADGE_RULES
- COMPENSATION_RULES
- PAY_PLAN_RULES
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
- UI_LAYOUT
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- SECURITY_RULES_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-DOMAINS-000
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5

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
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- GOALS_DOMAIN
- GOALS
- TARGETS
- BASELINE_GOALS
- PERIOD_GOALS
- PYRAMID_GOALS
- PLANNING_TARGETS
- PROJECTIONS
- WHAT_IF
- RETRIEVAL_FIRST
- SOURCE_INDEX

---

SECTION_ID: GOALS_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- GOALS_DOMAIN_SOURCE_INDEX
- GOALS_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-GOALS-000 provides the maintained retrieval-first index for goals-domain source documents so future AI sessions can identify current goals-domain ownership boundaries before creating, modifying, migrating, or interpreting goals-related doctrine.

DOCTRINE:
This file routes goals-domain discovery; it does not replace goals-domain contracts or directly owning source documents.

DOCTRINE:
Goals-domain source must remain separate from activity, output, computation, truth, authorization, lifecycle, competition, compensation, and implementation source unless a directly owning ACTIVE source defines a specific handoff.

DOCTRINE:
The goals domain owns source routing for official goals, baseline goals, period goals, pyramid daily goals, goal target values, planning-target boundaries, projection sandbox boundaries, and goal consumption eligibility.

RULE_TYPE: INVARIANT
RULE_ID: GOALS_INDEX_ROUTES_DOES_NOT_DEFINE_GOAL_BEHAVIOR
APPLIES_TO:
- GOALS_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: This goals-domain source index routes goals-domain source discovery but does not define binding goals behavior.
RATIONALE: Routing indexes prevent retrieval drift but must not become duplicate domain doctrine.
ENFORCEMENT: Use ZPE-GOALS-001, ZPE-GOALS-002, or future directly owning goals source for binding goals-domain behavior.

---

SECTION_ID: GOALS_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOALS_DOMAIN_SOURCE_DISCOVERY
- GOALS_DOC_ROUTING

DISCOVERY_RULE:
Read this index before reading goals-domain contracts when the request concerns official goals, goal target values, baseline goals, period goals, goal overrides, pyramid goals, planning targets, projection sandbox behavior, or goal consumption.

DISCOVERY_RULE:
Read ZPE-GOALS-001 before making binding claims about official goals, baseline goals, period goals, pyramid daily goals, goal resolution, agency goals, planning targets, or goal consumption eligibility.

DISCOVERY_RULE:
Read ZPE-GOALS-002 before making binding claims about projection sandbox behavior, historically anchored projection interpretation, what-it-takes interpretation behavior, baseline-window projection behavior, private planning configuration behavior, saved private planning carry-forward, period rollover recalculation, reset-to-official-goal-baseline behavior, or private planning visibility.

DISCOVERY_RULE:
Read authorization source before making binding claims about runtime action authority, visibility authorization, scoped manager authority, admin authority, or implementation enforcement for goal mutation.

DISCOVERY_RULE:
Read computation source before making binding claims about pace, projection, what-it-takes, close ratio, needed-per-day, or what-if formulas.

DISCOVERY_RULE:
Read output source before making binding claims about dashboard, manager view, report, export, leaderboard, live tracker, or shared output consumption of goals.

DISCOVERY_RULE:
Read activity metric source before adding or interpreting goal-bearing metric eligibility.

DISCOVERY_RULE:
Read identity and lifecycle source before making binding claims about goal attachment to rep identity, performance role, active/inactive/archive/test status, or historical rep interpretation.

---

SECTION_ID: GOALS_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- GOALS_DOMAIN_CONTRACT_INDEX
- GOALS_DOC_ROUTING

INDEX_ENTRY:
ENTRY_DOC_ID: ZPE-GOALS-001
ENTRY_DOC_TITLE: Goals and Targets Boundary Contract
CURRENT_PATH: 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
ENTRY_STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines official goals, baseline goals, period goals, goal target values, pyramid daily goals, goal scope, goal resolution, agency goal boundaries, planning-target boundaries, goal metric coverage, goal consumption boundaries, and non-ownership of formulas, scoring, competition, compensation, schema, and implementation.
PRIMARY_ROUTING_USE: Read before interpreting or defining official goals, goal target values, baseline/period goal resolution, pyramid daily goals, agency goals, planning targets, or goal consumption eligibility.

INDEX_ENTRY:
ENTRY_DOC_ID: ZPE-GOALS-002
ENTRY_DOC_TITLE: Planning Target and Projection Sandbox Boundary Contract
CURRENT_PATH: 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
ENTRY_STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines historically anchored projection sandbox behavior, private planning targets, baseline-window projection behavior, single-variable projection philosophy, saved private planning configuration carry-forward, period rollover recalculation, reset-to-official-goal-baseline boundaries, private planning visibility boundaries, and non-ownership of formulas, implementation, compensation, competition, and operational truth.
PRIMARY_ROUTING_USE: Read before interpreting or defining what-it-takes interpretation behavior, projection sandbox behavior, baseline-window projection behavior, private planning behavior, saved private planning carry-forward, reset-to-official-goal-baseline behavior, period rollover recalculation, private planning visibility, or projection non-mutation boundaries.

---

SECTION_ID: GOALS_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- GOALS_DOC_ID_FAMILY_CONTROL
- NUMBERING_STATUS

NUMBERING_STATUS:
NUMBERED_DOC_ID: ZPE-GOALS-000
NUMBERING_STATUS_VALUE: ASSIGNED_ACTIVE_INDEX
DOCUMENT_PATH: 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md

NUMBERING_STATUS:
NUMBERED_DOC_ID: ZPE-GOALS-001
NUMBERING_STATUS_VALUE: ASSIGNED_ACTIVE_CURRENT
DOCUMENT_PATH: 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
NUMBERED_DOC_ID: ZPE-GOALS-002
NUMBERING_STATUS_VALUE: ASSIGNED_ACTIVE_CURRENT
DOCUMENT_PATH: 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
NUMBERED_DOC_ID: ZPE-GOALS-003
NUMBERING_STATUS_VALUE: NEXT_UNASSIGNED_AFTER_PROJECTION_SANDBOX_FOUNDATION
DOCUMENT_PATH: NONE
NOTES: Do not assign until a future goals-domain source is explicitly needed.

---

SECTION_ID: GOALS_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOALS_DOMAIN_INDEX_MAINTENANCE

UPDATE_THIS_INDEX_WHEN:
- GOALS_DOMAIN_DOCUMENT_CREATED
- GOALS_DOMAIN_DOCUMENT_RENAMED
- GOALS_DOMAIN_DOCUMENT_RENUMBERED
- GOALS_DOMAIN_DOCUMENT_SUPERSEDED
- GOALS_DOMAIN_DOCUMENT_RETIRED
- GOALS_DOMAIN_DOCUMENT_STATUS_CHANGED
- GOALS_DOMAIN_OWNERSHIP_LANE_CHANGED
- GOALS_DOMAIN_DOC_ID_FAMILY_CHANGES
- GOALS_DOMAIN_SOURCE_ROUTE_CHANGES

DO_NOT_UPDATE_THIS_INDEX_FOR:
- ORDINARY_WORDING_CHANGES_INSIDE_GOALS_CONTRACTS
- IMPLEMENTATION_CODE_CHANGES
- LOCAL_NOTES
- CONVERSATIONAL_DECISIONS_NOT_COMMITTED_TO_REPO
- BUILD_DISCUSSION_WITHOUT_GOALS_SOURCE_CHANGE

MAINTENANCE_RULE:
Index entries should route discovery and numbering without duplicating goals-domain contract content.

MAINTENANCE_RULE:
When a goals-domain document is superseded, the index must identify the superseding document and current routing path.

RULE_TYPE: REQUIREMENT
RULE_ID: GOALS_INDEX_MUST_ROUTE_ACTIVE_GOALS_DOCS
APPLIES_TO:
- GOALS_DOMAIN_SOURCE_INDEX
- GOALS_DOMAIN_SOURCE_DISCOVERY
STATEMENT: Active goals-domain source documents must be routed through this index.
RATIONALE: Unrouted goals source becomes hidden doctrine.
ENFORCEMENT: Goals-domain source creation is incomplete until this index routes the new source or explicitly defers the route under source-control doctrine.

---

SECTION_ID: GOALS_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- GOALS_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index identifies the goals-domain folder.
- The index identifies the ZPE-GOALS DOC_ID family.
- The index routes ZPE-GOALS-001 as current active.
- The index routes ZPE-GOALS-002 as current active including saved private planning carry-forward, period rollover recalculation, and reset-to-official-goal-baseline boundaries.
- The index distinguishes routing from behavior ownership.
- The index defines maintenance triggers.
- The index does not define formulas, compensation, competition, schema, or implementation.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can discover current goals-domain source, identify the goals DOC_ID family, locate the active goals boundary contracts, identify projection sandbox and saved private planning carry-forward doctrine ownership, and avoid treating this index as duplicate goals behavior doctrine.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOALS_DOMAIN_SOURCE_INDEX
- SOURCE_DISCOVERY

RULE_TYPE: INVARIANT
RULE_ID: GOALS_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- GOALS_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: ZPE-GOALS-000 routes goals-domain source discovery, numbering, and maintenance, but it does not own official goal behavior, formula behavior, authorization behavior, compensation behavior, competition behavior, schema, or implementation.
RATIONALE: Domain indexes must route source without becoming duplicate controlling doctrine.
ENFORCEMENT: Use ZPE-GOALS-001, ZPE-GOALS-002, or future directly owning goals-domain source for binding goals behavior, and use adjacent owning domains for computation, authorization, output, activity, identity, lifecycle, compensation, competition, schema, or implementation questions.
