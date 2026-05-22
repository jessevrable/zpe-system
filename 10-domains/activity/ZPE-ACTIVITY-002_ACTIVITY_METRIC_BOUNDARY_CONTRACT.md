DOC_ID: ZPE-ACTIVITY-002
DOC_TITLE: Activity Metric Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-18
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_METRIC_BOUNDARY
- ACTIVITY_METRIC_CATEGORY_BOUNDARY
- ACTIVITY_METRIC_MEANING_BOUNDARY
- ACTIVITY_METRIC_INPUT_BOUNDARY
- ACTIVITY_METRIC_DERIVATION_BOUNDARY

OWNS:
- ACTIVITY_METRIC_BOUNDARY_PURPOSE
- ACTIVITY_METRIC_CATEGORY_RULES
- ACTIVITY_METRIC_IDENTITY_RULES
- ACTIVITY_METRIC_VALUE_RULES
- ACTIVITY_INPUT_METRIC_BOUNDARY_RULES
- ACTIVITY_DERIVED_METRIC_BOUNDARY_RULES
- ACTIVITY_DISPLAY_METRIC_BOUNDARY_RULES
- ACTIVITY_COMPENSATION_BOUNDARY_RULES
- ACTIVITY_SCORING_BOUNDARY_RULES
- ACTIVITY_METRIC_VALIDATION_BOUNDARY_RULES
- ACTIVITY_METRIC_OWNERSHIP_RULES
- ACTIVITY_METRIC_NON_OWNERSHIP_RULES
- ACTIVITY_METRIC_DRIFT_PREVENTION_RULES
- ACTIVITY_METRIC_ANTI_PATTERNS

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
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
- ACTIVITY_AUDIT_TRACE_REQUIREMENTS
- FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- PAYLOAD_SCHEMA
- EXPORT_FORMATS
- COMPENSATION_RULES
- BUSINESS_FORMULAS
- BUSINESS_METRIC_DEFINITIONS
- MANAGER_GOAL_RULES
- LEADERBOARD_SCORING_RULES
- COMPETITION_RULES
- BADGE_RULES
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

RELATED_DOCS:
- README.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md

SUPERSEDES:
- app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- ACTIVITY_METRICS
- METRIC_BOUNDARY
- ACTIVITY_INPUT
- DERIVED_METRICS
- BUSINESS_RULE_BOUNDARY
- COMPENSATION_BOUNDARY
- SCORING_BOUNDARY
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: ACTIVITY_METRIC_BOUNDARY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_METRIC_BOUNDARY
- ACTIVITY_METRIC_CATEGORY_BOUNDARY
- ACTIVITY_METRIC_MEANING_BOUNDARY

STATEMENT:
ZPE-ACTIVITY-002 defines the activity-domain boundary for activity metrics, metric categories, metric identity, metric values, input metrics, derived metrics, display metrics, compensation-adjacent metrics, and scoring-adjacent metrics before implementation work begins.

GOALS:
- DEFINE_ACTIVITY_METRIC_BOUNDARY
- SEPARATE_METRIC_IDENTITY_FROM_METRIC_VALUE
- SEPARATE_METRIC_BOUNDARY_FROM_METRIC_BUSINESS_MEANING
- SEPARATE_INPUT_METRICS_FROM_DERIVED_METRICS
- SEPARATE_DISPLAYED_METRICS_FROM_OFFICIAL_METRIC_TRUTH
- SEPARATE_ACTIVITY_METRICS_FROM_COMPENSATION_RULES
- SEPARATE_ACTIVITY_METRICS_FROM_SCORING_RULES
- PREVENT_METRIC_SCHEMA_SMUGGLING
- PREVENT_METRIC_MEANING_DRIFT
- REQUIRE_EXPLICIT_OWNERSHIP_FOR_METRIC_MEANINGS

NON_GOALS:
- DEFINE_METRIC_BUSINESS_MEANINGS
- DEFINE_COMPENSATION_RULES
- DEFINE_BUSINESS_FORMULAS
- DEFINE_MANAGER_GOAL_RULES
- DEFINE_LEADERBOARD_SCORING_RULES
- DEFINE_COMPETITION_RULES
- DEFINE_BADGE_RULES
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_PAYLOAD_SCHEMA
- DEFINE_EXPORT_FORMATS
- DEFINE_FRONTEND_COMPONENTS
- DEFINE_BACKEND_FUNCTIONS
- DEFINE_UI_LAYOUT
- DEFINE_DEPLOYMENT_STEPS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines activity metric architecture boundaries.

CORE_BOUNDARY:
This document does not define the business meaning of specific metrics.

CORE_BOUNDARY:
This document does not define formulas for derived metrics.

CORE_BOUNDARY:
This document does not define storage schema, payload keys, export columns, UI fields, API shapes, frontend state, or backend implementation.

CORE_BOUNDARY:
This document does not define compensation treatment, scoring treatment, contest eligibility, badge eligibility, or manager goal rules.

---

SECTION_ID: ACTIVITY_METRIC_BOUNDARY_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- ACTIVITY_METRIC_BOUNDARY
- DRIFT_CONTROL

DOCTRINE:
Activity metric source must distinguish metric category, metric identity, metric value, metric meaning, metric state, and metric usage.

DOCTRINE:
A metric may exist as an activity input without this document defining its business meaning.

DOCTRINE:
A metric may be displayed without the displayed value becoming official metric truth.

DOCTRINE:
A metric may be compensation-adjacent without this document defining compensation treatment.

DOCTRINE:
A metric may be scoring-adjacent without this document defining leaderboard, competition, badge, or recognition scoring.

DOCTRINE:
A metric may be derived from other values without this document defining the formula.

DOCTRINE:
Activity metric boundaries must not depend on prior chat memory, project memory, old spreadsheet behavior, local notes, or uncommitted implementation assumptions.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_METRIC_BOUNDARY_NOT_METRIC_MEANING
APPLIES_TO:
- ACTIVITY_METRIC_BOUNDARY
- BUSINESS_METRIC_DEFINITIONS
STATEMENT: Defining an activity metric boundary does not define the business meaning of any specific metric.
RATIONALE: Metric architecture boundaries and metric business definitions are separate source concerns.
ENFORCEMENT: Specific metric meanings must be defined by a future ACTIVE owning source before they are treated as business truth.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_METRIC_SOURCE_NOT_IMPLEMENTATION
APPLIES_TO:
- ACTIVITY_METRIC_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Activity metric boundary source must not be treated as Firestore schema, payload schema, export format, frontend implementation, backend implementation, UI layout, or deployment approval.
RATIONALE: Metric architecture must be defined before implementation details, but boundary source does not authorize implementation.
ENFORCEMENT: Stop at metric boundary definition unless implementation approval is explicit for the affected scope.

---

SECTION_ID: ACTIVITY_METRIC_CATEGORY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_CATEGORY_BOUNDARY
- ACTIVITY_METRIC_BOUNDARY

ACTIVITY_METRIC_CATEGORY_DEF:
INPUT_METRIC = A metric value accepted through an activity workflow before official completion, subject to permission, validation, official completion, and trace requirements defined by owning workflow source.

ACTIVITY_METRIC_CATEGORY_DEF:
DERIVED_METRIC = A metric value produced from one or more input metrics, official metrics, goals, dates, time windows, or other approved source values according to a formula defined by a future owning source.

ACTIVITY_METRIC_CATEGORY_DEF:
DISPLAY_METRIC = A metric value shown in a user interface, report, card, table, dashboard, tracker, export preview, or other visible output without display alone granting official authority.

ACTIVITY_METRIC_CATEGORY_DEF:
COMPENSATION_ADJACENT_METRIC = A metric that may be relevant to compensation review or compensation-adjacent summaries without this document defining compensation eligibility, calculation, payout, or treatment.

ACTIVITY_METRIC_CATEGORY_DEF:
SCORING_ADJACENT_METRIC = A metric that may be used by future leaderboard, competition, badge, recognition, or gamification source without this document defining scoring formulas, ranking rules, tie-breakers, or eligibility.

CATEGORY_EXCLUSION:
Audit or trace context is not an activity metric category.

CATEGORY_EXCLUSION:
Audit or trace context may describe who changed a metric value, when the change occurred, what action occurred, what outcome occurred, or why a value changed, but that context is supporting evidence around metric activity, not a metric category controlled by this document.

CATEGORY_RULE:
Metric categories do not define business meaning.

CATEGORY_RULE:
Metric categories do not define storage location.

CATEGORY_RULE:
Metric categories do not define official state.

CATEGORY_RULE:
Metric categories do not define formulas.

CATEGORY_RULE:
Metric categories do not define page placement.

CATEGORY_RULE:
Metric categories do not define compensation, scoring, ranking, contest, badge, or recognition treatment.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_METRICS_DECLARE_CATEGORY_WHEN_NEEDED
APPLIES_TO:
- ACTIVITY_METRIC_BOUNDARY
- SOURCE_DOCUMENT_CREATION
STATEMENT: Future source that defines or consumes activity metrics should distinguish input, derived, display, compensation-adjacent, and scoring-adjacent metric categories when the distinction affects authority, visibility, validation, calculation, or usage.
RATIONALE: Metric category confusion can cause display values, formulas, compensation logic, or scoring logic to be treated as the same source concern.
ENFORCEMENT: Metric-related source with ambiguous category treatment must be clarified before implementation approval.

RULE_TYPE: INVARIANT
RULE_ID: TRACE_CONTEXT_NOT_ACTIVITY_METRIC
APPLIES_TO:
- ACTIVITY_METRIC_CATEGORY_BOUNDARY
- ACTIVITY_AUDIT_TRACE_REQUIREMENTS
STATEMENT: Audit and trace context must not be treated as an activity metric category.
RATIONALE: Trace context supports accountability around metric changes but is not a measured performance value.
ENFORCEMENT: Keep audit and trace requirements in workflow, audit, or trace source rather than metric category source.

---

SECTION_ID: ACTIVITY_METRIC_IDENTITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_IDENTITY_RULES
- ACTIVITY_METRIC_MEANING_BOUNDARY

METRIC_IDENTITY_DEF:
Metric identity is the stable reference to what is being measured or represented.

METRIC_VALUE_DEF:
Metric value is the submitted, accepted, displayed, derived, corrected, or official value for a metric identity in a specific context.

METRIC_CONTEXT_DEF:
Metric context is the surrounding scope that makes a metric value interpretable, including affected rep, effective date, time window, actor context, source state, usage context, and official completion status where applicable.

METRIC_MEANING_DEF:
Metric meaning is the business definition that determines what qualifies for a metric identity.

IDENTITY_RULE:
Metric identity is not metric value.

IDENTITY_RULE:
Metric value is not metric meaning.

IDENTITY_RULE:
Metric label is not metric meaning.

IDENTITY_RULE:
Metric display name is not metric meaning.

IDENTITY_RULE:
Metric identity may exist before a full business definition only as a boundary reference, input category, or future-definition placeholder.

IDENTITY_RULE:
A metric identity must not be treated as compensation-valid, scoring-valid, report-valid, or export-valid unless an owning ACTIVE source defines that usage.

RULE_TYPE: INVARIANT
RULE_ID: METRIC_IDENTITY_NOT_METRIC_VALUE
APPLIES_TO:
- ACTIVITY_METRIC_IDENTITY_RULES
- ACTIVITY_METRIC_VALUE_RULES
STATEMENT: A metric identity must not be confused with a metric value.
RATIONALE: Naming a metric and recording a value for that metric are separate architecture events.
ENFORCEMENT: Future source must distinguish the thing being measured from the value recorded, displayed, calculated, or confirmed.

RULE_TYPE: INVARIANT
RULE_ID: METRIC_LABEL_NOT_BUSINESS_MEANING
APPLIES_TO:
- ACTIVITY_METRIC_MEANING_BOUNDARY
- BUSINESS_METRIC_DEFINITIONS
STATEMENT: A metric label, field label, display name, or common-language name does not define the business meaning of that metric.
RATIONALE: Labels can be reused casually unless source ownership prevents drift.
ENFORCEMENT: Business meaning requires a future ACTIVE owning source.

---

SECTION_ID: ACTIVITY_METRIC_VALUE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_VALUE_RULES
- ACTIVITY_METRIC_INPUT_BOUNDARY

METRIC_VALUE_STATE_DEF:
SUBMITTED_METRIC_VALUE = A metric value entered or submitted through an activity workflow before official completion.

METRIC_VALUE_STATE_DEF:
VALIDATED_METRIC_VALUE = A metric value that has passed applicable validation boundaries but is not official unless the owning workflow defines validation as sufficient for official completion.

METRIC_VALUE_STATE_DEF:
OFFICIAL_METRIC_VALUE = A metric value accepted as official activity state through the applicable official completion boundary.

METRIC_VALUE_STATE_DEF:
DISPLAYED_METRIC_VALUE = A metric value shown in a user interface or output without display alone granting official authority.

METRIC_VALUE_STATE_DEF:
DERIVED_METRIC_VALUE = A metric value calculated from other source values under a formula owned by future source.

METRIC_VALUE_STATE_DEF:
REJECTED_METRIC_VALUE = A metric value that failed permission, validation, processing, trace, or official completion and must not feed shared-visible or export-safe outputs.

VALUE_RULE:
A submitted metric value is not official by submission alone.

VALUE_RULE:
A displayed metric value is not official by display alone.

VALUE_RULE:
A validated metric value is not official unless the owning workflow defines validation as sufficient for official completion.

VALUE_RULE:
An official metric value requires official activity completion or stricter ACTIVE source-defined acceptance.

VALUE_RULE:
A rejected metric value must not feed shared-visible state, export-safe state, official calculations, compensation-adjacent summaries, scoring systems, or official reports.

RULE_TYPE: INVARIANT
RULE_ID: SUBMITTED_METRIC_VALUE_NOT_OFFICIAL
APPLIES_TO:
- ACTIVITY_METRIC_VALUE_RULES
- ACTIVITY_ENTRY_WORKFLOW
STATEMENT: A submitted metric value must not be treated as an official metric value until the applicable official completion boundary is satisfied.
RATIONALE: Metric values can affect shared operational performance truth.
ENFORCEMENT: Shared outputs, official calculations, exports, compensation-adjacent summaries, and scoring systems must not consume submitted metric values by default.

RULE_TYPE: INVARIANT
RULE_ID: DISPLAYED_METRIC_VALUE_NOT_OFFICIAL
APPLIES_TO:
- ACTIVITY_METRIC_VALUE_RULES
- ACTIVITY_DISPLAY_METRIC_BOUNDARY_RULES
STATEMENT: A displayed metric value must not be treated as official because it appears on screen.
RATIONALE: Display can be local, cached, optimistic, stale, partial, or failed.
ENFORCEMENT: Official metric use requires official metric value state or stricter ACTIVE source-defined state.

---

SECTION_ID: ACTIVITY_INPUT_METRIC_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_INPUT_METRIC_BOUNDARY
- ACTIVITY_INPUT_METRIC_BOUNDARY_RULES

INPUT_METRIC_BOUNDARY_DEF:
An activity input metric is a metric value accepted through an activity entry or edit workflow before official completion without this document defining business meaning, schema, UI fields, formulas, or compensation treatment.

INPUT_METRIC_MAY_INCLUDE:
- Rep-submitted activity values.
- Manager-submitted activity values for another rep when allowed by owning workflow source.
- Admin-submitted correction values when allowed by owning workflow source.
- Replacement values when allowed by owning workflow source.
- Correction values when allowed by owning workflow source.

INPUT_METRIC_MUST_NOT_DEFINE:
- Business qualification rules.
- Compensation eligibility.
- Scoring eligibility.
- Firestore field names.
- Payload keys.
- Export columns.
- UI component fields.
- API request shapes.
- Formula logic.
- Goal calculation logic.

INPUT_RULE:
Input metric acceptance does not define metric meaning.

INPUT_RULE:
Input metric acceptance does not create official metric value.

INPUT_RULE:
Input metric acceptance must remain subject to activity permission, validation, official completion, failure, and trace boundaries.

RULE_TYPE: REQUIREMENT
RULE_ID: INPUT_METRICS_REMAIN_WORKFLOW_BOUND
APPLIES_TO:
- ACTIVITY_INPUT_METRIC_BOUNDARY_RULES
- ACTIVITY_ENTRY_WORKFLOW
STATEMENT: Activity input metrics must remain bound to the activity workflow rules for permission, validation, official completion, failure, refresh, and traceability.
RATIONALE: Input metrics become operationally meaningful only through the approved activity workflow.
ENFORCEMENT: Future source must not bypass ZPE-ACTIVITY-001 workflow boundaries by treating input metric submission as official truth.

---

SECTION_ID: ACTIVITY_DERIVED_METRIC_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_DERIVED_METRIC_BOUNDARY
- ACTIVITY_DERIVED_METRIC_BOUNDARY_RULES

DERIVED_METRIC_BOUNDARY_DEF:
A derived metric is a metric value produced from one or more source values according to a formula defined by a future ACTIVE owning source.

DERIVED_METRIC_SOURCE_VALUES_MAY_INCLUDE:
- Official input metric values.
- Other official metric values.
- Source-defined goals.
- Source-defined dates.
- Source-defined time windows.
- Source-defined roster context.
- Source-defined working day context.
- Other ACTIVE source-approved values.

NON_CONTROLLING_EXAMPLES:
- pace
- projection
- average
- close ratio
- needed per day
- goal gap
- rolling period summary
- consistency indicator

EXAMPLE_BOUNDARY:
Non-controlling examples do not create a derived metric catalog.

EXAMPLE_BOUNDARY:
Non-controlling examples do not define formulas.

EXAMPLE_BOUNDARY:
Non-controlling examples do not approve page placement, compensation treatment, scoring treatment, export use, payload use, or implementation design.

DERIVED_RULE:
This document defines the boundary concept of derived metrics, not the official list of derived metrics.

DERIVED_RULE:
This document does not define the formula for any derived metric.

DERIVED_RULE:
A derived metric must identify its owning formula source before it is treated as official, shared-visible, export-safe, compensation-adjacent, or scoring-adjacent truth.

DERIVED_RULE:
Derived metrics must not be calculated independently from different state sources when official source values exist.

RULE_TYPE: REQUIREMENT
RULE_ID: DERIVED_METRICS_REQUIRE_FORMULA_OWNER
APPLIES_TO:
- ACTIVITY_DERIVED_METRIC_BOUNDARY_RULES
- BUSINESS_FORMULAS
STATEMENT: A specific derived metric requires an owning source for its formula before it may be treated as official, shared-visible, export-safe, compensation-adjacent, or scoring-adjacent truth.
RATIONALE: Derived metric formulas can materially affect operational interpretation.
ENFORCEMENT: Do not treat derived metric calculations as authoritative until formula ownership is defined.

RULE_TYPE: INVARIANT
RULE_ID: DERIVED_METRIC_CONCEPT_NOT_DERIVED_METRIC_CATALOG
APPLIES_TO:
- ACTIVITY_DERIVED_METRIC_BOUNDARY_RULES
STATEMENT: Defining the derived metric category does not define a complete catalog of derived metrics.
RATIONALE: Category boundaries and metric catalogs are separate source concerns.
ENFORCEMENT: Future derived metric catalogs require separate source ownership.

---

SECTION_ID: ACTIVITY_DISPLAY_METRIC_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_DISPLAY_METRIC_BOUNDARY_RULES
- ACTIVITY_METRIC_VALUE_RULES

DISPLAY_METRIC_BOUNDARY_DEF:
A display metric is a metric value shown to a user, manager, admin, team view, public board, report, export preview, dashboard, live tracker, leaderboard, or other visible output.

DISPLAY_METRIC_MAY_SHOW:
- Official metric values.
- Cached metric values when source permits.
- Optimistic metric values in personal context when workflow source permits.
- Derived metric values when formula source permits.
- Shared-visible metric values when source permits.
- Export-safe metric values when export source permits.

DISPLAY_METRIC_MUST_NOT:
- Create official metric truth.
- Redefine metric meaning.
- Redefine formula logic.
- Redefine compensation treatment.
- Redefine scoring treatment.
- Hide value freshness when freshness affects trust.
- Use optimistic personal values for shared outputs by default.

DISPLAY_RULE:
A display metric is only as authoritative as its state source.

DISPLAY_RULE:
The same metric label shown in multiple views must not silently point to different meanings or state sources.

DISPLAY_RULE:
Shared display must use official metric value, shared-visible metric value, export-safe metric value, or stricter ACTIVE source-defined value according to the output's scope.

RULE_TYPE: INVARIANT
RULE_ID: DISPLAY_METRICS_DO_NOT_CREATE_TRUTH
APPLIES_TO:
- ACTIVITY_DISPLAY_METRIC_BOUNDARY_RULES
- ACTIVITY_METRIC_VALUE_RULES
STATEMENT: Displaying a metric value does not create official metric truth.
RATIONALE: UI display can reflect local, cached, optimistic, stale, partial, derived, or failed state.
ENFORCEMENT: Future UI and output source must identify the state source behind displayed metrics when the distinction affects trust.

RULE_TYPE: REQUIREMENT
RULE_ID: SHARED_DISPLAY_METRICS_REQUIRE_APPROVED_STATE
APPLIES_TO:
- ACTIVITY_DISPLAY_METRIC_BOUNDARY_RULES
- SHARED_VISIBLE_STATE
STATEMENT: Manager-visible, team-visible, leaderboard, live tracker, public board, export, report, or official calculation outputs must use official, shared-visible, export-safe, or stricter ACTIVE source-defined metric state.
RATIONALE: Shared outputs represent operational truth beyond one user's local display.
ENFORCEMENT: Shared outputs must not consume personal optimistic metric values by default.

---

SECTION_ID: ACTIVITY_COMPENSATION_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_COMPENSATION_BOUNDARY_RULES
- ACTIVITY_METRIC_MEANING_BOUNDARY

COMPENSATION_ADJACENT_BOUNDARY_DEF:
A compensation-adjacent metric is a metric that may be relevant to compensation review, compensation-adjacent summaries, or pay-related context without this document defining compensation treatment.

COMPENSATION_BOUNDARY_RULE:
A metric may be compensation-adjacent without being compensation-authoritative.

COMPENSATION_BOUNDARY_RULE:
This document does not define whether any metric counts for commission, bonus, pay, compensation review, payout eligibility, or compensation calculation.

COMPENSATION_BOUNDARY_RULE:
Compensation treatment requires a future ACTIVE owning source.

COMPENSATION_BOUNDARY_RULE:
Compensation-adjacent display must not imply compensation approval unless compensation source explicitly grants that meaning.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_METRIC_NOT_COMPENSATION_RULE
APPLIES_TO:
- ACTIVITY_COMPENSATION_BOUNDARY_RULES
- COMPENSATION_RULES
STATEMENT: Activity metric definition or display does not define compensation treatment.
RATIONALE: Compensation rules are high-impact business rules requiring separate source ownership.
ENFORCEMENT: Do not infer compensation eligibility, commission treatment, bonus treatment, payout logic, or pay validity from ZPE-ACTIVITY-002.

---

SECTION_ID: ACTIVITY_SCORING_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_SCORING_BOUNDARY_RULES
- ACTIVITY_METRIC_MEANING_BOUNDARY

SCORING_ADJACENT_BOUNDARY_DEF:
A scoring-adjacent metric is a metric that may be used by future leaderboard, competition, badge, recognition, gamification, or ranking source without this document defining scoring behavior.

SCORING_BOUNDARY_RULE:
A metric may be scoring-adjacent without being scoring-authoritative.

SCORING_BOUNDARY_RULE:
This document does not define leaderboard ranking logic.

SCORING_BOUNDARY_RULE:
This document does not define competition formulas.

SCORING_BOUNDARY_RULE:
This document does not define badge eligibility.

SCORING_BOUNDARY_RULE:
This document does not define recognition thresholds.

SCORING_BOUNDARY_RULE:
This document does not define tie-breakers.

SCORING_BOUNDARY_RULE:
Scoring treatment requires a future ACTIVE owning source.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_METRIC_NOT_SCORING_RULE
APPLIES_TO:
- ACTIVITY_SCORING_BOUNDARY_RULES
- LEADERBOARD_SCORING_RULES
- COMPETITION_RULES
- BADGE_RULES
STATEMENT: Activity metric definition or display does not define scoring, ranking, contest, badge, or recognition treatment.
RATIONALE: Scoring systems can reuse metrics but must own their own scoring rules.
ENFORCEMENT: Do not infer leaderboard, competition, badge, recognition, or gamification behavior from ZPE-ACTIVITY-002.

---

SECTION_ID: ACTIVITY_METRIC_VALIDATION_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_VALIDATION_BOUNDARY_RULES
- ACTIVITY_METRIC_INPUT_BOUNDARY

METRIC_VALIDATION_BOUNDARY_DEF:
Metric validation boundary is the contract-level distinction between basic metric shape validation and deeper business eligibility validation.

BASIC_METRIC_SHAPE_VALIDATION_MAY_CHECK:
- Whether a value is present when required by owning source.
- Whether a value is blank when optional.
- Whether a value has numeric shape when numeric shape is required.
- Whether a value is non-negative when non-negative shape is required.
- Whether a value matches the expected basic value type.
- Whether a value can be processed by the applicable workflow.

BUSINESS_ELIGIBILITY_VALIDATION_EXCLUDED:
- Whether a quote qualifies under business rules.
- Whether a policy counts under business rules.
- Whether an item qualifies under compensation rules.
- Whether a sale qualifies for scoring.
- Whether a metric qualifies for a contest.
- Whether a metric qualifies for badge recognition.
- Whether a metric satisfies manager goal logic.
- Whether a derived formula result is business-authoritative.

VALIDATION_RULE:
This document may define metric shape validation boundaries.

VALIDATION_RULE:
This document does not define business eligibility validation.

VALIDATION_RULE:
Business eligibility validation requires future ACTIVE source ownership.

VALIDATION_RULE:
Passing basic metric shape validation does not make a metric value official.

RULE_TYPE: REQUIREMENT
RULE_ID: METRIC_SHAPE_VALIDATION_NOT_BUSINESS_ELIGIBILITY
APPLIES_TO:
- ACTIVITY_METRIC_VALIDATION_BOUNDARY_RULES
- BUSINESS_METRIC_DEFINITIONS
STATEMENT: Basic metric shape validation must not be treated as business eligibility validation.
RATIONALE: A value can be structurally valid without qualifying under business, compensation, scoring, or goal rules.
ENFORCEMENT: Future source must define business eligibility separately before eligibility-sensitive use.

---

SECTION_ID: ACTIVITY_METRIC_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_OWNERSHIP_RULES
- ACTIVITY_METRIC_MEANING_BOUNDARY

OWNERSHIP_RULE:
Important metric meanings should have one owning source.

OWNERSHIP_RULE:
Other source documents may reference a metric identity without redefining the metric meaning.

OWNERSHIP_RULE:
A future metric meaning source must declare what the metric means, what it does not mean, and what uses are allowed or excluded.

OWNERSHIP_RULE:
A future formula source must declare formula ownership for derived metrics.

OWNERSHIP_RULE:
A future scoring source must declare scoring ownership for leaderboard, competition, badge, recognition, or ranking usage.

OWNERSHIP_RULE:
A future compensation source must declare compensation ownership for compensation treatment.

OWNERSHIP_RULE:
A future schema source may represent metrics technically only after explicit approval for schema work.

RULE_TYPE: REQUIREMENT
RULE_ID: METRIC_MEANINGS_REQUIRE_OWNING_SOURCE
APPLIES_TO:
- ACTIVITY_METRIC_MEANING_BOUNDARY
- BUSINESS_METRIC_DEFINITIONS
STATEMENT: Important metric business meanings require an owning ACTIVE source before they may be treated as current business truth.
RATIONALE: Metric meaning drift creates inconsistent reports, calculations, scoring, and compensation-adjacent summaries.
ENFORCEMENT: Do not define metric meaning casually inside workflow, UI, schema, reporting, or scoring source.

RULE_TYPE: REQUIREMENT
RULE_ID: METRIC_REFERENCES_MUST_NOT_REDEFINE_MEANING
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- ACTIVITY_METRIC_BOUNDARY
STATEMENT: Source documents that reference a metric must not redefine its meaning unless they explicitly own metric meaning scope or amend the owning metric source.
RATIONALE: Duplicate metric definitions create duplicate truth.
ENFORCEMENT: Referencing docs must point to the owning source once metric meaning source exists.

---

SECTION_ID: ACTIVITY_METRIC_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_NON_OWNERSHIP_RULES
- DRIFT_CONTROL

NON_OWNERSHIP_RULE:
This document does not define the official list of all activity metrics.

NON_OWNERSHIP_RULE:
This document does not define the official list of all derived metrics.

NON_OWNERSHIP_RULE:
This document does not define the official meaning of any specific metric.

NON_OWNERSHIP_RULE:
This document does not define formulas.

NON_OWNERSHIP_RULE:
This document does not define page placement.

NON_OWNERSHIP_RULE:
This document does not define storage design.

NON_OWNERSHIP_RULE:
This document does not define export design.

NON_OWNERSHIP_RULE:
This document does not define compensation design.

NON_OWNERSHIP_RULE:
This document does not define scoring design.

NON_OWNERSHIP_RULE:
This document does not define audit or trace schema.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_002_DOES_NOT_DEFINE_METRIC_CATALOG
APPLIES_TO:
- ACTIVITY_METRIC_BOUNDARY
STATEMENT: ZPE-ACTIVITY-002 does not define the official catalog of activity metrics or derived metrics.
RATIONALE: Metric category boundaries and metric catalogs are separate source concerns.
ENFORCEMENT: Future metric catalogs require separate source ownership.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_002_DOES_NOT_DEFINE_FORMULAS
APPLIES_TO:
- ACTIVITY_DERIVED_METRIC_BOUNDARY_RULES
- BUSINESS_FORMULAS
STATEMENT: ZPE-ACTIVITY-002 does not define metric formulas.
RATIONALE: Formulas create business and operational behavior that require separate ownership.
ENFORCEMENT: Future formulas must be defined by formula-owning source before authoritative use.

---

SECTION_ID: ACTIVITY_METRIC_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_DRIFT_PREVENTION_RULES
- DRIFT_CONTROL

METRIC_DRIFT_DEF:
Metric drift occurs when the same metric identity, label, or display name silently means different things across workflows, views, reports, formulas, scoring systems, compensation-adjacent summaries, or exports.

DRIFT_RULE:
Duplicate metric topic is allowed.

DRIFT_RULE:
Duplicate metric truth is prohibited.

DRIFT_RULE:
The same metric identity must not have competing current meanings.

DRIFT_RULE:
The same metric label must not silently represent different metric identities unless future source explicitly distinguishes them.

DRIFT_RULE:
A displayed metric must not imply a different meaning from its owning metric source.

DRIFT_RULE:
A derived metric must not silently change formula across views.

DRIFT_RULE:
Compensation-adjacent usage must not silently redefine metric meaning.

DRIFT_RULE:
Scoring-adjacent usage must not silently redefine metric meaning.

RULE_TYPE: REQUIREMENT
RULE_ID: METRIC_DRIFT_MUST_BE_NAMED
APPLIES_TO:
- ACTIVITY_METRIC_DRIFT_PREVENTION_RULES
- SOURCE_REVIEW
STATEMENT: If metric meaning, formula, state source, compensation treatment, scoring treatment, or display usage appears inconsistent across source documents, the drift must be named before implementation approval.
RATIONALE: Hidden metric inconsistency creates operational trust failures.
ENFORCEMENT: Resolve through owning source, scoped amendment, source cleanup, registry routing, or explicit non-ownership.

RULE_TYPE: INVARIANT
RULE_ID: SAME_METRIC_NAME_NOT_DIFFERENT_MEANINGS_BY_DEFAULT
APPLIES_TO:
- ACTIVITY_METRIC_DRIFT_PREVENTION_RULES
- BUSINESS_METRIC_DEFINITIONS
STATEMENT: The same metric name must not carry different meanings in different outputs unless an ACTIVE owning source explicitly separates those meanings.
RATIONALE: Users and downstream systems expect metric names to be stable.
ENFORCEMENT: Future source must define separate metric identities or clarify ownership before using the same label for different meanings.

---

SECTION_ID: ACTIVITY_METRIC_SCHEMA_AND_IMPLEMENTATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_NON_OWNERSHIP_RULES
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
- IMPLEMENTATION_CONTROL

SCHEMA_BOUNDARY_RULE:
Activity metric boundaries are not Firestore field names.

SCHEMA_BOUNDARY_RULE:
Activity metric boundaries are not Firestore collection names.

SCHEMA_BOUNDARY_RULE:
Activity metric boundaries are not payload keys.

SCHEMA_BOUNDARY_RULE:
Activity metric boundaries are not export column names.

SCHEMA_BOUNDARY_RULE:
Activity metric boundaries are not API request shapes.

SCHEMA_BOUNDARY_RULE:
Activity metric boundaries are not frontend state objects.

SCHEMA_BOUNDARY_RULE:
Activity metric boundaries are not UI form fields.

SCHEMA_BOUNDARY_RULE:
Activity metric boundaries are not backend function contracts.

SCHEMA_BOUNDARY_RULE:
Future implementation may represent metrics technically only after explicit implementation or schema approval for the affected scope.

RULE_TYPE: ANTI_PATTERN
RULE_ID: ACTIVITY_METRIC_SCHEMA_SMUGGLING
APPLIES_TO:
- ACTIVITY_METRIC_BOUNDARY
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
STATEMENT: Using activity metric boundary source to define Firestore schema, payload schema, export columns, API request shape, frontend state, or backend implementation is prohibited.
RATIONALE: Metric architecture and implementation data shape are separate source concerns.
ENFORCEMENT: Move schema and implementation decisions to properly scoped source after explicit approval.

---

SECTION_ID: ACTIVITY_METRIC_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- ACTIVITY_METRIC_ANTI_PATTERNS
- DRIFT_CONTROL

ANTI_PATTERN:
Treating a metric label as a business definition.

ANTI_PATTERN:
Treating a submitted metric value as official metric truth.

ANTI_PATTERN:
Treating a displayed metric value as official metric truth.

ANTI_PATTERN:
Treating an optimistic personal metric value as shared truth.

ANTI_PATTERN:
Treating basic metric shape validation as business eligibility validation.

ANTI_PATTERN:
Treating derived metric examples as an official derived metric catalog.

ANTI_PATTERN:
Treating derived metric category source as formula source.

ANTI_PATTERN:
Treating compensation-adjacent metrics as compensation rules.

ANTI_PATTERN:
Treating scoring-adjacent metrics as scoring rules.

ANTI_PATTERN:
Using the same metric name for different meanings without explicit source separation.

ANTI_PATTERN:
Letting different views calculate the same official metric from different state sources.

ANTI_PATTERN:
Defining metric business meaning inside workflow source without ownership.

ANTI_PATTERN:
Defining metric formulas inside UI source without ownership.

ANTI_PATTERN:
Defining metric schema through metric boundary source.

ANTI_PATTERN:
Treating audit or trace context as a metric category.

RULE_TYPE: ANTI_PATTERN
RULE_ID: METRIC_LABEL_AS_DEFINITION
APPLIES_TO:
- ACTIVITY_METRIC_MEANING_BOUNDARY
STATEMENT: Treating a metric label, display name, or field name as the business definition of a metric is prohibited.
RATIONALE: Labels are not stable enough to carry business meaning without source ownership.
ENFORCEMENT: Define metric meaning in an owning source before authoritative use.

RULE_TYPE: ANTI_PATTERN
RULE_ID: COMPENSATION_BY_METRIC_IMPLICATION
APPLIES_TO:
- ACTIVITY_COMPENSATION_BOUNDARY_RULES
- COMPENSATION_RULES
STATEMENT: Inferring compensation treatment from metric existence, metric display, or metric category is prohibited.
RATIONALE: Compensation requires explicit source ownership.
ENFORCEMENT: Use compensation source before making compensation claims.

RULE_TYPE: ANTI_PATTERN
RULE_ID: SCORING_BY_METRIC_IMPLICATION
APPLIES_TO:
- ACTIVITY_SCORING_BOUNDARY_RULES
- LEADERBOARD_SCORING_RULES
- COMPETITION_RULES
- BADGE_RULES
STATEMENT: Inferring scoring, ranking, contest, badge, or recognition treatment from metric existence, metric display, or metric category is prohibited.
RATIONALE: Scoring systems require explicit source ownership.
ENFORCEMENT: Use scoring source before making scoring claims.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_METRIC_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines activity metric boundaries.
- The document defines activity metric categories.
- The document excludes audit and trace context from metric categories.
- The document distinguishes metric identity from metric value.
- The document distinguishes metric value from metric meaning.
- The document distinguishes input metrics from derived metrics.
- The document defines derived metrics as a category without defining formulas.
- The document does not define a complete metric catalog.
- The document does not define a complete derived metric catalog.
- The document separates displayed metric values from official metric values.
- The document requires shared outputs to consume official or approved metric state.
- The document separates compensation-adjacent metrics from compensation rules.
- The document separates scoring-adjacent metrics from scoring rules.
- The document separates basic metric shape validation from business eligibility validation.
- The document requires explicit owning source for metric meanings.
- The document blocks metric schema smuggling.
- The document blocks metric formula smuggling.
- The document blocks metric meaning drift.
- The document does not define Firestore schema.
- The document does not define payload schema.
- The document does not define export formats.
- The document does not define frontend implementation.
- The document does not define backend implementation.
- The document does not define UI layout.
- The document does not define compensation rules.
- The document does not define scoring rules.
- The document does not define business formulas.
- The document does not authorize implementation planning or execution.
- The document aligns with ZPE-APP-001, ZPE-APP-002, and ZPE-ACTIVITY-001.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can determine whether a metric-related statement belongs to metric boundary, metric identity, metric value, metric meaning, input, derivation, display, compensation-adjacent use, scoring-adjacent use, validation, schema, formula, or implementation source without relying on prior conversation memory.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_METRIC_BOUNDARY
- ACTIVITY_METRIC_MEANING_BOUNDARY
- DRIFT_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: METRIC_BOUNDARY_BEFORE_METRIC_MEANING
APPLIES_TO:
- ACTIVITY_METRIC_BOUNDARY
- BUSINESS_METRIC_DEFINITIONS
STATEMENT: Activity metric boundaries must be separated from specific metric business meanings unless an ACTIVE source explicitly owns metric meaning scope.
RATIONALE: Boundary-first source prevents metric meaning drift before formulas, reports, scoring, compensation, and implementation are defined.
ENFORCEMENT: Treat ZPE-ACTIVITY-002 as metric boundary source only, not metric business-definition source.

RULE_TYPE: INVARIANT
RULE_ID: METRIC_USAGE_REQUIRES_EXPLICIT_SOURCE
APPLIES_TO:
- ACTIVITY_METRIC_BOUNDARY
- COMPENSATION_RULES
- LEADERBOARD_SCORING_RULES
- COMPETITION_RULES
- BUSINESS_FORMULAS
STATEMENT: Compensation, scoring, formula, goal, contest, badge, recognition, export, and implementation usage of activity metrics requires explicit source ownership for the affected usage.
RATIONALE: Metric values may be reused across the system, but reuse must not silently create new truth.
ENFORCEMENT: Future source must define usage-specific authority before metric values are used for those purposes.
