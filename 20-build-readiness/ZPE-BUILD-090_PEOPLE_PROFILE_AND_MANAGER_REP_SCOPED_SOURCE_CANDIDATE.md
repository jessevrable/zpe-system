DOC_ID: ZPE-BUILD-090
DOC_TITLE: People Profile and Manager Rep Scoped Source Candidate
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-11-04
LAST_UPDATED: 2026-11-05
LAST_APPROVED: 2026-11-05
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PEOPLE_PAGE_PRESENTATION
- PERSON_PROFILE_AND_REP_PARTICIPATION
- MANAGER_OWN_REP_ELIGIBILITY
- PEOPLE_GOALS_ENTRY_POINT

OWNS:
- B090_SOURCE_CANDIDATE_BOUNDARY
- B090_PEOPLE_TABLE_AND_PERSON_DIALOG
- B090_PERSON_PROFILE_AND_GOOGLE_CONNECTION
- B090_ACCESS_ROLE_AND_REP_PARTICIPATION
- B090_PERSON_GOALS_FACET_HANDOFF
- B090_VALIDATION_AND_ADOPTION_GATE
- B090_FINAL_RULE

DOES_NOT_OWN:
- OFFICIAL_GOAL_RESOLUTION_OR_CALCULATION
- AGENCY_TARGETS_ACTUALS_OR_PROJECTIONS
- MANAGER_TEAM_AUTHORITY
- LINKED_GOOGLE_EMAIL_REPLACEMENT
- PRODUCTION_DATA_OR_ACCOUNT_MUTATION
- RUNTIME_IMPLEMENTATION_OR_DEPLOYMENT_APPROVAL

DEPENDS_ON:
- ZPE-004
- ZPE-BUILD-077
- ZPE-BUILD-083
- ZPE-BUILD-084
- ZPE-BUILD-087
- ZPE-BUILD-089
- ZPE-AUTH-004

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-091

TAGS:
- PEOPLE
- AGENCY_SETUP
- PERSONAL_REP
- MANAGER
- SCOPED_AMENDMENT

---

SECTION_ID: B090_SOURCE_CANDIDATE_BOUNDARY
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- SOURCE_CREATION_CHECKPOINT
- SOURCE_ADOPTION_CHECKPOINT

CHECKPOINT_WORK_TYPE: Scoped CHANGE candidate for the People page, person profile, and Manager own-Rep participation.
CHECKPOINT_PATH: 20-build-readiness/ZPE-BUILD-090_PEOPLE_PROFILE_AND_MANAGER_REP_SCOPED_SOURCE_CANDIDATE.md
CHECKPOINT_DOC_ID_FAMILY: ZPE-BUILD; B000 identified B089 as next at the inspected base. The coordinated adoption package assigns B089 to Goals and B090 to People; the next unassigned number is B091.
CHECKPOINT_SCOPE: The original DRAFT preparation covered a local source candidate and implementation plan without runtime code, production data, publication, merge, or deployment. This checkpoint is historical context for the reviewed adoption candidate.
PLANNING_USE_APPROVAL: The earlier verified parent task requested local source-candidate and implementation-plan preparation for the owner-described People redesign. That DRAFT planning use did not adopt current truth.
SOURCE_ADOPTION_DECISION: On 2026-11-05 Jesse responded "lets get on it, I want to see some results" to the verified parent task's explicit question whether to adopt the People and Goals designs and build both together. This approves preparation of one coordinated source adoption package for the reviewed B089/B090 behavior. PR #310's earlier merge approval did not adopt either DRAFT. This branch's ACTIVE status and routes are provisional until separately authorized human-reviewed merge into main; no runtime, production-data, deployment, or merge approval follows from this source decision.
EXPIRATION_CONDITION: After adoption merge, this scoped amendment controls only its declared People and conditional Manager own-Rep scope until integrated or superseded; relevant source drift requires renewed review. The unmerged branch does not change main's current truth.
ID_COORDINATION: The parent task assigned B089 to Goals and B090 to People after verifying main at ce19564. This local integration candidate preserves B089's ownership of the shared B087/GOALS-001 daily resolution and private planning rules; B090 owns the People presentation and conditional own-Rep access handoff.

SOURCE_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT. This scoped amendment crosses existing People presentation, user setup, participation, role-permission, and goal-entry boundaries. It must remain independently traceable until the owners accept and integrate it.
AMENDS:
- ZPE-BUILD-065.AGENCY_SETUP_PAGE_IDENTITY_AND_LIFECYCLE_STATE
- ZPE-BUILD-065.ROLE_PERMISSION_ASSIGNMENT_ENTRY_POINT_BOUNDARY
- ZPE-BUILD-077.UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT
- ZPE-BUILD-077.VISIBLE_INTERACTION_AND_VALIDATION_CONTRACT
- ZPE-BUILD-077.OPTIONAL_REP_PROFILE_AND_CURRENT_REP_MAPPING_BOUNDARY
- ZPE-BUILD-077.VERIFIED_FIRST_SIGN_IN_LINKING
- ZPE-BUILD-083.B083_SINGLE_ROLE_AND_PARTICIPATION_BOUNDARY
- ZPE-BUILD-083.B083_UNIFIED_SAVE_AND_ONBOARDING_BOUNDARY
- ZPE-BUILD-083.B083_ADMIN_ADMISSION_AND_PERSONAL_CONTEXT_SEPARATION
- ZPE-BUILD-083.B083_CLIENT_CONTEXT_AND_HOME_BOUNDARY
- ZPE-BUILD-084.B084_WORKSPACE_AND_ACCESSIBILITY_BOUNDARY
- ZPE-BUILD-087.B087_SETUP_SURFACE_AMENDMENT
- ZPE-AUTH-004.DEFAULT_ROLE_STARTING_PROFILES
CONFLICTS_WITH: B083's express MANAGER participation exclusion, the currently unavailable MANAGER runtime workspace and empty MANAGER locked template, and the former People list/editor presentation. B089 separately owns the persistent own-Rep planner and the frozen launch-month individual daily-goal cutoff across B087 and GOALS-001; this candidate does not create competing planner-persistence or goal-resolution truth.
OVERRIDE_TYPE: SCOPED_REPLACEMENT_OF_DECLARED_PEOPLE_AND_MANAGER_BEHAVIOR_AFTER_ADOPTION_MERGE; no whole-document supersession or independent override of B089's Goals rules.
MIGRATION_REQUIRED: Preserve stable user, provider, Rep, mapping, position and goal identities; prior goal history and attribution; and existing verified first-sign-in bindings. No production migration or live data write is authorized here.
VALIDATION_REQUIRED: Formal source grammar, route/index/map and reference checks, vocabulary and complexity review, exact owner and shared Goals handoff review, independent read-only review tied to the exact integrated candidate head, and later isolated synthetic People and permission checks.
ACCEPTANCE_CRITERIA: B090_VALIDATION_AND_ADOPTION_GATE.ACCEPTANCE_CHECK.
INTEGRATION_TARGET: B065/B077/B083/B084/B087 for People workflow, AUTH-004 for the conditional Manager own-Rep capability profile, B089 for the separately owned private planning and frozen daily-goal cutoff, and the directly owning Identity, Lifecycle, and Goals contracts for their unchanged boundaries. Complete affected repository, work-type, behavior, authority, build-target and dependency routes before a source publication or merge, or obtain an ACTIVE source deferral for a specified route.
ADOPTION_BOUNDARY: A separately approved and reviewed source merge is required before this branch's ACTIVE scoped amendment changes current truth. The combined runtime request must be refreshed against merged source and a concrete shared launch month before activation. A local validation, implementation plan, or workflow result does not change an account, grant a permission, approve merge, or authorize deployment.

---

SECTION_ID: B090_PEOPLE_TABLE_AND_PERSON_DIALOG
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PEOPLE_PAGE_PRESENTATION

SCOPED_RULE:
The ADMIN People page presents one readable saved-state table with Name, Access role, Position, Status, Rep and Email columns. Name is the keyboard-selectable person control. Access role is the locked app role; Position is the independently assigned performance position used for goal defaults. Position never grants application access. Status uses the current server-derived setup state, and Rep reflects saved participation, not an unsaved checkbox. A missing position is shown as unconfigured, not zero. Search and status/role filters retain a clear path back to an already selected person.

SCOPED_RULE:
Selecting a person opens one accessible dialog with Profile as the default tab and Access and Goals as the other tabs. The dialog identifies the selected person and saved state, labels all controls, moves focus into the dialog, supports keyboard tab navigation and Escape through the unsaved-change guard, and returns focus to the originating table control on close. A small screen keeps tabs, field errors, Save and Discard reachable without clipped controls. An unsuccessful or uncertain save does not turn a draft into confirmed state or unlock another tab's action.

SCOPED_RULE:
Profile and Access edits use the existing protected, versioned unified user setup Save. Goals uses its separate dated position/goal commands and own conflict handling. Switching tabs, selecting another person, closing, or navigating while either facet has unsaved edits offers Save, Discard or Stay for the affected draft. An uncertain outcome retains the exact draft and request identity for readback or safe retry. A remote version conflict shows the latest saved value for review and never silently overwrites it.

---

SECTION_ID: B090_PERSON_PROFILE_AND_GOOGLE_CONNECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSON_PROFILE_AND_GOOGLE_CONNECTION

SCOPED_RULE:
Profile shows the user's name, approved Google email, hire date, optional pronouns and Rep participation. Hire date is visible and ADMIN-editable for every user; it may be Not set for a non-Rep and is required before a Rep can be saved as ready. Pronouns offer Not set, He/Him, She/Her and They/Them. They are stored as optional person information for a possible later messaging feature; this change sends no messages and does not add a messaging consumer. Existing Rep-profile hire dates remain readable and historically interpretable without a live backfill. The protected setup Save must present and persist one effective hire date per person across role/participation changes, preserve an existing saved Rep date unless explicitly edited, and reject a conflicting or missing Rep-required value rather than silently choosing between representations. The storage representation and any later migration require separate bounded design and authorization.

HIRE_DATE_REPRESENTATION_RULE:
The People read model uses one optional date-only effective hire date per person; the exact persistence field and collection remain a separate bounded design decision. The existing Rep-profile hireDate remains a compatibility value for current Rep readers and historical records. For a legacy user with no saved person value, read a hire date only from that same user's validated, same-agency preserved Rep identity; do not infer one from a name, email, position or unrelated Rep. For current saved Rep participation with an eligible validated Rep, differing effective and Rep values are a setup conflict: no ordinary Save may silently choose one, and an ADMIN must explicitly reconcile them under a versioned, audited Save. An explicit ADMIN hire-date edit must make the chosen value atomically observable to People and only that current participating Rep's compatible readers, without prescribing the new storage schema here. A former, retired, inactive or archived Rep profile is read-only history for this People edit: a nonparticipating user's new effective date may intentionally differ from that historical value without a setup conflict or historical rewrite. Enabling or re-enabling participation requires a valid effective date and an eligible same-user Rep; any divergence from a preserved Rep date requires an explicit ADMIN reconciliation in the protected enablement Save, never silent replacement or lifecycle reactivation. A missing date blocks Rep readiness. Hire-date conflicts affect only the optional personal Rep context and must not remove an otherwise valid non-Rep ADMIN or MANAGER's base account admission. A date-only ISO calendar value must not shift with time zone conversion. No bulk backfill, historical competition-snapshot rewrite or production data change follows from this source adoption.

SCOPED_RULE:
Provider binding, not an entered email, determines the displayed Linked state. A bound user's approved email is read-only. An unbound user may have an approved Google email entered or corrected through existing ADMIN setup validation, uniqueness, audit and version checks; entering it does not link the account. Matching verified first sign-in remains the only automatic link transition in this scope. Unlink, relink, transfer and linked-email replacement remain excluded.

---

SECTION_ID: B090_ACCESS_ROLE_AND_REP_PARTICIPATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MANAGER_OWN_REP_ELIGIBILITY

SCOPED_RULE:
Every user retains one locked access role. REP participation is required for a REP role; ADMIN and MANAGER may separately opt into their own Rep identity; VIEWER has no Rep participation in this scope. The Rep choice is a saved relationship, not a second role, a role-template union, a direct grant, or permission to act as another Rep. Changing from REP to MANAGER or ADMIN must preserve historical Rep and mapping lineage; current participation follows the saved choice and must not be inferred from old records.

MANAGER_OWN_PERMISSION_MAPPING:
- VIEW_HOME_REP_MODE with OWN_REP
- VIEW_OWN_ACTIVITY with OWN_REP
- EDIT_OWN_RECENT_ACTIVITY with OWN_REP
- VIEW_OWN_GOALS with OWN_REP
- VIEW_OWN_STATS with OWN_REP
- VIEW_PRIVATE_PLANNING with OWN_REP
- EDIT_OWN_PRIVATE_PLANNING with OWN_REP

SCOPED_RULE:
The scoped MANAGER own mapping is the same fixed seven-capability OWN_REP context already defined for an eligible participating ADMIN in B083. It is conditional on a confirmed saved MANAGER participation choice and is separate from the MANAGER locked-role base profile; it does not inherit ADMIN agency permissions or REP's optional shared/competition permissions. VIEW_PRIVATE_PLANNING and EDIT_OWN_PRIVATE_PLANNING allow only that Manager's own Rep planner, subject to B089's separately adopted private scenario visibility, persistence, write and calculation rules. B090 grants no official goal changes, another Rep's planning, planner storage design or planner persistence authority of its own. Until B089 is adopted, current private-planning source remains controlling. An eligible participating MANAGER may enter only existing personal Home, Activity, Goals and Stats surfaces for the Manager's verified own Rep. Resolve current allowed-user admission, a valid locked MANAGER assignment, exact same-agency primary mapping, eligible ACTIVE OPERATIONAL non-TEST Rep and each needed own capability on every protected request. A failed or incomplete optional Rep relationship fails closed for personal surfaces without changing otherwise valid base MANAGER account admission; base MANAGER workspace access remains the separately defined state. A nonparticipating MANAGER receives no personal context. This amendment does not activate team stats, team setup, cross-rep reads, official goal editing, exports or agency administration.

SCOPED_RULE:
The ADMIN unified Save remains the only user-visible setup transaction for participation, access, role and conditional Rep profile. It retains facet permissions, one-agency scope, expected setup version, provider/email integrity, exact-one mapping, bounded PENDING-to-ACTIVE onboarding, audit and last-effective-ADMIN checks. Enabling participation requires a complete Rep profile before personal surfaces can activate. Disabling participation removes current personal eligibility without deleting a Rep, mapping lineage, Activity, goals or history. Access deactivation denies both account and own-Rep context without destructive cleanup.

SCOPED_RULE:
MANAGER disable and re-enable follow B083's preserved-identity safeguards: disable retires only a currently validated own mapping and saves the server-controlled recovery fence; an inconsistent association permits clearing participation with audit but not repairing or mutating an untrusted Rep or mapping. The editor cannot clear the fence. Re-enable may restore only that user's exact preserved mapping after current checks pass; an unresolved association blocks it. A transition from REP or participating ADMIN to participating MANAGER must explicitly retain the same validated identity. No automatic Rep provisioning from a historical association, TEST conversion, inactive lifecycle reactivation, replacement mapping or silent account-state change is allowed.

---

SECTION_ID: B090_PERSON_GOALS_FACET_HANDOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PEOPLE_GOALS_ENTRY_POINT

SCOPED_RULE:
The Goals tab is visible for every selected person. When saved Rep participation is false, it displays exactly: "To set goals, please make this user a rep". The ADMIN must enable Rep on Profile and obtain a confirmed Save before Goals can show Rep controls. If saved Rep participation exists but setup or mapping is incomplete, Goals shows a protected setup-issue state and no editable goal values. Unsaved Rep changes never grant goal access.

SCOPED_RULE:
For an eligible saved Rep, Goals shows the selected current or next agency month, the assigned Position, static daily thresholds from that position, the effective monthly Sold Allstate Items goal and its source, and a link to Positions & goals for position-default edits. The Position selector lists the existing created, usable positions; no inactive/archive state or archive control is introduced. The ADMIN may assign or clear a position through the existing dated command and may set, clear or reset only that Rep's individual monthly Sold Allstate Items value. Blank fallback, explicit zero and unconfigured values remain distinct. Changing an effective month follows existing current/next-month rules, including a current-month change applying to the entire selected month without proration.

SCOPED_RULE:
At B089's frozen individual daily-goal cutoff, defined as the current agency month when that separately authorized runtime slice launches, People offers no individual daily-goal editor. B089 owns the rule prohibiting new individual daily writes from that fixed month, resolving later daily thresholds only from the dated Position, and preserving earlier-month calculations and stored individual history. B090 does not select or advance the cutoff month, erase prior values, redefine personal or competition formulas, or own private scenario persistence. Personal and competition consumers must use B089's same month-specific resolution after its separate adoption.

---

SECTION_ID: B090_VALIDATION_AND_ADOPTION_GATE
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- SOURCE_REVIEW
- IMPLEMENTATION_HANDOFF

ACCEPTANCE_CHECK:
- Table shows Access role and Position independently, saved status, Rep and approved email; filtered selection remains recoverable.
- Dialog Profile/Access/Goals keyboard, focus, mobile, unsaved, uncertain-save and conflict behavior is tested with synthetic users.
- Linked email is read-only and reports Linked only from provider binding; unlinked approved-email entry never claims a link.
- Hire date is visible and ADMIN-editable for every person, optional for non-Reps and required for saved Reps; validated legacy Rep dates are read without bulk backfill, current participating conflicts block silent resolution, and former Rep history is not rewritten by a non-Rep edit.
- Optional pronouns round-trip, including Not set, without any messaging action.
- REP remains required; ADMIN and MANAGER optional; VIEWER ineligible; Manager personal context has exactly the seven conditional OWN_REP capabilities above, never another Rep or undefined team powers; optional Rep failure does not remove valid base MANAGER admission.
- Last-effective-ADMIN, role transition, mapping, recovery fence, onboarding, inactive and setup-issue protections remain effective.
- Non-Rep Goals shows the exact prompt; a failed Rep Save never reveals goal controls; saved eligible Rep shows created positions and current effective goals.
- Current/next effective-month selection, monthly zero/fallback/reset and no-position state are distinguishable.
- B089 source and runtime tests verify the frozen current-at-launch agency month, later Position daily fallback, old-month reconstruction and no post-cutoff individual daily writes before this People candidate can be implemented; B090's Manager planner access follows B089's separately adopted private-scenario rules.
- No production account, Rep, goal, provider, audit or Activity record is changed during source preparation or synthetic validation.

REVIEW_GATE:
Validate this complete source and required routing changes, inspect new language and vocabulary findings, review changed-file containment and source complexity, and obtain independent read-only review against the current owning documents tied to the exact integrated candidate head. B089 owns the shared B087/GOALS-001 daily resolution; B090 consumes that rule for People. Human source adoption, runtime authorization, PR publication, merge and deployment remain separate decisions.

---

SECTION_ID: B090_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SCOPED_PEOPLE_SOURCE_ADOPTION
- MANAGER_OWN_REP_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B090_PEOPLE_SCOPE_REQUIRES_ADOPTION_MERGE
APPLIES_TO:
- B090_PEOPLE_AND_MANAGER_SCOPED_AMENDMENT
STATEMENT: After its separately approved adoption merge, this CHANGE controls only its declared People presentation, person profile, saved participation, and conditional Manager own-Rep access scope; B089 controls the shared daily-goal cutoff and private-planning rules, and existing owners retain every unlisted scope.
RATIONALE: A provisional branch, a source status field, or a validated proposal cannot change main's current truth or grant a live account permission.
ENFORCEMENT: Verify the adoption merge and B089 handoff before runtime activation; preserve same-agency ADMIN safeguards, versioned audit, own-Rep privacy, historical mappings, and the separately required deployment decision.
