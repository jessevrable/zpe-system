DOC_ID: ZPE-BUILD-082
DOC_TITLE: B078 Runtime Firebase Authentication IAM Scope Amendment
DOC_TYPE: CHANGE
STATUS: DRAFT
VERSION: 0.1
CREATED_DATE: 2026-10-09
LAST_UPDATED: 2026-10-09
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_RUNTIME_FIREBASE_AUTH_IAM
- ZPE1_21505_PROJECT_CUSTOM_ROLE_CANDIDATE
- SOURCE_ONLY_AMENDMENT_BOUNDARY

OWNS:
- B082_B078_AUTH_ROLE_PLAN_CHANGE
- B082_PROJECT_IAM_ROLE_PERMISSION_BOUNDARY
- B082_SEPARATE_MUTATION_AND_MAINTENANCE_BOUNDARY
- B082_SOURCE_AND_OPERATIONS_ALIGNMENT_GATE
- B082_ACCEPTANCE_CHECK
- B082_FINAL_RULE

DOES_NOT_OWN:
- ZPE_APPLICATION_CUSTOM_ROLES_OR_DIRECT_USER_GRANTS
- APPLICATION_ROLE_SCOPE_OR_CAPABILITY_EXPANSION
- FIREBASE_AUTHENTICATION_PROVIDER_OR_SESSION_BEHAVIOR_CHANGE
- RUNTIME_CODE_OR_SCHEMA_CHANGE
- FIREBASE_CONFIGURATION_OR_USER_DATA_CHANGE
- PROJECT_IAM_ROLE_CREATION_OR_BINDING_EXECUTION
- FIRESTORE_BINDING_CHANGE
- CLOUD_RUN_BUILD_OR_DEPLOYMENT
- SOURCE_PROMOTION_PR_APPROVAL_OR_MERGE

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-BUILD-078
- ZPE-AUTH-004

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- app/docs/cloud-run-operations.md
- app/tests/cloud-run-packaging.test.mjs
- app/src/server/auth/session.ts

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_ONLY
- SCOPED_CHANGE
- B078
- FIREBASE_AUTHENTICATION
- PROJECT_IAM_CUSTOM_ROLE
- LEAST_PRIVILEGE
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B082_B078_AUTH_ROLE_PLAN_CHANGE
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_RUNTIME_FIREBASE_AUTH_IAM
- B078_RUNTIME_ACCOUNT_ROLE_PLAN

WORK_TYPE: SOURCE_DOCUMENT_CREATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
SECONDARY_CHANGE_EFFECTS:
- SOURCE_DOCUMENT_MODIFICATION
- IMPLEMENTATION_GATE_CHANGE
- INDEX_ROUTE_MAP_UPDATE

AMENDS:
- ZPE-BUILD-078.RUNTIME_IDENTITY_AND_FIRESTORE_CREDENTIAL_BOUNDARY.RUNTIME_IDENTITY_REQUIREMENTS
- ZPE-BUILD-078.BUILD_EXECUTION_PERMISSION_BOUNDARY.RUNTIME_ACCOUNT_LANE
- ZPE-BUILD-078.ACCEPTANCE_CHECK
- ZPE-BUILD-078 metadata item `DOES_NOT_OWN: CUSTOM_ROLES`

SUPERSEDES:
- Only the `roles/firebaseauth.admin` runtime account plan within the exact B078 hosting target after approved integration.

CONFLICTS_WITH:
- The current B078 v0.2 `roles/firebaseauth.admin` plan at lines 505 and 590 until integrated.
- Current `app/docs/cloud-run-operations.md` Admin-role prescription until aligned.
- Current `app/tests/cloud-run-packaging.test.mjs` Admin-role assertion until aligned.

OVERRIDE_TYPE: REPLACE
MIGRATION_REQUIRED: NO_DATA_OR_ROLE_MIGRATION; B078 integration and operations/test alignment required before any Auth IAM grant.
VALIDATION_REQUIRED: source grammar/status/routing/readback checks; current provider method and permission support checks; exact role-definition verification; independent review; human PR review.
INTEGRATION_TARGET: ZPE-BUILD-078 v0.2, same DOC_ID with approved version/date update; B000/B002 and applicable registry/dependency-map routes.
EXPIRATION_CONDITION: Material change to runtime Auth methods, provider permission/support semantics, B078 hosting scope, or inspected main before source integration requires re-evaluation.

STATEMENT:
For the exact `CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING` runtime account, replace the B078 plan to grant `roles/firebaseauth.admin` with a proposed project IAM custom role at `projects/zpe1-21505/roles/zpeRuntimeAuthSession`. Its included permissions are exactly `firebaseauth.users.createSession` and `firebaseauth.users.get`. This is a source proposal and does not create the role or bind it to any principal.

UNMODIFIED_SCOPE:
- The already verified, default-database-conditioned `roles/datastore.user` grant is unchanged.
- The application uses the same Google/Firebase authentication provider and existing session behavior.
- ZPE application custom roles, direct application grants, and role/scope/capability expansion remain excluded.
- Build and runtime identities remain separate; runtime has no build/deploy authority.

RULE_TYPE: CONTRACT
RULE_ID: B082_REPLACES_ONLY_B078_RUNTIME_FIREBASE_AUTH_ROLE_PLAN
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_RUNTIME_FIREBASE_AUTH_IAM
STATEMENT: If B082 is separately promoted to ACTIVE before integration, it narrowly replaces only the B078 runtime Firebase Auth IAM role choice. After human-reviewed integration, the accepting ACTIVE B078 controls that choice and B082 remains the traceable amendment; all other B078 and ZPE-AUTH-004 boundaries remain in force.
RATIONALE: A project IAM custom role for server session methods is distinct from ZPE application custom roles and cannot expand product authority.
ENFORCEMENT: Reject any interpretation that uses this source change to grant application roles, modify Firebase users/configuration, or expand runtime methods.

---

SECTION_ID: B082_PROJECT_IAM_ROLE_PERMISSION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ZPE1_21505_PROJECT_CUSTOM_ROLE_CANDIDATE
- CURRENT_RUNTIME_FIREBASE_SESSION_METHODS

PROPOSED_ROLE_RESOURCE: projects/zpe1-21505/roles/zpeRuntimeAuthSession
PROPOSED_TITLE: ZPE Runtime Auth Sessions
PROPOSED_DESCRIPTION: Create Firebase Auth session cookies and read users for revocation checks
PROPOSED_STAGE: GA
PROPOSED_INCLUDED_PERMISSIONS:
- firebaseauth.users.createSession
- firebaseauth.users.get

METHOD_EVIDENCE:
- `app/src/server/auth/session.ts` calls `createSessionCookie` for session creation.
- It calls `verifyIdToken(..., true)` and `verifySessionCookie(..., true)` for remote revocation/user-state checks.
- Official Identity Platform IAM mapping assigns CreateSessionCookie to `firebaseauth.users.createSession` and authenticated accounts lookup to `firebaseauth.users.get`.
- Official Google IAM support lists both permissions as supported in custom roles.

NO_FALLBACK:
- Do not add `roles/firebaseauth.admin`, `roles/firebaseauth.editor`, `roles/firebase.admin`, wildcard Firebase permissions, user/configuration mutation, project-discovery, or unrelated permissions to compensate for an unverified gap.
- Stop for new provider/source review if the current Admin SDK requires more than these two permissions. Do not silently widen the role.

RULE_TYPE: INVARIANT
RULE_ID: B082_EXACT_TWO_PERMISSION_AUTH_ROLE
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_RUNTIME_FIREBASE_AUTH_IAM
STATEMENT: The proposed project IAM role may contain only `firebaseauth.users.createSession` and `firebaseauth.users.get` for this current runtime method set.
RATIONALE: Current predefined Admin/Editor roles include Auth management capabilities outside the current session method set.
ENFORCEMENT: Stop before role creation or binding if provider support, current SDK behavior, role definition, or runtime methods no longer match this evidence.

---

SECTION_ID: B082_SEPARATE_MUTATION_AND_MAINTENANCE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PROJECT_IAM_ROLE_RESOURCE
- FUTURE_RUNTIME_ACCOUNT_BINDING
- ROLE_DRIFT_MAINTENANCE

FUTURE_SEQUENCE:
1. Human review and merge of the scoped source amendment, without cloud mutation. If the operations record and packaging test remain on the old Admin-role plan, mark that as a temporary, explicit alignment handoff; do not use the stale procedure or seek an Auth grant in that interval.
2. After separate human approval for the exact artifact writes and a human-reviewed merge, align and validate the operations record and packaging assertion; those artifacts are review evidence only and do not authorize an Auth IAM grant.
3. Recheck official method/permission support, installed Admin SDK behavior, project, runtime account, current role inventory and IAM policy.
4. Seek a distinct owner approval to create the exact project custom role; verify included permissions and audit result.
5. Seek a distinct owner approval to bind that exact role to the exact runtime service account; verify IAM and audit result.
6. Verify effective hosted Auth behavior only under later separately approved workload/deployment authority.

MAINTENANCE_RULE:
Any future session method or provider permission change requires a new source review and a separately approved role-definition update before use. No automated role update, fallback Admin grant, or retry is authorized by B082.

RULE_TYPE: REQUIREMENT
RULE_ID: B082_SOURCE_DOES_NOT_EXECUTE_AUTH_IAM
APPLIES_TO:
- PROJECT_IAM_ROLE_CREATION
- PROJECT_IAM_BINDING
STATEMENT: This source amendment authorizes neither IAM mutation; role creation and role binding are separate future owner decisions with independent prechecks and audit evidence.
RATIONALE: Source alignment, resource creation, principal binding, and effective workload use have different risk and verification surfaces.
ENFORCEMENT: Stop after source review until the exact next action is separately approved.

---

SECTION_ID: B082_SOURCE_AND_OPERATIONS_ALIGNMENT_GATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_AMENDMENT_BOUNDARY
- CURRENT_OPERATIONS_AND_TEST_ALIGNMENT

REQUIRED_ALIGNMENT:
- Integrate B082's exact role plan into B078 and route B082 through B000/B002 plus applicable REGISTRY-1/2 and GRAPH-002 entries.
- Preserve B078's ZPE application custom-role exclusion and clarify the generic metadata term without removing that product boundary.
- Before any Auth grant, replace the operations record's Admin-role prescription and packaging test's literal Admin-role assertion with the exact approved project IAM role and two permissions.
- Do not treat B078's historical six-file source PR containment as an allowlist for this new amendment.

SOURCE_PR_EXCLUSIONS:
- No runtime code, Firebase configuration, Auth users, Firestore documents, IAM resource, build, Cloud Run deployment, generated inventory, auto-approval, or merge in this source-only step.
- App operations/test artifacts require their own exact write authorization if not included in the future reviewed branch scope.

RULE_TYPE: INVARIANT
RULE_ID: B082_STALE_ADMIN_PRESCRIPTION_BLOCKS_AUTH_GRANT
APPLIES_TO:
- FUTURE_RUNTIME_AUTH_IAM_BINDING
STATEMENT: A runtime Auth IAM grant remains blocked while B078, current operations guidance, or packaging checks prescribe `roles/firebaseauth.admin` for the runtime account.
RATIONALE: Contradictory source and operational checks would make a role grant unreviewable.
ENFORCEMENT: Reconcile and validate the exact current files before seeking any Auth binding approval.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_ACCEPTANCE
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_RUNTIME_FIREBASE_AUTH_IAM

ACCEPTANCE_CRITERIA:
- The role candidate is project scoped to `zpe1-21505` and contains exactly the two named Firebase Auth permissions.
- B078's two `roles/firebaseauth.admin` runtime-plan references are replaced only through traceable, reviewed integration.
- ZPE product custom roles and direct application grants remain excluded; the existing conditioned Firestore grant remains unchanged.
- The operations record and packaging test are explicitly queued for exact alignment before Auth IAM binding.
- Source routes/status/metadata and applicable dependency map are consistent; all changed files are read back and validated.
- No role resource, binding, Firebase Auth operation, build, deployment, source promotion, or merge occurs from this proposal alone.

VALIDATION_STATEMENT:
B082 is ready only when a reviewer can identify the exact two-permission project IAM candidate, its narrowly replaced B078 role plan, unchanged product-authority boundaries, later artifact-alignment gate, and separate owner approvals for each future cloud mutation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_ONLY_AMENDMENT_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B082_RUNTIME_AUTH_IAM_REQUIRES_REVIEWED_SOURCE_AND_SEPARATE_MUTATIONS
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_RUNTIME_FIREBASE_AUTH_IAM
STATEMENT: The proposed least-privilege Firebase Auth project IAM role cannot be created, bound, or used merely because this draft exists or a source check passes.
RATIONALE: Human-reviewed source, operational alignment, resource creation, binding, and hosted verification are distinct checkpoints.
ENFORCEMENT: Preserve the current no-Auth-grant state until each exact later decision is made and verified.
