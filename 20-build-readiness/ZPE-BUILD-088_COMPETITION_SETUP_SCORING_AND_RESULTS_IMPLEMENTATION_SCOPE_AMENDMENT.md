DOC_ID: ZPE-BUILD-088
DOC_TITLE: Competition Setup Scoring and Results Implementation Scope Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.3
CREATED_DATE: 2026-10-29
LAST_UPDATED: 2026-11-04
LAST_APPROVED: PENDING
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
- CONCURRENT_COMPETITIONS_RECURRING_SCHEDULING_OR_GENERIC_AUTOMATION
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

CHECKPOINT_WORK_TYPE: Local scoped revision for saved-draft deletion, removable template metrics, Show on board wording, host-specific tabs and a shared finalized Results index; no runtime or live change.
CHECKPOINT_PATH: 20-build-readiness/ZPE-BUILD-088_COMPETITION_SETUP_SCORING_AND_RESULTS_IMPLEMENTATION_SCOPE_AMENDMENT.md
CHECKPOINT_DOC_ID_FAMILY: ZPE-BUILD; B088 was assigned and its reviewed specification merged in PR #301 at 82d2944d0a235a1e062dd8d3473f17e8af56758c. Activation retains the existing DOC_ID and path.
CHECKPOINT_SCOPE: Extend only never-activated draft lifecycle and finalized-result discovery, and clarify existing metric and tab presentation. Existing scoring, active-edit restrictions, cancellation, enrolled identities, captured goals, cutoff and immutable Results remain controlling. Global navigation, prizes, winner-message tracking, rich result search/filtering, recurring schedules and concurrency remain excluded.
CHECKPOINT_ROUTING: B000, B002, the Competition domain index, repository/behavior/authority routes and Graph002 identify this ACTIVE scoped amendment and retain the separate runtime invocation gate.

APPROVAL_SCOPE: Owner-approved source adoption of the bounded competition specification, followed by mechanical ACTIVE promotion and routing/amendment closure under verified parent task 01a173bb-a619-7048-809d-a0826a5b50e1. Jesse Vrable accepted the PR #301 source-adoption request on 2026-10-29 in reply Sentinel_ab36bc2bbea88191a0d20d9892d70f5f; the reviewed specification merged at 82d2944d0a235a1e062dd8d3473f17e8af56758c. Runtime implementation and deployment remain separately excluded.
APPROVED_BY: Human repository owner Jesse Vrable through the verified parent task; this records the supplied scoped instruction, not authentication by this document, a tool flag or an agent-written reference.
APPROVED_DATE: 2026-10-29
REVISION_DIRECTION: Verified main c269091a506d6b012a808a60a48531878fad77fc contains adopted version 1.2 and its released workspace/templates implementation. The verified parent task 01a18ec5-184b-72ec-9d6a-c1e00e96e0c1 supplied owner request Sentinel_d2bce75bc2808191aafdf5a02620957e on 2026-11-04: delete drafts, remove metrics in template creation, call board visibility Show on board, keep Setup/Templates out of Leaderboard, and allow all users to view competition Results. This local version 1.3 candidate interprets all users as currently admitted supported same-agency ADMIN/REP readers of shared finalized standings, retaining existing private-detail restrictions. Preparation performs no actual record deletion, source adoption or live change.
PLANNING_USE_LIMIT: This branch prepares the bounded revision for normal source review/adoption only. Publication and merge require their current action-specific authority; source adoption does not approve runtime implementation, deployment, live grants or production changes.
CURRENT_TRUTH_LIMIT: Current main controls until this exact revision is normally owner-approved and merged. ACTIVE status on a local candidate does not adopt its changes; the reviewed source merge adopts this version without a separate mechanical activation step. Only the declared scope and enumerated AMENDS handoffs change; this source creates no implemented capability or live grant.
EXPIRATION_CONDITION: The scoped amendment controls after its normal approved activation merge until explicitly integrated, superseded, rejected or replaced for the affected scope. Material source or authority drift requires containment and review; later runtime and release permissions remain separate.

RULE_TYPE: INVARIANT
RULE_ID: B088_SOURCE_ADOPTION_HAS_NO_RUNTIME_EFFECT
APPLIES_TO:
- B088_SOURCE_AMENDMENT
STATEMENT: An owner-approved normal merge adopts the exact reviewed ACTIVE revision of this scoped amendment; local preparation does not adopt it and no second mechanical activation is required after that merge. Runtime implementation still requires a separate bounded human invocation.
RATIONALE: Adopted source authority defines the permitted target; source preparation and validation do not implement behavior or supply operational authority.
ENFORCEMENT: Preserve the adopted product rules, ACTIVE source status and scoped routing; require normal review/merge of the activation candidate and a separate bounded instruction before runtime work.

---
SECTION_ID: B088_PROPOSED_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- ADOPTED_SCOPED_SOURCE_HANDOFFS

WORK_TYPE: Scoped revision of the existing adopted CHANGE, with existing owning amendment links retained and the bounded build-target route updated.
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
CONFLICTS_WITH: Version 1.3 narrowly replaces the version 1.2 selected-finalized-detail-only/list exclusion with a simple same-agency finalized Results index and extends Draft lifecycle with confirmed deletion of never-activated configuration. It clarifies host-specific tabs and explicit template metric removal without broadening scoring, active-edit scope, private data access, cutoff, search/filtering or unlisted owners. A local proposal changes no runtime behavior or source adoption by itself.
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
- Activation preserves the original definition, applicable resolved official goals and enrolled participant list. Explicitly confirmed Active scoring revisions recalculate the whole inclusive period; earlier rule versions remain available for reconstruction.
- Deactivate cancels an ongoing activated contest and frees its slot without a winner, finalized Results or a standings snapshot. Normal completion still preserves Results.
- An enrolled Rep who becomes inactive, archived or deactivated after that competition has begun retains earned contributions and final-placement eligibility for that competition; current access restrictions still apply. Future-starting competitions exclude that Rep while ineligible, including already activated Upcoming contests without deleting their original roster history.
- A zero goal never earns an automatic competition Pyramid achievement. Enabling the four-goal bonus requires positive resolved targets for all four goals, for every enrolled Rep and applicable contest-date month, before activation.
- Admins choose the point values during setup; this document invents no common reward budget.
- The daily four-goal bonus is one lookup amount: 0, 150, 200, 250 or 300 points for zero through four distinct qualifying goals.
- Sold Policies can qualify for the daily bonus while direct policy points are disabled.
- Custom count metrics have an explicit name, definition and point configuration; reporting is honor-based.
- Manual bonuses remain excluded. Reusable scoring templates are included in this bounded revision; recurring template scheduling remains future work.
- Each template use starts with all currently active eligible same-agency Reps selected; the Admin may narrow the draft selection and activation rechecks existing eligibility. Templates do not preserve an old named roster.
- Admins may Delete a template. Existing drafts, Active competitions and finalized Results keep their independent settings and history; no active rule changes except through the existing authorized scoring editor. No Archive/Restore workflow is required in this version.
- Competition management uses within-page views; global navigation is not changed by this revision.
- Same-agency Admins may Delete a never-activated saved Draft after confirmation. This is distinct from Deactivate and cannot remove an activated contest, finalized Results, native/custom Activity or existing audit/identity history.
- Leaderboard hosts only team-facing Leaderboard and Results destinations; Setup retains its authorized management destinations. All currently admitted supported same-agency ADMIN/REP readers may discover and open every preserved finalized competition result without enrollment in that contest. Existing own/Admin detailed-breakdown restrictions remain unchanged.
- A fresh competition starts with the current America/Chicago Monday-Sunday dates. Existing saved or retained drafts preserve their dates.
- Leaderboard Current selects only the sole current Active contest. Last week presents complete finalized competitions whose end date falls in the previous agency Monday-Sunday, including multiple matches without merging their scores.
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
SETUP_RULE: Label the board-visibility control Show on board, independently of scoring enablement. Template creation/editing exposes Remove metric for standard and custom rows. Removing a standard metric from the editor disables its scoring and board visibility while retaining its exact inactive settings for an intentional re-add; it does not reset neighboring metrics, factors, rates, custom identities or the bonus. Removing a template-local custom row affects only that preset draft, never an independently copied competition or accepted quantities. Changes remain unsaved until confirmed Save; cancel/recovery retains the applicable saved and edited states. This does not permit removing fields from an activated competition.
SETUP_RULE: The setup review must show effective point rates and distinguish points per unit from points at 100 percent of a daily goal. It must not label the new mode merely GOAL or copy the old Calls threshold meaning.
SETUP_RULE: A neutral unused multiplier or factor is explicitly represented as 1 in the reviewed definition. Missing configuration is not silently replaced with an inferred workbook value.
SETUP_RULE: Draft save, reload and correction are version-aware and audited. Activation validates the complete definition, participants, required goals and input availability before any official active state or standings is published.
SETUP_RULE: Activation preserves the reviewed original definition and identity/version. External position/default/goal edits do not silently change it. A same-agency Admin may explicitly revise scoring only while the contest is Active, using the existing setup authority without personal Rep participation.
SETUP_RULE: This bounded editor permits scoring enablement, supported unit/daily-goal mode, points, multiplier, factor, selected board columns and the existing four-goal bonus setting. It does not change dates, entrants, custom field identities/names/business definitions, add/remove custom fields, or replace captured goals. Disabling an existing custom metric's scoring stops its contribution without deleting its quantities or meaning. These are first-version scope limits, not owner decisions against future extensions.
SETUP_RULE: Before a scoring revision is confirmed, show the affected enrolled participants, entire unchanged period, changed rules and the recalculated effect on totals/ranks when inputs are complete. Distinguish failure from zero, retain the draft, and require explicit confirmation that prior in-period Activity will be rescored. A partial or stale required preview must not become a complete saved outcome.
SETUP_RULE: Save an immutable scoring revision with original/current/expected versions, actor and authoritative acceptance provenance. Validate the complete definition, unchanged identities/window, preserved required goals and current authority atomically against concurrent setup/lifecycle/finalization changes. Known rejection retains the draft; unknown outcome reconciles the original command before retry. A stale competing edit conflicts instead of silently overwriting.
SETUP_RULE: The latest eligible accepted scoring revision applies uniformly to all accepted in-period quantities, including dates before that revision. Do not mix old points before the edit with new points afterward. Original activation, prior rules, original quantities and receipts remain reconstructable; saving a rule never creates or rewrites Activity facts.
SETUP_RULE: Existing captured goals remain the only goal context for a rule revision. Newly enabling goal-progress scoring or the bonus requires the applicable preserved targets to be positive and complete for every affected entrant/month; otherwise reject the whole revision clearly. Do not silently resolve later personal goals, invent a fallback or mutate the original target snapshot.
SETUP_RULE: This target still excludes scoring edits to Upcoming or ended/finalized contests, date/roster/field-meaning editors for activated contests, pause/resume, reopen/refinalize, manual bonus, prize, payout, generic formula editors and scripted scoring. Reusable configuration presets below do not add recurring scheduling. Deactivate is only the explicit cancellation described in the lifecycle section.
SETUP_RULE: Initialize a genuinely fresh draft's inclusive window to the Monday-Sunday containing authoritative current America/Chicago agency date. Do this once per intentional new draft, including template use; rerender, tab return, midnight/week rollover or reload of a saved/retained draft must not replace user choices. No Daily/Weekly type selector or automatic recurrence is introduced by this default.
TEMPLATE_RULE: A template is an agency-owned, versioned reusable scoring preset with its own identity, name and lifecycle; it is not a competition or a partially valid competition draft. Save and validate complete supported scoring settings without requiring a participant snapshot, concrete dates or captured official goals. Activation retains its stronger existing validation.
TEMPLATE_RULE: Copy supported standard metric identities, enablement, unit/daily-goal mode, exact points/multiplier/factor values, board visibility, the existing four-goal bonus setting, and custom metric names/definitions/settings. Preserve retained inactive values; a hidden control does not reset a nonneutral factor or stored rate. Unsupported metrics, premiums, manual bonuses and arbitrary formulas remain rejected.
TEMPLATE_RULE: Never copy Activity/custom quantities, baselines, receipts, existing competition identity, state, scores, ranks, Results, captured personal goal values or an original actor into a new contest. Goal mode is reusable configuration; normal activation resolves and preserves fresh applicable goals for the selected entrants and dates, retaining missing/nonpositive target rejection. A template is not proof those goals currently exist.
TEMPLATE_RULE: Use template opens a new ordinary unsaved competition form with copied scoring settings, fresh current-week dates and a separately editable competition name. It neither saves nor activates the competition implicitly. Custom definitions receive fresh contest-local IDs once per intentional new use; those IDs remain stable through rerenders, request recovery and retries. A second intentional use creates independent IDs and never joins old custom quantities by name.
TEMPLATE_RULE: Store a full independent configuration copy in the eventual competition. Any retained source-template identity/version/name-at-copy is optional informational provenance outside its score-affecting definition, never a required live reference. Existing drafts, Active contests and finalized Results cannot require reading the template to remain valid, score or reconstruct history. Editing or deleting a preset affects future availability only; no automatic synchronization or Apply everywhere action is added.
TEMPLATE_RULE: Admins can create/edit a preset directly or explicitly Save rules as template from confirmed saved competition configuration, including the effective accepted Active scoring revision or preserved finalized rules. Unconfirmed/uncertain scoring edits must resolve before being represented as accepted rules. Copying an Active or finalized rule set does not copy its dates, roster, goals, facts or result.
TEMPLATE_RULE: Template mutations use current identity/agency/authority, expected version, stable command identity and truthful original-request recovery. Known rejection retains the user's form; unknown outcome reconciles the original request before another mutation. A version changed or deleted before a requested complete fresh copy is obtained is visibly unavailable/conflicted, not a silently substituted preset. Mere selection or a partial/cached read is not a complete new copy. Once fully copied, the new draft retains its own settings regardless of later template changes. Template history/receipts remain separate from the competition input acceptance journal and do not rescore or finalize any contest.
TEMPLATE_RULE: Each new use defaults to all currently active, operational eligible same-agency Reps under the existing participant rules, with explicit narrowing in the draft and fresh eligibility validation at activation. Do not copy a saved named roster, enroll a test/ineligible identity or infer access from a template. Resolve and capture goals only through normal activation, never from old template values.
TEMPLATE_RULE: Same-agency Admin management includes a simple Delete action naming the selected template and confirming that existing competitions will not change. On confirmed version-aware acceptance, remove that reusable preset from normal storage/selection and reject new uses of the deleted identity. Preserve only the minimum deleted identity/version, actor, acceptance and original-command/fingerprint trace needed for correct conflict, audit and replay recovery; no retained template score/result snapshot or indefinitely retained deleted settings is required. Delete never reads, edits, invalidates or cascades into copied drafts, activated definitions, pending competition commands, custom quantities, goals, Activity or finalized Results. Repeating the original accepted command returns its original outcome and never resurrects the preset; replay of an earlier accepted create/update must reconcile the current Deleted state before presenting it as available. A stale update/delete conflicts; an unresolved outcome stays recoverable. Creating another preset with the same name uses a new identity. No Archive/Restore or bulk purge is added.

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
BONUS_ZERO_POLICY: Later official-goal edits, including a new zero value, do not alter the activated contest's frozen targets. If a required frozen target is itself zero, invalid or unavailable, it never qualifies automatically; mark the affected bonus and complete official score not computable, preserve known accepted contributions and trace, and prevent official finalization until a separately authorized correction resolves the invalid input. The bounded scoring editor cannot repair or replace a captured goal; it adds no fallback target or reopened result.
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
COUNT_RULE: A scoring-rule revision is distinct from stable field identity and the historical definition that gives a quantity meaning. A rates-only revision must not invalidate existing count rows, hide their history or make an original accepted receipt unreadable merely because its scoring version is older. Current writes still validate their explicit field/context version; unknown, incompatible or genuinely obsolete field meanings reject rather than disappear.
COUNT_RULE: Deactivation removes the cancelled contest's live entry fields and stops new contest quantities. Existing native Activity and accepted custom facts remain intact. Historical custom values/definitions stay readable and correctable only under the existing own/Admin date, entity and history authority for those facts; this does not reactivate scoring, allow a new cancelled-contest day/field, or create Results.
COUNT_RULE: A custom request accepted before cancellation retains its original accepted outcome on replay. If acceptance is absent or uncertain, preserve recovery until authoritative receipt/readback establishes rejection or acceptance; never clear a pending draft merely because fields disappeared. Changes accepted after cancellation cannot create new live contest quantities. A replacement competition never inherits cancelled custom counts through matching names or dates.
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

AUTHORITY_RULE: This scoped amendment defines the existing VIEW_LEADERBOARD and VIEW_COMPETITION_STANDINGS concepts for read-only same-agency competition results, and VIEW_HALL_OF_FAME for the bounded finalized Results index and detail. The exact role/scoped mapping must preserve AUTH-004 dependencies and current supported ADMIN/REP contexts.
AUTHORITY_RULE: Use existing VIEW_COMPETITION_SETUP and MANAGE_COMPETITION_SETUP for same-agency Admin competition and template configuration, and existing VIEW_COMPETITION_AUDIT and MANAGE_COMPETITION_FINALIZATION for the minimum Admin audit/finalization boundary. View and Use template require the applicable setup read/manage dependencies; template actions grant no Activity, finalization or cross-agency access. This amendment adds no permission name, direct user grant, custom role, Manager workspace or Viewer implementation.
AUTHORITY_RULE: Admin management must not require personal Rep participation. Rep standings/Results visibility exposes only approved participant identities, scoring quantities/targets and competition context, not full Activity rows, Household Detail, private planning, setup records or another Rep's history.
AUTHORITY_RULE: The shared finalized Results index and preserved standings use existing VIEW_HALL_OF_FAME/competition read authority for every currently valid supported ADMIN/REP actor in that agency, including nonparticipants and a non-Rep Admin. This adds discoverability, not a new role, public access or private daily-data grant. Delete draft uses the existing same-agency Admin setup-management authority and current actor/entity verification; a hidden tab or client-provided Draft status never supplies authority.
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

LIFECYCLE_TERMS: Draft is editable configuration without official standings. Upcoming is an activated future-window contest with preserved rules. Active is inside its unchanged inclusive scoring window. Awaiting finalization means the window ended and its defined correction cutoff has not yet been safely finalized. Finalized means an immutable official result was preserved. Deactivated means the whole ongoing contest was cancelled without a winner or official result; it is terminal, not a paused contest.
LIFECYCLE_RULE: Interpret start/end dates inclusively in America/Chicago, including DST. Future calendar planning does not authorize future Activity quantities or move existing effective-date keys.
LIFECYCLE_RULE: For a custom contest, the correction cutoff is noon America/Chicago on the calendar day following the inclusive end date. A Monday-Sunday weekly contest uses the same Monday-noon boundary. Do not use a fixed UTC offset or assume an elapsed 24 hours across DST.
LIFECYCLE_RULE: At most one current Active competition exists per agency. Activation is race-safe and rejects overlapping non-cancelled activated windows. Only a successfully accepted Deactivate releases that contest's reserved dates/active slot; pending, rejected or unknown cancellation does not. Renaming a state or changing an end date is not a cancellation shortcut.
LIFECYCLE_RULE: Draft preparation and future Upcoming contexts may coexist with the current contest. An ended prior period's correction grace may coexist with the next Active period when their Activity dates differ; this does not create two current scoring competitions for one date.
LIFECYCLE_RULE: Delete draft is limited to a saved never-activated competition definition under current same-agency Admin setup authority. Confirm the named draft and its removal before submission. Revalidate expected version and absence of activation, preserved result, score-input/custom facts or other protected dependencies atomically with concurrent Save/Activate/Delete. Reject protected or changed records rather than turning Delete into Deactivate, cleanup or a purge. An unsaved local form can still use its distinct discard action.
LIFECYCLE_RULE: Accepted draft deletion removes the reusable draft configuration from normal storage, lists and selection, creates no Results/winner and reserves no active slot. Preserve only the minimum terminal identity/version, actor, authoritative acceptance and original-command/fingerprint/audit trace needed for safe reconciliation, plus existing history/deletion-safeguard markers. Never delete native Activity, custom facts, templates, activated definitions, pending commands, original receipts, existing audit or identity history. No bulk delete, Restore or actual live deletion is authorized by this source.
LIFECYCLE_RULE: Serialize draft deletion with save and activation. A stale save cannot recreate a deleted contest identity; creating a new draft uses a new identity. Repeating an accepted Delete returns its original outcome, and an older accepted Save replay reconciles current terminal state rather than presenting the removed draft as available. Rejection preserves the form; unknown outcome retains the original request until reconciled. A late response cannot clear a newer mounted form or pending command under another identity/revision. Before release, assess compatibility of the chosen terminal-record/receipt design with any proposed rollback writer; do not assume an older writer enforces an unfamiliar deletion marker.
LIFECYCLE_RULE: Resolve state from authoritative agency time and the preserved definition, not browser clock or an untrusted client status. A delayed view must not extend the scoring window or correction cutoff.
LIFECYCLE_RULE: Activation is one verifiable boundary: validate configuration, current eligible entrants, applicable resolved goals, required existing input coverage and source versions, then preserve the complete activation context. Partial reads or concurrent changes must not leave a partially activated competition.
LIFECYCLE_RULE: Existing accepted dates inside the chosen window may be included only when their complete effective values are captured consistently at activation. This must not claim a reconstructed past cutoff from latest data or create historical Activity rows.
LIFECYCLE_RULE: A currently valid same-agency Admin may choose Deactivate for an Upcoming or Active contest through existing setup management authority and meaningful confirmation. Preserve only the cancellation status/version, actor, authoritative acceptance and original-command/audit trace needed for safe retries in addition to already required fact/definition history. Do not compute or store a cancellation standings snapshot, winner, final score result or result chunks.
LIFECYCLE_RULE: Accepted cancellation excludes the contest from default live/upcoming selection, overlap reservation, scoring, ranking, finalization and Results. A retained direct context reports Deactivated rather than cached standings or a misleading zero board. It must not delete native Activity, custom quantities, field definitions, prior rule revisions, original receipts or existing history/deletion safeguards; no general purge or cancelled-results browser is added.
LIFECYCLE_RULE: Deactivate is not available to Awaiting-finalization or Finalized contests and cannot delete or replace saved Results. Ordinary time-based completion keeps its existing correction cutoff and finalization/Results workflow. Individual entrant retention remains unchanged while a contest continues; cancelling the whole contest creates no selective forfeiture, winner or replacement entrant.
LIFECYCLE_RULE: This target still has no silent auto-enrollment, activated-contest date/roster editor, arbitrary early-end rewrite, pause, resume, reopen, refinalize, recurring-template engine or concurrent-contest mode. A reusable scoring preset has no scoring window, reserved slot, standings or Results; its lifecycle cannot activate/deactivate a competition or release reserved dates.

---
SECTION_ID: B088_ACCEPTANCE_ORDER_AND_FINALIZATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITATIVE_COMPETITION_INPUT_CONSUMPTION
- IMMUTABLE_CUTOFF_RESULT

FEED_RULE: Standard and contest-local scoring quantities come only from currently effective accepted authoritative facts for enrolled Reps and in-window agency dates. Drafts, debounce state, local previews, synthetic standings, private planner values and agency-report/override totals are not scoring facts.
FEED_RULE: B073's non-consumption boundary is extended in source only for this bounded competition consumer; operational consumption still requires the separately authorized and verified runtime implementation. Do not broadly enable every downstream consumer, rewrite historical flags or treat a personal Activity accumulator/Admin detail API as the Rep shared standings source.
FEED_RULE: Preserve complete relevant input versions or an equivalent authoritative snapshot boundary from consistent activation through lock. Ordinary summary-only audit text and a latest-row read are insufficient to reconstruct every correction.
FEED_RULE: The cutoff boundary covers every mutable score-affecting input, including applicable Pyramid-day availability and agency holiday classifications, the competition-specific retained-entrant policy context, and standard/custom quantities. Preserve coherent authoritative accepted-before-lock versions or equivalent snapshots for those inputs; later OOO, holiday or lifecycle changes must not silently rewrite a finalized bonus or placement. Original rules and goal baselines are preserved at activation; eligible explicit rule revisions are preserved separately and apply to the whole period. This requirement adds no calendar weight or eligibility exception.
FEED_RULE: Acceptance before the cutoff is determined by authoritative ordering shared by the fact write and the finalization boundary. Client time, request arrival/start time, an existing pre-transaction updatedAt value or delayed worker time cannot prove that a mutation committed before lock.
FEED_RULE: A pre-cutoff accepted correction replaces the effective contribution exactly once while retaining prior trace. An operation accepted after cutoff may correct operational Activity under its existing authority but cannot change the frozen competition result.
FEED_RULE: A request started before noon but accepted after the lock boundary must not enter the result merely because its request timestamp is earlier. A genuine original accepted receipt replay changes no contribution or acceptance order.
FEED_RULE: Delayed finalization must produce the same result as finalization at the authoritative cutoff. Never filter only latest rows by updatedAt: that can omit a legitimate older value after a later edit.
FEED_RULE: Scoring revisions and cancellation use the same coherent authoritative ordering/fences as activation, accepted quantities and finalization. Their eligible phase is determined by authoritative acceptance, not request/read time. An Active scoring edit or Deactivate accepted at or after 00:00 America/Chicago on the calendar day following the inclusive end date is ineligible, even though noon correction grace remains; it must not change or cancel the completed period. Preserve late/nonapplied attempts and truthful rejection/readback rather than reporting Saved while ignoring them.
FEED_RULE: Preserve immutable provider acceptance metadata or a proven equivalent shared boundary. A REQUEST_TIME diagnostic, browser clock, earlier transaction read, mutable latest-rule pointer or arbitrary precision assumption does not establish acceptance before a phase/cutoff boundary. Unknown outcomes remain reconcilable by their original command.
FEED_RULE: Reconstruct the last eligible accepted scoring revision and effective facts at the cutoff, regardless of delayed finalization or later reads. Serialize edit/cancellation/activation/fact/finalization races so a cancelled contest cannot also publish Results, a late revision cannot enter them, and an accepted pre-boundary revision uniformly rescales all in-period facts exactly once.
FINALIZATION_RULE: Preserve contest definition/version, enrolled identities, applicable goal/eligibility context, accepted input versions and acceptance ordering, exact contributions, tie groups/ranks, cutoff, finalization actor/service context and finalization time.
FINALIZATION_RULE: Finalization is idempotent and concurrency-safe. Repeated attempts read or confirm the same preserved result; they do not add points, create duplicate winners or silently choose a new rule version.
FINALIZATION_RULE: Incomplete reads, missing required versions, invalid goals, inconsistent activation state or failed persistence prevent publication of an official result. Show unavailable/pending resolution and retain enough trace for a safe retry.
FINALIZATION_RULE: Finalization preserves the selected eligible scoring revision, original activation/goal context and accepted-before-cutoff facts. A deactivated contest has no finalization or result. Later Activity, goal, position, lifecycle, display or configuration changes cannot rewrite finalized Results; no edit, Deactivate, reopen or refinalize path operates on them.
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

SURFACE_RULE: Keep competition status and dates visible beside a concise action area: Edit competition, Deactivate and View leaderboard when each action is applicable and authorized. Do not render a nonworking placeholder or expose an unadopted action. An overlapping activation rejection identifies the blocking competition and links its context only when the actor is authorized for that same-agency destination; retain the draft and visible error.
SURFACE_RULE: Active scoring changes preview the whole-period effect and say Saving will recalculate points for the entire competition before confirmation, then refresh the authoritative standings after confirmed acceptance. Deactivate clearly states that no winner/Results will be saved. Explain through placement and units first, retaining frozen-goal, conflict, original-request and saved-state distinctions.
SURFACE_RULE: Use Points at goal for the daily-goal reward alongside clear daily-goal context, distinct from Points per unit. Normalize harmless leading-zero display such as 01 to 1 without changing the exact configured decimal value. A complete empty score names its exact date window; an Activity context link appears only under existing own/Admin authorization and context-switch draft guards.
SURFACE_RULE: Setup is the management host for its authorized within-page Setup, Leaderboard, Templates and Results destinations. The team-facing Leaderboard host and its Results destination show only Leaderboard and Results, including for Admins; Setup and Templates remain reachable through their existing authorized Setup route, not team-facing tabs. Reps see only readable destinations; hidden tabs never authorize a route or programmatic context switch. Keep global navigation unchanged. Changing tabs checks existing dirty/pending departure guards before unmounting forms; retained new/edit/template drafts stay separated by entity, operation and version.
SURFACE_RULE: Setup overview gives the current competition one clear status/date/action card and keeps New competition discoverable even when other records exist. Drafts, Upcoming, Awaiting finalization and finalized detail are separate truthful contexts; no latest finalized fallback can appear as the active competition. Guidance is short and contextual; decorative filler must not displace management actions.
SURFACE_RULE: Creation guides Details, Participants, Scoring and Summary in a concise aligned layout. Show metrics in use with a clear Add/choose metrics control; keep enablement independent of board visibility and preserve all stored settings. Advanced factors may be disclosed progressively, but nonneutral adjustments remain visibly flagged. Opening required validation must reveal and focus the affected control rather than hide its error. Keep custom-definition management and the existing bonus accessible without duplicating the board.
SURFACE_RULE: An accepted saved draft exposes a direct Activate action with existing validation and meaningful confirmation where needed, not an unexplained Review activation detour. Dirty/unknown/conflicted state must retain an obvious Save or original-request recovery path. A blocked activation identifies the authorized blocking contest near the action. Finalize is offered as executable only when its authoritative cutoff and required conditions are met; earlier waiting state says when it becomes eligible without implying success.
SURFACE_RULE: A never-activated saved Draft has a discoverable Delete draft action, distinct from Activate and discarding unsaved changes. Confirmation names the saved draft and explains that competitions already activated and Activity/Results will not be deleted. Dirty edits require an explicit decision to discard them before deletion; pending/unknown commands reconcile first. Show saving, rejection, conflict and retry status beside the action. Cancel preserves edits/focus; only confirmed acceptance removes that draft from the list and selected context. Keyboard, repeated clicks, navigation and late acknowledgements preserve truthful current state.
SURFACE_RULE: Leaderboard uses Current and Last week controls, without a competition-selection dropdown. Current selects only the sole authoritative Active same-agency contest, showing name/full window, total points, exact ranks/ties, selected quantities, Rep context and freshness. It consumes the same server scorer as its breakdown. Upcoming, Awaiting finalization, finalized or Deactivated records never substitute when no Active contest exists.
SURFACE_RULE: Last week means the previous complete America/Chicago Monday-Sunday relative to the current agency date. Select competitions by their inclusive end date within that interval and show each qualifying finalized competition's complete preserved result, original full window, rules and finalization context. Cross-week contests are not sliced; multiple qualifying results remain separate and are never added together. No older latest-result fallback is permitted. Use an explicit complete finalized-results read rather than the generic selected-contest fallback or live recalculation.
SURFACE_RULE: Upcoming, no active competition, no eligible entrants, no accepted quantities yet, unavailable input, stale output, not-computable score and unauthorized visibility are distinct states. A valid zero score must not be confused with failed input or a fabricated participant.
SURFACE_RULE: Finalized Results stays in the read-only finalized-result/Hall-of-Fame responsibility family. Its Results destination provides a simple index of all preserved finalized competitions in the actor's agency, ordered by latest end date first with deterministic ordering for equal dates. Every admitted supported ADMIN/REP reader may open a result regardless of participation. Show name and full dates; opening a row loads its complete preserved standings, exact scores/ties, common rules and finalization context without recalculating current Activity. Keep private daily quantities, captured personal exceptions and detailed history under existing own/Admin restrictions. The list does not compute every historical board just to show its index, silently truncate accessible results, combine competitions or expose draft/setup records. Last week remains a separate date-bounded view; neither host turns history into live ranking, allows editing/finalizing, or substitutes a finalized contest for Current.
SURFACE_RULE: No Active contest, no qualifying contest ending last week, qualifying but not yet finalized, complete saved zero, unavailable read and unauthorized result are distinct. Pending last-week status includes only previously activated, non-Deactivated Awaiting-finalization contests whose end date qualifies; drafts and cancelled contests never imply a pending winner or Results. Do not label such pending results no competition or silently omit them as proof none exists. Separate finalized matches from truthful pending status and display the explicit prior-week date window. Rich archive search/filtering, awards cards, prizes, winner-message status, public sharing, reports, exports and compensation remain future work.
SURFACE_RULE: Make permitted points detail an explicit labelled disclosure beside the participant/total, with a stable panel identifying the Rep and competition. Show metric contributions and bonus first, then daily detail and preserved-goal/exact arithmetic evidence as needed. The authorized own-Rep or selected-Admin breakdown exposes daily quantities, mode/rate, captured goal, factors, exact contribution and single daily bonus; other Rep readers retain only shared period totals/common rules. Hidden board columns do not hide explanations or grant raw Activity access. Preserve keyboard/focus return, Escape and non-reflowing desktop readability.
SURFACE_RULE: Current and historical custom Activity fields keep explicit contest/date context. Focus, keyboard traversal, full OOO locking, partial-day editing and unsaved context-switch guards remain usable on populated desktop layouts.
SURFACE_RULE: This target does not add a Home podium. A future shallow Home consumer must use the same authorized standings result and its own adopted Home boundary; it must not be inferred from this amendment.

---
SECTION_ID: B088_AUDIT_AND_RECONSTRUCTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MINIMUM_COMPETITION_TRACE

AUDIT_RULE: Preserve actor attribution, affected agency/contest/Rep/date, definition and expected/current versions, accepted change or rejected/unknown outcome, authoritative acceptance ordering and the bounded action's result.
AUDIT_RULE: Setup/activation, scoring revisions, Deactivate cancellation, custom changes, input corrections, eligibility and finalization retain their actor, versions, effective full-period behavior and accepted/rejected/unknown outcome without replacing existing Activity audit or identity authority. Cancellation adds only the minimum lifecycle/receipt trace, not a standings/result snapshot.
AUDIT_RULE: Keep the activated names/definitions, goal provenance and enrolled identity context needed to interpret historical points. Current display-name or lifecycle changes must not erase that meaning or grant renewed access.
AUDIT_RULE: Template actions preserve only necessary agency/template identity, version, actor, acceptance and original-command/fingerprint provenance; copied competition settings remain independent. Delete permits removing the reusable settings while retaining only the minimum trace needed for truthful recovery, not a result snapshot or a requirement to retain all deleted configurations. Template actions do not create score-input facts, enroll entrants or change a contest revision. Minimum Admin reconstruction is necessary; a general competition audit dashboard, data export, report, compensation ledger or broad history browser is not part of this target.
AUDIT_RULE: Draft deletion retains the minimum terminal-command and existing audit/identity-history safeguards without retaining a standings/result snapshot or requiring all removed draft settings. Shared Results discovery reads preserved data; browsing alone creates no finalization, score mutation or new detailed-data access.
AUDIT_RULE: Review evidence is not proof of owner approval. Retain raw governance warnings, failed attempts and limitations separately from source decisions and successful checks.

---
SECTION_ID: B088_OPEN_PRODUCT_DECISIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RESOLVED_PRODUCT_POLICY_AND_ADOPTION_BOUNDARY

OPEN_DECISIONS: None for this bounded candidate. Owner request Sentinel_d2bce75bc2808191aafdf5a02620957e supplies draft deletion, removable template metrics, board wording, management-tab placement and all same-agency shared Results. Existing scoring, exact ties, goals, entrant retention, cutoff, Active edit, Deactivate and own/Admin private-detail rules are not reopened.
POLICY_BOUNDARY: No disqualification, forfeiture, prize/reward, automatic readmission, replacement entrant, free zero-threshold achievement, fallback target, different bonus, global navigation change, new daily/weekly type selector or recurring automation is implied.
POLICY_GATE: Version 1.2 is the current adopted competition amendment on verified main c269091a506d6b012a808a60a48531878fad77fc. This local version 1.3 candidate requires validation, independent exact-head review and its normal owner-approved source merge. That merge adopts the exact revision without another mechanical activation step; source preparation performs no actual deletion and separate runtime/publication/release authority still applies.
NOT_OPEN_DECISIONS: Exact arithmetic, protected reads, durable count history, current permission checks, context fencing, idempotency and accepted-before-lock ordering remain correctness requirements, not new business-policy questions.

---
SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_ACTIVATION_ACCEPTANCE
- FUTURE_ISOLATED_WORKFLOW_PROOF

SOURCE_ACCEPTANCE_CRITERIA:
- This file declares ACTIVE with a truthful owner-adoption record; existing source routes and directly amended owning links identify the bounded active amendment. The reviewed activation still uses normal publication/merge and supplies no runtime or release approval.
- Exact adopted amendment scope and unlisted owners are preserved; no application, schema, security, deployment or production artifact changes accompany the source activation.
- The bounded whole-period editing/cancellation rules, unchanged goal/entrant protections and excluded broader edits are explicit, with no claim that a local source branch implements or adopts them.
- Strict grammar, source/discovery routing, ownership, language/vocabulary and independent material-claim review pass; raw base/head governance results and limitations remain intact.
- Numerical fixtures are independent calculations rather than assertions copied from a future implementation.

NUMERIC_FIXTURES:
- Unit mode: q=12, u=1/4, m=2, f=3/2 gives exactly 9 points, with each factor visible.
- Goal mode: with illustrative p=50 and neutral factors, q/g=100/100 and 250/250 each gives 50; q/g=50/100 gives 25; q/g=150/100 gives 75 without a cap. These fixture rates are not selected product defaults.
- Cross-date goal mode sums each date's point contribution using that date's applicable preserved target; it never divides monthly SAI by workdays or normalizes by partial hours.
- Distinct qualifying goal counts 0,1,2,3,4 give exactly 0,150,200,250,300 once per date. Disabled direct policy points do not remove a qualifying policy goal.
- 1/3 and 2/6 are exactly tied; 1/3 and 333333/1000000 are unequal. Near-equal rows remain distinguishable and use no floating tolerance.
- Exact totals 10,10,9 rank 1,1,3 without policy/quote/Pyramid/name tie-breakers. Display formatting changes no rank.
- Whole-period rescore: accepted quantities of 100 and 50 on two contest dates score 150 at unit rate 1; a later eligible rate 2 revision yields 300 for the same facts, never the mixed-rate 200. Disabling that metric yields zero contribution without changing either quantity; re-enabling it at rate 2 restores 300 once.

FUTURE_WORKFLOW_ACCEPTANCE_CRITERIA:
- Delete draft: non-Rep Admin success, Rep/foreign/invalid-actor denial, named confirmation/cancel, dirty edits, repeated clicks, pending/unknown recovery, stale version, Save/Activate/Delete races, lost acknowledgement, accepted old Save replay, stale fresh-save resurrection, actor/navigation changes and late response are tested with isolated records. Activated, Upcoming, Active, Awaiting-finalization, Finalized and Deactivated contests reject draft deletion. Existing audit, identity markers, original requests, native/custom facts, templates and Results remain unchanged; no actual production deletion occurs. The proposed rollback writer is assessed before release.
- Template standard/custom metric removal and re-add preserve exact inactive standard settings, unrelated selections/bonus/nonneutral factors, stable retained custom IDs and saved-versus-unsaved recovery. Show on board changes presentation only and never silently disables points. Active field-removal restrictions remain intact.
- Admin and Rep Leaderboard/Results hosts expose only the two team destinations, while authorized Setup retains management tabs. Direct URLs and programmatic changes preserve server access and dirty/pending guards; keyboard focus/return and populated wide/narrow desktop full viewport are inspected.
- All supported same-agency readers, including nonparticipant Reps and non-Rep Admins, discover old and recent finalized contests, open preserved all-participant standings/common rules and retain current identity/agency validation. Drafts, cancelled and merely Awaiting-finalization records do not appear as completed Results. Empty, failed, unauthorized and complete-zero states stay distinct. Another Rep's private daily breakdown stays denied, including through stale response, direct URL and rapid result/Rep switching. No historical scoring inputs, labels or finalized values change.
- Fresh creation and template use initialize the current agency Monday-Sunday once, including DST, month/year boundaries and Chicago/UTC date differences. Saved/retained drafts and explicit dates do not shift on tab return, rerender or a new week. Existing custom dates still work.
- Populated Setup, creation, Active scoring, Templates and Leaderboard are inspected at wide/narrow desktop full viewport. Metric editing preserves retained disabled values, board-only rows, nonneutral factors, custom definitions, exact decimals and accessible hidden validation; no unrelated global navigation change occurs.
- Current selects only Active and honestly handles no Active, upcoming-only, awaiting-only, finalized-only, cancelled, failed and complete-zero fixtures without a competition selector or stale cached fallback.
- Last week includes full finalized results for contests ending on either prior-week boundary and cross-week periods, excludes both outside boundaries, handles several matches independently, and distinguishes eligible Awaiting-finalization status, no qualifying contest, unavailable and unauthorized. Drafts and Deactivated contests never become pending results. Results separately lists all authorized finalized competitions and opens their complete preserved detail without extending the Last week selection interval. Midnight/week/DST changes refresh selection without rescoring saved results.
- A template stores configuration only; each independent use has fresh contest/custom IDs, dates, applicable roster/goal resolution and no quantities, earned point totals, baselines or Results. Retry/rerender preserves the same original seed. Existing drafts/contests remain independent after template edits or removal from available choices.
- Template create/update/use retain expected-version conflict, same-command replay, lost acknowledgement, cancel/navigation and context recovery; non-Rep Admin success, Rep/cross-agency denial and no additional rights are verified. Template configuration failures cannot poison the competition input journal or native Activity.
- Delete is explicitly confirmed for the named template, version-aware, idempotent and independent of all copied draft/Active/finalized configuration and facts. Test before-copy deletion, after-copy deletion, stale update/delete, lost acknowledgement, replay of accepted create/save/delete after deletion, and unavailable original-template reads. No replay resurrects a deleted preset or duplicates a competition; competitions and pending competition commands never depend on template existence. Keep only minimum deletion/recovery trace and no deleted score/result snapshot.
- A template use selects all currently active eligible operational same-agency Reps, permits narrowing, and revalidates lifecycle/goals at activation. New/inactive/test/cross-agency identities and changed goals between template save, draft copy and activation cannot reuse stale roster/goal snapshots or alter an already activated contest.
- Changing within-page tabs or opening new/template context checks the mounted departure guard first and preserves operation-specific drafts. Confirmed acceptance and refresh cannot replay a stale form under another contest/template identity.
- Points disclosure preserves exact total/rank, authorized own/Admin daily detail, common-rule visibility, focus/Escape/return behavior and current Activity/Stats navigation and refresh. A hidden quantity column changes neither scoring nor inspectability.
- A non-Rep Admin can save/reload/review/activate a valid same-agency contest; an Admin+Rep can participate only through an eligible enrolled Rep context. A Rep cannot manage setup or read protected raw Activity through standings.
- Current positive, missing, failed and intentional-zero goal fixtures stay distinct. Bonus-enabled activation rejects any nonpositive or invalid required target across every entrant/month, even with direct points disabled. Zero never qualifies as a hit; invalid frozen inputs cannot produce a complete official score or final result, and later official-goal changes do not replace preserved positive targets.
- A month-crossing contest preserves the correct resolved individual-over-position targets for each applicable month and ignores later same-month goal edits for its captured baseline.
- Custom-only quantities save without fake standard Activity, survive ordinary metric edits and ended/hidden columns, and remain historically understandable under the original definition.
- Custom count changes preserve own/Admin scope, full OOO rejection, partial-day editability, prior saved work and exact actor attribution; no future Activity is accepted.
- Repeat, cancel, navigation, interrupted batch, stale response, conflict, lost acknowledgement and original receipt replay retain the right contest/definition/Rep/date and never duplicate points.
- One-active activation races are serialized; overlapping scoring windows are rejected. Previous-period grace and the next nonoverlapping period coexist without mixing custom fields or dates.
- Active scoring revisions preserve original/previous rule versions and frozen goals, preview affected participants/full-period outcomes, require confirmation, revalidate atomically and update all prior in-period contributions/ties uniformly. Stale versions, incomplete previews, missing/nonpositive preserved targets and unsupported date/entrant/field changes reject without partial saves or fresh-goal substitution.
- Rates-only changes leave saved custom facts, field meanings, original receipts and in-flight recovery valid. Replaying an accepted old command after an edit/deactivation returns its original outcome; an unresolved or incompatible command stays recoverable or truthfully rejects, never silently vanishes or duplicates a quantity.
- Deactivate of an Upcoming/Active contest is version-aware, confirmed, idempotent and serialized with edits, quantities, activation and finalization. Success frees its slot/overlap reservation without a winner, finalized Results or standings snapshot; failed/pending cancellation does not. Native/custom facts and their definitions/history remain intact, historical corrections retain existing authority, and a new contest cannot inherit old custom quantities.
- Direct/live/default selections distinguish cancelled from zero/unavailable; no cancelled context exposes a cached official ranking or enters finalization/Results. Ordinary completed contests still finalize; a finalized result cannot be deactivated, deleted or rescored.
- Requests just before, exactly at and after 00:00 America/Chicago on the calendar day following the inclusive end date, and the later noon cutoff, prove eligible accepted revision selection from immutable authoritative metadata, not request/read clocks or a latest pointer. Late edit/cancellation attempts remain traceable and nonapplied, unknown results reconcile, and delayed finalization preserves the same eligible rules/facts.
- Chicago midnight, DST, week/month/year boundaries and noon cutoffs use the same agency calendar across Setup, Activity, scoring and Results.
- Before-lock accepted corrections replace the effective score once. A pre-noon request accepted after lock cannot affect the result. Delayed/repeated finalization produces the same preserved exact result.
- After-lock standard/custom Activity corrections preserve frozen Results while retaining their operational history. No reopened result is implied.
- Availability, agency holiday and retained-entrant policy inputs on either side of the cutoff are reconstructed from the correct preserved boundary; a later OOO/holiday edit cannot silently change a finalized daily bonus.
- An enrolled Rep marked inactive/archived/deactivated after a competition has begun retains earned direct points, earned bonuses and final-placement eligibility during live refresh and finalization. Access is denied under current entity rules; no new entry or bonus eligibility is implied. Future activation excludes the currently ineligible Rep, including a stale draft selection. An already activated but not-yet-begun Upcoming contest records the exclusion from participation/placement without erasing its original roster/target history. Chicago start-date boundary cases prove that retained current placement and future exclusion are distinct. Final historical results remain unchanged.
- No active contest, no entrants, successful empty data, failed/partial/stale input and absent finalized result render honest distinct states with no synthetic fallback.
- Populated desktop rendering proves visible point units, exact ties/near-scores, custom columns/details, saved states, keyboard access and concise error/freshness context. No new real users or production seeding are required.

REVIEW_GATE: Dry run, readback, source validation and independent exact-head review prepare the bounded version 1.3 candidate with no unresolved product choices. Publication and normal merge retain current action-specific authorization. Its exact owner-approved normal merge adopts the ACTIVE revision and target route without a second mechanical activation step; it supplies no runtime, actual record-deletion or release approval.
IMPLEMENTATION_GATE: Only an adopted, routed ACTIVE version and a separate bounded human runtime instruction can authorize implementation. Future runtime validation must prove the complete isolated workflow, not just a leaderboard layout or seeded score table.
RELEASE_GATE: App publication, normal merge, live effective capability changes and deployment retain their required later decisions. No current source step authorizes actual user testing, production facts, IAM, secrets or assignment changes.

RULE_TYPE: INVARIANT
RULE_ID: B088_COMPLETE_WORKFLOW_REQUIRES_COMPLETE_AUTHORITY
APPLIES_TO:
- ACCEPTANCE_CHECK
STATEMENT: Competition Setup, custom Activity facts, exact live scoring and preserved Results form one bounded future workflow, and no partial UI, draft document or successful check may be presented as that workflow being implemented or approved.
RATIONALE: The first competition must have coherent inputs, rules, authority and final outcomes before pretesting claims are made.
ENFORCEMENT: Report source, policy, implementation and release state separately, preserve unresolved cases and stop the affected boundary until its actual requirement is met.
