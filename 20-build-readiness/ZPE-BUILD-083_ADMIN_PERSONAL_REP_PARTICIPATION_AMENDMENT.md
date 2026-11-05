DOC_ID: ZPE-BUILD-083
DOC_TITLE: Admin Personal Rep Participation Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.4
CREATED_DATE: 2026-10-15
LAST_UPDATED: 2026-10-27
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ADMIN_PERSONAL_REP_PARTICIPATION
- AGENCY_SETUP_PARTICIPATION_CONFIGURATION
- CONDITIONAL_OWN_REP_CAPABILITIES

OWNS:
- B083_SCOPED_AMENDMENT_CONTROL
- B083_SINGLE_ROLE_AND_PARTICIPATION_BOUNDARY
- B083_UNIFIED_SAVE_AND_ONBOARDING_BOUNDARY
- B083_ADMIN_ADMISSION_AND_PERSONAL_CONTEXT_SEPARATION
- B083_CLIENT_CONTEXT_AND_HOME_BOUNDARY
- B083_ACCEPTANCE_CHECK
- B083_REVIEW_AND_EXECUTION_BOUNDARY

DOES_NOT_OWN:
- CUSTOM_ROLE_EDITOR_OR_GENERAL_PERMISSION_RESOLUTION
- MULTIPLE_ASSIGNED_ROLES_OR_DIRECT_USER_CUSTOM_GRANTS
- IMPERSONATION_OR_CROSS_REP_ACTIVITY
- GENERAL_REP_LIFECYCLE_TRANSITIONS
- AUTOMATIC_PROVISIONING_OR_MIGRATION
- SHARED_OUTPUT_OR_COMPETITION_AUTHORITY
- GOOGLE_EMAIL_PROVIDER_OR_SESSION_SECURITY_CONFIGURATION
- CLOUD_IAM_OR_DEPLOYMENT
- SOURCE_PROMOTION_OR_MERGE_APPROVAL

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-004
- ZPE-AUTH-004
- ZPE-BUILD-063
- ZPE-BUILD-077

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.3

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-084
- ZPE-BUILD-087
- ZPE-BUILD-090

TAGS:
- SCOPED_CHANGE
- ADMIN
- OWN_REP
- AGENCY_SETUP
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B083_SCOPED_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- ADMIN_PERSONAL_REP_PARTICIPATION
- SOURCE_CHANGE_CONTROL

WORK_TYPE: SOURCE_DOCUMENT_MODIFICATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
AMENDS:
- ZPE-BUILD-077.UNIFIED_USER_SETUP_CONTRACT
- ZPE-BUILD-077.LOCKED_ROLE_TEMPLATE_AND_RUNTIME_SCOPE
- ZPE-BUILD-077.OPTIONAL_REP_PROFILE_AND_CURRENT_REP_MAPPING_BOUNDARY
- ZPE-BUILD-077.VERIFIED_FIRST_SIGN_IN_LINKING
- ZPE-BUILD-077.SAVED_OPERATIONAL_STATE_MODEL
- ZPE-BUILD-077.UNIFIED_SAVE_AND_OFFICIAL_COMPLETION_BOUNDARY
- ZPE-BUILD-077.EXPLICIT_IMPLEMENTATION_EXCLUSIONS
- ZPE-AUTH-004.DEFAULT_ROLE_TEMPLATE_BOUNDARIES
- ZPE-AUTH-004.DEFAULT_ROLE_STARTING_PROFILES
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG
- ZPE-BUILD-063.DEFAULT_HOME_MODE_AND_RESOLUTION_BOUNDARY

OVERRIDE_TYPE: EXTEND
CONFLICTS_WITH: NONE after applying this scoped amendment to the declared AMENDS sections.
SUPERSEDES: Only the REP-exclusive interpretations in the declared B077 participation, personal-production, role-transition, onboarding and saved-state sections; AUTH-004 inclusion of the seven own-production permissions below; and B063's unresolved Admin-own-rep Home context, solely for an explicitly configured, eligible ADMIN. All unrelated owning rules, including B077's producing-manager and dual-role exclusions, remain.
MIGRATION_REQUIRED: NO; absent participation remains disabled for ADMIN. Existing identities and records are not migrated or automatically provisioned.
VALIDATION_REQUIRED: Atomic-save, identity, admission, session, client, own-data, lifecycle, audit and last-Admin regression tests; source grammar, routing, governance and exact-head independent review.
INTEGRATION_TARGET: B077 participation/save/onboarding boundaries, AUTH-004 conditional ADMIN permission inclusion and B063 Admin-own-rep Home resolution. Until separately integrated under ZPE-002, this ACTIVE scoped amendment controls only its declared AMENDS scope and the owners retain all unrelated authority.
EXPIRATION_CONDITION: This amendment remains scoped current source until explicitly integrated or superseded. Relevant source, permission, identity or target drift requires renewed review before any further implementation or deployment.

HISTORICAL_CANDIDATE_APPROVAL:
The following 2026-10-15 decision records the original candidate scope; it is not the later source-adoption decision.
APPROVAL_SCOPE: Owner-requested combined source/application candidate and synthetic validation for explicit ADMIN personal Rep participation.
APPROVED_BY: Jesse through the verified parent task; owner message Sentinel_1ead646ff56c8191ad1d66f5cd7769b5.
APPROVED_DATE: 2026-10-15
PLANNING_USE_LIMIT: Only this isolated candidate, narrow prerequisite source reconciliation, regression evidence, independent review and draft PR preparation.
CURRENT_TRUTH_LIMIT: DRAFT planning use does not alter current ACTIVE owners or approve source promotion, merge, deployment, live provisioning or cloud mutation.

SOURCE_ADOPTION_DECISION:
Jesse explicitly approved the preparation batch on 2026-10-16 through the verified parent task: formally adopt the reviewed Admin-as-Rep behavior and make the documentation-only status/routing correction with independent review. This records that separate human source acceptance; successful tests, the earlier application merge and this document do not supply it.
SOURCE_ADOPTION_SCOPE: Promote this reviewed scoped amendment to ACTIVE and update only conflicting status/routing text and the three owning-source amendment pointers, preserving application bytes and the behavior and acceptance criteria below.
SOURCE_ADOPTION_LIMIT: Prepare a reviewable correction and independent evidence. This decision does not approve its merge, deployment, live account configuration, provisioning, new runtime changes or cloud mutation.

SKELETON_CHECKPOINT:
The accepted source uses one CHANGE at this stable path. Sections retain the reviewed single-role meaning, explicit participation, atomic persistence, Admin admission, scoped client context and acceptance criteria. B077, AUTH-004 and B063 identify this ACTIVE amendment; related routes distinguish scoped source authority from separate implementation, merge and deployment decisions.

---

SECTION_ID: B083_SINGLE_ROLE_AND_PARTICIPATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SINGLE_ASSIGNED_ROLE
- CONDITIONAL_OWN_REP_CAPABILITIES

ROLE_RULE:
An ADMIN retains exactly one assigned locked ADMIN role. Rep participation is a separately configured production relationship, not a second role, custom permission set, impersonation, role switch or direct custom grant. REP continues its existing required participation. MANAGER and VIEWER gain no participation behavior.

ADMIN_OWN_PERMISSION_MAPPING:
- VIEW_HOME_REP_MODE with OWN_REP
- VIEW_OWN_ACTIVITY with OWN_REP
- EDIT_OWN_RECENT_ACTIVITY with OWN_REP
- VIEW_OWN_GOALS with OWN_REP
- VIEW_OWN_STATS with OWN_REP
- VIEW_PRIVATE_PLANNING with OWN_REP
- EDIT_OWN_PRIVATE_PLANNING with OWN_REP

PERMISSION_RULE:
The locked ADMIN template includes only this fixed additional own-production permission profile for this slice. Every use additionally requires explicit saved ADMIN participation, valid current ADMIN assignment, current allowed-user admission, exactly one explicit current primary same-user/same-agency mapping and an ACTIVE OPERATIONAL non-TEST Rep. Existing permissions and compatible scopes remain required. This is not a union of role templates or authority from a historical Rep association.

RULE_TYPE: INVARIANT
RULE_ID: B083_ADMIN_PARTICIPATION_NEVER_GRANTS_ANOTHER_REP_CONTEXT
APPLIES_TO:
- ADMIN_PERSONAL_REP_PARTICIPATION
STATEMENT: Personal production resolves only the participating ADMIN's own uniquely mapped Rep; neither ADMIN title, client identifiers, agency scope nor Rep Profile existence permits another Rep's data or actions.
RATIONALE: Access role and production identity remain distinct without widening own-data scope.
ENFORCEMENT: Protected reads and writes re-resolve current participation, permissions, identity, mapping and lifecycle; existing recent self-edit and actor/owner trace boundaries remain.

---

SECTION_ID: B083_UNIFIED_SAVE_AND_ONBOARDING_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLICIT_PARTICIPATION_SAVE
- ATOMIC_REP_ONBOARDING
- PRESERVED_IDENTITIES

CONFIGURATION_RULE:
The existing protected Agency Setup editor exposes an explicit ADMIN participation choice, its saved state and conditional Rep display-name/hire-date fields. The normal one-user Save coordinates the choice and every required record under current B077 facet permissions, same-agency scope, version precondition, provider/email integrity, lifecycle and last-Admin checks. REP remains required; other roles cannot enable this choice. Under ACTIVE B084, a new participating ADMIN is created only through the complete atomic create with required conditional Rep fields; an unsaved choice or historical prepared ADMIN Draft never enables participation.

SAVE_RULE:
Incomplete enablement fails atomically without changing the confirmed ADMIN. An explicit complete Save may create one new stable Rep identity and mapping only when no preserved identity or contradictory association exists. It may reuse only that same user's validated stable identity and exact mapping. No client-selected Rep identifier, reassignment, guessed match, duplicate mapping, TEST conversion or inactive/archived lifecycle reactivation is allowed.

ONBOARDING_RULE:
The existing bounded PENDING-to-ACTIVE transition also applies to configured ADMIN participation. A linked ready user completes it in the protected Save. An unlinked ready user receives the existing version-bound activation authorization, bound to the actual assigned role and participation as well as user, agency, approved email, Rep, mapping and setup version. First verified matching sign-in consumes it atomically with binding, activation and audit. Changes invalidate incompatible authorization. No additional lifecycle transition or automatic enrollment is included.

DISABLE_RULE:
Explicitly disabling participation removes personal eligibility and retires its validated current mapping without deleting or replacing user, provider, Rep identity, profile, mapping lineage or Activity/audit history. If the optional association is already inconsistent, disabling while retaining ADMIN may clear only participation and preserve the unresolved association with audit meaning; it must not repair or mutate an untrusted Rep/mapping. That Save also persists a server-controlled personal-setup recovery fence, preserved across ordinary saves and role changes, which denies subsequent personal eligibility or new identity creation even if all old pointers are missing. The editor cannot clear this fence; any recovery requires separately authorized identity review outside this slice. Re-enabling may restore only that exact preserved mapping after all current checks pass; an unresolved association still blocks re-enable. Rep lifecycle is preserved. Ordinary REP role transitions retain existing safeguards; a transition into participating ADMIN must be explicit, retain the same validated identity and preserve last-Admin protection.

AUDIT_RULE:
The atomic setup audit records prior/resulting participation, actual assigned role, acting user and affected user/Rep. Failed save or audit commits nothing. Ordinary own Activity continues to record actual acting user separately from owner Rep; this slice creates no elevated amendment action or shared-output propagation.

---

SECTION_ID: B083_ADMIN_ADMISSION_AND_PERSONAL_CONTEXT_SEPARATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADMIN_ACCESS_PRESERVATION
- OPTIONAL_PERSONAL_ELIGIBILITY

ADMISSION_RULE:
Provider UID, approved Google email, active operational user, current ADMIN assignment and existing Agency Setup permissions continue to control Admin admission. Participation never weakens those checks. Optional Rep completeness, mapping or lifecycle failures do not convert an otherwise valid linked ADMIN's base account into Draft, Setup issue or inactive access and do not hide Agency Setup.

PERSONAL_FAILURE_RULE:
A missing, ambiguous, foreign, stale, inactive, archived or TEST Rep context denies personal production and displays a separate Rep setup problem. It does not grant fallback Rep identity or agency-scoped Activity. Existing ordinary REP saved-state and admission behavior remains unchanged.

STATE_RULE:
Admin user access state and personal Rep availability are distinct confirmed projections. Unsaved participation is clearly marked and cannot grant access. Save failure preserves the confirmed account and dirty editor. Inactive user access always denies both contexts and preserves history.

RULE_TYPE: REQUIREMENT
RULE_ID: B083_SOLE_ADMIN_MUST_SURVIVE_OPTIONAL_REP_FAILURE
APPLIES_TO:
- ADMIN_ADMISSION_AND_PERSONAL_CONTEXT_SEPARATION
STATEMENT: Enabling, disabling or losing optional personal Rep eligibility must not silently remove the sole valid Admin's Agency Setup access; explicit access deactivation and role change retain the existing last-operational-Admin guard.
RATIONALE: Optional production setup cannot become an administrative lockout path.
ENFORCEMENT: Test incomplete enablement rollback and subsequent Rep-only failures separately from base identity/provider/role failures.

---

SECTION_ID: B083_CLIENT_CONTEXT_AND_HOME_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SEPARATELY_SCOPED_PERSONAL_CONTEXT
- EXISTING_PERSONAL_SURFACES

CONTEXT_RULE:
An ADMIN session keeps its ADMIN access role and Agency Setup scope/capabilities. Eligible personal participation is returned as a separate OWN_REP context with the fixed seven capabilities and resolved Rep identity. An agency capability list must not substitute for that context. Server action checks remain authoritative on every request.

HOME_RULE:
An eligible participating ADMIN may use the existing Home Rep Mode and existing own Activity, personal Goals and Stats surfaces for that personal context, retaining Agency Setup navigation. An ADMIN without eligible participation receives no personal Home widgets; B087_SETUP_SURFACE_AMENDMENT and B087_AGENCY_ACTUALS_AMENDMENT control its narrow read-only agency Home presentation and Home navigation; its default landing remains Agency Setup. B087_SETUP_SURFACE_AMENDMENT also defines the separate ADMIN official-goal management facet without personal Rep participation. Agency Home and official management visibility do not supply OWN_REP identity, another Rep's private planning, an Operating Overview implementation or a Home mode switcher.

PRIVATE_PLANNING_RULE:
VIEW_OWN_GOALS alone grants no planning edit. The separately named OWN_REP private-planning permissions cover only the existing session-local personal target controls and readback; they grant no official-goal editing, cross-Rep planning, shared visibility or new persistence. Ordinary REP behavior is preserved while its fixed permission representation explicitly includes those existing source-defined controls.

CLIENT_RULE:
After confirmed self-setup Save, refresh the session. Identity or participation changes reset personal repositories, pending-response ownership and private-planning state so stale rows or drafts cannot cross contexts. Agency Setup and B087 official Goals management editor lifetime follows the actual account, agency and access role, independently of optional personal eligibility, so background personal-context loss cannot discard an unsaved administrative edit. Only the personal facet resets with personal eligibility; administrative drafts retain their existing actor, entity, period, saved-version and current-permission protections and never submit automatically. A session refresh does not manufacture own access from browser state.

SOURCE_BOUNDARY:
B087 controls only its declared official-goal management and compact agency Home amendments. This pointer does not adopt candidate source, authorize runtime implementation, change a live assignment or approve deployment; the applicable human source and runtime decisions remain separate.

---

SECTION_ID: B083_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ADMIN_PARTICIPATION_REGRESSION
- PRESERVED_BOUNDARIES

ACCEPTANCE_CRITERIA:
- Existing ADMIN without explicit participation retains Admin access and has no personal Rep authority, including with historical associations.
- Participating ADMIN retains one ADMIN role and Agency Setup while personal endpoints resolve only its own eligible Rep.
- Incomplete enablement and failed transaction/audit preserve confirmed account and all authoritative records.
- Admin admission survives later optional Rep/mapping failure; personal access fails closed.
- Disable and explicit re-enable preserve stable identities, mapping lineage and history without lifecycle reactivation.
- First-sign-in activation is role/participation/version-bound and atomic.
- Inactive/TEST users, inactive/archived/TEST Reps, duplicate/foreign mappings, stale versions, invalid role assignments and invalid email/provider context remain denied.
- Last-Admin, global uniqueness, linked-email immutability, ordinary REP behavior, self-edit dates and actor/owner attribution remain protected.
- Session DTO, Home/Activity/personal Goals/Stats, personal repository lifetime and Setup Save agree on the same confirmed personal context.
- B087 official Goals management remains available to an otherwise valid same-agency ADMIN without personal participation or after optional personal-context loss; personal data remains separately protected.
- Same-account administrative edits survive personal-context refresh, while account, agency, access-role or edit-authority changes apply the existing administrative draft protections.
- No custom editor, permission catalog expansion beyond the fixed mapping, migration, live provisioning, cloud write, deployment or shared-output authority is included.

---

SECTION_ID: B083_REVIEW_AND_EXECUTION_BOUNDARY
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- CANDIDATE_REVIEW
- HUMAN_PROMOTION_BOUNDARY

STATEMENT:
This ACTIVE amendment records the separately owner-adopted Admin personal Rep behavior within its declared AMENDS scope. B077, AUTH-004 and B063 remain controlling for unrelated scope. Source adoption supplies no independent standing execution authority and is not evidence of deployment or live account configuration; any further application changes, merge, deployment or live configuration require their applicable human decisions.

RULE_TYPE: REQUIREMENT
RULE_ID: B083_REQUIRES_SOURCE_AND_CANDIDATE_ACCEPTANCE
APPLIES_TO:
- ADMIN_PERSONAL_REP_PARTICIPATION_CANDIDATE
STATEMENT: Source promotion, application merge, deployment and live account configuration require their applicable human decisions; tests, governance, independent review and a draft PR are evidence only.
RATIONALE: Candidate preparation and production authority are separate.
ENFORCEMENT: Preserve unresolved findings and raw validation status; stop publication on actual source/authority drift, unsupported claims, missing exact-head review or out-of-scope changes.
