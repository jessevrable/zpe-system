DOC_ID: ZPE-ACTIVITY-003
DOC_TITLE: Activity State Source Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-10-22
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- ACTIVITY_OFFICIAL_STATE_BOUNDARY
- ACTIVITY_SHARED_STATE_BOUNDARY
- ACTIVITY_EXPORT_SAFE_STATE_BOUNDARY
- ACTIVITY_STATE_AUTHORITY_BOUNDARY

OWNS:
- ACTIVITY_STATE_SOURCE_PURPOSE
- ACTIVITY_STATE_SOURCE_DOCTRINE
- ACTIVITY_STATE_CATEGORY_RULES
- ACTIVITY_STATE_SOURCE_AUTHORITY_RULES
- ACTIVITY_STATE_CONSUMPTION_RULES
- ACTIVITY_STATE_NON_OWNERSHIP_RULES
- ACTIVITY_STATE_DRIFT_PREVENTION_RULES
- ACTIVITY_STATE_ANTI_PATTERNS
- ACTIVITY_STATE_ACCEPTANCE_CHECK
- ACTIVITY_STATE_FINAL_RULES

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- WORKFLOW_OBJECT_GRAMMAR
- AUTHORITY_FLOW_GRAMMAR
- DATA_FLOW_GRAMMAR
- STATE_NODE_GRAMMAR
- IMPACT_ANALYSIS_GRAMMAR
- FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- PAYLOAD_SCHEMA
- EXPORT_FORMATS
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- BUSINESS_METRIC_DEFINITIONS
- BUSINESS_FORMULAS
- COMPENSATION_RULES
- LEADERBOARD_SCORING_RULES
- COMPETITION_RULES
- BADGE_RULES
- MANAGER_GOAL_RULES
- AUDIT_STORAGE_SCHEMA
- LEDGER_STORAGE_SCHEMA
- DEPLOYMENT_RUNBOOKS
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-APP-001
- ZPE-APP-002
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002

RELATED_DOCS:
- README.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md

SUPERSEDES:
- app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-085

TAGS:
- ACTIVITY_STATE
- OFFICIAL_STATE
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE
- STATE_AUTHORITY
- STATE_SOURCE
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: ACTIVITY_STATE_SOURCE_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- ACTIVITY_OFFICIAL_STATE_BOUNDARY

STATEMENT:
ZPE-ACTIVITY-003 defines the activity-domain boundary for activity state source authority, official activity state, shared-visible activity state, export-safe activity state, corrected activity state, rejected activity state, and historical activity state before implementation work begins.

GOALS:
- DEFINE_ACTIVITY_STATE_SOURCE_BOUNDARY
- DEFINE_OFFICIAL_ACTIVITY_STATE_BOUNDARY
- DEFINE_ACTIVITY_STATE_AUTHORITY_BOUNDARY
- SEPARATE_DISPLAY_STATE_FROM_OFFICIAL_ACTIVITY_STATE
- SEPARATE_SUBMITTED_ACTIVITY_FROM_OFFICIAL_ACTIVITY_STATE
- SEPARATE_SHARED_VISIBLE_STATE_FROM_LOCAL_STATE
- SEPARATE_EXPORT_SAFE_STATE_FROM_GENERAL_DISPLAY_STATE
- PREVENT_DUPLICATE_ACTIVITY_TRUTH
- PREVENT_ACTIVITY_STATE_SCHEMA_SMUGGLING
- REQUIRE_EXPLICIT_ACTIVITY_STATE_AUTHORITY

NON_GOALS:
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_PAYLOAD_SCHEMA
- DEFINE_EXPORT_FORMATS
- DEFINE_FRONTEND_COMPONENTS
- DEFINE_BACKEND_FUNCTIONS
- DEFINE_UI_LAYOUT
- DEFINE_BUSINESS_METRIC_MEANINGS
- DEFINE_BUSINESS_FORMULAS
- DEFINE_COMPENSATION_RULES
- DEFINE_SCORING_RULES
- DEFINE_MANAGER_GOAL_RULES
- DEFINE_AUDIT_STORAGE_DESIGN
- DEFINE_LEDGER_STORAGE_DESIGN
- DEFINE_DEPLOYMENT_STEPS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines activity state source authority boundaries.

CORE_BOUNDARY:
This document does not define technical storage structure, payload structure, export structure, frontend implementation, backend implementation, or UI layout.

CORE_BOUNDARY:
This document does not define metric business meaning, formulas, compensation treatment, scoring treatment, or manager goal logic.

---

SECTION_ID: ACTIVITY_STATE_SOURCE_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- ACTIVITY_OFFICIAL_STATE_BOUNDARY
- DRIFT_CONTROL

DOCTRINE:
Activity state must originate from a protected official state authority boundary rather than from display behavior, optimistic behavior, refresh behavior, payload generation, export generation, or local calculation behavior.

DOCTRINE:
Displaying activity state does not create official activity state.

DOCTRINE:
Submitting activity data does not create official activity state.

DOCTRINE:
Refreshing a payload does not create official activity state.

DOCTRINE:
Generating an export does not create official activity state.

DOCTRINE:
Official activity state must remain traceable to the applicable official completion boundary defined by the owning workflow source.

DOCTRINE:
Shared outputs consume activity state but do not create activity state authority.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_STATE_AUTHORITY_NOT_CREATED_BY_DISPLAY
APPLIES_TO:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- ACTIVITY_OFFICIAL_STATE_BOUNDARY
STATEMENT: User-interface display, payload refresh, export generation, report generation, or local calculation must not be treated as creation of official activity state authority.
RATIONALE: Display and synchronization behavior are separate from operational truth authority.
ENFORCEMENT: Official activity state must originate from an approved official completion boundary.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_STATE_TRACEABLE_TO_OFFICIAL_COMPLETION
APPLIES_TO:
- ACTIVITY_OFFICIAL_STATE_BOUNDARY
- ACTIVITY_ENTRY_WORKFLOW
STATEMENT: Official activity state must be traceable to the applicable official completion boundary defined by the owning workflow source.
RATIONALE: Shared operational truth requires identifiable authority origin.
ENFORCEMENT: Activity state without traceable official completion must not be treated as official activity state.

---

SECTION_ID: ACTIVITY_STATE_CATEGORY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- ACTIVITY_OFFICIAL_STATE_BOUNDARY

ACTIVITY_STATE_CATEGORY_DEF:
SUBMITTED_ACTIVITY_STATE = Activity state submitted through an activity workflow before official completion.

ACTIVITY_STATE_CATEGORY_DEF:
VALIDATED_ACTIVITY_STATE = Activity state that passed applicable validation boundaries but is not official unless the owning workflow explicitly defines validation as sufficient for official completion.

ACTIVITY_STATE_CATEGORY_DEF:
OFFICIAL_ACTIVITY_STATE = Activity state accepted as operational truth through the applicable official completion boundary.

ACTIVITY_STATE_CATEGORY_DEF:
SHARED_VISIBLE_ACTIVITY_STATE = Activity state approved for team-visible, manager-visible, leaderboard, public-board, shared payload, or shared operational output use.

ACTIVITY_STATE_CATEGORY_DEF:
EXPORT_SAFE_ACTIVITY_STATE = Activity state approved for exports, reports, snapshots, durable reporting, compensation-adjacent outputs, or external operational use.

ACTIVITY_STATE_CATEGORY_DEF:
REJECTED_ACTIVITY_STATE = Activity state that failed permission, validation, processing, trace, synchronization, or official completion requirements and must not feed shared-visible or export-safe outputs.

ACTIVITY_STATE_CATEGORY_DEF:
CORRECTED_ACTIVITY_STATE = Activity state that supersedes or replaces previously official activity state through an approved correction path.

ACTIVITY_STATE_CATEGORY_DEF:
HISTORICAL_ACTIVITY_STATE = Prior activity state preserved for historical, audit, trace, review, reconciliation, or operational continuity purposes.

STATE_CATEGORY_RULE:
Activity state categories are architecture vocabulary boundaries, not implementation schema.

STATE_CATEGORY_RULE:
Activity state categories are not Firestore enums, payload keys, export columns, UI labels, or frontend state objects.

STATE_CATEGORY_RULE:
Corrected activity state and historical activity state are separate concepts.

STATE_CATEGORY_RULE:
Shared-visible activity state may apply stricter requirements than official activity state when future ACTIVE source defines stricter visibility rules.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_STATE_CATEGORIES_NOT_SCHEMA
APPLIES_TO:
- ACTIVITY_STATE_CATEGORY_RULES
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
STATEMENT: Activity state categories must not be interpreted as implementation schema, payload schema, export schema, or frontend state structure.
RATIONALE: State vocabulary and implementation structure are separate architecture concerns.
ENFORCEMENT: Schema design requires separate explicitly approved source ownership.

RULE_TYPE: INVARIANT
RULE_ID: CORRECTED_STATE_NOT_HISTORY_DELETION
APPLIES_TO:
- CORRECTED_ACTIVITY_STATE
- HISTORICAL_ACTIVITY_STATE
STATEMENT: Corrected activity state must not imply deletion of historical operational context.
RATIONALE: Official truth may evolve while operational traceability remains necessary.
ENFORCEMENT: Future correction workflows must preserve appropriate historical trace context.

---

SECTION_ID: ACTIVITY_STATE_SOURCE_AUTHORITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_STATE_AUTHORITY_BOUNDARY
- ACTIVITY_OFFICIAL_STATE_BOUNDARY

STATE_AUTHORITY_RULE:
Official activity state must originate through the applicable ZPE-ACTIVITY-001 official completion boundary or stricter ACTIVE source-defined authority path.

STATE_AUTHORITY_RULE:
Frontend systems may request, display, cache, or refresh activity state but do not own official activity state authority by default.

STATE_AUTHORITY_RULE:
Payload systems may expose activity state without becoming the official activity state authority.

STATE_AUTHORITY_RULE:
Exports, reports, and snapshots may consume activity state without proving that the consumed state was official.

STATE_AUTHORITY_RULE:
Manager and admin workflows may review, replace, correct, approve, or reject activity state only through an owning workflow authority path.

STATE_AUTHORITY_RULE:
Future implementation source may represent activity state technically only after explicit implementation or schema approval.

RULE_TYPE: INVARIANT
RULE_ID: FRONTEND_NOT_ACTIVITY_STATE_AUTHORITY
APPLIES_TO:
- ACTIVITY_STATE_AUTHORITY_BOUNDARY
- FRONTEND_IMPLEMENTATION
STATEMENT: Frontend display or local state must not become official activity state authority unless an ACTIVE source explicitly grants and bounds that authority.
RATIONALE: Frontend state can be optimistic, cached, stale, partial, or disconnected from protected operational truth.
ENFORCEMENT: Official activity state changes must pass through approved authority workflows.

RULE_TYPE: INVARIANT
RULE_ID: PAYLOAD_NOT_ACTIVITY_STATE_AUTHORITY
APPLIES_TO:
- ACTIVITY_STATE_AUTHORITY_BOUNDARY
- PAYLOAD_SCHEMA
STATEMENT: Payload generation, payload refresh, or payload synchronization must not be treated as official activity state authority.
RATIONALE: Payload systems expose or synchronize operational state but do not inherently own operational truth.
ENFORCEMENT: Shared outputs must identify the approved state authority source behind payload values.

---

SECTION_ID: ACTIVITY_STATE_CONSUMPTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_SHARED_STATE_BOUNDARY
- ACTIVITY_EXPORT_SAFE_STATE_BOUNDARY

SHARED_OUTPUTS_INCLUDE:
- Manager views.
- Team pages.
- Leaderboards.
- Live tracker views.
- Public boards.
- Shared payloads.
- Reports.
- Exports.
- Agency summaries.
- Official calculations.
- Compensation-adjacent summaries.

CONSUMPTION_RULE:
Shared outputs must consume official activity state, shared-visible activity state, export-safe activity state, or stricter ACTIVE source-defined state.

CONSUMPTION_RULE:
Shared outputs must not consume submitted activity state by default.

CONSUMPTION_RULE:
Shared outputs must not consume optimistic or rejected activity state by default.

CONSUMPTION_RULE:
Exports and reports must consume export-safe activity state or stricter ACTIVE source-defined state.

CONSUMPTION_RULE:
Manager views must not independently calculate separate official activity truth from different local state sources when official state exists.

CONSUMPTION_RULE:
Payload systems expose source-approved state but do not create activity authority.

CONSUMPTION_RULE:
Future output source must identify which activity state category it consumes when the distinction affects trust, visibility, compensation-adjacent use, scoring-adjacent use, or export-safe use.

RULE_TYPE: REQUIREMENT
RULE_ID: SHARED_OUTPUTS_REQUIRE_APPROVED_ACTIVITY_STATE
APPLIES_TO:
- ACTIVITY_SHARED_STATE_BOUNDARY
- ACTIVITY_EXPORT_SAFE_STATE_BOUNDARY
STATEMENT: Shared-visible, manager-visible, leaderboard, public-board, export-safe, or official-calculation outputs must consume approved activity state categories rather than submitted, optimistic, rejected, or local-only state.
RATIONALE: Shared operational outputs represent organizational truth beyond one user's local context.
ENFORCEMENT: Shared outputs must identify approved state source boundaries before implementation approval.

RULE_TYPE: INVARIANT
RULE_ID: SHARED_OUTPUTS_NOT_INDEPENDENT_TRUTH_ENGINES
APPLIES_TO:
- ACTIVITY_SHARED_STATE_BOUNDARY
- OFFICIAL_ACTIVITY_STATE
STATEMENT: Shared outputs must not independently create competing official activity truth from different local calculations when official activity state exists.
RATIONALE: Multiple independent truth calculations create operational inconsistency.
ENFORCEMENT: Shared outputs must consume approved state sources consistently.

---

SECTION_ID: ACTIVITY_STATE_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_STATE_NON_OWNERSHIP_RULES
- IMPLEMENTATION_CONTROL

NON_OWNERSHIP_RULE:
This document does not define Firestore schema.

NON_OWNERSHIP_RULE:
This document does not define payload schema.

NON_OWNERSHIP_RULE:
This document does not define export format.

NON_OWNERSHIP_RULE:
This document does not define frontend implementation.

NON_OWNERSHIP_RULE:
This document does not define backend implementation.

NON_OWNERSHIP_RULE:
This document does not define UI layout.

NON_OWNERSHIP_RULE:
This document does not define metric business meanings.

NON_OWNERSHIP_RULE:
This document does not define metric formulas.

NON_OWNERSHIP_RULE:
This document does not define scoring rules.

NON_OWNERSHIP_RULE:
This document does not define compensation rules.

NON_OWNERSHIP_RULE:
This document does not define manager goal rules.

NON_OWNERSHIP_RULE:
This document does not define audit storage schema.

NON_OWNERSHIP_RULE:
This document does not define ledger storage schema.

NON_OWNERSHIP_RULE:
This document does not authorize implementation execution.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_003_STATE_BOUNDARY_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of ZPE-ACTIVITY-003 does not authorize schema design, frontend implementation, backend implementation, deployment work, or runtime execution.
RATIONALE: State boundary approval and implementation approval are separate architecture controls.
ENFORCEMENT: Stop at source-definition level unless implementation approval is explicitly granted.

---

SECTION_ID: ACTIVITY_STATE_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- DRIFT_CONTROL

STATE_DRIFT_DEF:
Activity state drift occurs when multiple systems, outputs, payloads, views, exports, or workflows silently behave as competing sources of official activity truth.

DRIFT_RULE:
Duplicate activity topic is allowed.

DRIFT_RULE:
Duplicate official activity truth is prohibited.

DRIFT_RULE:
The same rep and effective date must not have competing official activity state sources unless an ACTIVE source explicitly defines bounded coexistence.

DRIFT_RULE:
Payload refresh must not be treated as creation of official activity state.

DRIFT_RULE:
Export generation must not be treated as proof of official activity state.

DRIFT_RULE:
Corrections must preserve appropriate traceability and historical context rather than silently rewriting operational history.

DRIFT_RULE:
Views must not independently calculate competing official activity truth from different local sources when approved official state exists.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_STATE_DRIFT_MUST_BE_NAMED
APPLIES_TO:
- ACTIVITY_STATE_DRIFT_PREVENTION_RULES
- SOURCE_REVIEW
STATEMENT: If competing activity state authority, competing state source behavior, or inconsistent operational truth appears across workflows or outputs, the drift must be explicitly identified before implementation approval.
RATIONALE: Hidden truth fragmentation creates operational trust failures.
ENFORCEMENT: Resolve through owning source clarification, amendment, supersession, or explicit bounded coexistence.

RULE_TYPE: INVARIANT
RULE_ID: PAYLOAD_REFRESH_NOT_OFFICIAL_TRUTH_CREATION
APPLIES_TO:
- ACTIVITY_STATE_DRIFT_PREVENTION_RULES
- PAYLOAD_SCHEMA
STATEMENT: Refreshing or regenerating payloads must not be interpreted as creation of official activity truth.
RATIONALE: Synchronization behavior and authority behavior are separate concerns.
ENFORCEMENT: Payload systems must identify approved state authority source separately from refresh behavior.

---

SECTION_ID: ACTIVITY_STATE_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- ACTIVITY_STATE_ANTI_PATTERNS
- DRIFT_CONTROL

ANTI_PATTERN:
Treating frontend display as proof of official activity truth.

ANTI_PATTERN:
Treating payload refresh as proof of official activity truth.

ANTI_PATTERN:
Treating export generation as proof of official activity truth.

ANTI_PATTERN:
Allowing manager views and rep views to calculate different official activity truth from separate state sources.

ANTI_PATTERN:
Allowing optimistic activity state to feed shared-visible outputs by default.

ANTI_PATTERN:
Allowing rejected activity state to feed shared-visible outputs.

ANTI_PATTERN:
Silently rewriting historical operational context during corrections.

ANTI_PATTERN:
Using activity state vocabulary to imply Firestore schema, payload schema, export schema, or frontend state structure.

ANTI_PATTERN:
Treating synchronization behavior as implicit authority transfer.

RULE_TYPE: ANTI_PATTERN
RULE_ID: UI_SAYS_SO_ACTIVITY_TRUTH
APPLIES_TO:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- ACTIVITY_OFFICIAL_STATE_BOUNDARY
STATEMENT: Treating activity state as official because a user interface displays it is prohibited.
RATIONALE: Display behavior may be optimistic, cached, stale, partial, local-only, or failed.
ENFORCEMENT: Official activity truth must originate from approved authority boundaries.

RULE_TYPE: ANTI_PATTERN
RULE_ID: EXPORT_PROVES_TRUTH
APPLIES_TO:
- ACTIVITY_EXPORT_SAFE_STATE_BOUNDARY
- EXPORT_FORMATS
STATEMENT: Treating the existence of an export or report as proof that the exported activity state was official is prohibited.
RATIONALE: Export systems consume state but do not inherently validate operational authority.
ENFORCEMENT: Export-safe state must trace back to approved authority boundaries.

---

SECTION_ID: ACTIVITY_STATE_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines official activity state boundaries.
- The document separates submitted, validated, official, shared-visible, export-safe, rejected, corrected, and historical activity state.
- The document defines state authority boundaries.
- The document separates display behavior from official truth.
- The document separates payload synchronization from official authority.
- The document separates export generation from official authority.
- The document defines approved activity state consumption rules.
- The document blocks competing official truth generation.
- The document preserves corrected and historical state separation.
- The document blocks schema smuggling.
- The document blocks implementation smuggling.
- The document does not define Firestore schema.
- The document does not define payload schema.
- The document does not define export format.
- The document does not define frontend implementation.
- The document does not define backend implementation.
- The document does not define metric meanings.
- The document does not define formulas.
- The document does not define scoring rules.
- The document does not define compensation rules.
- The document does not redefine graph grammar.
- The document aligns with APP-001, APP-002, ZPE-ACTIVITY-001, and ZPE-ACTIVITY-002.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify where official activity truth originates, which state categories may feed shared outputs, and which systems merely expose or synchronize state without becoming authority owners.

---

SECTION_ID: ACTIVITY_STATE_FINAL_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_OFFICIAL_STATE_BOUNDARY
- ACTIVITY_SHARED_STATE_BOUNDARY
- ACTIVITY_EXPORT_SAFE_STATE_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: OFFICIAL_ACTIVITY_STATE_BEFORE_SHARED_USE
APPLIES_TO:
- OFFICIAL_ACTIVITY_STATE
- SHARED_VISIBLE_ACTIVITY_STATE
- EXPORT_SAFE_ACTIVITY_STATE
STATEMENT: Activity state must become approved official activity state or stricter ACTIVE source-defined state before it may drive shared-visible, manager-visible, leaderboard, live tracker, public-board, export-safe, compensation-adjacent, or official-calculation outputs.
RATIONALE: Shared operational outputs require protected and traceable operational truth.
ENFORCEMENT: Future shared-output and reporting source must identify approved activity state source before implementation approval.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_003_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- ACTIVITY_STATE_SOURCE_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of ZPE-ACTIVITY-003 does not authorize Firestore schema work, frontend implementation, backend implementation, deployment work, or runtime execution.
RATIONALE: Source approval and implementation approval are separate governance controls.
ENFORCEMENT: Stop at source-definition level unless explicit implementation approval is granted.
