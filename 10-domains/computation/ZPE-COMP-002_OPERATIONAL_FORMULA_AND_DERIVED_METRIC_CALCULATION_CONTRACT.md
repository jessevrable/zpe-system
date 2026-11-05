DOC_ID: ZPE-COMP-002
DOC_TITLE: Operational Formula and Derived Metric Calculation Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.4
CREATED_DATE: 2026-06-04
LAST_UPDATED: 2026-10-29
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
- ZPE-BUILD-088
- ZPE-BUILD-089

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

REPORT_ALIGNED_RECORDED_ANALYTICS_CANDIDATE:
This bounded extension replaces the preceding first-package recorded analytics clauses in this section after source adoption and a separate implementation invocation. B060 owns the personal Stats surface; ACTIVITY-006 owns metric meanings, GOALS-001 and TIME-001 own calendar/goal primitives, and B087 owns calendar lifetime and scoped authority. The same verified own Rep and agency are required throughout. These recorded period relationships do not create Reports/Exports truth, cross-Rep analytics, matched-customer attribution, goal values, scoring, compensation or agency forecasts.

STATISTICAL_ZERO_AND_PERIOD_POPULATION:
After a successful current authoritative Activity read, an unentered numeric Activity field or absent date contributes zero to these Stats calculations. A confirmed empty period therefore has zero statistical totals; this is an express compute-on-read policy, not a persisted zero row, observed attendance, completed report or historical backfill. Loading, failed, unauthorized, invalid, stale or foreign-context reads remain protected rather than empty. Exclude drafts, optimistic/unconfirmed values, superseded/voided records and future Activity. Preserve B085's positive-metric entered-day definition independently for coverage and entered-day samples. Accepted worked Activity remains in actual totals on weekends, holidays and OOO dates regardless of calendar selection. The date window is the selected own-Rep report month through agency today for the current month, or its complete calendar dates for a completed month; coordinated Today/WTD/MTD shortcuts use the same inclusive arrived-date rule, with weeks Monday-based. No independent control may silently change one section's window.

REPORT_METRIC_NOTATION:
For the same bounded window, C is summed Calls, M Talk Time Minutes, Q Policy Quotes, P Sold Policies, H Total Households Sold, B Bundled Households, AI/NI Sold Allstate/Non-Allstate Items, AP/NP their corresponding premiums, and F Financial Services Referrals. I equals AI plus NI and R equals AP plus NP. These symbols map to existing ACTIVITY-006 metrics rather than redefine eligibility. H and B are summed submitted daily counts, not deduplicated monthly identities or derived bundle qualification. F is native recorded FS referrals, never an alias for Life Leads or Assets Uncovered or a claim of confirmed downstream outcomes. Every ratio below pools sums before dividing and requires a positive denominator; zero denominators are not computable, not infinity or fabricated zero.

ELAPSED_REP_AVAILABILITY:
Use B087's eligible Rep dates: Monday-Friday excluding active dated agency holidays, plus that Rep's confirmed added non-working dates, deduplicated. Only an eligible date receives its recorded GOALS-001 working-hours/8 weight: full day 1, Half day 0.5, OOO 0 and 2 working hours 0.25. Sum all elapsed weights in the selected window as S, including unentered dates. Blank Activity never removes scheduled capacity or infers OOO. Failed, invalid or incomplete-range calendar/availability reads protect dependent rates, not separately confirmed totals or independent ratios. WTD and comparisons spanning months need every relevant month snapshot. Future declarations affect planned monthly capacity only until arrival. Rep selections do not change agency workdays, and no historical pyramid weight or later baseline is substituted.

REPORT_CONVERSION_AND_FUNNEL:
Policy-to-quote period ratio is 100*P/Q; quotes per 100 calls 100*Q/C; calls per reported household C/H; quotes per reported household Q/H; policies per 100 calls 100*P/C; households per 100 calls 100*H/C; items per quote I/Q; calls per quote C/Q. Keep useful existing calls per sold policy C/P distinct from calls per household. Calculate duplicate policies-per-100-calls labels once. Policy-to-quote is a pooled recorded relationship that may exceed 100%; never cap it or label it matched-customer probability. Items, policies and households remain distinct; no quote eligibility definition or P=I invariant is invented.

REPORT_TALK_EFFICIENCY:
Quotes, policies, households, calls, items and premium per talk hour are respectively Q/(M/60), P/(M/60), H/(M/60), C/(M/60), I/(M/60) and R/(M/60). Talk minutes per policy, quote and household are M/P, M/Q and M/H; existing M/C is recorded talk minutes per call. Talk hours are not scheduled eight-hour capacity or individual contact duration. R/(M/60) has currency-per-talk-hour units.

REPORT_HOUSEHOLD_AND_PREMIUM_RELATIONSHIPS:
Recorded bundle ratio is 100*B/H. Household relationships are P/H, I/H, R/H, AI/H, NI/H and F/H; FS referrals per 100 calls are 100*F/C. Production value includes R, premium per policy R/P, premium per quote R/Q, Allstate premium share 100*AP/R, Allstate premium/item AP/AI, non-Allstate premium/item NP/NI, premium per 100 calls 100*R/C, and SAI item share 100*AI/I. Premium per 100 calls is currency, not percent. The explicit Stats zero policy means blank NI with positive AI may yield 100% recorded item share, blank B with positive H may yield 0% recorded bundle ratio, and unentered premium may yield zero premium/item. This replaces the preceding Stats incomplete-premium-pair guard only; Activity's independent required-detail feedback remains. Do not silently omit unmatched dates, infer annualization, clamp inconsistent submitted counts or claim bundle qualification. Zero item/premium denominators remain protected.

REPORT_DAILY_DISTRIBUTIONS:
For relevant primary totals, the scheduled-day average is the period total divided by S. A successfully read empty period with S>0 yields zero; S=0 protects an average even when worked actuals exist. Median entered day uses B085-entered dates only, substitutes zero for that date's unentered target metric, sorts the values and takes the middle value or arithmetic mean of the two middle values. Missing dates and preserved zero-only history do not become entered samples. An empty entered sample has no median or best-entered-day value. Best day is the maximum of a named metric over that entered sample, showing a tie count and all tied dates in accessible evidence rather than a false unique winner or invented overall score. Weekly totals use Monday-Sunday intervals clipped to the selected arrived window; they reconcile to period totals and use each clipped week's own S for its average. Coverage counts positive-entered eligible dates separately from weighted S and is not an attendance or completeness assertion.

REPORT_PERIOD_COMPARISONS:
Current unfinished MTD compares with prior MTD through the matching day-of-month capped at the prior month's last date; completed selected months compare full calendar months. Show both exact windows, coverage and capacity. Delta is current minus prior; percent change is 100*delta/prior only for positive prior. Generic halves are 1-15 inclusive and 16-month-end; custom intervals such as Courtney August 3-14 versus 17-31 are explicitly selected comparisons, not the generic rule. Show totals and scheduled-day averages for unequal capacities. Optional daily shortcuts do not silently substitute a full prior month. No YTD expansion or unbounded cross-Rep history is adopted.

REPORT_EXPLORATORY_POPULATIONS:
High/low comparisons use a user-selected activity metric and finite nonnegative threshold T in that metric's units, with high >=T and low <T including zero. No personalized historical threshold or official goal becomes a universal/default threshold. The app's declared analysis date population is arrived positive-capacity dates in the selected period plus accepted positive-Activity dates outside that schedule. Missing input in that population is zero; do not manufacture unused weekends, holidays, full OOO or future dates as low samples. Show T, units, group date counts, reporting coverage and outcome. Pool group sums for ratios; outcome per sampled date divides by group count and is labelled a sample mean, not the primary weighted workday average. Production incidence percentage is 100 times the count of sampled dates with P>0 divided by group date count, with positive group count required. An optional next-weekday analysis starts on weekdays in that population, pairs Friday with Monday and otherwise the literal next Monday-Friday date, and excludes pairs whose outcome lies outside the selected arrived period. Keep outcome availability/coverage visible; this pairing rule does not change agency calendars or projection dates. Associations are descriptive, not causation, coaching or forecasts.

REPORT_MANUAL_CONCENTRATION_AND_REFERENCE_METHODS:
Selected-window concentration is 100 times an explicitly selected production metric's sum in a manually selected subinterval divided by that metric's whole report-period sum, with a positive denominator and interval inside the selected arrived period. No automatic window algorithm is adopted. Courtney September 28-30 and Sam September 21-30 are historical manual examples, not future defaults. Historical September Calls >=100 versus 1-99 excluded zero calls and used entered quotes with pooled Q/C; Sam August Calls >=250 versus 1-249 and Talk >=60 versus positive below 60 used quotes/group count; Courtney's Talk >=180 versus <180 and next-weekday Calls >=150 versus <150 used recorded rows and production outcomes. These are traceable reference parameters, never assignments to all Reps. The new zero-inclusive app population deliberately differs from the old reports' missing-input exclusions; do not claim numerically identical results.

MONTHLY_OFFICIAL_SAI_BENCHMARK:
Resolve the selected month's official own-Rep SAI goal from GOALS-001/B087 dated history, not today's target retroactively or an old total-item report target. Attainment is 100*SAI/goal only for positive goal; remaining max(goal-SAI,0). A configured zero goal is zero with unavailable percentage; missing goal is unconfigured, not zero. In Stats a successfully empty month with goal G>0 yields Current SAI 0, Attainment 0% and Remaining G. Failed Activity or goal reads remain protected. Shared current-month official Home/Stats projected finish is SAI/S times total planned monthly Rep capacity, with unchanged goal and positive capacity prerequisites and full intermediate precision. A successful empty Activity read now supplies zero numerator to both consumers; obtain provenance from the successful read context rather than claiming a saved row from an empty array. Future declarations change planned capacity only and future Activity never contributes. Historical month benchmarks use dated goals/final actuals; never show today's projection as a forecast for a completed historical month. Preserve pyramid, private planning and unlisted legacy pace/needed-rate outputs.

RECORDED_ANALYTICS_PRECISION_AND_EVIDENCE:
Never average daily ratios/percentages. Future premiums preserve accepted cents under B073; aggregate monetary values with exact cent-safe arithmetic, preserving historical stored amounts without reconstruction or migration. Rates/percentages display one decimal and monetary amounts two decimals, rounding final derived display to nearest with halves away from zero; do not silently round excess input precision. Existing unaffected goal formatting stays unchanged. B060's compact coverage and expandable evidence expose formula, units, windows, pooled inputs, weighted S or sample count, read state and source dates. Statistical zero is not proof of saved zero/attendance or completed reporting. Independent failures protect only affected results. No presence metadata, new manual metric, historical backfill or production change follows from this source candidate.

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


REPORT_ALIGNED_ACCEPTANCE:
- P/Q day pairs 1/1 and 1/9 yield pooled 20%, not mean daily 55.6%; P = 3 and Q = 2 may yield 150% with the recorded period-ratio label.
- Three entered dates with Calls 0, 10, 20 and a fourth missing full scheduled date yield total 30, average 7.5 and entered-day median 10. Coverage 3/4 and weighted S remain separate.
- Confirmed empty Activity with positive S yields zero Stats totals/rates and shared current-month official projection with valid required inputs. Failed read, zero S and missing goal never fabricate zero.
- Blank NI with positive AI yields 100% recorded item share; blank B with H>0 yields 0% recorded bundle ratio; unentered premium contributes zero; all zero denominators stay protected.
- Exact cents 0.10 + 0.20 sum to 0.30; future 100.25 survives validation/readback; historical 100 remains 100 without migration. Currency per 100 calls is not percent.
- Two full weekdays, a 2-hour date, a missing full weekday, OOO and a selected 4-hour weekend yield 3.75 elapsed day equivalents. Worked non-working actuals remain included.
- Prior-MTD/full-month and 1-15 / 16-end windows, clipped Monday-Sunday weeks, manual concentration and next-weekday boundary pairs are reproducible from displayed parameters, coverage and sources.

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
