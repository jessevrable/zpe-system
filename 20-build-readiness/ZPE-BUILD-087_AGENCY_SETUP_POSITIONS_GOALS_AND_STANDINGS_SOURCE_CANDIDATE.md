DOC_ID: ZPE-BUILD-087
DOC_TITLE: Agency Setup Positions Goals and Standings Source Candidate
DOC_TYPE: CHANGE
STATUS: DRAFT
VERSION: 0.1
CREATED_DATE: 2026-10-23
LAST_UPDATED: 2026-10-23
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE
- AGENCY_SETUP_SOURCE_ADOPTION_DECISION
- FUTURE_IMPLEMENTATION_TARGET_GAP

OWNS:
- B087_SKELETON_CHECKPOINT
- B087_PROPOSAL_CHANGE_CONTROL
- B087_CANDIDATE_SCOPE_AND_STATUS
- B087_PROPOSED_SETUP_SURFACE_BOUNDARY
- B087_PROPOSED_GOAL_AND_POSITION_HANDOFF
- B087_PROPOSED_AGENCY_STANDINGS_HANDOFF
- B087_SOURCE_ADOPTION_DEPENDENCIES
- B087_REVIEW_AND_IMPLEMENTATION_GATE

DOES_NOT_OWN:
- CURRENT_GOAL_OR_METRIC_TRUTH
- CURRENT_AGENCY_CALENDAR_OR_PYRAMID_CALCULATION
- CURRENT_ACTIVITY_OR_COMPETITION_TRUTH
- CURRENT_ROLE_OR_PERMISSION_AUTHORITY
- FIRESTORE_SCHEMA_OR_SECURITY_RULES
- APPLICATION_IMPLEMENTATION
- PRODUCTION_DATA_OR_MIGRATION
- DEPLOYMENT_OR_MERGE_APPROVAL

DEPENDS_ON:
- ZPE-002
- ZPE-004
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-065
- ZPE-BUILD-077
- ZPE-GOALS-001
- ZPE-OUTPUT-003

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- AGENCY_SETUP
- POSITIONS
- GOALS
- STANDINGS
- SOURCE_CANDIDATE
- IMPLEMENTATION_GATE

---

SECTION_ID: B087_SKELETON_CHECKPOINT
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- SOURCE_CREATION_CHECKPOINT

CHECKPOINT_WORK_TYPE: SCOPED_CHANGE_DOCUMENT and source creation for a proposed future Agency Setup implementation target.
CHECKPOINT_PATH: 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
CHECKPOINT_DOC_ID_FAMILY: ZPE-BUILD; B087 was selected as the next unassigned number after B086 and is now recorded as ASSIGNED_DRAFT in ZPE-BUILD-000.
CHECKPOINT_OWNERS: B065 owns Agency Setup page definition; B077 owns its existing bounded implementation tranche; GOALS-001 owns official goals and pyramid goal boundaries; TIME-001 owns calendar classification; AUTH-002 and AUTH-003 own action authority and role/scope separation; OUTPUT-003 owns the existing agency item display floor; COMPETITION-001 owns Leaderboard standings.
CHECKPOINT_INTENT: Record a reviewable proposal and exact source handoffs before new implementation authority is considered. No ACTIVE source is amended by this DRAFT.
CHECKPOINT_NON_OWNED_SCOPE: Current doctrine, runtime behavior, storage representation, security rules, deployment, production migration, live records, and source promotion.
CHECKPOINT_ROUTING: B000 numbering and ZPE-REGISTRY-1 draft discovery route. B002 must not identify this DRAFT as an authorized implementation target.

---

SECTION_ID: B087_PROPOSAL_CHANGE_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- DRAFT_CHANGE_TRACEABILITY
- SOURCE_ADOPTION_BOUNDARY

WORK_TYPE: SOURCE_DOCUMENT_CREATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
AMENDS: NONE_WHILE_DRAFT
PROPOSED_AMENDMENT_TARGETS:
- ZPE-BUILD-065.AGENCY_SETUP_MAJOR_AREA_MODEL
- ZPE-BUILD-065.EXPLICIT_BLOCKED_BEHAVIOR
- ZPE-BUILD-077.IMPLEMENTATION_TARGET_AND_STATE
- ZPE-BUILD-077.UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT
- ZPE-BUILD-077.EXPLICIT_IMPLEMENTATION_EXCLUSIONS
PROPOSED_DOMAIN_HANDOFFS: GOALS-001 for position and individual official goals and VC target meaning; TIME-001 for holiday classification and coverage dates; AUTH-002/AUTH-003 for actions and position-versus-role separation; ACTIVITY-006 and correction source for qualifying saved rows; OUTPUT-003, truth and computation source for agency report reconciliation; COMPETITION-001 for Leaderboard separation. Each directly owning domain requires its own adopted source decision before behavior changes.
CONFLICTS_WITH: As a proposal only, the three-page surface differs from B065.AGENCY_SETUP_MAJOR_AREA_MODEL and B077.UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT, which requires one cohesive page and forbids splitting People, Roles, Goals, and Agency into separate administrator workflows in that tranche. It also differs from B077.EXPLICIT_IMPLEMENTATION_EXCLUSIONS; proposed VC monthly goals exceed GOALS-001's current Sold Allstate Items agency metric coverage; proposed official baseline-plus-Activity reconciliation is different from OUTPUT-003's current displayed agency item floor. No ACTIVE conflict is resolved or overridden by this DRAFT.
OVERRIDE_TYPE: NONE_WHILE_DRAFT; proposed bounded extension or replacement requires an explicit owner source decision identifying the exact accepting sections.
MIGRATION_REQUIRED: No production migration or live data write is authorized. A future adopted target must preserve existing accounts, individual goal history, Activity history, baseline/correction history, and attribution, and must separately decide whether any representation transition is needed.
VALIDATION_REQUIRED: Formal source grammar and routing checks, goal/output/authority conflict review, vocabulary and language review, independent exact-head review, and later meaningful synthetic implementation tests only after adoption and invocation. Production records must not be used as test fixtures.
ACCEPTANCE_CRITERIA: The ACCEPTANCE_CHECK section.
INTEGRATION_TARGET: B065 and B077 for the page and implementation boundary after human adoption; separate directly owning goals, calendar, authorization, Activity, output, truth, computation, and Competition source for their respective behavior. No integration occurs in this DRAFT.
EXPIRATION_CONDITION: This proposal remains DRAFT and non-controlling until the owner adopts, replaces, rejects, or supersedes it. Relevant ACTIVE source drift requires a fresh decision before further use; elapsed time or workflow success cannot promote it.

---

SECTION_ID: B087_CANDIDATE_SCOPE_AND_STATUS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DRAFT_SOURCE_STATUS
- EXISTING_AUTHORITY_BOUNDARY

CURRENT_SOURCE_FINDING:
B077's ACTIVE target permits a bounded unified ADMIN user setup and verified first sign-in. Its explicit exclusions include goal-profile administration, official-goal editing, Competition setup, Leaderboard production consumption, and unrelated pages. B065 is a page definition and expressly does not authorize runtime work. This candidate cannot extend either source while it remains DRAFT.

CURRENT_SOURCE_FINDING:
GOALS-001 supports Sold Allstate Items as the current rep and agency monthly official goal metric, rep baseline goals, performance-role baselines, period overrides, and daily pyramid goal resolution. It does not establish a VC monthly official goal. Its period overrides expire with the selected month. A persistent individual setting would need to be classified as a rep baseline goal or adopted as a separately defined persistent override; it must not be silently implemented as a carrying period override.

CURRENT_SOURCE_FINDING:
The searched current source does not establish the requested Executive Service Manager and Executive Account Manager positions, 40-item defaults, 250-call threshold, VC metric and reporting cutoff, or the manual Allstate through-yesterday baseline plus later qualifying Activity rule. B059's pyramid figures are display examples, not controlling daily thresholds.

DRAFT_RULE:
This document is a source-adoption candidate only. It has no planning-use approval block, does not control current truth, does not authorize implementation, and must not be treated as an amendment until the owner approves an exact source change and it is promoted through repository review.

---

SECTION_ID: B087_PROPOSED_SETUP_SURFACE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROPOSED_AGENCY_SETUP_PAGE_MODEL
- PROPOSED_POSITION_AND_ACCESS_SEPARATION

PROPOSAL:
Present a compact top-navigation Setup dropdown usable by hover, click, tap, and keyboard, linking distinct People, Positions & goals, and Agency settings pages. Provide contextual cross-links and no Setup sidebar. People keeps identity/access configuration and Rep participation independent, allows position assignment and individual official-goal configuration, and preserves existing accounts and history. Positions are editable ADMIN agency configuration and never grant access. Agency settings contains agency monthly targets, a simple annual named holiday date list, and agency standings updates, without a calendar UI or PTO management. Competition setup remains separate; individual standings remain on Leaderboard.

PROPOSAL:
Preserve the existing locked security-role model and server-side agency authorization. A tracked ADMIN can also be a Rep under B083, but ADMIN agency controls remain available in the same agency section; a non-Rep ADMIN does not receive irrelevant personal widgets. Offboarding access does not erase Rep participation or historical attribution.

SOURCE_HANDOFF:
B065 and B077 would need an adopted, bounded page and implementation amendment. B083 must be checked for tracked ADMIN and non-Rep ADMIN mode behavior. AUTH-002/AUTH-003 and the applicable permission catalog must own any new mutation authority. Position names must not be substituted for security roles or security permissions.

---

SECTION_ID: B087_PROPOSED_GOAL_AND_POSITION_HANDOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROPOSED_POSITION_BASELINES
- PROPOSED_INDIVIDUAL_GOAL_CONFIGURATION
- PROPOSED_PYRAMID_DEFAULTS

PROPOSAL:
Initial configurable positions are Executive Service Manager and Executive Account Manager. The proposed baseline monthly official rep goal for each is 40 Sold Allstate Items. An individual value persists until changed or reset, with position fallback otherwise. Historical monthly resolved goals remain reconstructable. Monthly target editing defaults to next month with an explicit current-month choice; no scheduler is proposed. Position defaults and individual values persist across month rollover unless changed or reset under an adopted effective-date rule.

OPEN_OWNER_DECISION:
Current source does not establish the effective timing of a position baseline change during a month. The proposed rule is to preserve each current-month goal and apply the new position baseline from next month, without proration. This requires explicit adoption before any calculation or storage design uses it.

PROPOSAL:
The recovered daily pyramid candidate thresholds are Executive Service Manager 100 calls and Executive Account Manager 250 calls, with either position also able to hit 5 policy quotes, 2 sold policies, or 180 talk-time minutes. Per-person exceptions are proposed. These are daily pyramid goals, not monthly Sold Allstate Items targets. A quote-definition tooltip is outside this scope.

SOURCE_HANDOFF:
GOALS-001 must approve goal metric coverage, persistent individual baseline or override semantics, position baseline resolution, historical period interpretation, daily pyramid values, and exception authority. AUTH-002 must approve mutation authority. TIME-001, GOALS-001 and computation source must be reviewed before holiday, OOO, weekend, half-day, or pacing calculations change. This candidate proposes no such calculation change; the requested weekend half-day scoring and holiday/PTO impact remain deferred.

---

SECTION_ID: B087_PROPOSED_AGENCY_STANDINGS_HANDOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROPOSED_ALLSTATE_MONTH_TO_DATE_STANDINGS
- PROPOSED_VC_INDEPENDENCE
- PROPOSED_AUDIT_AND_CONCURRENCY

PROPOSAL:
The ADMIN-entered official Allstate month-to-date baseline is through yesterday in the agency calendar, never intraday. An agency displayed month-to-date value would add saved qualifying Allstate Activity with dates after the baseline coverage date within the same month. A missed update would use the last available baseline and every subsequent eligible date. Repeated saves and edited rows must resolve from current authoritative row versions rather than double count. A new month starts at zero actuals without inventing an official report or carrying the prior month's actuals; agency targets and configured position and individual goals persist under their adopted effective-date rules.

PROPOSAL:
Allow one ordinary baseline submission per agency day. Later changes are explicit corrections with a reason and immutable before/after audit; typos are correctable. VC manual actuals and targets remain independent, with their own reporting cutoff and no inferred VC sales from Activity. A compact icon may explain on hover, focus, and tap when newer Allstate sales may not yet be reflected in the VC report. It is not a verbose disclaimer.

SOURCE_HANDOFF:
Current OUTPUT-003 is a displayed agency Sold Allstate Items floor, not an official manual report plus Activity reconciliation. The owner must decide whether to amend, supersede, or explicitly isolate that existing output. Activity metric/catalog and correction source must define qualifying current saved rows and edits. Time source must define coverage-date and month boundaries. Goals source must approve VC target semantics. Truth, output, and computation source must approve officiality, freshness, aggregation and agency actuals shown on every Rep Home. Competition source must preserve Leaderboard separation.

PROPOSAL:
Every setup, goal, position assignment, holiday, and standings mutation would require server actor, server time, agency, entity, period, reason where relevant, immutable before/after history, atomicity with the authoritative write, and optimistic concurrency. An audit UI is not requested. A failed or conflicting save must leave both value and history unchanged. This is proposed scope, not a grant to alter current audit or persistence behavior.

---

SECTION_ID: B087_SOURCE_ADOPTION_DEPENDENCIES
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- SOURCE_GAP_CLASSIFICATION
- REQUIRED_OWNER_DECISIONS

ADOPTION_DEPENDENCY:
- Owner decision requested for a scoped B065/B077 successor or amendment covering the three Setup pages. This DRAFT does not grant ADMIN agency actions or implementation artifact classes; B077's existing user setup authority remains intact.
- Adopt goals-domain source for position baselines, persistent individual values, 40-item defaults, effective timing, historical goals, VC target meaning, and daily pyramid values.
- Adopt truth/output/computation source for official Allstate and VC report state, separate cutoffs, baseline plus saved Activity reconciliation, correction semantics, freshness indication, and Home consumption; resolve OUTPUT-003 overlap explicitly.
- Adopt authorization/identity/lifecycle source handoffs for ADMIN mutations, tracked ADMIN dual context, position-versus-role separation, offboarding, and historical attribution.
- Adopt calendar and audit/consistency handoffs for named annual holidays, period keys, immutable mutation history, and optimistic concurrency without changing deferred scoring rules.
- Route every adopted source through its domain index, behavior-topic and authority-lane routes, build-readiness index, build-target route, and applicable dependency map before implementation planning or execution.

ADOPTION_NOTE:
The owner may narrow or split these source decisions. This DRAFT does not preapprove one combined implementation tranche. Domain owners retain current control until corresponding scoped source is ACTIVE and routed.

---

SECTION_ID: B087_REVIEW_AND_IMPLEMENTATION_GATE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- HUMAN_SOURCE_ADOPTION
- FUTURE_IMPLEMENTATION_BOUNDARY

RULE_TYPE: REQUIREMENT
RULE_ID: B087_DRAFT_CANNOT_AUTHORIZE_IMPLEMENTATION
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_CANDIDATE
STATEMENT: Runtime implementation for the proposed three-page Setup, new goals, holiday mutation, and manual standings must wait for the directly owning source decisions to be adopted, routed, and separately invoked for a defined implementation target.
RATIONALE: The current ACTIVE B077 target excludes these features and a DRAFT cannot change current truth.
ENFORCEMENT: Stop at source review while these gaps remain; validation, a draft PR, and this candidate do not supply adoption, implementation authority, merge, deployment, or production-data approval.

REVIEW_CHECK:
Owner review must explicitly decide position baseline effective timing, persistent individual value classification, VC target/actual meaning, OUTPUT-003 relationship, and the qualifying saved Allstate Activity reconciliation rule before implementation of those behaviors.

VALIDATION_NOTE:
No production migration, live write, preview data, deployment, IAM, credential change, Activity row visibility change, or deferred pyramid/pace calculation change is proposed in this source candidate.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- DRAFT_SOURCE_REVIEW

ACCEPTANCE_CRITERIA:
- The candidate remains DRAFT and non-controlling until an explicit owner source decision and repository promotion.
- Directly owning domain source retains goal, calendar, output, truth, computation, Activity, authorization, and Competition authority.
- The candidate names the current B077 exclusions and GOALS-001 and OUTPUT-003 conflicts without claiming implementation permission.
- Its routing entries identify candidate status and the exact source decisions needed before any implementation target is selected.
- No application code, production data, deployment, IAM, credential, or deferred calculation change accompanies this source draft.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_ADOPTION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B087_REMAINS_NONCONTROLLING_UNTIL_ADOPTION
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_CANDIDATE
STATEMENT: B087 remains non-controlling DRAFT source and cannot displace an ACTIVE owner or supply implementation authority.
RATIONALE: Proposed behavior and owner approval are separate from current source truth.
ENFORCEMENT: Read ACTIVE owning source and obtain an explicit adopted target decision before any implementation use.
