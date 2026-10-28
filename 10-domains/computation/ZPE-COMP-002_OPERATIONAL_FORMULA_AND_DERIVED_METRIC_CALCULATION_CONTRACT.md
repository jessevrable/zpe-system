DOC_ID: ZPE-COMP-002
DOC_TITLE: Operational Formula and Derived Metric Calculation Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-06-04
LAST_UPDATED: 2026-10-28
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- OPERATIONAL_FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION_SEMANTICS
- PACE_CALCULATION_SEMANTICS
- PROJECTION_CALCULATION_SEMANTICS
- WHAT_IT_TAKES_CALCULATION_SEMANTICS
- CLOSE_RATIO_INTERPRETATION_BOUNDARY

OWNS:
- OPERATIONAL_FORMULA_MEANING
- DERIVED_METRIC_CALCULATION_MEANING
- PACE_CALCULATION_SEMANTICS
- PROJECTION_CALCULATION_SEMANTICS
- NEEDED_PER_DAY_SEMANTICS
- WHAT_IT_TAKES_SEMANTICS
- CLOSE_RATIO_SEMANTICS
- PROJECTED_FINISH_SEMANTICS
- PROJECTED_GAP_AND_SURPLUS_SEMANTICS
- FORMULA_INPUT_AUTHORITY_HANDOFFS
- FORMULA_OUTPUT_AUTHORITY_HANDOFFS
- FORMULA_BOUNDARY_NON_GOALS

DOES_NOT_OWN:
- COMPUTATIONAL_AUTHORITY_TOPOLOGY
- DERIVED_STATE_AUTHORITY_TOPOLOGY
- SYNCHRONIZATION_TOPOLOGY
- RECALCULATION_TOPOLOGY
- OPERATIONAL_TRUTH_SEMANTICS
- GOAL_TARGET_VALUES
- GOAL_RESOLUTION_RULES
- ACTIVITY_METRIC_BUSINESS_MEANINGS
- CALENDAR_AND_WORKDAY_PRIMITIVES
- OUTPUT_CONSUMPTION_BEHAVIOR
- COMPENSATION_PAYOUT_LOGIC
- COMPETITION_SCORING_RULES
- LEADERBOARD_SCORING_RULES
- FORMULA_IMPLEMENTATION
- RUNTIME_SCHEMA
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- SECURITY_RULES
- DEPLOYMENT

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-COMP-000
- ZPE-COMP-001

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087

TAGS:
- COMPUTATION_DOMAIN
- FORMULA_SEMANTICS
- DERIVED_METRICS
- PACE
- PROJECTION
- WHAT_IT_TAKES
- CLOSE_RATIO
- DRIFT_CONTROL

---

SECTION_ID: OPERATIONAL_FORMULA_CALCULATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OPERATIONAL_FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION_SEMANTICS

STATEMENT:
ZPE-COMP-002 defines architecture-level meaning for operational formulas and derived metric calculations so future source, readiness, and implementation work can interpret pace, projections, what-it-takes, close ratio, needed-per-day, projected finish, projected gap, projected surplus, and adjacent derived metrics without inventing formula semantics from goals, activity metrics, output views, implementation code, or prior conversation.

GOALS:
- DEFINE_FORMULA_MEANING_BOUNDARIES
- DEFINE_DERIVED_METRIC_CALCULATION_SEMANTICS
- PRESERVE_COMPUTATION_AUTHORITY_BOUNDARIES
- PRESERVE_GOALS_AND_ACTIVITY_HANDOFFS
- PREVENT_FORMULA_DRIFT
- PREVENT_IMPLEMENTATION_APPROVAL_LEAKAGE

NON_GOALS:
- DEFINE_FORMULA_CODE
- DEFINE_DATABASE_SCHEMA
- DEFINE_FRONTEND_OR_BACKEND_IMPLEMENTATION
- DEFINE_COMPENSATION_PAYOUTS
- DEFINE_COMPETITION_SCORING
- DEFINE_LEADERBOARD_SCORING
- DEFINE_SECURITY_OR_DEPLOYMENT

DOCTRINE:
Formula semantics are source-controlled computation doctrine, not implementation code.

DOCTRINE:
This document defines what operational calculations mean and how their authority handoffs behave; it does not define executable formula syntax, storage shape, user interface behavior, backend services, Firestore rules, deployment, compensation, or competition logic.

---

SECTION_ID: FORMULA_AUTHORITY_HANDOFFS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FORMULA_INPUT_AUTHORITY_HANDOFFS
- FORMULA_OUTPUT_AUTHORITY_HANDOFFS

INPUT_AUTHORITY_HANDOFF:
Official activity values, activity metric identities, metric business meanings, goal target values, goal resolution, period keys, workday states, weighted workday interpretation, and operational truth validity must be consumed from their owning source lanes before a derived calculation may be treated as authoritative.

INPUT_AUTHORITY_HANDOFF:
Computation source may define formula semantics only after preserving upstream ownership of source values and meanings.

OUTPUT_AUTHORITY_HANDOFF:
A derived formula output is authoritative only within its declared computational authority boundary and must remain distinguishable from upstream source truth, downstream shared output consumption, private planning interpretation, compensation logic, competition scoring, and implementation behavior.

RULE_TYPE: REQUIREMENT
RULE_ID: FORMULAS_CONSUME_UPSTREAM_AUTHORITY
APPLIES_TO:
- OPERATIONAL_FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION_SEMANTICS
STATEMENT: Formula semantics must consume authoritative upstream meanings and values rather than redefining them.
RATIONALE: Formula drift occurs when calculation source quietly becomes metric, goal, time, truth, or output source.
ENFORCEMENT: If a calculation depends on unresolved upstream meaning, name the source gap instead of defining the missing upstream meaning here.

RULE_TYPE: REQUIREMENT
RULE_ID: FORMULA_OUTPUT_AUTHORITY_REMAINS_BOUNDED
APPLIES_TO:
- DERIVED_METRIC_CALCULATION_SEMANTICS
- SHARED_OUTPUT_CONSUMERS
STATEMENT: Formula outputs must identify whether they are official derived operational state, private projection interpretation, display-only derived state, or readiness evidence.
RATIONALE: The same visible number can imply different authority depending on whether it is official, private, stale, projected, or output-consumed.
ENFORCEMENT: Do not treat projection outputs, display-only outputs, or generated governance evidence as official operational truth without an owning source declaring that authority.

---

SECTION_ID: DERIVED_METRIC_CALCULATION_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DERIVED_METRIC_CALCULATION_SEMANTICS
- OPERATIONAL_FORMULA_SEMANTICS

DERIVED_METRIC_RULE:
A derived metric is a computed operational interpretation produced from one or more upstream authoritative values, meanings, period boundaries, or planning assumptions.

DERIVED_METRIC_RULE:
Derived metric calculations must preserve the distinction between source value, metric meaning, goal target, elapsed period, remaining period, private assumption, and shared output.

DERIVED_METRIC_RULE:
Equivalent operational meaning should use one canonical calculation semantics path unless a future ACTIVE source explicitly defines a bounded exception.

RULE_TYPE: REQUIREMENT
RULE_ID: DERIVED_METRIC_MEANING_MUST_BE_DECLARED
APPLIES_TO:
- DERIVED_METRIC_CALCULATION_SEMANTICS
STATEMENT: A derived metric must declare the business interpretation it represents before downstream source or implementation treats it as authoritative.
RATIONALE: Calculation names such as pace, projection, gap, and surplus are ambiguous without semantic boundaries.
ENFORCEMENT: Derived metric work that cannot identify the intended operational meaning must stop and request source clarification.

REP_STATS_RECORDED_ANALYTICS_CANDIDATE:
The following bounded formula proposal serves B060's first calculated Stats package after source adoption and a separate implementation invocation. It applies only to the same verified own Rep, agency, accepted Activity population and selected period. It does not adopt matched-sale conversion, shared official output, compensation, ranking, agency forecasts or new Activity metric meanings. The eight-hour standard and working-hours normalization are explicit owner direction, consumed from GOALS-001 rather than inferred from runtime or historical pyramid weights.

RECORDED_PERIOD_POPULATION:
Use the current accepted personal Activity population defined by B085 and the existing personal Stats source boundary, within Today, the current Monday-based week to date, or the current month to date, through the agency's current calendar date inclusively. Exclude drafts, optimistic/unconfirmed values, superseded or voided records and foreign Rep/agency contexts. Calendar eligibility and availability never remove accepted worked Activity from actuals. No entered Activity in a period stays Not entered, including preserved zero-only historical rows; do not create observed zero days from missing entries.

ELAPSED_REP_AVAILABILITY:
For every elapsed date in the selected period, resolve the scheduled Rep workdate population from B087: Monday-Friday excluding active dated agency holidays, plus that Rep's confirmed added non-working dates, deduplicated by date. Only an otherwise eligible date receives its goals-owned availability weight: declared working hours divided by the recorded standard of 8 hours. Normal full day is 8 hours/1.0, the Half day shortcut is 4 hours/0.5, full-day OOO is 0 hours/0.0, and a 2-hour day is 0.25. This is working-hour capacity, not historical weekend pyramid weighting. An availability marker never adds an unselected weekend or holiday or changes the agency calendar. Sum these date weights for the denominator. A successfully verified availability read with no marker means normal scheduled capacity; a failed, invalid, incomplete-range or unresolved read is not an empty marker list and protects dependent calculations. Missing Activity does not remove the date or imply OOO, no work or an observed zero. WTD across months requires the complete calendar and availability range, not only the current month's snapshot. Preserve the declaration's recorded normalization context; do not reinterpret historical values through a future baseline change.

RECORDED_DAILY_RATES:
For Calls, Policy Quotes, Talk Time Minutes, Sold Policies, Sold Allstate Items and Sold Non-Allstate Items separately, recorded daily rate equals the recorded period metric total divided by elapsed Rep availability. With entered Activity and positive capacity, a target metric recorded as zero may yield a recorded zero. With no entered Activity preserve Not entered; with zero capacity preserve not computable, even when actuals exist. Availability uncertainty protects only capacity-dependent outputs, not separately verified raw actual totals or unrelated ratios.

RECORDED_EFFICIENCY_AND_MIX:
Talk minutes per call equals total Talk Time Minutes divided by total Calls. Calls per sold policy equals total Calls divided by total Sold Policies. SAI item share equals 100 times total Sold Allstate Items divided by the sum of total Sold Allstate Items and total Sold Non-Allstate Items. Each uses pooled period totals before division and requires a positive denominator. These are recorded period relationships or item mix, not matched opportunity conversion, contact duration, quote close rate, bundle qualification or causal attribution. Do not relabel items as policies or households.

RECORDED_PREMIUM_PER_ITEM:
Compute Allstate premium per Allstate item and Non-Allstate premium per Non-Allstate item independently. The numerator is the sum of the corresponding recorded premium and the denominator is the corresponding item total for the same accepted period rows. Before pooling, any row with positive corresponding items but missing/unprovided premium detail, or positive corresponding premium with zero corresponding items, makes that lane's period ratio Incomplete. Do not silently omit unmatched rows, treat absent premium as zero, merge lanes or infer annualization. For a verified complete lane, require a positive item denominator; a zero denominator is unavailable. This introduces no new manual Activity field or completion claim.

MONTHLY_OFFICIAL_SAI_BENCHMARK:
Reuse the server-resolved own-Rep monthly SAI goal, current monthly accepted SAI actual and existing target/no-data protections. Attainment equals 100 times actual divided by goal only when the goal is positive. Remaining equals max(goal minus actual, 0). An explicit zero goal is resolved and distinct from missing; its percentage remains unavailable. The proposed B087 availability extension feeds the same official Home/Stats projected finish: actual divided by elapsed Rep availability times total planned monthly Rep availability, with the existing current-month, today-inclusive cutoff, goal prerequisite and output formatting. Total planned capacity includes confirmed future calendar declarations; elapsed capacity includes only arrived eligible dates through agency today, and future Activity never contributes. Retain full intermediate precision. This explicit consumer extension does not change legacy expected pace, needed-rate, private planning, daily pyramid targets or historical pyramid eligibility, weights, hits or streaks. No day/week goal is invented from a monthly target.

RECORDED_ANALYTICS_PRECISION_AND_COVERAGE:
Never average daily ratios or percentages. New rates and percentages display one decimal and currency per item two decimals, rounding only the final display to nearest with halves away from zero. Existing goal-output formatting remains unchanged. Use accessible tooltips for formula, window/cutoff, weighted capacity, entered-date coverage and incomplete premium details. Label missing entered dates as missing reporting, never verified no activity. Entered-date coverage is a reporting signal only: even an entered row for every date cannot prove that every metric was fully reported. No current Activity input distinguishes every omitted metric from a deliberately entered zero. A stale, unavailable or unauthorized source protects the affected value; display formatting must not fabricate a number.

---

SECTION_ID: PACE_CALCULATION_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PACE_CALCULATION_SEMANTICS

PACE_SEMANTIC:
Pace means current authoritative progress interpreted against the elapsed eligible period capacity for the same goal, metric, actor, scope, and period.

PACE_SEMANTIC:
Pace is not itself a goal value, metric identity, compensation score, competition score, leaderboard rank, or implementation field.

PACE_SEMANTIC:
When weighted workdays apply, pace semantics must use the goals-owned weighted-workday interpretation and time-owned period/workday primitives rather than inventing local denominator behavior.

RULE_TYPE: REQUIREMENT
RULE_ID: PACE_REQUIRES_MATCHED_SCOPE_AND_PERIOD
APPLIES_TO:
- PACE_CALCULATION_SEMANTICS
STATEMENT: Pace calculations must compare progress and period capacity across the same bounded metric, goal scope, actor scope, and period.
RATIONALE: Cross-scope pace comparisons create false operational meaning.
ENFORCEMENT: If the metric, goal scope, actor scope, or period does not match, the result must not be presented as canonical pace.

---

SECTION_ID: PROJECTION_CALCULATION_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROJECTION_CALCULATION_SEMANTICS
- PROJECTED_FINISH_SEMANTICS
- PROJECTED_GAP_AND_SURPLUS_SEMANTICS

PROJECTION_SEMANTIC:
Projection means an expected period-end interpretation derived from current authoritative progress, elapsed or remaining period capacity, historical baseline inputs, or explicitly bounded planning assumptions.

PROJECTION_SEMANTIC:
Official projections and private projection-sandbox outputs must remain distinguishable.

PROJECTION_SEMANTIC:
Projected finish means the interpreted expected period-end value for the bounded metric, goal scope, actor scope, and period.

PROJECTION_SEMANTIC:
Projected gap means the projected finish is below the relevant target boundary; projected surplus means the projected finish is above the relevant target boundary. Neither gap nor surplus mutates the target.

RULE_TYPE: REQUIREMENT
RULE_ID: PROJECTION_OUTPUTS_DO_NOT_MUTATE_GOALS
APPLIES_TO:
- PROJECTION_CALCULATION_SEMANTICS
- GOALS_DOMAIN_CONSUMERS
STATEMENT: Projection calculations may interpret expected outcomes, gaps, and surpluses, but must not mutate official goals, period goals, planning target authority, or upstream operational truth.
RATIONALE: Projection is interpretation, not source mutation.
ENFORCEMENT: If a projection result changes a source target or source truth value, that behavior is outside this contract and must be rejected or separately sourced.

---

SECTION_ID: WHAT_IT_TAKES_AND_NEEDED_PER_DAY_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- WHAT_IT_TAKES_CALCULATION_SEMANTICS
- NEEDED_PER_DAY_SEMANTICS

WHAT_IT_TAKES_SEMANTIC:
What-it-takes means the remaining required operational progress needed to reach a relevant target within the remaining eligible period capacity.

NEEDED_PER_DAY_SEMANTIC:
Needed-per-day means the remaining required progress distributed across remaining eligible workday or weighted-workday capacity for the same bounded goal, metric, actor scope, and period.

WHAT_IT_TAKES_SEMANTIC:
If the remaining target gap is already closed, what-it-takes should communicate no additional required progress rather than creating negative required work.

WHAT_IT_TAKES_SEMANTIC:
If remaining eligible period capacity is zero, the result must be classified as not computable, terminal, or source-defined exception behavior rather than silently dividing remaining need across no remaining capacity.

RULE_TYPE: REQUIREMENT
RULE_ID: WHAT_IT_TAKES_REQUIRES_REMAINING_CAPACITY_BOUNDARY
APPLIES_TO:
- WHAT_IT_TAKES_CALCULATION_SEMANTICS
- NEEDED_PER_DAY_SEMANTICS
STATEMENT: What-it-takes and needed-per-day semantics require an explicit remaining eligible capacity boundary.
RATIONALE: Required progress is meaningless without a bounded remaining denominator.
ENFORCEMENT: If remaining capacity cannot be determined from owning time and goals source, the calculation must stop as a source-definition gap.

---

SECTION_ID: CLOSE_RATIO_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CLOSE_RATIO_INTERPRETATION_BOUNDARY

CLOSE_RATIO_SEMANTIC:
Close ratio means a bounded relationship between a counted closed outcome and the relevant counted opportunity or attempt population for the same metric family, actor scope, and period.

CLOSE_RATIO_SEMANTIC:
Close ratio source must not infer opportunity definition, closed-outcome definition, Allstate/non-Allstate classification, quote classification, policy classification, compensation value, or competition value from the ratio name.

CLOSE_RATIO_SEMANTIC:
When numerator or denominator meaning is not defined by owning activity metric or source-value doctrine, close ratio must be treated as a source gap.

RULE_TYPE: REQUIREMENT
RULE_ID: CLOSE_RATIO_REQUIRES_DEFINED_NUMERATOR_AND_DENOMINATOR
APPLIES_TO:
- CLOSE_RATIO_INTERPRETATION_BOUNDARY
STATEMENT: Close-ratio semantics require explicit numerator and denominator meanings from owning metric and source-value lanes.
RATIONALE: Ratio labels are high-risk for hidden business-rule assumptions.
ENFORCEMENT: Do not define or consume a close ratio as canonical until numerator, denominator, period, and scope are all source-defined.

---

SECTION_ID: ROUNDING_NULL_AND_EXCEPTION_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION_SEMANTICS

ROUNDING_RULE:
Rounding, precision, display formatting, and threshold presentation must be explicitly sourced before they affect authoritative operational meaning.

NULL_RULE:
Unknown, unavailable, not-yet-authoritative, stale, invalidated, or not-computable inputs must remain distinguishable from zero-valued inputs.

EXCEPTION_RULE:
Formula exception behavior must not be invented by implementation, display convenience, or output formatting.

RULE_TYPE: REQUIREMENT
RULE_ID: ZERO_UNKNOWN_AND_NOT_COMPUTABLE_STAY_DISTINCT
APPLIES_TO:
- OPERATIONAL_FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION_SEMANTICS
STATEMENT: Zero, unknown, unavailable, stale, invalidated, and not-computable calculation states must remain semantically distinct.
RATIONALE: Collapsing unavailable or invalid data into zero creates false operational interpretation.
ENFORCEMENT: If a formula consumer cannot preserve these distinctions, the consumer must not present the result as authoritative.

---

SECTION_ID: CONSUMER_HANDOFF_NOTES
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- FORMULA_INPUT_AUTHORITY_HANDOFFS
- FORMULA_OUTPUT_AUTHORITY_HANDOFFS

HANDOFF_NOTE:
Goals source owns official goals, goal target values, goal resolution, period-goal boundaries, planning target boundaries, weighted-workday interpretation for goals, projection sandbox behavior, and what-it-takes interpretation boundaries. This computation source owns formula semantics only after consuming those goal boundaries.

HANDOFF_NOTE:
Activity source owns activity metric boundary concepts, official activity metric identities, and activity business metric meanings. This computation source must not invent metric meaning.

HANDOFF_NOTE:
Time source owns calendar, period, workday, OOO, close-window, late-entry-window, reset, and temporal handoff primitives. This computation source consumes those primitives when formulas depend on elapsed or remaining capacity.

HANDOFF_NOTE:
Truth and synchronization source own officiality, freshness, invalidation, propagation, and recalculation topology. This computation source owns formula semantics, not topology or truth state.

HANDOFF_NOTE:
Output source owns shared output consumption behavior. This computation source owns formula meaning before output consumption.

---

SECTION_ID: FORMULA_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FORMULA_BOUNDARY_NON_GOALS
- IMPLEMENTATION_CONTROL

NON_OWNERSHIP_RULE:
This document does not define formula code snippets, executable expressions, UI display logic, backend services, Firestore schema, database indexes, API routes, security rules, deployment, cache behavior, or route guards.

NON_OWNERSHIP_RULE:
This document does not define compensation payout logic, competition scoring rules, leaderboard ranking rules, badge logic, recognition logic, bonus qualification, or pay-plan treatment.

NON_OWNERSHIP_RULE:
This document does not make any activity metric goal-bearing, compensation-bearing, competition-bearing, or leaderboard-bearing.

RULE_TYPE: ANTI_PATTERN
RULE_ID: FORMULA_SOURCE_AS_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- OPERATIONAL_FORMULA_SEMANTICS
- IMPLEMENTATION_CONTROL
STATEMENT: Treating formula semantics as approval to build runtime code, schema, UI, security, deployment, compensation logic, competition scoring, or leaderboard behavior is prohibited.
RATIONALE: Architecture source definition and implementation approval are separate governance lanes.
ENFORCEMENT: Stop at source semantics and routing evidence unless a separate approved implementation scope exists.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- OPERATIONAL_FORMULA_SEMANTICS
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines architecture-level formula semantics without implementation code.
- The document defines pace semantics.
- The document defines projection, projected finish, projected gap, and projected surplus semantics.
- The document defines what-it-takes and needed-per-day semantics.
- The document defines close-ratio interpretation boundaries.
- The document preserves upstream ownership of goals, activity metrics, time, truth, synchronization, and outputs.
- The document preserves ZPE-COMP-001 authority topology ownership.
- The document excludes compensation, competition, leaderboard, schema, frontend, backend, security, deployment, and implementation work.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can route formula questions to computation source, distinguish formula meaning from implementation, identify upstream input-authority handoffs, and avoid deriving pace, projection, what-it-takes, close-ratio, or needed-per-day semantics from goals, activity, output views, implementation code, or prior conversation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- OPERATIONAL_FORMULA_SEMANTICS
- DRIFT_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: FORMULA_SEMANTICS_REQUIRE_SOURCE_AUTHORITY
APPLIES_TO:
- OPERATIONAL_FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION_SEMANTICS
STATEMENT: Pace, projection, what-it-takes, needed-per-day, close-ratio, projected finish, projected gap, projected surplus, and related derived metric calculations must be interpreted through source-defined formula semantics, not through goals-source implication, metric-name intuition, output presentation, implementation convenience, or prior chat memory.
RATIONALE: Formula semantics are high-drift surfaces when adjacent source domains mention the same operational numbers.
ENFORCEMENT: If a calculation meaning is not defined here or by a future ACTIVE computation source, treat it as a source gap before planning or implementation.
