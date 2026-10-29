DOC_ID: ZPE-ACTIVITY-006
DOC_TITLE: Activity Business Metric Catalog Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-06-03
LAST_UPDATED: 2026-10-29
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_BUSINESS_METRIC_CATALOG
- ACTIVITY_METRIC_IDENTITY_CATALOG
- ACTIVITY_METRIC_BUSINESS_MEANING
- ACTIVITY_ITEM_CLASSIFICATION
- ACTIVITY_METRIC_USAGE_BOUNDARIES

OWNS:
- ACTIVITY_BUSINESS_METRIC_CATALOG_PURPOSE
- CATALOG_BOUNDARY_RULES
- CATALOG_CLASSIFICATION_VALUES
- OFFICIAL_ACTIVITY_METRIC_IDENTITY_LIST
- ACTIVITY_METRIC_BUSINESS_MEANING_ENTRIES
- ALLSTATE_AND_NON_ALLSTATE_ITEM_CLASSIFICATION_RULES
- PYRAMID_RELATED_METRIC_REFERENCE_BOUNDARIES
- METRIC_ALLOWED_AND_EXCLUDED_USAGE_RULES
- METRIC_CATALOG_DRIFT_PREVENTION_RULES
- ACTIVITY_BUSINESS_METRIC_CATALOG_ACCEPTANCE_CHECK
- ACTIVITY_BUSINESS_METRIC_CATALOG_FINAL_RULES

DOES_NOT_OWN:
- ACTIVITY_METRIC_CATEGORY_FRAMEWORK
- ACTIVITY_METRIC_VALUE_STATE_FRAMEWORK
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_STATE_SOURCE_AUTHORITY
- FORMULAS
- DERIVED_METRIC_CALCULATION_PATHS
- AGGREGATION_MATH
- PACE_MATH
- PROJECTION_MATH
- CLOSE_RATIO_MATH
- NEEDED_PER_DAY_MATH
- WHAT_IF_MATH
- OFFICIAL_GOAL_BEARING_STATUS
- CURRENT_MANAGER_GOALS
- PYRAMID_DAILY_GOAL_RULES
- PYRAMID_HIT_SCORING_SEMANTICS
- WEIGHTED_WORKDAY_GOAL_INTERPRETATION
- OUTPUT_DISPLAY_BEHAVIOR
- EXPORT_BEHAVIOR
- REPORT_BEHAVIOR
- COMPENSATION_PAYOUT_LOGIC
- LEADERBOARD_SCORING
- COMPETITION_SCORING
- BADGE_SCORING
- RECOGNITION_SCORING
- GAMIFICATION_SCORING
- FIRESTORE_SCHEMA
- UI_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- RUNTIME_IMPLEMENTATION
- DEPLOYMENT_IMPLEMENTATION
- SECURITY_IMPLEMENTATION
- ROUTE_GUARD_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-ACTIVITY-000
- ZPE-ACTIVITY-002

RELATED_DOCS:
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-088

TAGS:
- ACTIVITY_DOMAIN
- BUSINESS_METRIC_CATALOG
- METRIC_IDENTITY
- METRIC_MEANING
- ITEM_CLASSIFICATION
- ALLSTATE_CLASSIFICATION
- NON_ALLSTATE_CLASSIFICATION
- PYRAMID_REFERENCE_BOUNDARY
- SOURCE_PLACEMENT_REVIEW
- DRIFT_CONTROL

---

SECTION_ID: ACTIVITY_BUSINESS_METRIC_CATALOG_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_BUSINESS_METRIC_CATALOG
- ACTIVITY_METRIC_BUSINESS_MEANING

STATEMENT:
ZPE-ACTIVITY-006 defines the canonical activity business metric catalog, official activity metric identities, business meaning of each listed metric, item classification boundaries, and allowed/excluded usage notes for metric meaning so future source, readiness, and implementation work do not invent metric meanings from formulas, goals, outputs, compensation, dashboards, or prior chat memory.

DOCTRINE:
ZPE-ACTIVITY-006 consumes the activity metric framework defined by ZPE-ACTIVITY-002 and applies that framework to the actual business metric catalog.

DOCTRINE:
ZPE-ACTIVITY-002 controls activity metric boundary concepts such as metric identity, metric value, input metric, derived metric, display metric, compensation-adjacent metric, and scoring-adjacent metric.

DOCTRINE:
ZPE-ACTIVITY-006 controls the listed metric identities and the business meaning of each listed metric without restating the full ZPE-ACTIVITY-002 boundary framework.

DOCTRINE:
This catalog is a source ownership boundary, not an implementation approval, schema approval, formula definition, goal definition, compensation definition, dashboard definition, or scoring definition.

---

SECTION_ID: CATALOG_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_BUSINESS_MEANING
- ACTIVITY_METRIC_USAGE_BOUNDARIES

BOUNDARY_RULE:
Metric identity and metric business meaning must be defined here when the metric is part of the official activity/business metric catalog.

BOUNDARY_RULE:
Metric category, value-state framework, and general activity metric identity doctrine remain owned by ZPE-ACTIVITY-002.

BOUNDARY_RULE:
Formula ownership, derived-state calculation paths, aggregation math, and computational authority remain owned by computation source when defined.

BOUNDARY_RULE:
Official goal-bearing status, current goal values, goal target resolution, pyramid daily goal rules, and weighted-workday goal interpretation remain owned by goals source.

BOUNDARY_RULE:
Output display, export behavior, report behavior, dashboard behavior, leaderboard presentation, and shared-output consumption remain owned by output source or future output-specific source.

BOUNDARY_RULE:
Compensation payout logic, commission interpretation, competition scoring, badge scoring, recognition scoring, and gamification scoring remain outside this source until explicitly routed to an owning source.

RULE_TYPE: INVARIANT
RULE_ID: CATALOG_MEANING_NOT_FORMULA
APPLIES_TO:
- ACTIVITY_BUSINESS_METRIC_CATALOG
- COMPUTATION_REVIEW
STATEMENT: Defining the business meaning of a metric in this catalog does not define the formula, aggregation path, data derivation path, or computational authority for that metric.
RATIONALE: Metric meaning and metric calculation are adjacent but separate source ownership lanes.
ENFORCEMENT: Formula or calculation claims must route to computation source, not this catalog.

RULE_TYPE: INVARIANT
RULE_ID: CATALOG_MEANING_NOT_GOAL_STATUS
APPLIES_TO:
- ACTIVITY_BUSINESS_METRIC_CATALOG
- GOALS_REVIEW
STATEMENT: Classifying a metric as goal-bearing candidate, pyramid-related reference, compensation-adjacent, or scoring-adjacent does not make it an official goal, current manager goal, pyramid target, payout input, or scoring rule.
RATIONALE: Catalog classifications help route downstream work without granting downstream authority.
ENFORCEMENT: Goal, pyramid, payout, or scoring claims require their owning source.

RULE_TYPE: INVARIANT
RULE_ID: CATALOG_MEANING_NOT_DOWNSTREAM_USAGE_AUTHORITY
APPLIES_TO:
- ACTIVITY_BUSINESS_METRIC_CATALOG
- OUTPUT_REVIEW
- COMPENSATION_REVIEW
- SCORING_REVIEW
STATEMENT: This catalog may identify a metric as adjacent to reporting, compensation, or scoring, but it does not authorize any specific downstream display, export, payout, leaderboard, competition, badge, recognition, or gamification behavior.
RATIONALE: Business meaning must not silently become downstream product behavior.
ENFORCEMENT: Downstream behavior must be routed to the owning output, compensation, scoring, or future source.

---

SECTION_ID: CATALOG_CLASSIFICATION_VALUES
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- ACTIVITY_METRIC_CLASSIFICATION

CLASSIFICATION_VALUE:
VALUE: INPUT_METRIC
MEANING: A metric whose recorded business value is entered, captured, imported, or corrected as an activity or activity-adjacent source value before any downstream calculation.

CLASSIFICATION_VALUE:
VALUE: DERIVED_METRIC
MEANING: A metric whose visible or consumed value may be produced from other source values by a calculation path owned outside this catalog.

CLASSIFICATION_VALUE:
VALUE: DISPLAY_METRIC
MEANING: A metric that may be displayed or reported by an output surface after output-source rules decide consumption behavior.

CLASSIFICATION_VALUE:
VALUE: GOAL_BEARING_CANDIDATE
MEANING: A metric whose business identity can be referenced by goals source when goals source defines official goal-bearing status or target values.

CLASSIFICATION_VALUE:
VALUE: COMPENSATION_ADJACENT
MEANING: A metric whose business meaning may matter to future compensation source without defining payout logic or commission interpretation here.

CLASSIFICATION_VALUE:
VALUE: SCORING_ADJACENT
MEANING: A metric whose business meaning may matter to future competition, leaderboard, badge, recognition, or gamification source without defining scoring here.

CLASSIFICATION_VALUE:
VALUE: REPORTING_ADJACENT
MEANING: A metric whose business meaning may matter to output, export, dashboard, or report source without defining display or export behavior here.

CLASSIFICATION_VALUE:
VALUE: PYRAMID_RELATED_REFERENCE
MEANING: A metric identity or reference that goals source may use for pyramid interpretation without granting pyramid rule ownership to this catalog.

CLASSIFICATION_RULE:
Catalog classification values are routing and meaning aids only; they are not formulas, goal approvals, payout approvals, scoring approvals, output approvals, schema definitions, or implementation instructions.

---

SECTION_ID: OFFICIAL_ACTIVITY_METRIC_IDENTITY_LIST
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- ACTIVITY_METRIC_IDENTITY_CATALOG

OFFICIAL_ACTIVITY_METRIC_IDENTITY:
- CALLS
- TALK_TIME_MINUTES
- POLICY_QUOTES
- SOLD_POLICIES
- SOLD_ALLSTATE_ITEMS
- SOLD_NON_ALLSTATE_ITEMS
- SOLD_ALLSTATE_PREMIUM
- SOLD_NON_ALLSTATE_PREMIUM
- TOTAL_HOUSEHOLDS_SOLD
- BUNDLED_HOUSEHOLDS
- FINANCIAL_SERVICES_REFERRALS
- PYRAMID_HIT_REFERENCE

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_METRIC_IDENTITIES_ROUTE_TO_CATALOG
APPLIES_TO:
- ACTIVITY_METRIC_IDENTITY
- SOURCE_DISCOVERY
STATEMENT: Official activity/business metric identity work for the listed metrics must route to this catalog after reading ZPE-ACTIVITY-002 for the general metric boundary framework.
RATIONALE: ZPE-ACTIVITY-002 intentionally does not own the specific metric catalog.
ENFORCEMENT: New or changed metric identities outside this list require catalog update, adjacent source routing, or explicit source-placement review.

---

SECTION_ID: ACTIVITY_METRIC_BUSINESS_MEANING_ENTRIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_BUSINESS_MEANING

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: CALLS
BUSINESS_MEANING: Count of activity call units recorded for an affected rep and activity date through the activity workflow.
CLASSIFICATIONS:
- INPUT_METRIC
- GOAL_BEARING_CANDIDATE
- REPORTING_ADJACENT
- PYRAMID_RELATED_REFERENCE
ALLOWED_USAGE_NOTES:
- May be referenced by goals source when goals source defines official goal-bearing status or pyramid daily goal interpretation.
- May be consumed by output source when output source defines display, dashboard, report, or export behavior.
EXCLUDED_USAGE_NOTES:
- Does not define call quality, contact outcome, telephony instrumentation, call-capture implementation, formula math, payout logic, or scoring behavior.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: TALK_TIME_MINUTES
BUSINESS_MEANING: Count of talk-time minutes associated with activity call work for an affected rep and activity date.
CLASSIFICATIONS:
- INPUT_METRIC
- GOAL_BEARING_CANDIDATE
- REPORTING_ADJACENT
- PYRAMID_RELATED_REFERENCE
ALLOWED_USAGE_NOTES:
- May be referenced as a business metric identity for activity productivity interpretation.
EXCLUDED_USAGE_NOTES:
- Does not define telephony source, rounding rules, idle-time rules, aggregation math, formula math, payout logic, or scoring behavior.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: POLICY_QUOTES
BUSINESS_MEANING: Count of policy quote activity units associated with quoted insurance work for an affected rep and activity date.
CLASSIFICATIONS:
- INPUT_METRIC
- GOAL_BEARING_CANDIDATE
- REPORTING_ADJACENT
- PYRAMID_RELATED_REFERENCE
ALLOWED_USAGE_NOTES:
- May be referenced by goals, output, or future compensation-adjacent source as a quote activity metric identity.
EXCLUDED_USAGE_NOTES:
- Does not define quote eligibility validation, source integration, premium math, sold-policy conversion, payout logic, competition scoring, or implementation.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: SOLD_POLICIES
BUSINESS_MEANING: Count of sold policy activity units associated with completed sold-policy outcomes for an affected rep and activity date.
CLASSIFICATIONS:
- INPUT_METRIC
- GOAL_BEARING_CANDIDATE
- REPORTING_ADJACENT
- PYRAMID_RELATED_REFERENCE
ALLOWED_USAGE_NOTES:
- May be referenced as a sold-output activity metric identity without deciding item classification or downstream scoring.
EXCLUDED_USAGE_NOTES:
- Does not define Allstate/non-Allstate item classification by itself, premium calculation, household bundling, payout logic, or scoring behavior.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: SOLD_ALLSTATE_ITEMS
BUSINESS_MEANING: Count of sold item units classified as Allstate items under this catalog's item classification boundary.
CLASSIFICATIONS:
- INPUT_METRIC
- GOAL_BEARING_CANDIDATE
- COMPENSATION_ADJACENT
- SCORING_ADJACENT
- REPORTING_ADJACENT
ALLOWED_USAGE_NOTES:
- May be referenced by goals source for current rep monthly or agency monthly goal eligibility when goals source defines that status.
- May be referenced by future compensation or scoring source as an adjacent business metric identity.
EXCLUDED_USAGE_NOTES:
- Does not define goal target values, item-count formulas, payout logic, commission interpretation, competition scoring, or implementation.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: SOLD_NON_ALLSTATE_ITEMS
BUSINESS_MEANING: Count of sold item units classified as non-Allstate items under this catalog's item classification boundary.
CLASSIFICATIONS:
- INPUT_METRIC
- COMPENSATION_ADJACENT
- SCORING_ADJACENT
- REPORTING_ADJACENT
ALLOWED_USAGE_NOTES:
- May be referenced by output, future compensation, or future scoring source as an adjacent business metric identity.
EXCLUDED_USAGE_NOTES:
- Does not make non-Allstate items goal-bearing by default and does not define payout logic, competition scoring, item-count formulas, or implementation.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: SOLD_ALLSTATE_PREMIUM
BUSINESS_MEANING: Premium amount associated with sold item or policy outcomes classified as Allstate under this catalog's item classification boundary.
CLASSIFICATIONS:
- INPUT_METRIC
- DERIVED_METRIC
- COMPENSATION_ADJACENT
- REPORTING_ADJACENT
ALLOWED_USAGE_NOTES:
- May be referenced as the Allstate premium business metric identity where source, computation, or output work needs the meaning of the premium lane.
EXCLUDED_USAGE_NOTES:
- Does not define premium calculation, premium aggregation, commission interpretation, payout logic, source integration, or display behavior.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: SOLD_NON_ALLSTATE_PREMIUM
BUSINESS_MEANING: Premium amount associated with sold item or policy outcomes classified as non-Allstate under this catalog's item classification boundary.
CLASSIFICATIONS:
- INPUT_METRIC
- DERIVED_METRIC
- COMPENSATION_ADJACENT
- REPORTING_ADJACENT
ALLOWED_USAGE_NOTES:
- May be referenced as the non-Allstate premium business metric identity where source, computation, or output work needs the meaning of the premium lane.
EXCLUDED_USAGE_NOTES:
- Does not define premium calculation, premium aggregation, commission interpretation, payout logic, source integration, or display behavior.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: TOTAL_HOUSEHOLDS_SOLD
BUSINESS_MEANING: Count of reported household outcomes associated with sold activity for an affected rep and activity date. In B060 recorded personal Stats, period households are the sum of numeric daily household entries, not a claim of distinct household identities across that period.
CLASSIFICATIONS:
- DERIVED_METRIC
- DISPLAY_METRIC
- COMPENSATION_ADJACENT
- SCORING_ADJACENT
- REPORTING_ADJACENT
ALLOWED_USAGE_NOTES:
- May be referenced by computation source for household derivation authority and by output source for display or reporting consumption. B060/COMP-002 may use submitted daily household counts and their period sum without customer matching or deduplication; this is no new manual metric or identity store.
EXCLUDED_USAGE_NOTES:
- Does not define household matching, household deduplication, bundling qualification, aggregation math, payout logic, scoring behavior, or implementation.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: BUNDLED_HOUSEHOLDS
BUSINESS_MEANING: Count of household outcomes reported as bundled for an affected rep and activity date. B060 recorded personal Stats uses the sum of numeric daily bundled-household entries. This does not establish independent bundle qualification, which remains with a future owning bundle/household rule.
CLASSIFICATIONS:
- DERIVED_METRIC
- DISPLAY_METRIC
- COMPENSATION_ADJACENT
- SCORING_ADJACENT
- REPORTING_ADJACENT
ALLOWED_USAGE_NOTES:
- May be referenced by formula, compensation, scoring or output source within their own authority boundaries. B060/COMP-002 may display the recorded bundled-household count and its pooled ratio to recorded households; neither policies per household nor another ratio determines bundle qualification.
EXCLUDED_USAGE_NOTES:
- Does not define bundle qualification formula, household grouping, payout logic, scoring behavior, report behavior, or implementation.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: FINANCIAL_SERVICES_REFERRALS
BUSINESS_MEANING: Count of financial services referral activity units associated with referral work for an affected rep and activity date.
CLASSIFICATIONS:
- INPUT_METRIC
- GOAL_BEARING_CANDIDATE
- COMPENSATION_ADJACENT
- SCORING_ADJACENT
- REPORTING_ADJACENT
ALLOWED_USAGE_NOTES:
- May be referenced by goals, output, future compensation or future scoring source as a referral activity metric identity. B060/COMP-002 may consume the native recorded Financial Services Referrals field; historical Life Leads and Assets Uncovered are not aliases or inferred source inputs, and no independent confirmation status or downstream referral outcome is implied.
EXCLUDED_USAGE_NOTES:
- Does not define referral qualification, referral acceptance, payout logic, competition scoring, current official goal status, or implementation.

METRIC_CATALOG_ENTRY:
METRIC_IDENTITY: PYRAMID_HIT_REFERENCE
BUSINESS_MEANING: Reference to a daily achievement state associated with satisfying at least one eligible pyramid daily goal under goals-domain rules.
CLASSIFICATIONS:
- DERIVED_METRIC
- DISPLAY_METRIC
- PYRAMID_RELATED_REFERENCE
- COMPENSATION_ADJACENT
- SCORING_ADJACENT
- REPORTING_ADJACENT
ALLOWED_USAGE_NOTES:
- May be used to name the business reference that downstream goals, output, future scoring, or future compensation source may consume.
EXCLUDED_USAGE_NOTES:
- Does not define eligible pyramid day logic, daily pyramid goal targets, pyramid-hit scoring semantics, streak rules, weighted-workday interpretation, bonus logic, payout logic, display behavior, or implementation.

---

SECTION_ID: ALLSTATE_AND_NON_ALLSTATE_ITEM_CLASSIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_ITEM_CLASSIFICATION
- ALLSTATE_ITEM_CLASSIFICATION
- NON_ALLSTATE_ITEM_CLASSIFICATION

ITEM_CLASSIFICATION:
CLASSIFICATION_ID: ALLSTATE_ITEM
BUSINESS_MEANING: A sold item classified as Allstate business for activity metric meaning, routing, and adjacent source consumption.
OWNED_BY_THIS_SOURCE:
- business classification as Allstate for activity metric catalog purposes
NOT_OWNED_BY_THIS_SOURCE:
- carrier integration rules
- product taxonomy implementation
- compensation payout eligibility
- commission interpretation
- schema representation
- UI labeling implementation

ITEM_CLASSIFICATION:
CLASSIFICATION_ID: NON_ALLSTATE_ITEM
BUSINESS_MEANING: A sold item classified as non-Allstate business for activity metric meaning, routing, and adjacent source consumption.
OWNED_BY_THIS_SOURCE:
- business classification as non-Allstate for activity metric catalog purposes
NOT_OWNED_BY_THIS_SOURCE:
- carrier integration rules
- product taxonomy implementation
- compensation payout eligibility
- commission interpretation
- schema representation
- UI labeling implementation

RULE_TYPE: INVARIANT
RULE_ID: ALLSTATE_CLASSIFICATION_NOT_COMPENSATION
APPLIES_TO:
- ALLSTATE_ITEM_CLASSIFICATION
- NON_ALLSTATE_ITEM_CLASSIFICATION
- COMPENSATION_REVIEW
STATEMENT: Allstate versus non-Allstate item classification in this catalog is a metric business classification and does not define compensation payout, commission eligibility, bonus eligibility, or sales-credit rules.
RATIONALE: Item classification and compensation behavior are adjacent but separate authority lanes.
ENFORCEMENT: Compensation claims require a compensation-owning source or explicit source-placement review.

---

SECTION_ID: PYRAMID_RELATED_METRIC_REFERENCE_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PYRAMID_RELATED_REFERENCE
- ACTIVITY_METRIC_USAGE_BOUNDARIES

PYRAMID_RELATED_REFERENCE:
REFERENCED_METRIC_IDENTITIES:
- CALLS
- TALK_TIME_MINUTES
- POLICY_QUOTES
- SOLD_POLICIES
- PYRAMID_HIT_REFERENCE
MEANING: These catalog entries may be relevant to pyramid goal interpretation, pyramid visibility, or pyramid-adjacent future scoring only after goals or downstream owning source defines the actual rules.

BOUNDARY_RULE:
Goals source owns eligible pyramid day logic, daily pyramid goal rules, target resolution, current official pyramid goal status, and weighted-workday goal interpretation.

BOUNDARY_RULE:
Computation source owns any calculation path that produces a pyramid hit, pyramid progress, pace, projection, or other derived pyramid state.

BOUNDARY_RULE:
Output source owns display, dashboard, report, export, live tracker, and manager view behavior for pyramid-related values.

RULE_TYPE: INVARIANT
RULE_ID: PYRAMID_REFERENCES_DO_NOT_DEFINE_PYRAMID_RULES
APPLIES_TO:
- PYRAMID_RELATED_REFERENCE
- GOALS_REVIEW
STATEMENT: Naming pyramid-related metric references in this catalog does not define pyramid daily goal rules, pyramid hit scoring semantics, eligible day behavior, weighted-workday interpretation, or payout behavior.
RATIONALE: Pyramid references need stable metric names without moving goal authority into the activity catalog.
ENFORCEMENT: Pyramid rule claims must route to goals source and, when calculation is affected, computation source.

---

SECTION_ID: METRIC_ALLOWED_AND_EXCLUDED_USAGE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_USAGE_BOUNDARIES

ALLOWED_USAGE:
- activity source may use this catalog to identify official activity metric identities and business meanings
- goals source may reference this catalog to identify candidate metric meanings before defining official goal-bearing status
- computation source may reference this catalog to identify metric meanings before defining formulas or derived-state paths
- output source may reference this catalog to identify metric meanings before defining display, dashboard, report, or export behavior
- future compensation or scoring source may reference this catalog to identify adjacent business metrics before defining payout or scoring behavior

EXCLUDED_USAGE:
- do not use this catalog to infer formulas
- do not use this catalog to infer aggregation math
- do not use this catalog to infer goal target values
- do not use this catalog to infer current manager goals
- do not use this catalog to infer pyramid-hit rules
- do not use this catalog to infer compensation payout logic
- do not use this catalog to infer leaderboard, competition, badge, recognition, or gamification scoring
- do not use this catalog to infer schema
- do not use this catalog to infer UI, frontend, backend, runtime, deployment, security, or route guard implementation

---

SECTION_ID: METRIC_CATALOG_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_METRIC_BUSINESS_MEANING
- DRIFT_CONTROL

DRIFT_PREVENTION_RULE:
A metric identity listed here must not silently carry a different business meaning in goals, computation, output, compensation, scoring, schema, UI, or implementation source.

DRIFT_PREVENTION_RULE:
A label shown in a dashboard, report, export, or implementation artifact must not redefine the catalog meaning of the underlying metric identity.

DRIFT_PREVENTION_RULE:
Formula definitions, goal definitions, payout definitions, and output definitions may consume catalog meanings but must not duplicate or override them.

RULE_TYPE: REQUIREMENT
RULE_ID: METRIC_CATALOG_DRIFT_MUST_BE_NAMED
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_PLACEMENT_REVIEW
STATEMENT: If future source work needs a metric meaning not represented here, the work must name the catalog gap, update this catalog, or create an explicit source-placement decision before treating the new meaning as active doctrine.
RATIONALE: Business metric drift is likely when formulas, goals, and outputs all mention similar metric names.
ENFORCEMENT: Unrouted metric meaning changes are source drift.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_BUSINESS_METRIC_CATALOG
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The catalog defines official activity metric identities.
- The catalog defines business meaning for each listed metric.
- The catalog classifies metrics only as routing and meaning aids.
- The catalog separates business metric meaning from formulas and calculation paths.
- The catalog separates metric meaning from official goal-bearing status, current manager goals, pyramid rules, and weighted-workday interpretation.
- The catalog separates Allstate/non-Allstate item classification from compensation payout logic.
- The catalog separates pyramid-related metric references from pyramid hit scoring semantics.
- The catalog identifies allowed and excluded usage notes.
- The catalog consumes ZPE-ACTIVITY-002 rather than duplicating its full metric boundary framework.
- The catalog does not define schema, UI, frontend, backend, runtime, deployment, security, route guard, or implementation behavior.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify the official activity business metric catalog and metric meaning boundaries without turning the catalog into formula authority, goal authority, output behavior, compensation logic, scoring logic, schema, or implementation.

VALIDATION_STATEMENT:
Personal Stats household and bundle totals reconcile to submitted daily numeric entries without household-identity deduplication or inferred qualification. The native Financial Services Referrals field never becomes a historical Life Leads or Assets Uncovered value. Policies, items and households retain their distinct units; no equality between policies and items or automatic household/bundle rule is introduced.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_BUSINESS_METRIC_CATALOG
- SOURCE_BOUNDARY_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_006_OWNS_CATALOG_MEANING_ONLY
APPLIES_TO:
- ACTIVITY_BUSINESS_METRIC_CATALOG
- AI_RESPONSES
STATEMENT: ZPE-ACTIVITY-006 owns the activity business metric catalog and business meanings only; all formulas, goal rules, output behavior, compensation logic, scoring behavior, schema, and implementation must route elsewhere.
RATIONALE: The approved placement gap is catalog and meaning ownership, not downstream product or calculation authority.
ENFORCEMENT: Claims beyond catalog identity and business meaning must cite the adjacent owning source or be classified as unresolved.

RULE_TYPE: INVARIANT
RULE_ID: METRIC_CATALOG_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- IMPLEMENTATION_READINESS
- BUILD_PLANNING
STATEMENT: Creating or validating this catalog is source-placement evidence only and does not approve implementation, merge, deployment, schema, route guard, UI, backend, frontend, security, compensation, scoring, or product behavior.
RATIONALE: Human review and merge boundary remains required for source promotion, and implementation approval requires separate readiness authority.
ENFORCEMENT: Workflow success must be treated as evidence only, not approval.
