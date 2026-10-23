DOC_ID: ZPE-ACTIVITY-004
DOC_TITLE: Activity Correction and Supersession Workflow Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.3
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-10-23
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW
- ACTIVITY_VOID_WORKFLOW
- ACTIVITY_HISTORICAL_PRESERVATION
- ACTIVITY_RECONCILIATION_BOUNDARY

OWNS:
- ACTIVITY_CORRECTION_PURPOSE
- ACTIVITY_CORRECTION_DOCTRINE
- ACTIVITY_CORRECTION_ACTION_CATEGORY_RULES
- ACTIVITY_CORRECTION_AUTHORITY_RULES
- ACTIVITY_SUPERSESSION_RULES
- ACTIVITY_VOID_RULES
- ACTIVITY_HISTORICAL_PRESERVATION_RULES
- ACTIVITY_SHARED_OUTPUT_RECONCILIATION_RULES
- ACTIVITY_CORRECTION_NON_OWNERSHIP_RULES
- ACTIVITY_CORRECTION_DRIFT_PREVENTION_RULES
- ACTIVITY_CORRECTION_ACCEPTANCE_CHECK
- ACTIVITY_CORRECTION_FINAL_RULES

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
- SECURITY_ROLE_IMPLEMENTATION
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
- ZPE-ACTIVITY-003

RELATED_DOCS:
- README.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md

SUPERSEDES:
- app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087

TAGS:
- ACTIVITY_CORRECTION
- ACTIVITY_SUPERSESSION
- ACTIVITY_VOID
- HISTORICAL_STATE
- RECONCILIATION
- OFFICIAL_STATE
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: ACTIVITY_CORRECTION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW
- ACTIVITY_VOID_WORKFLOW

STATEMENT:
ZPE-ACTIVITY-004 defines the activity-domain boundary for official activity correction workflows, supersession workflows, void workflows, historical preservation behavior, and shared-output reconciliation behavior before implementation work begins.

GOALS:
- DEFINE_ACTIVITY_CORRECTION_BOUNDARY
- DEFINE_ACTIVITY_SUPERSESSION_BOUNDARY
- DEFINE_ACTIVITY_VOID_BOUNDARY
- DEFINE_HISTORICAL_PRESERVATION_BOUNDARY
- DEFINE_RECONCILIATION_BOUNDARY
- PREVENT_DUPLICATE_CURRENT_ACTIVITY_TRUTH
- PREVENT_SILENT_HISTORY_REWRITE
- REQUIRE_EXPLICIT_CORRECTION_AUTHORITY
- REQUIRE_EXPLICIT_SUPERSESSION_BEHAVIOR
- REQUIRE_TRACEABLE_CORRECTION_LINEAGE
- PREVENT_CORRECTION_SCHEMA_SMUGGLING

NON_GOALS:
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_LEDGER_SCHEMA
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
- DEFINE_SECURITY_ROLE_IMPLEMENTATION
- DEFINE_DEPLOYMENT_STEPS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines correction, supersession, void, restoration, reconciliation, and historical-preservation workflow boundaries.

CORE_BOUNDARY:
This document does not define implementation schema, technical storage design, frontend behavior, backend behavior, or UI layout.

CORE_BOUNDARY:
This document does not define metric business meaning, formulas, scoring treatment, compensation treatment, or security implementation.

---

SECTION_ID: ACTIVITY_CORRECTION_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW
- DRIFT_CONTROL

DOCTRINE:
Official activity corrections create controlled official state transitions rather than silently rewriting operational truth.

DOCTRINE:
Historical operational context must remain distinguishable from current official operational truth.

DOCTRINE:
Supersession changes which activity state is currently official without erasing prior official activity existence.

DOCTRINE:
Correction workflows are authority-controlled workflow events rather than display events, refresh events, synchronization events, or local calculation events.

DOCTRINE:
Shared outputs must reconcile to the currently approved official activity state after correction completion.

DOCTRINE:
Correction authority must remain traceable through approved authority boundaries.

RULE_TYPE: INVARIANT
RULE_ID: CORRECTION_NOT_SILENT_TRUTH_REWRITE
APPLIES_TO:
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW
STATEMENT: Official activity correction must not silently rewrite operational truth without traceable correction lineage.
RATIONALE: Operational trust depends on reconstructable correction history.
ENFORCEMENT: Future correction implementations must preserve correction traceability.

RULE_TYPE: INVARIANT
RULE_ID: SUPERSEDED_NOT_CURRENT_OFFICIAL_STATE
APPLIES_TO:
- ACTIVITY_SUPERSESSION_WORKFLOW
- OFFICIAL_ACTIVITY_STATE
STATEMENT: Superseded activity state must not remain the current official activity state for the affected operational scope.
RATIONALE: Operational outputs require one current official truth boundary.
ENFORCEMENT: Shared outputs must reconcile to the current approved official activity state.

---

SECTION_ID: ACTIVITY_CORRECTION_ACTION_CATEGORY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW
- ACTIVITY_VOID_WORKFLOW

AFFECTED_OPERATIONAL_SCOPE_DEF:
The bounded operational context within which one current official activity state must exist, including applicable rep identity, effective date, workflow domain, and other future ACTIVE source-defined boundaries.

CORRECTION_ACTION_DEF:
CORRECTION_REQUEST = A request to modify, replace, void, restore, or supersede official activity state through an approved correction workflow.

CORRECTION_ACTION_DEF:
CORRECTION_APPROVAL = An authority-approved workflow transition allowing a correction path to proceed.

CORRECTION_ACTION_DEF:
CORRECTION_REJECTION = A workflow outcome denying a requested correction path.

CORRECTION_ACTION_DEF:
REPLACEMENT_ACTIVITY_STATE = Activity state intended to become the new current official activity state for an affected operational scope.

CORRECTION_ACTION_DEF:
SUPERSEDED_ACTIVITY_STATE = Prior official activity state replaced for current-truth purposes through approved supersession workflow.

CORRECTION_ACTION_DEF:
VOIDED_ACTIVITY_STATE = Activity state removed from current operational truth without erasing historical existence.

CORRECTION_ACTION_DEF:
RESTORED_ACTIVITY_STATE = Activity state returned to current official status through approved restoration workflow.

CORRECTION_ACTION_DEF:
HISTORICAL_ACTIVITY_STATE = Prior operational activity state preserved for historical, trace, reconciliation, review, or operational continuity purposes.

ACTION_CATEGORY_RULE:
Voiding is not deletion.

ACTION_CATEGORY_RULE:
Superseded activity state and rejected activity state are separate concepts.

ACTION_CATEGORY_RULE:
Replacement activity state and superseded activity state are separate concepts.

ACTION_CATEGORY_RULE:
Restoration does not imply that prior correction events never occurred.

ACTION_CATEGORY_RULE:
Correction action categories are workflow vocabulary boundaries rather than implementation schema.

RESTORATION_RULE:
Restoration returns activity state to current official status without erasing intervening correction lineage.

RULE_TYPE: REQUIREMENT
RULE_ID: CORRECTION_ACTION_CATEGORIES_NOT_SCHEMA
APPLIES_TO:
- ACTIVITY_CORRECTION_ACTION_CATEGORY_RULES
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
STATEMENT: Correction action categories must not be interpreted as implementation schema, payload schema, export schema, or frontend state structure.
RATIONALE: Workflow vocabulary and implementation structure are separate architecture concerns.
ENFORCEMENT: Technical representation requires separate approved source ownership.

RULE_TYPE: INVARIANT
RULE_ID: VOID_NOT_DELETION
APPLIES_TO:
- ACTIVITY_VOID_WORKFLOW
- HISTORICAL_ACTIVITY_STATE
STATEMENT: Voided activity state must not be treated as deletion of historical operational existence.
RATIONALE: Operational reconstruction may require preserved void lineage.
ENFORCEMENT: Future implementations must preserve historical distinguishability.

---

SECTION_ID: ACTIVITY_CORRECTION_AUTHORITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW

AUTHORITY_RULE:
Rep correction authority is separate from manager correction authority and separate from admin correction authority.

AUTHORITY_RULE:
Correction authority must not bypass approved validation boundaries.

AUTHORITY_RULE:
Own-entry correction authority is separate from cross-rep correction authority.

AUTHORITY_RULE:
Display visibility does not grant correction authority.

AUTHORITY_RULE:
Payload access does not grant correction authority.

AUTHORITY_RULE:
Future security and access source may impose stricter authority requirements.

RULE_TYPE: REQUIREMENT
RULE_ID: CORRECTION_AUTHORITY_EXPLICIT
APPLIES_TO:
- ACTIVITY_CORRECTION_WORKFLOW
- AUTHORITY_FLOW
STATEMENT: Correction workflows must identify the authority boundary controlling correction approval, rejection, supersession, voiding, or restoration behavior.
RATIONALE: Operational truth mutation requires explicit authority ownership.
ENFORCEMENT: Future correction implementations must identify authority-validation boundaries.

RULE_TYPE: INVARIANT
RULE_ID: DISPLAY_ACCESS_NOT_CORRECTION_AUTHORITY
APPLIES_TO:
- ACTIVITY_CORRECTION_WORKFLOW
- FRONTEND_IMPLEMENTATION
STATEMENT: Viewing activity state must not imply authority to modify official activity state.
RATIONALE: Visibility and authority are separate operational concerns.
ENFORCEMENT: Official corrections require approved workflow authority.

---

SECTION_ID: ACTIVITY_SUPERSESSION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_SUPERSESSION_WORKFLOW
- OFFICIAL_ACTIVITY_STATE

SUPERSESSION_RULE:
A correction workflow may create a new current official activity state.

SUPERSESSION_RULE:
Prior official activity state becomes superseded for current-truth purposes once approved supersession completes.

SUPERSESSION_RULE:
Supersession must identify the affected operational scope.

SUPERSESSION_RULE:
Supersession must identify what activity state was superseded and what activity state superseded it.

SUPERSESSION_RULE:
Supersession must not be inferred from recency alone.

SUPERSESSION_RULE:
One affected operational scope must resolve to one current official activity state unless future ACTIVE source explicitly defines bounded coexistence.

RULE_TYPE: INVARIANT
RULE_ID: ONE_CURRENT_OFFICIAL_ACTIVITY_STATE
APPLIES_TO:
- ACTIVITY_SUPERSESSION_WORKFLOW
- OFFICIAL_ACTIVITY_STATE
STATEMENT: The same affected operational scope must not maintain competing current official activity states unless an ACTIVE source explicitly defines bounded coexistence.
RATIONALE: Shared operational truth requires one current official authority boundary.
ENFORCEMENT: Future implementations must reconcile supersession consistently.

RULE_TYPE: INVARIANT
RULE_ID: RECENCY_NOT_SUPERSESSION_AUTHORITY
APPLIES_TO:
- ACTIVITY_SUPERSESSION_WORKFLOW
- OFFICIAL_ACTIVITY_STATE
STATEMENT: Activity recency alone must not determine supersession authority.
RATIONALE: Newer activity is not automatically approved replacement truth.
ENFORCEMENT: Supersession requires approved correction workflow authority.

---

SECTION_ID: ACTIVITY_VOID_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_VOID_WORKFLOW
- OFFICIAL_ACTIVITY_STATE

VOID_RULE:
Voided activity state is not current official activity state.

VOID_RULE:
Voided activity state must remain historically distinguishable.

VOID_RULE:
Voided activity state must not feed shared-visible outputs by default.

VOID_RULE:
Void authority must pass through approved correction workflow boundaries.

VOID_RULE:
Voiding and supersession are separate workflow concepts.

VOID_RULE:
Future implementation may represent void behavior technically in different ways without this document defining the representation.

RULE_TYPE: INVARIANT
RULE_ID: VOIDED_STATE_NOT_SHARED_DEFAULT
APPLIES_TO:
- ACTIVITY_VOID_WORKFLOW
- SHARED_VISIBLE_ACTIVITY_STATE
STATEMENT: Voided activity state must not drive current shared-visible operational outputs by default.
RATIONALE: Shared operational outputs require approved current official truth.
ENFORCEMENT: Shared outputs must reconcile away from voided current state.

RULE_TYPE: REQUIREMENT
RULE_ID: VOID_WORKFLOW_REQUIRES_APPROVED_AUTHORITY
APPLIES_TO:
- ACTIVITY_VOID_WORKFLOW
- AUTHORITY_FLOW
STATEMENT: Void behavior requires approved correction authority workflow.
RATIONALE: Voiding changes current operational truth.
ENFORCEMENT: Void behavior must remain authority-controlled.

---

SECTION_ID: ACTIVITY_HISTORICAL_PRESERVATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HISTORICAL_ACTIVITY_STATE
- ACTIVITY_CORRECTION_WORKFLOW

HISTORICAL_RULE:
Correction lineage should remain reconstructable.

HISTORICAL_RULE:
Supersession lineage should remain reconstructable.

HISTORICAL_RULE:
Historical operational context must remain distinguishable from current official operational truth.

HISTORICAL_RULE:
Historical visibility does not automatically imply shared visibility.

HISTORICAL_RULE:
Historical preservation is separate from export visibility and separate from UI display behavior.

HISTORICAL_RULE:
Future audit and trace source may impose stricter historical preservation requirements.

RULE_TYPE: REQUIREMENT
RULE_ID: HISTORICAL_CONTEXT_DISTINGUISHABLE
APPLIES_TO:
- HISTORICAL_ACTIVITY_STATE
- OFFICIAL_ACTIVITY_STATE
STATEMENT: Historical operational activity context must remain distinguishable from current official operational truth.
RATIONALE: Operational review and reconciliation require historical clarity.
ENFORCEMENT: Future implementations must preserve distinguishable historical lineage.

RULE_TYPE: INVARIANT
RULE_ID: HISTORICAL_VISIBILITY_NOT_SHARED_VISIBILITY
APPLIES_TO:
- HISTORICAL_ACTIVITY_STATE
- SHARED_VISIBLE_ACTIVITY_STATE
STATEMENT: Historical existence must not automatically imply shared-visible eligibility.
RATIONALE: Historical trace boundaries and shared operational visibility are separate concerns.
ENFORCEMENT: Shared visibility requires explicit approved state boundaries.

---

SECTION_ID: ACTIVITY_SHARED_OUTPUT_RECONCILIATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_RECONCILIATION_BOUNDARY
- SHARED_VISIBLE_ACTIVITY_STATE

RECONCILIATION_RULE:
Shared outputs must reconcile to the current official activity state after approved correction completion.

RECONCILIATION_RULE:
Superseded activity state must not continue driving current shared outputs after reconciliation completes.

RECONCILIATION_RULE:
Voided activity state must not continue driving current shared outputs after reconciliation completes.

RECONCILIATION_RULE:
Exports, reports, and snapshots should identify whether they represent current state, historical state, or snapshot state whenever the distinction materially affects operational interpretation.

RECONCILIATION_RULE:
Payload refresh behavior is reconciliation behavior rather than correction authority behavior.

RECONCILIATION_RULE:
Reconciliation must not create competing operational truth.

RULE_TYPE: REQUIREMENT
RULE_ID: SHARED_OUTPUTS_RECONCILE_TO_CURRENT_STATE
APPLIES_TO:
- ACTIVITY_RECONCILIATION_BOUNDARY
- SHARED_VISIBLE_ACTIVITY_STATE
STATEMENT: Shared outputs must reconcile to the currently approved official activity state after correction workflows complete.
RATIONALE: Shared operational outputs require current approved operational truth.
ENFORCEMENT: Future shared-output implementations must consume reconciled current state.

RULE_TYPE: INVARIANT
RULE_ID: RECONCILIATION_NOT_AUTHORITY_CREATION
APPLIES_TO:
- ACTIVITY_RECONCILIATION_BOUNDARY
- PAYLOAD_SCHEMA
STATEMENT: Reconciliation, synchronization, or payload refresh behavior must not create operational correction authority.
RATIONALE: Synchronization and authority are separate workflow concerns.
ENFORCEMENT: Correction authority must remain explicitly workflow-controlled.

---

SECTION_ID: ACTIVITY_CORRECTION_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_CORRECTION_NON_OWNERSHIP_RULES
- IMPLEMENTATION_CONTROL

NON_OWNERSHIP_RULE:
This document does not define Firestore schema.

NON_OWNERSHIP_RULE:
This document does not define ledger schema.

NON_OWNERSHIP_RULE:
This document does not define payload schema.

NON_OWNERSHIP_RULE:
This document does not define export formats.

NON_OWNERSHIP_RULE:
This document does not define frontend implementation.

NON_OWNERSHIP_RULE:
This document does not define backend implementation.

NON_OWNERSHIP_RULE:
This document does not define UI layout.

NON_OWNERSHIP_RULE:
This document does not define metric meanings.

NON_OWNERSHIP_RULE:
This document does not define formulas.

NON_OWNERSHIP_RULE:
This document does not define scoring rules.

NON_OWNERSHIP_RULE:
This document does not define compensation rules.

NON_OWNERSHIP_RULE:
This document does not define audit storage implementation.

NON_OWNERSHIP_RULE:
This document does not define security role implementation.

NON_OWNERSHIP_RULE:
This document does not authorize implementation execution.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_004_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- ACTIVITY_CORRECTION_WORKFLOW
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of ZPE-ACTIVITY-004 does not authorize schema work, frontend implementation, backend implementation, deployment work, or runtime execution.
RATIONALE: Workflow-boundary approval and implementation approval are separate governance controls.
ENFORCEMENT: Stop at source-definition level unless explicit implementation approval is granted.

---

SECTION_ID: ACTIVITY_CORRECTION_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DRIFT_CONTROL
- ACTIVITY_CORRECTION_WORKFLOW

DRIFT_RULE:
Silent overwrite behavior is prohibited.

DRIFT_RULE:
Correction-by-display behavior is prohibited.

DRIFT_RULE:
Correction-by-payload-refresh behavior is prohibited.

DRIFT_RULE:
Duplicate current official activity state is prohibited unless explicitly bounded by ACTIVE source.

DRIFT_RULE:
Manager-visible operational truth and rep-visible operational truth must not silently diverge.

DRIFT_RULE:
Void behavior must not be treated as deletion behavior.

DRIFT_RULE:
Recency alone must not define correction authority.

DRIFT_RULE:
Historical operational context must not be silently destroyed during correction workflows.

DRIFT_RULE:
Correction vocabulary must not imply implementation schema.

RULE_TYPE: REQUIREMENT
RULE_ID: CORRECTION_DRIFT_MUST_BE_NAMED
APPLIES_TO:
- ACTIVITY_CORRECTION_DRIFT_PREVENTION_RULES
- SOURCE_REVIEW
STATEMENT: If correction behavior, supersession behavior, historical preservation behavior, or reconciliation behavior becomes inconsistent across workflows or outputs, the drift must be explicitly identified before implementation approval.
RATIONALE: Hidden correction inconsistency creates operational trust failures.
ENFORCEMENT: Resolve through owning source clarification, amendment, supersession, or explicit bounded coexistence.

RULE_TYPE: ANTI_PATTERN
RULE_ID: SILENT_CORRECTION_OVERWRITE
APPLIES_TO:
- ACTIVITY_CORRECTION_WORKFLOW
- HISTORICAL_ACTIVITY_STATE
STATEMENT: Silently replacing official activity truth without traceable correction lineage is prohibited.
RATIONALE: Operational reconstruction requires traceable truth transitions.
ENFORCEMENT: Correction workflows must preserve distinguishable lineage.

---

SECTION_ID: ACTIVITY_CORRECTION_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_CORRECTION_WORKFLOW
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document separates correction, supersession, void, restoration, and historical-preservation concepts.
- The document separates superseded state from current official state.
- The document separates void behavior from deletion behavior.
- The document defines correction authority boundaries.
- The document defines shared-output reconciliation behavior.
- The document preserves historical distinguishability.
- The document blocks duplicate current official activity truth.
- The document blocks correction-by-display behavior.
- The document blocks correction-by-payload-refresh behavior.
- The document blocks schema smuggling.
- The document blocks implementation smuggling.
- The document does not define Firestore schema.
- The document does not define payload schema.
- The document does not define export formats.
- The document does not define frontend implementation.
- The document does not define backend implementation.
- The document does not define metric meanings.
- The document does not define formulas.
- The document does not redefine graph grammar.
- The document aligns with ZPE-ACTIVITY-001 through ZPE-ACTIVITY-003.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify how official activity truth changes over time without confusing current operational truth, historical operational truth, correction authority, or reconciliation behavior.

---

SECTION_ID: ACTIVITY_CORRECTION_FINAL_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_CORRECTION_WORKFLOW
- OFFICIAL_ACTIVITY_STATE
- HISTORICAL_ACTIVITY_STATE

RULE_TYPE: INVARIANT
RULE_ID: CORRECTION_WORKFLOWS_PRESERVE_LINEAGE
APPLIES_TO:
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW
- HISTORICAL_ACTIVITY_STATE
STATEMENT: Official activity correction workflows must preserve lineage, preserve historical distinguishability, and resolve to one current official activity state for the affected operational scope unless a future ACTIVE source explicitly defines bounded coexistence.
RATIONALE: Operational trust requires reconstructable truth transitions and one current operational truth boundary.
ENFORCEMENT: Future correction and reconciliation implementations must preserve distinguishable lineage and current-state resolution.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_004_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- ACTIVITY_CORRECTION_WORKFLOW
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of ZPE-ACTIVITY-004 does not authorize Firestore schema work, frontend implementation, backend implementation, deployment work, or runtime execution.
RATIONALE: Source approval and implementation approval are separate governance controls.
ENFORCEMENT: Stop at source-definition level unless explicit implementation approval is granted.
