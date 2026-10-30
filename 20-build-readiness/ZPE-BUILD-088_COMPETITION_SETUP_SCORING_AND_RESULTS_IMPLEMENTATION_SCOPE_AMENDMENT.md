DOC_ID: ZPE-BUILD-088
DOC_TITLE: Competition Setup Scoring and Results Implementation Scope Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-10-29
LAST_UPDATED: 2026-10-29
LAST_APPROVED: 2026-10-29
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- FIRST_COMPLETE_CUSTOM_COMPETITION_SOURCE_AMENDMENT
- COMPETITION_SETUP_SCORING_AND_RESULTS_SCOPED_AMENDMENT

OWNS:
- B088_SKELETON_AND_PLANNING_USE_BOUNDARY
- B088_PROPOSED_AMENDMENT_CONTROL
- B088_CONFIRMED_PRODUCT_DECISIONS
- B088_CUSTOM_COMPETITION_DEFINITION
- B088_EXACT_POINTS_AND_RANKING
- B088_FROZEN_OFFICIAL_GOAL_CONSUMPTION
- B088_FOUR_GOAL_COMPETITION_BONUS
- B088_CONTEST_COUNT_ACTIVITY_CONTRACT
- B088_PARTICIPANT_AND_AUTHORITY_HANDOFF
- B088_COMPETITION_LIFECYCLE
- B088_ACCEPTANCE_ORDER_AND_FINALIZATION
- B088_SETUP_LEADERBOARD_AND_RESULTS_SURFACES
- B088_AUDIT_AND_RECONSTRUCTION
- B088_OPEN_PRODUCT_DECISIONS
- B088_ACCEPTANCE_AND_ADOPTION_GATES

DOES_NOT_OWN:
- UNLISTED_DOMAIN_CURRENT_TRUTH
- OFFICIAL_GOAL_MUTATION_OR_GENERAL_PYRAMID_REDEFINITION
- GLOBAL_ACTIVITY_METRIC_CATALOG_REPLACEMENT
- UNLISTED_ROLE_PERMISSION_OR_LIFECYCLE_POLICY
- SCHEMA_COLLECTION_API_OR_SECURITY_RULE_IMPLEMENTATION
- PRIZES_COMPENSATION_REPORTS_EXPORTS_OR_PROOF_UPLOADS
- TEMPLATE_BUILDER_CONCURRENT_COMPETITIONS_OR_GENERIC_AUTOMATION
- SOURCE_PROMOTION_RUNTIME_IMPLEMENTATION_OR_DEPLOYMENT_APPROVAL
- PRODUCTION_RECORD_ASSIGNMENT_IAM_OR_CREDENTIAL_CHANGES

DEPENDS_ON:
- ZPE-002
- ZPE-004
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-COMPETITION-001
- ZPE-COMP-002
- ZPE-GOALS-001
- ZPE-ACTIVITY-006
- ZPE-AUTH-004
- ZPE-TIME-001

RELATED_DOCS:
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-086_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- COMPETITION
- SOURCE_CONTROL
- EXACT_POINTS
- CONTEST_COUNT_ACTIVITY
- FINALIZED_RESULTS
- SCOPED_AMENDMENT

---

SECTION_ID: B088_SKELETON_AND_PLANNING_USE_BOUNDARY
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- SOURCE_CREATION_CHECKPOINT
- SOURCE_ADOPTION_AND_RUNTIME_SEPARATION

CHECKPOINT_WORK_TYPE: Mechanical activation of the owner-approved scoped CHANGE and its existing discovery, target and amendment pointers; no application change.
CHECKPOINT_PATH: 20-build-readiness/ZPE-BUILD-088_COMPETITION_SETUP_SCORING_AND_RESULTS_IMPLEMENTATION_SCOPE_AMENDMENT.md
CHECKPOINT_DOC_ID_FAMILY: ZPE-BUILD; B088 was assigned and its reviewed specification merged in PR #301 at 82d2944d0a235a1e062dd8d3473f17e8af56758c. Activation retains the existing DOC_ID and path.
CHECKPOINT_SCOPE: One complete same-agency configurable competition: Setup, contest count entry in Activity, live Leaderboard and preserved Results. Existing owning domains retain unlisted scope.
CHECKPOINT_ROUTING: B000, B002, the Competition domain index, repository/behavior/authority routes and Graph002 identify this ACTIVE scoped amendment and retain the separate runtime invocation gate.

APPROVAL_SCOPE: Owner-approved source adoption of the bounded competition specification, followed by mechanical ACTIVE promotion and routing/amendment closure under verified parent task 01a173bb-a619-7048-809d-a0826a5b50e1. Jesse Vrable accepted the PR #301 source-adoption request on 2026-10-29 in reply Sentinel_ab36bc2bbea88191a0d20d9892d70f5f; the reviewed specification merged at 82d2944d0a235a1e062dd8d3473f17e8af56758c. Runtime implementation and deployment remain separately excluded.
APPROVED_BY: Human repository owner Jesse Vrable through the verified parent task; this records the supplied scoped instruction, not authentication by this document, a tool flag or an agent-written reference.
APPROVED_DATE: 2026-10-29
PLANNING_USE_LIMIT: This source defines the adopted bounded competition contract. Its current activation-candidate preparation is local only; publication and merge require their normal authorized workflow. Source adoption does not execute or approve runtime implementation, deployment, live grants or production changes.
CURRENT_TRUTH_LIMIT: Once this approved activation is normally merged, STATUS ACTIVE controls only the declared scope and enumerated AMENDS handoffs. A local branch is a review candidate rather than current main. This source creates no implemented capability, live permission grant or production consumer by itself.
EXPIRATION_CONDITION: The scoped amendment controls after its normal approved activation merge until explicitly integrated, superseded, rejected or replaced for the affected scope. Material source or authority drift requires containment and review; later runtime and release permissions remain separate.

RULE_TYPE: INVARIANT
RULE_ID: B088_SOURCE_ADOPTION_HAS_NO_RUNTIME_EFFECT
APPLIES_TO:
- B088_SOURCE_AMENDMENT
STATEMENT: This ACTIVE scoped amendment becomes controlling on its normal owner-approved activation merge; no further DRAFT promotion or second source-adoption decision is required for the unchanged approved scope. Runtime implementation still requires a separate bounded human invocation.
RATIONALE: Adopted source authority defines the permitted target; source preparation and validation do not implement behavior or supply operational authority.
ENFORCEMENT: Preserve the adopted product rules, ACTIVE source status and scoped routing; require normal review/merge of the activation candidate and a separate bounded instruction before runtime work.

---

SECTION_ID: B088_PROPOSED_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- ADOPTED_SCOPED_SOURCE_HANDOFFS

WORK_TYPE: Source-status promotion and scoped amendment activation with required index, route, map and owning amendment links.
AMENDS:
- ZPE-COMPETITION-001.COMPETITION_SCORING_MODEL_FAMILY_BOUNDARY
- ZPE-COMPETITION-001.COMPETITION_PARTICIPANT_ELIGIBILITY_RULES
- ZPE-COMPETITION-001.COMPETITION_PERIOD_AND_FINALIZATION_LOCK_RULES
- ZPE-COMPETITION-001.COMPETITION_STANDINGS_RANKING_TIE_BOUNDARY
- ZPE-COMPETITION-001.COMPETITION_SURFACE_FAMILY_BOUNDARY
- ZPE-COMPETITION-001.COMPETITION_SETUP_BOUNDARY
- ZPE-COMPETITION-001.HALL_OF_FAME_RESULT_BOUNDARY
- ZPE-COMPETITION-001.COMPETITION_AUDIT_HISTORY_FUTURE_SOURCE_NEEDS
- ZPE-COMPETITION-001.COMPETITION_AUTHORIZATION_PERMISSION_HANDOFF
- ZPE-COMP-002.DERIVED_METRIC_CALCULATION_SEMANTICS
- ZPE-COMP-002.ROUNDING_NULL_AND_EXCEPTION_BOUNDARIES
- ZPE-BUILD-066.LEADERBOARD_ACTIVE_COMPETITION_STANDINGS_MVP_SCOPE
- ZPE-BUILD-066.DEFERRED_FROM_AUGUST_MVP
- ZPE-BUILD-066.REQUIRED_SOURCE_GAPS_BEFORE_IMPLEMENTATION_EXECUTION
- ZPE-BUILD-073.CURRENT_REP_SELF_ENTRY_WRITE_REQUIREMENTS
- ZPE-BUILD-073.DOWNSTREAM_NON_CONSUMPTION_REQUIREMENTS
- ZPE-BUILD-084.B084_NO_HISTORY_DELETE_ELIGIBILITY_AND_AUTHORITY
- ZPE-BUILD-084.B084_DELETE_ATOMICITY_AND_CONCURRENCY
- ZPE-BUILD-085.B085_ENTERED_DAY_AND_ZERO_BOUNDARY
- ZPE-BUILD-085.B085_AUTOSAVE_COMPLETION_AND_FAILURE_BOUNDARY
- ZPE-BUILD-085.B085_PENDING_EDIT_RECOVERY_BOUNDARY
- ZPE-BUILD-086.B086_AGENCY_ADMIN_ABSENT_DAY_CREATE_BOUNDARY
- ZPE-BUILD-086.B086_AMENDMENT_TRACE_AND_CONFLICT_BOUNDARY
- ZPE-ACTIVITY-006.CATALOG_BOUNDARY_RULES
- ZPE-ACTIVITY-006.METRIC_ALLOWED_AND_EXCLUDED_USAGE_RULES
- ZPE-AUTH-004.COMPETITION_PERMISSION_MAPPING
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG
- ZPE-GOALS-001.GOAL_CONSUMPTION_RULES
- ZPE-GOALS-001.UNRESOLVED_VS_ZERO_GOAL_RULES
CONFLICTS_WITH: The listed owners leave exact competition scoring, custom-count entry, setup execution, finalization and result consumption future-source-required or excluded from earlier implementation targets. This ACTIVE amendment closes only the enumerated source gaps through the unchanged approved exceptions below, including entrant retention and positive-goal bonus safeguards. It does not implement those exceptions in the app.
OVERRIDE_TYPE: EXTEND; adopted scoped exceptions only, with no whole-document supersession. Controlling effect begins with the approved activation merge and does not itself authorize runtime execution.
MIGRATION_REQUIRED: No production migration, stored assignment rewrite, Activity backfill or historical reclassification is authorized. Future implementation must preserve existing records, receipts, history and original consumer provenance.
VALIDATION_REQUIRED: Strict source grammar, discovery/routing consistency, ownership/conflict and vocabulary review, exact numerical fixtures, raw base/head governance comparison and independent exact-head review. Later runtime checks use isolated synthetic data.
ACCEPTANCE_CRITERIA: The ACCEPTANCE_CHECK section.
INTEGRATION_TARGET: Competition-001 for the chosen contest behavior; COMP-002 for only this exact scorer; Activity/B073/B085/B086 for bounded contest facts and acceptance; AUTH-004 for existing competition permission conditions. B087 and unlisted domain rules remain unchanged.
EXPIRATION_CONDITION: The enumerated exceptions control within this ACTIVE amendment after its approved activation merge until explicitly integrated or superseded; material source drift requires renewed containment and review.

NON_OWNERSHIP_NOTE: TIME-001 continues to own operating dates, periods and Chicago/DST interpretation. GOALS-001 continues to own official targets, resolution, operational Pyramid hits and eligible-day rules. Identity, lifecycle, correction, audit and truth owners remain controlling outside the exact bounded consumer.

---

SECTION_ID: B088_CONFIRMED_PRODUCT_DECISIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VERIFIED_FIRST_VERSION_DIRECTION

DECISION_RECORD: The verified parent preserved the owner's competition-engine discussion, the 2026-10-29 consolidated-default reply and the later two-edge-case reply Sentinel_33502b5334cc8191be36e488170bdc96. Exact ties, one competition at a time, retention for an already enrolled Rep after inactivation and no automatic zero-goal bonus were expressly confirmed. The accepted directions below are adopted as the bounded source contract under the recorded owner decision; they do not supply runtime execution or release permission.

CONFIRMED_DIRECTION:
- Highest total points determines placement; there is no working-hours normalization.
- A competition combines multiple configured metrics; each uses unit points or daily goal-progress points where an applicable goal exists.
- Goal-progress points continue proportionally above goal without a cap.
- Equal exact total points remain tied, using competition ranks 1, 1, 3.
- Rules, applicable resolved official goals and the enrolled participant list are preserved when the contest is activated.
- An enrolled Rep who becomes inactive, archived or deactivated after that competition has begun retains earned contributions and final-placement eligibility for that competition; current access restrictions still apply. Future-starting competitions exclude that Rep while ineligible, including already activated Upcoming contests without deleting their original roster history.
- A zero goal never earns an automatic competition Pyramid achievement. Enabling the four-goal bonus requires positive resolved targets for all four goals, for every enrolled Rep and applicable contest-date month, before activation.
- Admins choose the point values during setup; this document invents no common reward budget.
- The daily four-goal bonus is one lookup amount: 0, 150, 200, 250 or 300 points for zero through four distinct qualifying goals.
- Sold Policies can qualify for the daily bonus while direct policy points are disabled.
- Custom count metrics have an explicit name, definition and point configuration; reporting is honor-based.
- Manual bonuses are excluded. Competition templates remain future work.
- Custom periods close to scoring corrections at noon Central on the calendar day following their end; a weekly Monday-Sunday contest locks Monday at noon Central.

WORKBOOK_REFERENCE: The supplied read-only inspection of Competition Engine Admin (12).xlsx identifies reference unit rates of 0.25 Calls, 0.25 Talk Minutes, 8 Quotes, 25 Allstate Items and 5 Non-Allstate Items. These are review context, not immutable defaults, proof of formula parity or authority to copy identities, formulas or scripts.
WORKBOOK_BOUNDARY: Ordinary workbook metric scoring uses quantity, points, multiplier and factor. Its special Calls RAW behavior and GOAL extra-call threshold are not this amendment's daily goal-progress mode. No unseen multiplier/factor value, inconsistent Pyramid formula, inactive roster entry or workbook script is adopted.

---

SECTION_ID: B088_CUSTOM_COMPETITION_DEFINITION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BOUNDED_SETUP_DEFINITION

SETUP_RULE: Competition Setup is a distinct competition surface, not an additional Agency Setup responsibility. A verified same-agency Admin can configure a draft without personal Rep participation.
SETUP_RULE: A reviewable draft includes a name, inclusive agency-date window, eligible participant selection, enabled scoring metrics, each metric's scoring mode and rate, explicit multiplier/factor values if used, daily bonus setting and selected board columns.
SETUP_RULE: The permitted built-in direct-scoring inputs are CALLS, TALK_TIME_MINUTES, POLICY_QUOTES, SOLD_POLICIES, SOLD_ALLSTATE_ITEMS, SOLD_NON_ALLSTATE_ITEMS, TOTAL_HOUSEHOLDS_SOLD, BUNDLED_HOUSEHOLDS and FINANCIAL_SERVICES_REFERRALS, retaining their current owning definitions. The separate four-goal bonus is not another raw metric or duplicate direct scoring lane. Premium metrics, including SOLD_ALLSTATE_PREMIUM and SOLD_NON_ALLSTATE_PREMIUM, and other unlisted standard or derived metrics remain excluded pending separate explicit source and owner approval.
SETUP_RULE: Standard metric identities and meanings come from ACTIVITY-006. A contest-local count definition adds a stable contest/field identity, human name, concise business definition, quantity unit of count and unit-point configuration; it does not become a new global official goal or standard Activity metric.
SETUP_RULE: Metric activation controls scoring. Board visibility controls presentation only. Hiding a metric column must not remove its accepted quantities or contribution; the scoring rules and exact breakdown remain accessible.
SETUP_RULE: The setup review must show effective point rates and distinguish points per unit from points at 100 percent of a daily goal. It must not label the new mode merely GOAL or copy the old Calls threshold meaning.
SETUP_RULE: A neutral unused multiplier or factor is explicitly represented as 1 in the reviewed definition. Missing configuration is not silently replaced with an inferred workbook value.
SETUP_RULE: Draft save, reload and correction are version-aware and audited. Activation validates the complete definition, participants, required goals and input availability before any official active state or standings is published.
SETUP_RULE: Activation preserves the reviewed definition and its identity/version. Later edits to position defaults, individual goals, metric labels or point settings do not silently mutate that activated definition.
SETUP_RULE: This first target does not include an in-place active-rule editor, pause/resume, reopen/refinalize, manual bonus, prize, payout, template builder, generic formula editor or arbitrary scripted scoring.

RULE_TYPE: INVARIANT
RULE_ID: B088_SCORING_CONFIGURATION_IS_INSPECTABLE
APPLIES_TO:
- B088_CUSTOM_COMPETITION_DEFINITION
STATEMENT: Each contribution must be explainable from an enabled metric, its reviewed definition, accepted quantity, selected mode, applicable frozen target and explicit rate factors.
RATIONALE: Multi-metric scoring must not hide a penalty, threshold, extra bonus or silent source substitution.
ENFORCEMENT: Reject unsupported or incomplete configuration before activation and preserve its saved draft for correction.

---

SECTION_ID: B088_EXACT_POINTS_AND_RANKING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_SELECTED_COMPETITION_FORMULAS
- EXACT_TIES_AND_READABLE_POINTS

FORMULA_TERMS: For a metric, Rep and contest date, q is the accepted effective quantity; u is configured points per unit; g is the positive frozen applicable daily goal; p is configured points at 100 percent of that daily goal; m and f are explicit multiplier and factor. These quantities retain their defined units.
UNIT_POINTS_FORMULA: Daily metric points = q * u * m * f.
DAILY_GOAL_PROGRESS_FORMULA: Daily metric points = (q / g) * p * m * f, with g strictly positive.
TOTAL_POINTS_FORMULA: Sum the daily contributions of all enabled direct-scoring metrics over the inclusive contest window, then add each qualifying date's single four-goal bonus amount.
FORMULA_RULE: A metric contributes through exactly one selected direct-scoring mode. Its quantity must not be counted again through an implicit legacy Calls rule or an additional default metric mode.
FORMULA_RULE: Daily goal-progress is uncapped. At q/g = 3/2 the direct contribution is exactly 3/2 of that metric's configured at-goal points, before any explicit factors.
FORMULA_RULE: There is no division by elapsed workdays, scheduled days, eight hours, partial-day hours, OOO capacity, agency actuals, monthly SAI targets or a private planner value.
FORMULA_RULE: Accepted worked quantities remain direct scoring inputs even when their operating date is a weekend, holiday or later marked OOO, subject to contest membership/window and accepted-before-lock rules. The separate bonus eligibility contract remains unchanged.
FORMULA_RULE: Successful complete authoritative absence for an applicable quantity contributes zero. Failed, incomplete, unauthorized, invalid or stale required reads do not prove absence and must not become zero or a deceptively complete total.
FORMULA_RULE: Points and factors are explicit finite nonnegative decimal values. This first target adds no negative penalty or undisclosed deduction. Native metric quantity validation remains with the metric owner; custom counts are nonnegative integers.
FORMULA_RULE: Decimal configuration values and valid quantities have exact mathematical meaning. Goal division and aggregation preserve exact rational values; binary floating-point tolerance, per-cell rounding or an arbitrary equality epsilon must not decide placement.

RANK_RULE: Order participants by their exact unrounded total points, descending. Equal mathematical totals share a rank. The rank of a score is one plus the number of participants with a strictly greater score; 10, 10, 9 therefore ranks 1, 1, 3.
RANK_RULE: Policies, Pyramid count, Quotes, name, record order, storage order and request timestamps are not secondary winner or rank criteria. Stable display ordering within a tied group must not imply a winner inside that group.
RANK_RULE: A repeated decimal is not rounded into a tie. Equivalent fractions such as 1/3 and 2/6 are equal; a nearby unequal fraction remains a different score.
DISPLAY_RULE: Show an exact finite decimal where that representation is finite and readable. A compact approximation must be explicitly marked as approximate and have keyboard-accessible exact calculation detail.
DISPLAY_RULE: If distinct ranked scores would otherwise share the same compact display, the rows must expose distinguishing precision or their exact fractional form inline. Hidden precision must not make apparently equal displayed values appear arbitrarily ordered.
DISPLAY_RULE: Leaderboard, score breakdown and finalized Results use the same mathematical value and tie rule. Display formatting never overwrites scoring truth or becomes a new tie threshold.

RULE_TYPE: INVARIANT
RULE_ID: B088_EXACT_POINTS_CONTROL_EXACT_TIES
APPLIES_TO:
- B088_EXACT_POINTS_AND_RANKING
STATEMENT: A tie exists only when exact total points are mathematically equal, and the presentation must make unequal near-scores distinguishable without an invisible tie-breaker.
RATIONALE: The owner accepted true ties, not ties created or broken by display rounding.
ENFORCEMENT: Validate exact equality, near-inequality and consistent displayed ranking with independent numeric fixtures before runtime acceptance.

---

SECTION_ID: B088_FROZEN_OFFICIAL_GOAL_CONSUMPTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_PROGRESS_INPUTS
- COMPETITION_TARGET_SNAPSHOT

GOAL_RULE: Performance position is distinct from ADMIN/REP access role. The relevant goal is the Rep's resolved official daily goal, including the applicable individual override over position defaults and its effective-month context.
GOAL_RULE: Currently supported daily goal-progress metrics are Calls, Talk Minutes, Policy Quotes and Sold Policies. SAI has a separate monthly goal; Non-Allstate Items and contest-local counts have no applicable official daily goal in this target.
GOAL_RULE: Otherwise explicitly permitted scoring metrics without a supported applicable daily goal may use unit points only. This does not admit premiums or other unlisted inputs. This contract does not create custom official goals or divide a monthly goal into daily targets.
GOAL_RULE: Activation captures the resolved daily targets and their provenance/version for each enrolled Rep and applicable contest-date month. A cross-month contest preserves the applicable already-resolved context for each month rather than assuming the first month's target throughout.
GOAL_RULE: Resolve required targets with the current owning resolver and preserve configured zero, unresolved, failed-read and positive-target distinctions. Do not fall through from a configured zero to a convenient position target.
GOAL_RULE: A direct goal-progress metric requires a positive target for every applicable participant/date context. Missing, zero, invalid or unavailable required targets prevent that scoring definition from being activated; the Admin may correct the draft, select unit mode or change the proposed participant selection through existing authorized setup paths.
GOAL_RULE: Existing official-goal edits remain effective under their own month/history rules. They do not rewrite an activated contest's captured targets. Competition shows enough target context to explain any difference from subsequently changed Home/Stats goals.
GOAL_RULE: A partial day retains the full captured daily target. No hours-based target scaling, overtime credit, extra-call threshold or progress cap is introduced.
GOAL_RULE: Snapshot consistency includes position assignment, applicable default, individual override and resolver outcome. A mixed or partially failed read must not produce a valid activation snapshot.

---

SECTION_ID: B088_FOUR_GOAL_COMPETITION_BONUS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SINGLE_DAILY_COMPETITION_BONUS
- EXISTING_PYRAMID_BOUNDARY_PRESERVATION

BONUS_RULE: On an eligible Pyramid date, k is the number of distinct qualifying daily goal metrics among Calls, Talk Minutes, Policy Quotes and Sold Policies. Multiple saved revisions of one metric do not create extra goals or extra bonus awards.
BONUS_LOOKUP: k=0 gives 0 points; k=1 gives 150; k=2 gives 200; k=3 gives 250; k=4 gives 300. Apply exactly one amount for that date, not the sum of the amounts for lower counts.
BONUS_RULE: A metric may qualify for k even when its direct points are disabled. In particular, disabling direct Sold Policies points does not remove the Sold Policies goal from this four-goal evaluation.
BONUS_RULE: Use the same applicable frozen resolved official goals as direct goal-progress scoring. Meeting a qualifying positive target means accepted actual quantity is greater than or equal to that target.
BONUS_RULE: GOALS-001 retains eligible Pyramid day semantics: ordinary weekdays by default, no default weekend/holiday/full-OOO eligibility, half days eligible with full targets, and applicable Rep start/role/lifecycle context. Added projection working dates do not automatically create bonus eligibility.
BONUS_RULE: Existing operational Pyramid hits, streaks, historical weekend weights, Home/Goals/Stats arithmetic and payout boundaries remain unchanged. The new four-goal bonus is a competition consumer, not a redefinition of a Pyramid hit or the earlier three-level cumulative scoring family.
BONUS_RULE: Do not copy the current runtime's Boolean OR-hit helper, its incomplete calendar check or a zero-threshold comparison as this points engine.
BONUS_ZERO_POLICY: A target must be strictly positive to qualify; zero actuals meeting a zero target never count as a hit. When the four-goal bonus is enabled, activation visibly identifies any missing, failed, zero or invalid target and requires all four resolved daily goals to be positive for every enrolled Rep and applicable contest-date month, even when that metric has no direct points. Preserve the draft for correction through existing authorized goal/setup paths; never silently substitute a target, exclude a participant or reduce the four-goal set.
BONUS_ZERO_POLICY: Later official-goal edits, including a new zero value, do not alter the activated contest's frozen targets. If a required frozen target is itself zero, invalid or unavailable, it never qualifies automatically; mark the affected bonus and complete official score not computable, preserve known accepted contributions and trace, and prevent official finalization until a separately authorized correction resolves the invalid input. This target adds no active-rule mutation, fallback goal or reopened result.
BONUS_RULE: When required bonus goal/eligibility inputs are unavailable or invalid for an applicable participant, preserve a not-computable configuration/result state rather than publishing a partial official score. A zero target never earns a hit even if other quantities or targets are valid.

---

SECTION_ID: B088_CONTEST_COUNT_ACTIVITY_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CONTEST_LOCAL_COUNT_FACTS
- ACTIVITY_SAVE_RECOVERY_AND_HISTORY_HANDOFF

COUNT_RULE: A custom count is a reported daily operational quantity scoped to a stable competition and field identity, affected Rep, agency and effective date. Its display name is not its identity.
COUNT_RULE: Preserve the definition/version that gives the quantity meaning. Reusing a name in another contest must not merge facts, reinterpret history or give a pending draft a new meaning.
COUNT_RULE: Reps enter nonnegative integer counts, not awarded points or manual bonuses. The authoritative server applies the activated scoring definition. Honor-based reporting creates no proof-upload, surveillance or automatic accusation workflow.
COUNT_RULE: The first-version Activity presentation adds the applicable contest fields for the selected Rep/date while the contest is current. Historical definitions and values remain available in Day Detail after columns are hidden or the contest ends.
COUNT_RULE: Field selection follows the row's agency, Rep, effective date and contest definition, not merely whichever competition is active today. Rows outside a field's window are inapplicable, not fabricated zero entries.
COUNT_RULE: A genuine custom-only day must be saveable without inventing a standard metric, fake call or explanatory note. Its existence must not falsely label standard Activity metrics as entered.
COUNT_RULE: Ordinary fixed-metric saves, column visibility changes, availability edits, field display changes and contest completion must not delete or zero accepted custom quantities.
COUNT_RULE: Custom quantities participate in authoritative own/Admin read, write, conflict, receipt and history boundaries. An unknown field, obsolete definition, wrong contest, foreign agency or mismatched effective date is rejected rather than dropped silently.
COUNT_RULE: Preserve current own-Rep recent editing and separately authorized Admin historical editing. Current identity, agency, target lifecycle, mapping, deletion and date checks remain in force; competition enrollment is not a permission grant.
COUNT_RULE: Full-day OOO prevents new custom Activity mutations through the same authoritative availability boundary as standard Activity. Partial days remain editable; previously accepted quantities survive OOO. Restoring availability follows existing rights and does not alter frozen results.
COUNT_RULE: Custom drafts, confirmations and recovery retain actor, agency, target Rep, date, operation origin, competition and field-definition context. Switching account, Rep, month or contest cannot carry a draft into another fact or reinterpret its definition.
COUNT_RULE: Known failures retain drafts and saved truth. Unknown outcomes use authoritative readback/original receipt replay before retry; repeating an accepted command must not add quantities or points twice.
COUNT_RULE: Expected-version/absence checks preserve concurrent saves. New edits made during a request remain pending after an older acknowledgement; only accepted values receive Saved status.
COUNT_RULE: A multi-field save or date batch exposes its actual atomicity. Never report a partially accepted set as wholly Saved or blindly repeat successful elements after a partial/unknown outcome.
COUNT_RULE: Confirmed complete absence of an applicable custom quantity scores zero under this selected competition rule. Read failure, inaccessible history, a stale definition or partial response is not absence.
COUNT_RULE: Custom-only operational history participates in existing history/deletion safeguards. Ending a contest cannot make a Rep appear to have no operational history merely because ordinary metrics are empty.
COUNT_RULE: This source defines semantic durability and acceptance, not collection paths, physical schema, API code or a second generic metric platform. No historical custom entries are invented or backfilled.

---

SECTION_ID: B088_PARTICIPANT_AND_AUTHORITY_HANDOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FROZEN_ENROLLMENT
- EXISTING_ROLE_AND_AGENCY_BOUNDARIES

PARTICIPANT_RULE: At activation, enroll a reviewed set of active operational non-test Reps in the actor's agency. Default selection is all currently eligible Reps; an Admin may explicitly narrow the set. Admin status alone does not create participant eligibility.
PARTICIPANT_RULE: Preserve that enrolled identity list and its activation provenance. New Reps do not silently join an already activated contest, and later role/default edits do not replace an entrant's captured goal context.
PARTICIPANT_RULE: Current account, identity, lifecycle and authorization checks still determine who may sign in, read or enter data. Frozen enrollment does not restore access for an inactive, archived, deactivated, test or otherwise unauthorized entity.
PARTICIPANT_RULE: If an enrolled Rep becomes inactive, archived or deactivated after that competition has begun, retain that identity, earned direct points, earned daily bonuses, accepted quantities, score inputs, trace and final-placement eligibility for that competition. A live refresh or finalization must not retroactively recompute earlier eligible dates as ineligible merely because current access is disabled. This creates no forfeiture, replacement entrant or prize/award policy.
PARTICIPANT_RULE: Future competition activation rechecks current operational eligibility and excludes inactive, archived, deactivated, test or otherwise ineligible Reps; a saved draft selection is not an exception. If a previously activated Upcoming competition has not begun when the Rep becomes ineligible, record that Rep's exclusion from its participation and placement, while preserving the original activated roster, targets and lifecycle trace for reconstruction. This explicit future-eligibility exception to roster stability does not cancel the contest, delete history or remove the Rep's retained placement in a competition that has already begun.
PARTICIPANT_RULE: Whether a contest has begun uses its inclusive start date and authoritative America/Chicago time, not browser state or the date a roster was saved. No automatic future enrollment, readmission, replacement entrant or new roster-editing workflow is created.
PARTICIPANT_RULE: Retaining earned placement does not grant new access, authorize new post-inactivation Activity or create bonus eligibility for otherwise ineligible dates. Existing own/Admin entity and effective-date checks still apply. Finalized historical results are not rewritten by later lifecycle changes.

AUTHORITY_RULE: This scoped amendment defines the existing VIEW_LEADERBOARD and VIEW_COMPETITION_STANDINGS concepts for read-only same-agency competition results, and VIEW_HALL_OF_FAME only for the bounded finalized Results detail. The exact role/scoped mapping must preserve AUTH-004 dependencies and current supported ADMIN/REP contexts.
AUTHORITY_RULE: Use existing VIEW_COMPETITION_SETUP and MANAGE_COMPETITION_SETUP for same-agency Admin configuration, and existing VIEW_COMPETITION_AUDIT and MANAGE_COMPETITION_FINALIZATION for the minimum Admin audit/finalization boundary. This amendment adds no permission name, direct user grant, custom role, Manager workspace or Viewer implementation.
AUTHORITY_RULE: Admin management must not require personal Rep participation. Rep standings/Results visibility exposes only approved participant identities, scoring quantities/targets and competition context, not full Activity rows, Household Detail, private planning, setup records or another Rep's history.
AUTHORITY_RULE: Server verification binds current actor, agency, contest, affected entities and requested action. A client-selected contest/Rep, a route, a participant list or a display capability does not supply authority.
AUTHORITY_RULE: Preserve current standard Admin compatibility, agency isolation, invalid-assignment denial, last-effective-Admin protection and actor-versus-affected-Rep attribution. This amendment authorizes no live assignment, IAM, credential or security-rule change.

ROLE_MAPPING: Only under a separately authorized bounded runtime invocation, supported currently valid ADMIN and REP roles receive VIEW_LEADERBOARD, VIEW_COMPETITION_STANDINGS and the bounded VIEW_HALL_OF_FAME finalized-Results consumer at AGENCY_AGGREGATE scope. This explicit competition projection contains enrolled display identities, exact points/ranks and selected scoring-metric period totals; it does not reinterpret that scope as general named-Rep Activity access.
ADMIN_MAPPING: Only currently valid same-agency ADMIN receives VIEW_COMPETITION_SETUP, MANAGE_COMPETITION_SETUP, VIEW_COMPETITION_AUDIT and MANAGE_COMPETITION_FINALIZATION at SYSTEM scope for that actor's agency only. Retain catalog prerequisites VIEW_ADMIN_TOOLS and VIEW_AUDIT_LOG and their dependency closure only for the bounded competition setup/audit consumer; no generic audit workspace or cross-agency administration is added. Existing compatible Admin assignment versions resolve the same ordinary feature capability; no assignment migration or version tier is introduced.
DETAIL_MAPPING: Every admitted reader can inspect the common scoring rules and exact total used for ranking. Per-date quantities, preserved personal goal exceptions and detailed contribution history are available only for the actor's authorized own Rep, or to an Admin through existing verified selected-Rep Activity authority. Other Rep viewers receive only the explicitly shared period-level standings projection, not daily Activity reconstruction by way of a points drawer.
COUNT_WRITE_MAPPING: Own contest-count entry requires existing VIEW_OWN_ACTIVITY and EDIT_OWN_RECENT_ACTIVITY at OWN_REP scope with the mapped eligible Rep/date window. Admin selected-Rep count create/amend requires existing VIEW_REP_ACTIVITY and AMEND_ACTIVITY at ALL_REPS scope within the actor's agency, the current target checks and the distinct Admin command/audit lane. Competition visibility or configuration never substitutes for these write rights. Current OOO, invalid-assignment, entity, conflict and history fences remain in force.

---

SECTION_ID: B088_COMPETITION_LIFECYCLE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SINGLE_ACTIVE_COMPETITION
- AGENCY_DATE_WINDOWS

LIFECYCLE_TERMS: Draft is editable configuration without official standings. Upcoming is an activated future-window contest with preserved rules. Active is the contest whose current agency date is inside its activated scoring window. Awaiting finalization means the window ended and its defined correction cutoff has not yet been safely finalized. Finalized means an immutable official result was preserved.
LIFECYCLE_RULE: Interpret start/end dates inclusively in America/Chicago, including DST. Future calendar planning does not authorize future Activity quantities or move existing effective-date keys.
LIFECYCLE_RULE: For a custom contest, the correction cutoff is noon America/Chicago on the calendar day following the inclusive end date. A Monday-Sunday weekly contest uses the same Monday-noon boundary. Do not use a fixed UTC offset or assume an elapsed 24 hours across DST.
LIFECYCLE_RULE: At most one current Active competition exists per agency. Activation is race-safe and rejects overlapping activated scoring windows in this first target; calling a still-running competition a different state must not evade the rule.
LIFECYCLE_RULE: Draft preparation and future Upcoming contexts may coexist with the current contest. An ended prior period's correction grace may coexist with the next Active period when their Activity dates differ; this does not create two current scoring competitions for one date.
LIFECYCLE_RULE: Resolve state from authoritative agency time and the preserved definition, not browser clock or an untrusted client status. A delayed view must not extend the scoring window or correction cutoff.
LIFECYCLE_RULE: Activation is one verifiable boundary: validate configuration, current eligible entrants, applicable resolved goals, required existing input coverage and source versions, then preserve the complete activation context. Partial reads or concurrent changes must not leave a partially activated competition.
LIFECYCLE_RULE: Existing accepted dates inside the chosen window may be included only when their complete effective values are captured consistently at activation. This must not claim a reconstructed past cutoff from latest data or create historical Activity rows.
LIFECYCLE_RULE: This target has no silent auto-enrollment, active scoring-definition mutation, arbitrary early end, pause, resume, reopen, refinalize, recurring-template engine or concurrent-contest mode.

---

SECTION_ID: B088_ACCEPTANCE_ORDER_AND_FINALIZATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITATIVE_COMPETITION_INPUT_CONSUMPTION
- IMMUTABLE_CUTOFF_RESULT

FEED_RULE: Standard and contest-local scoring quantities come only from currently effective accepted authoritative facts for enrolled Reps and in-window agency dates. Drafts, debounce state, local previews, synthetic standings, private planner values and agency-report/override totals are not scoring facts.
FEED_RULE: B073's non-consumption boundary is extended in source only for this bounded competition consumer; operational consumption still requires the separately authorized and verified runtime implementation. Do not broadly enable every downstream consumer, rewrite historical flags or treat a personal Activity accumulator/Admin detail API as the Rep shared standings source.
FEED_RULE: Preserve complete relevant input versions or an equivalent authoritative snapshot boundary from consistent activation through lock. Ordinary summary-only audit text and a latest-row read are insufficient to reconstruct every correction.
FEED_RULE: The cutoff boundary covers every mutable score-affecting input, including applicable Pyramid-day availability and agency holiday classifications, the competition-specific retained-entrant policy context, and standard/custom quantities. Preserve coherent authoritative accepted-before-lock versions or equivalent snapshots for those inputs; later OOO, holiday or lifecycle changes must not silently rewrite a finalized bonus or placement. Rules and applicable goal baselines are already preserved at activation. This requirement adds no calendar weight or eligibility exception.
FEED_RULE: Acceptance before the cutoff is determined by authoritative ordering shared by the fact write and the finalization boundary. Client time, request arrival/start time, an existing pre-transaction updatedAt value or delayed worker time cannot prove that a mutation committed before lock.
FEED_RULE: A pre-cutoff accepted correction replaces the effective contribution exactly once while retaining prior trace. An operation accepted after cutoff may correct operational Activity under its existing authority but cannot change the frozen competition result.
FEED_RULE: A request started before noon but accepted after the lock boundary must not enter the result merely because its request timestamp is earlier. A genuine original accepted receipt replay changes no contribution or acceptance order.
FEED_RULE: Delayed finalization must produce the same result as finalization at the authoritative cutoff. Never filter only latest rows by updatedAt: that can omit a legitimate older value after a later edit.
FINALIZATION_RULE: Preserve contest definition/version, enrolled identities, applicable goal/eligibility context, accepted input versions and acceptance ordering, exact contributions, tie groups/ranks, cutoff, finalization actor/service context and finalization time.
FINALIZATION_RULE: Finalization is idempotent and concurrency-safe. Repeated attempts read or confirm the same preserved result; they do not add points, create duplicate winners or silently choose a new rule version.
FINALIZATION_RULE: Incomplete reads, missing required versions, invalid goals, inconsistent activation state or failed persistence prevent publication of an official result. Show unavailable/pending resolution and retain enough trace for a safe retry.
FINALIZATION_RULE: Later Activity, goal, position, lifecycle, display or configuration changes do not automatically rewrite finalized Results. This target includes no reopen/refinalize action.
FINALIZATION_RULE: Required trusted cutoff handling is part of the future bounded competition engine. This amendment chooses no generic scheduler, recurring agent, cloud resource, credential, IAM permission or external automation mechanism.

RULE_TYPE: INVARIANT
RULE_ID: B088_LOCK_IS_NOT_A_LATEST_ROW_QUERY
APPLIES_TO:
- B088_ACCEPTANCE_ORDER_AND_FINALIZATION
STATEMENT: An official finalized result must be reconstructable from complete authoritative accepted-before-lock inputs and the preserved contest definition, regardless of when finalization is executed.
RATIONALE: Activity remains correctable after a competition closes, while recognition must remain stable.
ENFORCEMENT: Reject any proposed runtime design that relies only on request timestamps, latest rows or a delayed snapshot contaminated by post-lock writes.

---

SECTION_ID: B088_SETUP_LEADERBOARD_AND_RESULTS_SURFACES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DESKTOP_FIRST_MINIMAL_COMPETITION_SURFACES

SURFACE_RULE: Setup uses concise labels and a scoring review organized by date, participants and metric rules. Explain through placement and units first; retain necessary validation, goal provenance, conflict and saved-state distinctions.
SURFACE_RULE: The live Leaderboard shows the current contest name/window, total points, ranks/ties, selected metric columns, current Rep context and concise freshness. It consumes the same authoritative scorer as its breakdown, not a second browser formula or static seed.
SURFACE_RULE: Upcoming, no active competition, no eligible entrants, no accepted quantities yet, unavailable input, stale output, not-computable score and unauthorized visibility are distinct states. A valid zero score must not be confused with failed input or a fabricated participant.
SURFACE_RULE: Finalized Results is a small separate read-only detail in the finalized-result/Hall-of-Fame responsibility family, linked from competition context. It shows final scores/ties, period, rule summary, target context and finalization time. It does not place historical ranking rows inside the live Leaderboard contract.
SURFACE_RULE: The Results exception is limited to one selected finalized competition detail and minimum reconstruction; rich archive browsing, search/filtering, awards cards, prizes, public sharing, reports, exports and compensation remain excluded.
SURFACE_RULE: The authorized own-Rep or existing selected-Admin point breakdown exposes daily metric quantities, mode/rate, applicable preserved goal, factors, exact contribution and the single daily bonus. Other Rep readers see the shared period-level projection and common rules only. Every permitted breakdown is reachable by keyboard and remains understandable with a hidden board column.
SURFACE_RULE: Current and historical custom Activity fields keep explicit contest/date context. Focus, keyboard traversal, full OOO locking, partial-day editing and unsaved context-switch guards remain usable on populated desktop layouts.
SURFACE_RULE: This target does not add a Home podium. A future shallow Home consumer must use the same authorized standings result and its own adopted Home boundary; it must not be inferred from this amendment.

---

SECTION_ID: B088_AUDIT_AND_RECONSTRUCTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MINIMUM_COMPETITION_TRACE

AUDIT_RULE: Preserve actor attribution, affected agency/contest/Rep/date, definition and expected/current versions, accepted change or rejected/unknown outcome, authoritative acceptance ordering and the bounded action's result.
AUDIT_RULE: Setup/activation, custom count changes, effective scoring-input corrections, eligibility changes, finalization and failed/unknown attempts must be explainable without replacing existing Activity audit or identity authority.
AUDIT_RULE: Keep the activated names/definitions, goal provenance and enrolled identity context needed to interpret historical points. Current display-name or lifecycle changes must not erase that meaning or grant renewed access.
AUDIT_RULE: Minimum Admin reconstruction is necessary; a general competition audit dashboard, data export, report, compensation ledger or broad history browser is not part of this target.
AUDIT_RULE: Review evidence is not proof of owner approval. Retain raw governance warnings, failed attempts and limitations separately from source decisions and successful checks.

---

SECTION_ID: B088_OPEN_PRODUCT_DECISIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RESOLVED_PRODUCT_POLICY_AND_ADOPTION_BOUNDARY

RESOLVED_POLICY: An enrolled Rep who becomes inactive/archived/deactivated after a competition has begun retains earned points, daily bonuses and final-placement eligibility in that competition while current access restrictions apply. Future activation excludes currently ineligible Reps; a future-starting Upcoming contest also excludes them from participation/placement while preserving its original roster history. The participant and finalization sections preserve those distinct boundaries.
RESOLVED_POLICY: Zero daily targets never qualify automatically for the competition four-goal bonus. Activation with that bonus requires all four applicable positive frozen goals; invalid frozen inputs protect the complete official score and finalization rather than awarding a free hit or inventing a fallback.
POLICY_STATUS: Both material product decisions identified in the initial draft are resolved by the supplied owner reply. This stable section identifier is retained for review continuity; there is no remaining open product choice within the defined first-version scope.
POLICY_BOUNDARY: No disqualification, forfeiture, prize/reward, automatic readmission, replacement entrant, free zero-threshold achievement, fallback target or different maximum bonus is implied.
POLICY_GATE: These decisions are the adopted bounded source policies under the recorded owner approval. This mechanical activation and its normal merge complete source promotion for the unchanged scope; separate runtime, app publication and release authority are still required.
NOT_OPEN_DECISIONS: Exact arithmetic, truthful protected reads, durable count history, current permission checks, context fencing, idempotency and accepted-before-lock ordering are necessary correctness requirements, not new business-policy questions.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_ACTIVATION_ACCEPTANCE
- FUTURE_ISOLATED_WORKFLOW_PROOF

SOURCE_ACCEPTANCE_CRITERIA:
- This file declares ACTIVE with a truthful owner-adoption record; existing source routes and directly amended owning links identify the bounded active amendment. The reviewed activation still uses normal publication/merge and supplies no runtime or release approval.
- Exact adopted amendment scope and unlisted owners are preserved; no application, schema, security, deployment or production artifact changes accompany the source activation.
- Both resolved owner policies are explicit in their owning sections and acceptance fixtures, with no remaining product-decision placeholder or claim of implemented behavior.
- Strict grammar, source/discovery routing, ownership, language/vocabulary and independent material-claim review pass; raw base/head governance results and limitations remain intact.
- Numerical fixtures are independent calculations rather than assertions copied from a future implementation.

NUMERIC_FIXTURES:
- Unit mode: q=12, u=1/4, m=2, f=3/2 gives exactly 9 points, with each factor visible.
- Goal mode: with illustrative p=50 and neutral factors, q/g=100/100 and 250/250 each gives 50; q/g=50/100 gives 25; q/g=150/100 gives 75 without a cap. These fixture rates are not selected product defaults.
- Cross-date goal mode sums each date's point contribution using that date's applicable preserved target; it never divides monthly SAI by workdays or normalizes by partial hours.
- Distinct qualifying goal counts 0,1,2,3,4 give exactly 0,150,200,250,300 once per date. Disabled direct policy points do not remove a qualifying policy goal.
- 1/3 and 2/6 are exactly tied; 1/3 and 333333/1000000 are unequal. Near-equal rows remain distinguishable and use no floating tolerance.
- Exact totals 10,10,9 rank 1,1,3 without policy/quote/Pyramid/name tie-breakers. Display formatting changes no rank.

FUTURE_WORKFLOW_ACCEPTANCE_CRITERIA:
- A non-Rep Admin can save/reload/review/activate a valid same-agency contest; an Admin+Rep can participate only through an eligible enrolled Rep context. A Rep cannot manage setup or read protected raw Activity through standings.
- Current positive, missing, failed and intentional-zero goal fixtures stay distinct. Bonus-enabled activation rejects any nonpositive or invalid required target across every entrant/month, even with direct points disabled. Zero never qualifies as a hit; invalid frozen inputs cannot produce a complete official score or final result, and later official-goal changes do not replace preserved positive targets.
- A month-crossing contest preserves the correct resolved individual-over-position targets for each applicable month and ignores later same-month goal edits for its captured baseline.
- Custom-only quantities save without fake standard Activity, survive ordinary metric edits and ended/hidden columns, and remain historically understandable under the original definition.
- Custom count changes preserve own/Admin scope, full OOO rejection, partial-day editability, prior saved work and exact actor attribution; no future Activity is accepted.
- Repeat, cancel, navigation, interrupted batch, stale response, conflict, lost acknowledgement and original receipt replay retain the right contest/definition/Rep/date and never duplicate points.
- One-active activation races are serialized; overlapping scoring windows are rejected. Previous-period grace and the next nonoverlapping period coexist without mixing custom fields or dates.
- Chicago midnight, DST, week/month/year boundaries and noon cutoffs use the same agency calendar across Setup, Activity, scoring and Results.
- Before-lock accepted corrections replace the effective score once. A pre-noon request accepted after lock cannot affect the result. Delayed/repeated finalization produces the same preserved exact result.
- After-lock standard/custom Activity corrections preserve frozen Results while retaining their operational history. No reopened result is implied.
- Availability, agency holiday and retained-entrant policy inputs on either side of the cutoff are reconstructed from the correct preserved boundary; a later OOO/holiday edit cannot silently change a finalized daily bonus.
- An enrolled Rep marked inactive/archived/deactivated after a competition has begun retains earned direct points, earned bonuses and final-placement eligibility during live refresh and finalization. Access is denied under current entity rules; no new entry or bonus eligibility is implied. Future activation excludes the currently ineligible Rep, including a stale draft selection. An already activated but not-yet-begun Upcoming contest records the exclusion from participation/placement without erasing its original roster/target history. Chicago start-date boundary cases prove that retained current placement and future exclusion are distinct. Final historical results remain unchanged.
- No active contest, no entrants, successful empty data, failed/partial/stale input and absent finalized result render honest distinct states with no synthetic fallback.
- Populated desktop rendering proves visible point units, exact ties/near-scores, custom columns/details, saved states, keyboard access and concise error/freshness context. No new real users or production seeding are required.

REVIEW_GATE: Dry run, readback, source validation and independent exact-head review prepare the mechanical activation candidate. Publication and normal merge retain their current action-specific authorization. On that approved merge, this ACTIVE source and its scoped routing are adopted without another source-promotion step. The product policies remain unchanged and resolved.
IMPLEMENTATION_GATE: Only an adopted, routed ACTIVE version and a separate bounded human runtime instruction can authorize implementation. Future runtime validation must prove the complete isolated workflow, not just a leaderboard layout or seeded score table.
RELEASE_GATE: App publication, normal merge, live effective capability changes and deployment retain their required later decisions. No current source step authorizes actual user testing, production facts, IAM, secrets or assignment changes.

RULE_TYPE: INVARIANT
RULE_ID: B088_COMPLETE_WORKFLOW_REQUIRES_COMPLETE_AUTHORITY
APPLIES_TO:
- ACCEPTANCE_CHECK
STATEMENT: Competition Setup, custom Activity facts, exact live scoring and preserved Results form one bounded future workflow, and no partial UI, draft document or successful check may be presented as that workflow being implemented or approved.
RATIONALE: The first competition must have coherent inputs, rules, authority and final outcomes before pretesting claims are made.
ENFORCEMENT: Report source, policy, implementation and release state separately, preserve unresolved cases and stop the affected boundary until its actual requirement is met.
