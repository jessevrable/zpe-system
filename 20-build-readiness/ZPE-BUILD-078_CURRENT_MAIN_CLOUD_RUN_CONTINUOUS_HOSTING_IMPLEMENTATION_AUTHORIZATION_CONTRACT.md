DOC_ID: ZPE-BUILD-078
DOC_TITLE: Current Main Cloud Run Continuous Hosting Implementation Authorization Contract
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.3
CREATED_DATE: 2026-07-17
LAST_UPDATED: 2026-10-09
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_CHANGE
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION
- B066_PRODUCTION_DEPLOYMENT_AND_ENVIRONMENT_GAP_AMENDMENT
- SINGLE_SERVICE_CLOUD_RUN_HOSTING_BOUNDARY
- MAIN_ONLY_CONTINUOUS_DEPLOYMENT_BOUNDARY
- KEYLESS_RUNTIME_SERVICE_IDENTITY_BOUNDARY
- EXPLICIT_KEYLESS_BUILD_EXECUTION_IDENTITY_BOUNDARY
- REGIONAL_MANUAL_SOURCE_TRANSPORT_BOUNDARY
- SEPARATE_BUILD_AND_RUNTIME_AUTHORITY
- SERVER_ONLY_FIRESTORE_HOSTING_BOUNDARY
- FIREBASE_AUTHORIZED_DOMAIN_OWNER_HANDOFF
- HOSTED_VERIFICATION_ROLLBACK_AND_DISABLEMENT_BOUNDARY
- FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY
- SOURCE_ONLY_CHANGE_PR_CONTAINMENT

OWNS:
- B078_PURPOSE_AND_SOURCE_ROUTING
- B066_AMENDMENT_CONTROL
- OFFICIAL_PROVIDER_EVIDENCE_BOUNDARY
- CURRENT_IMPLEMENTATION_EVIDENCE_BOUNDARY
- IMPLEMENTATION_TARGET_AND_STATE
- FUTURE_ALLOWED_ARTIFACT_CLASS_BOUNDARY
- APPLICATION_PACKAGING_BOUNDARY
- CLOUD_RUN_SERVICE_BOUNDARY
- RUNTIME_IDENTITY_AND_FIRESTORE_CREDENTIAL_BOUNDARY
- BUILD_EXECUTION_IDENTITY_DECISION_BOUNDARY
- BUILD_EXECUTION_PERMISSION_BOUNDARY
- MANUAL_SOURCE_TRANSPORT_BOUNDARY
- TRIGGER_BUILD_IDENTITY_BOUNDARY
- INITIAL_CREATE_IAM_SCOPE_BOUNDARY
- LEGACY_ACCOUNT_DISPOSITION
- ENVIRONMENT_AND_SECRET_BOUNDARY
- MAIN_ONLY_CONTINUOUS_DEPLOYMENT_BOUNDARY
- FIREBASE_AUTHENTICATION_HOSTING_COMPATIBILITY_BOUNDARY
- FIRESTORE_AND_APPLICATION_AUTHORIZATION_PRESERVATION_BOUNDARY
- HOSTED_VERIFICATION_BOUNDARY
- OPERATIONS_DOCUMENTATION_BOUNDARY
- EXPLICIT_IMPLEMENTATION_EXCLUSIONS
- FUTURE_IMPLEMENTATION_STOP_CONDITIONS
- SOURCE_PR_CONTAINMENT
- B078_VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- CURRENT_SOURCE_PR_RUNTIME_IMPLEMENTATION
- CURRENT_SOURCE_PR_DEPLOYMENT_EXECUTION
- GOOGLE_CLOUD_RESOURCE_CREATION_IN_THIS_PR
- FIREBASE_CONFIGURATION_CHANGE_IN_THIS_PR
- APPLICATION_FEATURE_BEHAVIOR
- APPLICATION_PRODUCT_RELEASE_APPROVAL
- GENERAL_AVAILABILITY_OR_PRODUCTION_RELEASE
- CUSTOM_DOMAIN_OR_DNS
- LOAD_BALANCER_CDN_OR_CLOUD_ARMOR
- KUBERNETES_GKE_COMPUTE_ENGINE_OR_CLOUD_SQL
- VPC_OR_PRIVATE_NETWORK_ARCHITECTURE
- MULTI_REGION_STAGING_OR_PREVIEW_ENVIRONMENTS
- MULTIPLE_CLOUD_RUN_SERVICES
- GENERAL_DEPLOYMENT_FRAMEWORK
- TERRAFORM_OR_BROAD_INFRASTRUCTURE_AS_CODE
- FIRESTORE_SCHEMA_OR_DATA_MIGRATION
- FIRESTORE_SECURITY_RULES
- DIRECT_BROWSER_FIRESTORE_ACCESS
- NEW_AUTHENTICATION_PROVIDERS
- ZPE_ROLE_SCOPE_PERMISSION_OR_CAPABILITY_EXPANSION
- ZPE_APPLICATION_CUSTOM_ROLES
- USER_ONBOARDING_BEYOND_B077
- MANAGER_OR_VIEWER_RUNTIME_EXPANSION
- LOCAL_ACTIVITY_PERSISTENCE_REMOVAL
- ACTIVITY_FORMULA_OR_DOWNSTREAM_CONSUMER_CHANGE
- REPORT_EXPORT_COMPENSATION_CRM_ALLSTATE_COMPETITION_OR_NOTIFICATION_WORK
- CUSTOM_MONITORING_PLATFORM
- SOURCE_PROMOTION_APPROVAL
- BRANCH_APPROVAL
- PR_APPROVAL
- MERGE_APPROVAL
- AUTO_APPROVAL
- AUTO_MERGE

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-REGISTRY-5
- ZPE-GRAPH-1
- ZPE-GRAPH-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-052
- ZPE-BUILD-063
- ZPE-BUILD-064
- ZPE-BUILD-065
- ZPE-BUILD-066
- ZPE-BUILD-067
- ZPE-BUILD-068
- ZPE-BUILD-069
- ZPE-BUILD-070
- ZPE-BUILD-071
- ZPE-BUILD-072
- ZPE-BUILD-073
- ZPE-BUILD-074
- ZPE-BUILD-075
- ZPE-BUILD-076
- ZPE-BUILD-077
- ZPE-APP-001
- ZPE-APP-002
- ZPE-IDENTITY-001
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-005

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-082_B078_RUNTIME_FIREBASE_AUTHENTICATION_IAM_SCOPE_AMENDMENT.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- app/package.json
- app/docs/cloud-run-operations.md
- app/cloudbuild.yaml
- app/tests/cloud-run-packaging.test.mjs
- app/next.config.mjs
- app/src/auth/firebase-client.ts
- app/src/server/firebase/admin.ts
- app/src/server/auth/session.ts
- app/src/app/api/auth/session/route.ts
- app/src/app/api/agency-setup/route.ts
- app/src/app/api/august-mvp/activity-truth/route.ts

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- SCOPED_CHANGE
- IMPLEMENTATION_AUTHORIZATION
- CLOUD_RUN
- CONTINUOUS_DEPLOYMENT
- SERVICE_IDENTITY
- BUILD_EXECUTION_IDENTITY
- REGIONAL_SOURCE_TRANSPORT
- APPLICATION_DEFAULT_CREDENTIALS
- SERVER_ONLY_FIRESTORE
- FIREBASE_AUTHENTICATION
- HOSTED_VERIFICATION
- ROLLBACK
- SOURCE_ONLY

---

SECTION_ID: B078_PURPOSE_AND_SOURCE_ROUTING
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_CHANGE
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION
- SOURCE_ROUTING

STATEMENT:
ZPE-BUILD-078 creates the bounded source change and future implementation authorization required to host the current merged ZPE application on one Google Cloud Run service without expanding product behavior, application authority, Firestore meaning, authentication providers, or release status.

TARGET_PATH:
20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md

WORK_TYPE:
SOURCE_DOCUMENT_CREATION

PRIMARY_CHANGE_CLASSIFICATION:
SCOPED_CHANGE_DOCUMENT

SECONDARY_CHANGE_EFFECTS:
- IMPLEMENTATION_GATE_CHANGE
- SOURCE_DOCUMENT_MODIFICATION
- INDEX_ROUTE_MAP_UPDATE

ROUTING_IMPACT:
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-BUILD-066
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-GRAPH-002

CURRENT_AMENDMENT_WORK_TYPE:
SOURCE_DOCUMENT_MODIFICATION

CURRENT_AMENDMENT_SCOPE:
The 2026-09-25 in-place B078 amendment selects one explicit keyless build identity and one exact regional source-transport boundary, separates build, runtime, provider service-agent, and human-caller authority, and updates only B000, B002, REGISTRY-1, REGISTRY-2, and GRAPH-002 routing. B066 is not edited and remains controlling outside the bounded hosting target.

NON_GOALS:
- IMPLEMENT_CURRENT_RUNTIME_CODE_IN_THIS_SOURCE_PR
- DEPLOY_FROM_THIS_SOURCE_PR
- CREATE_OR_CHANGE_GOOGLE_CLOUD_RESOURCES_IN_THIS_SOURCE_PR
- CHANGE_FIREBASE_CONFIGURATION_IN_THIS_SOURCE_PR
- CLAIM_GENERAL_RELEASE
- CREATE_GENERAL_DEPLOYMENT_DOCTRINE

RULE_TYPE: AUTHORIZATION
RULE_ID: B078_IS_SOURCE_ONLY_FUTURE_IMPLEMENTATION_AUTHORIZATION
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- B078_SOURCE_PR
STATEMENT: B078 authorizes only a later, separately invoked implementation after human-reviewed merge; the B078 source PR must remain source-only.
RATIONALE: Source authorization, implementation execution, deployment execution, cloud-resource mutation, review, and merge are separate decisions.
ENFORCEMENT: Reject B078 source changes that include app, package, lockfile, Dockerfile, workflow, environment, generated, Firebase, credential, or cloud-resource artifacts.

---

SECTION_ID: B066_AMENDMENT_CONTROL
SECTION_TYPE: CHANGE
SECTION_SCOPE:
- B066_PRODUCTION_DEPLOYMENT_AND_ENVIRONMENT_GAP_AMENDMENT
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING

CHANGE_TARGET:
- ZPE-BUILD-066.REQUIRED_SOURCE_GAPS_BEFORE_IMPLEMENTATION_EXECUTION
- ZPE-BUILD-066.READINESS_BOUNDARY_AND_PHASE_HANDOFF
- ZPE-BUILD-066.VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ZPE-BUILD-066.ACCEPTANCE_CHECK
- ZPE-BUILD-066.FINAL_RULE

CHANGE_SUMMARY:
B078 resolves the `PRODUCTION_DEPLOYMENT_AND_ENVIRONMENT_GAP` only for the exact `CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING` target and only within the scope, preconditions, exclusions, verification, and human-invocation boundaries declared here.

UNCHANGED_SCOPE:
- B066 remains controlling for the August MVP surface set and all other source gaps.
- B066 remains source-only and does not itself authorize implementation execution.
- B078 does not convert `AUGUST_TEAM_ROLLOUT_MVP` into a general release target.
- Deployment, environment, release, monitoring, and operations work outside the B078 target remain blocked.

RULE_TYPE: PRECEDENCE
RULE_ID: B078_CONTROLS_ONLY_THE_BOUNDED_B066_HOSTING_GAP
APPLIES_TO:
- PRODUCTION_DEPLOYMENT_AND_ENVIRONMENT_GAP
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Within the exact B078 hosting target, B078 controls the bounded resolution of the B066 deployment/environment gap; B066 continues to control every non-amended scope.
RATIONALE: A scoped change must not silently repeal unrelated readiness blockers.
ENFORCEMENT: Treat deployment or rollout work outside B078 as blocked even when B078 is ACTIVE and merged.

---

SECTION_ID: OFFICIAL_PROVIDER_EVIDENCE_BOUNDARY
SECTION_TYPE: EVIDENCE
SECTION_SCOPE:
- OFFICIAL_GOOGLE_CLOUD_GUIDANCE
- OFFICIAL_FIREBASE_GUIDANCE
- OFFICIAL_NEXTJS_GUIDANCE

EVIDENCE_DATE:
2026-07-17

OFFICIAL_SOURCES_REVIEWED:
- https://cloud.google.com/run/docs/container-contract
- https://cloud.google.com/run/docs/configuring/services/service-identity
- https://cloud.google.com/run/docs/securing/service-identity
- https://cloud.google.com/run/docs/continuous-deployment
- https://cloud.google.com/run/docs/authenticating/public
- https://cloud.google.com/run/docs/configuring/min-instances
- https://cloud.google.com/run/docs/configuring/services/environment-variables
- https://cloud.google.com/run/docs/configuring/services/secrets
- https://cloud.google.com/run/docs/logging
- https://cloud.google.com/run/docs/managing/revisions
- https://cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration
- https://cloud.google.com/firestore/docs/security/iam
- https://firebase.google.com/docs/admin/setup
- https://firebase.google.com/docs/auth/admin/manage-cookies
- https://firebase.google.com/docs/auth/web/google-signin
- https://firebase.google.com/docs/projects/api-keys
- https://nextjs.org/docs/app/getting-started/deploying
- https://nextjs.org/docs/app/guides/self-hosting

EVIDENCE_SUMMARY:
- Cloud Run requires the ingress container to listen on the injected `PORT` and bind to `0.0.0.0`.
- Cloud Run service identity supplies ADC to Google client libraries and should use a dedicated user-managed service account with only required permissions.
- A public Cloud Run request boundary is compatible with separate application authentication and authorization.
- Cloud Run can connect a GitHub repository and branch to a Cloud Build trigger for continuous deployment.
- Minimum instances default to zero; retaining zero supports scale-to-zero and avoids idle request-based instance charges.
- Cloud Run sends request, container, and system logs to Cloud Logging and retains immutable revisions that can receive rollback traffic.
- Firebase recommends ADC for Admin SDK applications running on Cloud Run without credential environment variables.
- Firebase web configuration is public project/app identification, not server authorization; browser data authority must still be protected separately.
- Next.js supports Node.js and Docker deployment, and standalone output is an officially supported minimal container packaging path.
- `NEXT_PUBLIC_` variables are inlined during `next build`, so the four Firebase web values and hosted Activity mode must be present in the production build boundary.

EVIDENCE_LIMIT:
Provider documentation controls current provider mechanics only. Repository ACTIVE source controls ZPE meaning, behavior, identity, authorization, truth, and implementation authority.

RULE_TYPE: VALIDATION
RULE_ID: FUTURE_IMPLEMENTATION_MUST_REVERIFY_OFFICIAL_PROVIDER_REQUIREMENTS
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: The future implementation must reverify current official Google Cloud, Firebase, and Next.js guidance before changing code or cloud resources.
RATIONALE: Provider mechanics can change after this evidence date.
ENFORCEMENT: Stop and report any official-provider conflict with B078 instead of silently overriding repository source.

---

SECTION_ID: CURRENT_IMPLEMENTATION_EVIDENCE_BOUNDARY
SECTION_TYPE: EVIDENCE
SECTION_SCOPE:
- CURRENT_MAIN_IMPLEMENTATION_EVIDENCE
- HOSTING_GAP_EVIDENCE

VERIFIED_BASE_COMMIT:
0c0768dcdc145fcaaf5c57dd5671f61bafb17030

CURRENT_IMPLEMENTATION_EVIDENCE:
- Application source root is `app/`.
- `app/package.json` uses Next.js `16.2.9`, Node `>=20.9.0`, pnpm, `next build`, and `next start`.
- `app/next.config.mjs` has no standalone output or hosting-specific configuration.
- No Dockerfile, `.dockerignore`, Cloud Run service definition, deployment workflow, or continuous-deployment trigger file exists.
- Firebase browser Auth consumes `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, and `NEXT_PUBLIC_FIREBASE_APP_ID`.
- Firebase Admin initialization already selects `applicationDefault()` when explicit key material is absent.
- Server session cookies are HttpOnly, SameSite Lax, path `/`, secure in production, and revalidated server-side.
- Agency Setup and operational identity use server-only Firebase Admin Firestore access and fail closed.
- Activity Truth is selected by `NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE=firestore` but its current REST credential path requires an access token or service-account key material and does not yet accept attached Cloud Run ADC.
- The browser imports Firebase Authentication but does not import the Firestore client SDK.
- `.gitignore` does not currently provide an environment-file exclusion, while app documentation prohibits committing `.env.local` and credential material.
- Existing GitHub workflows govern source and repository operations; none deploys the application.

EVIDENCE_RULE:
Implementation observations are constraints and gap evidence only. They do not become product doctrine or independent implementation authority.

---

SECTION_ID: IMPLEMENTATION_TARGET_AND_STATE
SECTION_TYPE: AUTHORIZATION
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY

TARGET_ID:
CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING

TARGET_STATE:
AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY

TARGET_SUMMARY:
Host the current merged ZPE Next.js application from `app/` on one public-reachable Google Cloud Run service in `us-central1` in the same Google Cloud/Firebase project, using keyless attached service identity, server-only Firestore, a stable standard Cloud Run HTTPS URL, a verified initial deployment from merged `main`, and continuous deployment of later merged `main` commits only.

AUTHORIZATION_PRECONDITIONS:
- B078 has been human-reviewed and merged into `main`.
- A human explicitly invokes implementation for `CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING`.
- The implementation branch starts from current merged `origin/main` and does not deploy unmerged code.
- Current official Google Cloud, Firebase, and Next.js guidance is reverified.
- The existing Firebase/Firestore project identity and intended `us-central1` Cloud Run region are confirmed without exposing secret values.
- No critical Firestore security-rule, organization-policy, billing, identity, or provider contradiction is found.
- Owner actions and IAM changes are explicit, reviewable, and limited to this service.

AUTHORIZATION_RULE:
B078 authorizes the future implementation and one initial verified deployment only inside the following sections. It does not execute that work now and does not approve a future PR or merge.

---

SECTION_ID: FUTURE_ALLOWED_ARTIFACT_CLASS_BOUNDARY
SECTION_TYPE: AUTHORIZATION
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- FUTURE_ALLOWED_ARTIFACT_CLASSES

FUTURE_ALLOWED_ARTIFACT_CLASSES:
- Minimal Next.js production packaging configuration under `app/`.
- One minimal `app/Dockerfile` or a smaller officially supported Cloud Run packaging method selected after verification.
- One minimal `app/.dockerignore`.
- Minimal ignore-file hardening required to prevent environment or credential files from entering source or container build context.
- Minimal production start, port, host-interface, static-asset, and standalone-output changes proven necessary.
- Minimal Activity Truth credential-path change required to use attached service identity and ADC without access-token or private-key runtime configuration.
- Minimal non-secret configuration wiring required for the existing Firebase project and Firestore mode.
- Focused packaging, credential-boundary, auth/session, protected-route, and hosted smoke validation.
- Minimal operator documentation required by B078.
- One Cloud Run service, one dedicated runtime service account, one separate dedicated keyless build/deploy service account, required narrowly scoped IAM bindings, one exact regional source-staging bucket, one build repository/trigger connection, and related provider-managed build/image resources required by the official Cloud Run continuous-deployment path; each cloud mutation requires separate future approval and invocation.

ARTIFACT_LIMIT:
Every changed artifact must be necessary for the B078 target and traceable to an acceptance check. Existing application feature behavior must remain unchanged.

RULE_TYPE: AUTHORIZATION
RULE_ID: B078_ARTIFACT_CLASSES_ARE_NARROW_AND_NECESSARY
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Future implementation may touch only the smallest repository and cloud artifact classes necessary to package, host, verify, operate, and continuously deploy the current merged app.
RATIONALE: Hosting must not become a vehicle for product, schema, authorization, or infrastructure expansion.
ENFORCEMENT: Stop when a proposed artifact cannot be traced to a B078 requirement.

---

SECTION_ID: APPLICATION_PACKAGING_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NEXTJS_PRODUCTION_PACKAGING
- CLOUD_RUN_CONTAINER_CONTRACT

PACKAGING_REQUIREMENTS:
- Build from repository application source root `app/`.
- Use the committed lockfile and a reproducible production dependency install.
- Run the production Next.js build and production server, not the development server.
- Bind the ingress process to `0.0.0.0` and the Cloud Run-provided `PORT`.
- Include required Next.js standalone, static, and public assets when standalone output is selected.
- Run as a non-root container user when the selected official packaging path supports it.
- Exclude `.git`, `.next`, dependency caches, local environment files, credentials, tests not required at runtime, and other non-runtime build context through a minimal `.dockerignore`.
- Preserve Node.js compatibility with `app/package.json` and current official Next.js support.
- Prove the container starts and serves the existing application locally before cloud deployment.

PACKAGING_NON_GOALS:
- GENERAL_CONTAINER_PLATFORM
- MULTI_CONTAINER_SERVICE
- LOCAL_DEVELOPMENT_REPLACEMENT
- APPLICATION_FEATURE_REWRITE

RULE_TYPE: INVARIANT
RULE_ID: CLOUD_RUN_CONTAINER_MUST_SATISFY_PORT_AND_INTERFACE_CONTRACT
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: The production ingress process must listen on the injected port and all container network interfaces.
RATIONALE: A container that listens only on localhost or a fixed incompatible port cannot serve Cloud Run traffic.
ENFORCEMENT: Block deployment until the built image passes the local container startup and HTTP response check.

---

SECTION_ID: CLOUD_RUN_SERVICE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SINGLE_SERVICE_CLOUD_RUN_HOSTING_BOUNDARY
- STABLE_STANDARD_HTTPS_URL
- COST_CONTROLLED_SCALING

SERVICE_REQUIREMENTS:
- Exactly one Cloud Run service.
- Region `us-central1`.
- The same Google Cloud project used by the current Firebase Authentication and Firestore application.
- The standard stable Cloud Run HTTPS service URL.
- Public request reachability sufficient to open the app and Google sign-in surface.
- Application authentication and authorization remain the authority for protected data and actions.
- Minimum instances `0` with request-based billing unless current official provider requirements prove that combination invalid.
- An explicit low maximum-instance bound selected and recorded during implementation for this internal pre-release service.
- No CPU-always-on, background worker, or local persistent-disk assumption.
- No general-availability, public-release, or production-completeness claim.

SCALING_DECISION_RULE:
The future implementation must choose the smallest maximum-instance setting that preserves initial verification and safe revision replacement, record the exact value and cost tradeoff, and stop for owner direction if official guidance makes the choice materially broader than this bounded internal service.

PUBLIC_REACHABILITY_RULE:
Public Cloud Run reachability grants only the ability to request the application URL. It grants no ZPE identity, role, scope, capability, Firestore authority, Activity authority, or Agency Setup authority.

---

SECTION_ID: RUNTIME_IDENTITY_AND_FIRESTORE_CREDENTIAL_BOUNDARY
SECTION_TYPE: AUTHORIZATION
SECTION_SCOPE:
- KEYLESS_RUNTIME_SERVICE_IDENTITY_BOUNDARY
- APPLICATION_DEFAULT_CREDENTIALS
- SERVER_ONLY_FIRESTORE

RUNTIME_IDENTITY_REQUIREMENTS:
- Create or select exactly one dedicated user-managed Cloud Run runtime service account for this service.
- Attach that service account as the Cloud Run service identity.
- Grant only permissions proven necessary for current server-side Firestore reads/writes and current Firebase session-cookie operations.
- For the separate runtime account, retain the existing `(default)`-database-conditioned `roles/datastore.user` Firestore binding and plan only the separately approved project IAM role `projects/zpe1-21505/roles/zpeRuntimeAuthSession`, containing exactly `firebaseauth.users.createSession` and `firebaseauth.users.get` for current Firebase session operations; do not grant `roles/firebaseauth.admin`, Owner, Editor, build, or deploy authority.
- Create the project IAM role resource and bind it to the exact runtime account only after two separate owner approvals, fresh provider/SDK and IAM checks, and operational guidance/test alignment; verify the role definition, binding, audit evidence, and later effective hosted session behavior under separately authorized workload execution. Stop on any added runtime method or permission need.
- Keep deploy/build authority separate from runtime data authority.
- Grant the deployer or build identity `iam.serviceAccounts.actAs` only on the runtime identity when required by the official deploy path.
- Validate effective runtime permissions by successful hosted auth/session, Agency Setup, and Activity checks and by expected fail-closed outcomes.

CREDENTIAL_REQUIREMENTS:
- Use Cloud Run service identity and ADC for Firebase Admin and Firestore.
- Do not create, download, upload, commit, mount, or depend on a service-account JSON key.
- Do not set `GOOGLE_APPLICATION_CREDENTIALS` on Cloud Run.
- Do not use an owner-user ADC credential in hosted runtime.
- Do not store raw access tokens, Firebase ID tokens, session cookies, private keys, or credential files in source, build configuration, service environment, logs, or documentation.
- Convert the Activity Truth route from its current access-token/private-key-only credential boundary to the smallest ADC-compatible server path.
- Preserve the same-project invariant between Firebase client configuration, Firebase Admin, Activity Truth, and Firestore.

RULE_TYPE: INVARIANT
RULE_ID: HOSTED_FIRESTORE_MUST_USE_ATTACHED_IDENTITY_AND_ADC
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Every hosted server-side Firestore operation must authenticate through the attached runtime identity and ADC, with no downloadable key or user credential dependency.
RATIONALE: Keyless workload identity is the owner-approved credential posture and the official Google-managed runtime pattern.
ENFORCEMENT: Stop deployment if any hosted Firestore or Firebase Admin path still requires access-token, client-email/private-key, JSON-key, ADC-file, or owner-user credential configuration.

---

SECTION_ID: BUILD_EXECUTION_IDENTITY_DECISION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- EXPLICIT_KEYLESS_BUILD_EXECUTION_IDENTITY

APPROVED_BUILD_IDENTITY:
zpe-cloud-build-deployer@zpe1-21505.iam.gserviceaccount.com

BUILD_IDENTITY_DECISION:
- Exactly one dedicated user-managed, keyless build/deploy service account is selected for ZPE build execution.
- The initial manual Cloud Build and any later approved main trigger must each explicitly select this account.
- An implicit default, `639744871483-compute@developer.gserviceaccount.com`, and `639744871483@cloudbuild.gserviceaccount.com` are not ZPE build execution identities.
- The build account has no Firestore, Firebase Authentication, runtime-data, or service-account-key authority; it remains separate from `zpe-cloud-run-runtime@zpe1-21505.iam.gserviceaccount.com`.
- Account creation is a future, separately approved cloud mutation, not an action performed by this source amendment.

READ_ONLY_DECISION_EVIDENCE_2026_09_25:
- Authoritative current Cloud Build default-account checks selected the Compute default account; that account is not selected for ZPE by owner decision, rather than because it is technically unusable.
- The legacy Cloud Build account was absent from inspected build and trigger selectors. Its provisioning under the effective organization policy remains an unresolved provider contradiction.
- Current Google Cloud guidance recommends a user-specified, least-privilege build account. Provider mechanics must be reverified before implementation.
- This evidence does not claim that either default account is disabled or that cloud configuration has changed.

OFFICIAL_PROVIDER_REFERENCES:
- https://docs.cloud.google.com/build/docs/cloud-build-service-account
- https://docs.cloud.google.com/build/docs/securing-builds/configure-user-specified-service-accounts

RULE_TYPE: CONTRACT
RULE_ID: B078_EXPLICIT_BUILD_IDENTITY_REQUIRED
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: ZPE manual and later approved trigger builds must explicitly run as the exact dedicated keyless build account, never an implicit, Compute-default, or legacy Cloud Build account.
RATIONALE: Build authority must be deliberate, reviewable, and separated from runtime data authority.
ENFORCEMENT: Stop before any build or trigger creation if the selected account, keyless posture, or effective selection cannot be proven.

---

SECTION_ID: BUILD_EXECUTION_PERMISSION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEDICATED_BUILD_PERMISSION_LANE
- CLOUD_BUILD_SERVICE_AGENT_LANE
- RUNTIME_PERMISSION_LANE
- HUMAN_CALLER_PERMISSION_LANE

DEDICATED_BUILD_ACCOUNT_FUTURE_GRANT_BOUNDARY:
- `roles/logging.logWriter` on project `zpe1-21505` for `CLOUD_LOGGING_ONLY`.
- `roles/artifactregistry.writer` only on `projects/zpe1-21505/locations/us-central1/repositories/cloud-run-source-deploy`.
- `roles/iam.serviceAccountUser` only on `zpe-cloud-run-runtime@zpe1-21505.iam.gserviceaccount.com`.
- Conditional `roles/storage.objectViewer` only on `gs://zpe1-21505_us-central1_cloudbuild` if provider verification proves the selected build account is the effective source-fetch principal.
- The narrowest provider-verified Cloud Run create/update/read authority under INITIAL_CREATE_IAM_SCOPE_BOUNDARY.
- Every grant requires separate future approval and effective-permission verification before use.

DEDICATED_BUILD_ACCOUNT_PROHIBITIONS:
- No Owner, Editor, Cloud Run Admin, Firebase Admin, Firestore role, Service Account Token Creator, project-wide Storage Admin, project-wide Artifact Registry Admin, `roles/cloudbuild.builds.builder`, provider service-agent role, runtime-data role, or service-account key.
- No broad fallback role may compensate for an unverified permission gap.

CLOUD_BUILD_SERVICE_AGENT_LANE:
- Retain only the provider-managed Cloud Build service-agent role on the provider service agent.
- Add no application deployment, runtime, Firestore, or Firebase role to the service agent.

RUNTIME_ACCOUNT_LANE:
- `zpe-cloud-run-runtime@zpe1-21505.iam.gserviceaccount.com` remains separate with the existing `(default)`-database-conditioned `roles/datastore.user` binding and the proposed project IAM role `projects/zpe1-21505/roles/zpeRuntimeAuthSession`, containing exactly `firebaseauth.users.createSession` and `firebaseauth.users.get`, for current runtime-only Firebase session methods; the custom role resource and its binding each require a separate later owner approval.
- Do not use `roles/firebaseauth.admin` or `roles/firebaseauth.editor` as a fallback; stop if provider or installed Admin SDK behavior requires additional permissions. Maintain role definition only through renewed source review and separately approved cloud mutation.
- Grant no build or deploy authority to the runtime account.

HUMAN_CALLER_AND_TRIGGER_ADMINISTRATOR_LANE:
- Verify the human submitter's effective Cloud Build invocation permission, `serviceusage.services.use`, and `iam.serviceAccounts.actAs` on the selected build account.
- Verify caller source-bucket creation and upload authority separately before the first local-source build.
- Verify later trigger administration permissions separately before any trigger action.
- Do not assign a redundant role when existing effective authority already supplies the required permission; document the effective permission and scope instead.
- Caller authority does not become build-account authority.

RULE_TYPE: CONTRACT
RULE_ID: B078_BUILD_RUNTIME_AUTHORITY_SEPARATED
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: The dedicated build account, provider service agent, runtime account, and human caller must have separate, narrowly scoped authority, with no build-account Firebase or Firestore access and no runtime-account deployment authority.
RATIONALE: A successful build or deployment must not silently expand application data or provider-agent privileges.
ENFORCEMENT: Reject broad-role fallbacks, principal conflation, unverified effective permissions, and any grant outside a separately approved future mutation.

---

SECTION_ID: MANUAL_SOURCE_TRANSPORT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REGIONAL_LOCAL_SOURCE_SUBMISSION
- EXACT_SOURCE_STAGING_BUCKET

APPROVED_FUTURE_SOURCE_TRANSPORT:
- Initial local-source submission uses `us-central1`.
- The only approved source-staging bucket is `gs://zpe1-21505_us-central1_cloudbuild`; the exact source prefix is `gs://zpe1-21505_us-central1_cloudbuild/source`.
- The bucket must be separately created and verified before the first build in location `us-central1`, with uniform bucket-level access, public access prevention, no public access, and an object lifecycle deleting source objects after 7 days.
- The bucket holds source objects only: no build logs, application data, credentials, or unrelated artifacts.
- Build logs remain in Cloud Logging through `options.logging: CLOUD_LOGGING_ONLY`; no build logs are stored in the source bucket.
- The human caller uploads source after separate verification of bucket-creation and upload authority.
- Grant the selected build account exact-bucket `roles/storage.objectViewer` only if current provider verification proves it is the effective source-fetch principal; grant no broad Storage role and stop on a different material principal boundary.
- Bucket creation, IAM, lifecycle configuration, and first upload are separate future implementation mutations.
- The first build must use an explicit regional staging path and must not allow Cloud Build to silently create an unreviewed default bucket.

APPROVED_FUTURE_COMMAND_SHAPE:
`gcloud builds submit --region=us-central1 --gcs-source-staging-dir=gs://zpe1-21505_us-central1_cloudbuild/source --service-account=zpe-cloud-build-deployer@zpe1-21505.iam.gserviceaccount.com`

COMMAND_LIMIT:
This is a future command shape only; it contains no live substitutions or credentials and does not authorize execution in this source PR.

OFFICIAL_PROVIDER_REFERENCE:
https://docs.cloud.google.com/sdk/gcloud/reference/builds/submit

RULE_TYPE: CONTRACT
RULE_ID: B078_LOCAL_SOURCE_BUCKET_EXPLICIT
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: The first local-source build requires the exact separately approved regional source bucket, controls, prefix, and explicit build account before submission.
RATIONALE: An implicit staging bucket or principal would bypass the reviewed source-transport and IAM boundary.
ENFORCEMENT: Stop if the bucket is absent, controls or principal differ, caller authority is unverified, or current provider behavior requires materially different transport.

---

SECTION_ID: TRIGGER_BUILD_IDENTITY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MAIN_ONLY_CONTINUOUS_DEPLOYMENT
- EXPLICIT_TRIGGER_BUILD_IDENTITY

TRIGGER_REQUIREMENTS:
- A future GitHub main trigger must explicitly select `zpe-cloud-build-deployer@zpe1-21505.iam.gserviceaccount.com` in trigger configuration.
- The trigger's selected account controls trigger-build execution. A YAML `serviceAccount` field is not proof of trigger configuration and does not override the account selected on the trigger.
- No trigger may be created until the initial merged-main deployment and hosted verification pass.
- Any GitHub/Developer Connect connection and possible Secret Manager implications require a separate later trigger decision and approval.
- No PR, feature-branch, tag, or preview trigger is authorized.
- No trigger creation occurs in this source amendment.

OFFICIAL_PROVIDER_REFERENCE:
https://docs.cloud.google.com/build/docs/automating-builds/create-manage-triggers

RULE_TYPE: CONTRACT
RULE_ID: B078_TRIGGER_ACCOUNT_MUST_MATCH_APPROVED_BUILD_IDENTITY
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Any later approved main trigger must explicitly select the same dedicated build account used by the initial manual build.
RATIONALE: Build YAML alone does not establish the effective identity of trigger-invoked builds.
ENFORCEMENT: Stop trigger creation or execution if the configured account is missing, implicit, Compute-default, legacy, or different from the approved account.

---

SECTION_ID: INITIAL_CREATE_IAM_SCOPE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FIRST_CLOUD_RUN_SERVICE_CREATION
- POST_CREATE_IAM_REVIEW

INITIAL_CREATE_SCOPE:
- Before `zpe-system` exists, `run.services.create` is checked on its parent project/location; a service-resource binding cannot authorize creation of a nonexistent service.
- A temporary project-scoped `roles/run.developer` grant to the dedicated build account may be reviewed solely for initial creation, subject to separate human approval and provider verification.
- This source PR grants nothing and does not authorize Cloud Run Admin.
- After successful creation and initial verification, require a separate review of whether the project grant can be removed and replaced with the narrowest supported service-level update/read grant.
- Do not promise post-create narrowing until current provider mechanics and effective permissions prove it feasible; stop instead of silently retaining broader scope.

OFFICIAL_PROVIDER_REFERENCE:
https://docs.cloud.google.com/run/docs/reference/rest/v2/projects.locations.services/create

RULE_TYPE: CONTRACT
RULE_ID: B078_INITIAL_SERVICE_CREATE_REQUIRES_PARENT_SCOPE
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Initial service creation requires separately approved and provider-verified parent-scope authority, followed by a distinct post-create scope review.
RATIONALE: A future service-level binding cannot satisfy the parent-checked create permission.
ENFORCEMENT: Stop if initial scope is unapproved or post-create narrowing is assumed without evidence; Cloud Run Admin and silent indefinite project scope are prohibited.

---

SECTION_ID: LEGACY_ACCOUNT_DISPOSITION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- LEGACY_CLOUD_BUILD_ACCOUNT
- READ_ONLY_PROVIDER_CONTRADICTION

DISPOSITION:
RETAIN UNSELECTED — NO ZPE USE — PROVIDER CONTRADICTION DOCUMENTED

LEGACY_EVIDENCE_AND_BOUNDARY:
- `639744871483@cloudbuild.gserviceaccount.com` is Google-owned, currently unselected and unused by ZPE, and absent from the inspected build and trigger selectors.
- Its existing provider-created role remains untouched; no ZPE grant is added and no ZPE build or trigger may select it.
- Legacy provisioning under the effective policy remains an unresolved provider contradiction. Optional Google Support or provider escalation is separate.
- Do not claim the account is universally disabled and do not automatically revoke it.
- This disposition authorizes no IAM cleanup.

RULE_TYPE: CONTRACT
RULE_ID: B078_LEGACY_ACCOUNT_NOT_ZPE_SELECTED
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Retain the Google-owned legacy account unselected and unchanged, and never select it for a ZPE build or trigger.
RATIONALE: The owner selected a separate keyless account while the observed legacy provisioning contradiction remains unresolved.
ENFORCEMENT: Stop on any proposed legacy selection, new ZPE grant, or automatic revocation; route provider escalation separately.

---

SECTION_ID: ENVIRONMENT_AND_SECRET_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PUBLIC_FIREBASE_CLIENT_CONFIGURATION
- NON_SECRET_RUNTIME_CONFIGURATION
- SECRET_HANDLING

REQUIRED_PUBLIC_BUILD_CONFIGURATION:
- NEXT_PUBLIC_FIREBASE_API_KEY
- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
- NEXT_PUBLIC_FIREBASE_PROJECT_ID
- NEXT_PUBLIC_FIREBASE_APP_ID
- NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE with value `firestore`

PUBLIC_CONFIGURATION_RULES:
- `NEXT_PUBLIC_` values are production build inputs because Next.js inlines them into browser assets during `next build`.
- The four Firebase web values are public application/project identification, not Firestore or ZPE authority.
- Public configuration values must identify the same existing Firebase project as the Cloud Run service and runtime Firestore target.
- Firebase API-key restrictions must remain appropriate for the Firebase web client.

SERVER_CONFIGURATION_RULES:
- Use only additional non-secret server configuration proven necessary, such as an explicit non-default Firestore database ID.
- Prefer platform-provided project identity where the official SDK supports it.
- Do not duplicate the same project identifier across new variables without a proven need.
- Do not enable local smoke identity, visual-QA bypass, access-token, or private-key environment paths in the hosted service.

SECRET_RULES:
- Use Secret Manager only for a value that is genuinely secret and proven necessary after ADC and public Firebase configuration are accounted for.
- No application secret is assumed necessary for the initial manual build or hosted runtime. Any later GitHub/Developer Connect or Secret Manager implication for a trigger requires its own decision and approval.
- Never commit `.env.local`, raw tokens, cookies, Firebase ID tokens, ADC files, private keys, or service-account keys.
- Documentation may list environment names and public/non-secret classification but must not include live values.

---

SECTION_ID: MAIN_ONLY_CONTINUOUS_DEPLOYMENT_BOUNDARY
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- MAIN_ONLY_CONTINUOUS_DEPLOYMENT
- INITIAL_VERIFIED_DEPLOYMENT
- REVISION_TRACEABILITY

WORKFLOW_ID:
CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_WORKFLOW

WORKFLOW_TRIGGER:
- Human-reviewed implementation PR merged to `main`.
- One explicit initial deployment from the verified merged `main` commit.
- Later commit pushed to the configured GitHub `main` branch after continuous deployment is enabled.

WORKFLOW_STEPS:
1. Verify the source commit is reachable from current `origin/main` and is not a feature-branch-only or draft-PR commit.
2. Build the `app/` container from the committed reproducible packaging boundary.
3. Run required build and pre-deploy validation.
4. Create a new immutable Cloud Run revision with the bounded service configuration and attached runtime identity.
5. Require provider deployment health success before the new revision receives the intended serving traffic.
6. Record the source commit, build result, service, region, revision, and verification result.
7. Preserve the last healthy revision and its rollback path when build, deploy, startup, or hosted verification fails.

WORKFLOW_OUTPUT:
- Verified standard Cloud Run HTTPS service URL.
- Deployed commit and revision evidence.
- Continuous-deployment trigger limited to GitHub `main`.
- Last healthy revision remains identifiable and recoverable.

FAILURE_BOUNDARY:
- A failed feature branch or draft PR must never deploy.
- A failed build or deployment must not silently replace the last healthy revision.
- A new revision that fails required hosted verification must be rolled back or have traffic restored to the preceding healthy revision.
- Continuous deployment must not merge, approve, or repair source automatically.

RULE_TYPE: INVARIANT
RULE_ID: ONLY_MERGED_MAIN_MAY_DEPLOY
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_WORKFLOW
STATEMENT: Initial and continuous deployments must build only commits merged to GitHub `main`.
RATIONALE: The hosted runtime must not outrun repository review and merge authority.
ENFORCEMENT: Configure the repository trigger for exact `main` matching and reject manual feature-branch deployment under B078.

---

SECTION_ID: FIREBASE_AUTHENTICATION_HOSTING_COMPATIBILITY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FIREBASE_GOOGLE_SIGN_IN
- SERVER_SESSION_COOKIE
- AUTHORIZED_DOMAIN_OWNER_HANDOFF

AUTHENTICATION_REQUIREMENTS:
- Preserve the existing Google provider and Firebase web client configuration.
- Add the deployed Cloud Run hostname to Firebase Authentication Authorized domains through a documented owner action when current Firebase configuration requires it.
- Preserve in-memory client Auth persistence and exchange the fresh Firebase ID token through the existing same-origin server session route.
- Preserve HttpOnly, SameSite Lax, path `/`, secure-in-production session cookie behavior.
- Verify session creation, refresh/load, sign-out, invalid/revoked/expired handling, and same-origin request protection on the Cloud Run HTTPS origin.
- Preserve verified Google email and exact prepared-user matching for B077 first sign-in.
- Preserve stable provider UID authority after binding.
- Preserve no public self-enrollment and no arbitrary first-signer bootstrap behavior.

AUTHORIZED_DOMAIN_HANDOFF:
The Cloud Run hostname is an explicit owner-controlled Firebase console or supported CLI configuration step. Repository code must not claim that the hostname is authorized until the owner action and hosted sign-in verification succeed.

---

SECTION_ID: FIRESTORE_AND_APPLICATION_AUTHORIZATION_PRESERVATION_BOUNDARY
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SERVER_ONLY_FIRESTORE
- APPLICATION_AUTHORIZATION_PRESERVATION
- FAIL_CLOSED_HOSTED_BEHAVIOR

PRESERVATION_REQUIREMENTS:
- Keep every Firestore SDK or REST operation in server-only code.
- Introduce no browser Firestore SDK import, direct browser collection access, credential, or Firestore authority.
- Preserve current authenticated server-session resolution on protected requests.
- Preserve same-agency checks and actor, action, target, role, scope, capability, access-state, lifecycle, mapping, and test-state validation.
- Preserve ADMIN-only Agency Setup access and mutation boundaries.
- Preserve REP own-Activity access and current-rep self-entry boundaries.
- Preserve unknown, ambiguous, inactive, test, unauthorized, missing, stale, invalid, and provider-unavailable outcomes as protected states rather than zero performance or fallback access.
- Preserve Firestore mode without browser-local fallback.
- Preserve current Firestore schema, record semantics, data, indexes, security rules, and downstream non-consumption boundaries.
- Perform no data migration.

RULE_TYPE: INVARIANT
RULE_ID: PUBLIC_HOSTING_MUST_NOT_BECOME_PUBLIC_DATA_AUTHORITY
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Public reachability of the Cloud Run URL must not widen any application data, action, role, scope, Agency Setup, or Activity authority.
RATIONALE: Provider ingress and ZPE operational authorization are separate authority lanes.
ENFORCEMENT: Hosted tests must demonstrate unauthenticated and unauthorized fail-closed behavior before the target is accepted.

---

SECTION_ID: HOSTED_VERIFICATION_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- INITIAL_DEPLOYMENT_VERIFICATION
- HOSTED_AUTHORIZATION_VERIFICATION
- ROLLBACK_VERIFICATION

PRE_DEPLOY_VALIDATION:
- Dependency install from committed lockfile succeeds.
- Lint, type checking, focused auth/session, Agency Setup, Activity, and production build validation succeed.
- Production container builds, starts locally, listens on the supplied port and `0.0.0.0`, and serves required static assets.
- Container inspection finds no `.env.local`, raw token, private key, JSON key, ADC file, or credential material.
- Repository inspection confirms no browser Firestore import.

HOSTED_VALIDATION:
- The standard Cloud Run HTTPS URL responds over HTTPS and exposes no custom-domain claim.
- An unauthenticated user can reach the sign-in surface but cannot receive protected Activity, Agency Setup, identity, role, scope, or Firestore data.
- Existing Jesse Vrable ADMIN Google sign-in completes through Firebase and creates/resolves the secure server session.
- The ADMIN session opens Agency Setup through the existing server authority boundary.
- Existing persistent awaiting-REP state remains present and is not recreated, migrated, or lost.
- A REP or unauthenticated context cannot open ADMIN Agency Setup.
- Activity remains protected by session, mapping, lifecycle, scope, and capability checks.
- Firestore-backed Activity reads/writes use the runtime service identity and ADC and do not use browser-local fallback.
- Same-origin session protection behaves correctly on the hosted origin.
- Desktop and narrow viewport checks preserve usable sign-in, navigation, Activity protected states, and Agency Setup layout.
- Cloud Logging exposes request, container, startup, and failure evidence without credential or sensitive payload logging.
- The deployed Git commit and Cloud Run revision are recorded.

ROLLBACK_VALIDATION:
- Identify the preceding healthy revision.
- Demonstrate the documented provider-supported command or console path for routing traffic back to that revision.
- Do not mutate Firestore data, schema, identity, or Firebase configuration as part of rollback verification.
- Record that rollback changes serving revision only and does not reverse data already written by the application.

VALIDATION_RESULT_RULE:
Hosted URL availability alone is insufficient. Target acceptance requires protected-state, auth/session, ADMIN, awaiting-REP, Activity, log, revision, responsive, and rollback evidence.

---

SECTION_ID: OPERATIONS_DOCUMENTATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOSTING_OPERATOR_HANDOFF
- DEPLOYMENT_OPERATIONS

REQUIRED_DOCUMENTATION:
- Prerequisites and enabled provider services.
- Exact project, region, service, build context, branch, and standard URL discovery steps without credential values.
- One-time owner console or supported CLI steps.
- Firebase Authorized domains owner step.
- Runtime service-account purpose and exact granted roles with least-privilege rationale.
- Build/deploy identity purpose and separation from runtime data authority.
- Exact dedicated build account, keyless posture, and explicit manual-build and later trigger selection.
- Separate build-account, provider service-agent, runtime-account, human caller, and trigger-administrator authority lanes with effective permission and scope evidence.
- Exact regional source-staging bucket/prefix, seven-day lifecycle, uniform bucket-level access, public access prevention, source-fetch principal verification, and caller upload authority.
- Initial Cloud Run parent-scope create grant approval and separate post-create narrowing review; no silent broad-role fallback.
- Legacy and Compute-default non-selection, with the unresolved legacy provider contradiction preserved.
- Public and non-secret environment names, build-time versus runtime classification, and same-project invariant.
- Any Secret Manager reference by name only when a genuine secret is proven necessary.
- Initial deployment and main-only continuous-deployment verification.
- Deployed commit and revision identification.
- Cloud Logging access and safe diagnostic guidance.
- Rollback to the preceding healthy revision.
- Disabling the service or removing serving traffic without deleting Firestore or Firebase data.
- Scale-to-zero, maximum-instance choice, billing, budget-alert recommendation, and cost limitations.
- Known limitations, including cold starts, no custom domain, no staging, no preview environment, no multi-region architecture, and no broad release claim.

DOCUMENTATION_LIMIT:
Operator documentation must not include secret values, raw tokens, cookies, Firebase ID tokens, ADC files, private keys, service-account keys, live data, or unreviewed destructive commands.

---

SECTION_ID: EXPLICIT_IMPLEMENTATION_EXCLUSIONS
SECTION_TYPE: CONSTRAINT
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- IMPLEMENTATION_EXCLUSIONS

EXCLUDED:
- Custom domain or DNS configuration.
- Load balancer, CDN, or Cloud Armor.
- Kubernetes, GKE, Compute Engine, or Cloud SQL.
- VPC architecture or private-network redesign.
- Multi-region deployment.
- Staging or preview environments.
- Multiple Cloud Run services.
- Terraform, broad infrastructure as code, or a generalized deployment framework.
- Secret migration unrelated to this service.
- Firestore schema redesign, data migration, record migration, or index expansion.
- Firestore security-rule changes unless inspection reveals an immediate critical blocker, in which case implementation must stop and report it.
- A new authentication provider.
- ZPE custom roles, direct grants, or role/scope/capability expansion.
- New application features or other Sites handoff pages.
- Manager or Viewer runtime expansion.
- Local Activity persistence removal.
- Activity formula or downstream-consumer changes.
- Report, export, CRM, Allstate, compensation, competition, or notification work.
- Custom monitoring platform.
- Broad production rollout or general-availability claim.
- User onboarding beyond current B077 behavior.
- Deployment of unmerged code.
- Automatic merge, self-approval, or auto-approval.

RULE_TYPE: CONSTRAINT
RULE_ID: B078_EXCLUSIONS_ARE_HARD_BOUNDARIES
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Excluded work is not authorized even when it appears convenient to the hosting implementation.
RATIONALE: The target is persistent hosting for the current merged app, not platform or product expansion.
ENFORCEMENT: Stop and request separate source alignment and human approval before any excluded work.

---

SECTION_ID: FUTURE_IMPLEMENTATION_STOP_CONDITIONS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- STOP_CONDITIONS

STOP_CONDITIONS:
- B078 is not human-reviewed and merged to `main`.
- Exact human implementation invocation is absent.
- The target commit is not merged to `main`.
- The intended Google Cloud project cannot be confirmed as the current Firebase/Firestore project.
- Official provider guidance conflicts with B078 or current repository assumptions.
- Organization policy, billing, API enablement, repository connection, or IAM authority blocks the bounded path.
- Hosted Firebase Admin, session-cookie, Agency Setup, or Activity operations require a downloadable key, user ADC, raw token, or private-key environment value.
- The runtime service account would require Owner, Editor, or another unjustified broad role.
- The dedicated keyless build account is absent, has a user-managed key, or is not explicitly selected for the manual build or later approved trigger.
- The effective build account, source-fetch principal, caller permissions, or required narrow grant scope cannot be verified.
- The Compute default or legacy Cloud Build account is selected for ZPE execution.
- The exact regional source bucket, prefix, seven-day lifecycle, uniform bucket-level access, or public access prevention cannot be implemented and verified before the first build.
- A broad build-account role or project-wide Storage or Artifact Registry fallback is proposed.
- Temporary parent-scope initial-create authority lacks separate approval, or post-create narrowing is silently assumed or skipped.
- A provider contradiction requires a materially different build identity, source transport, or Cloud Run IAM boundary.
- Continuous deployment cannot be limited to merged `main`.
- A failed deployment would replace the last healthy revision without a recoverable rollback path.
- A browser Firestore call or authority path would be introduced.
- A Firestore schema, data, index, or security-rule change is required.
- Existing Jesse Vrable ADMIN or awaiting-REP state cannot be preserved without migration or repair.
- An excluded product, infrastructure, auth, role, scope, data, or release change is required.

STOP_RESULT:
Report the exact blocker, official source or repository evidence, affected acceptance criterion, and smallest separate approval or source change needed. Do not broaden B078 automatically.

---

SECTION_ID: SOURCE_PR_CONTAINMENT
SECTION_TYPE: CONSTRAINT
SECTION_SCOPE:
- SOURCE_ONLY_CHANGE_PR_CONTAINMENT
- B078_SOURCE_PR

ALLOWED_SOURCE_PR_FILES:
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

DISALLOWED_SOURCE_PR_ARTIFACTS:
- app/**
- package files or lockfiles
- Dockerfile or `.dockerignore`
- deployment or environment files
- GitHub workflows
- generated inventory
- Firebase configuration
- Google Cloud resources or configuration
- IAM policies or service accounts
- secrets or credentials
- runtime tests or screenshots

RULE_TYPE: CONSTRAINT
RULE_ID: B078_SOURCE_PR_FILE_SET_IS_EXACT
APPLIES_TO:
- B078_SOURCE_PR
STATEMENT: This B078 build-identity and source-transport amendment PR may change only the six declared source and routing files; B066 remains unchanged and controlling outside the bounded hosting amendment.
RATIONALE: Current work is an in-place source amendment and routing alignment only.
ENFORCEMENT: Any other changed file is out of scope and must be removed or separately approved before review.

---

SECTION_ID: B078_VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_VALIDATION
- HUMAN_REVIEW_REQUIRED

SOURCE_VALIDATION_REQUIREMENTS:
- Source grammar and metadata validation.
- DOC_ID and path uniqueness validation.
- Registry, build-index, target-route, and dependency-map consistency validation.
- Active amendment routing validation for B066.
- Unique B078 SECTION_ID and RULE_ID validation, including the new build-identity and source-transport rules.
- No broad build role, credential, live value, cloud mutation, or application artifact change in this source PR.
- Exact source-only changed-file containment validation.
- Secret and credential scanning.
- Complete diff review.
- Read-back verification of every changed file.

FUTURE_IMPLEMENTATION_VALIDATION_REQUIREMENTS:
- Evidence that the exact dedicated account is keyless and explicitly selected for manual and later trigger builds, with no Compute-default or legacy selection.
- Effective permission and scope evidence for Cloud Logging, exact Artifact Registry repository, exact runtime-account actAs, conditional exact-bucket source read, and separately approved initial-create parent scope.
- Evidence of exact source-bucket controls and source-fetch principal, caller permission separation, and post-create narrowing review.
- No broad-role fallback, implicit account, or provider contradiction treated as resolved by source merge.

HUMAN_REVIEW_REQUIREMENTS:
- Human review of the Cloud Run provider selection and same-project/region boundary.
- Human review of runtime and build/deploy IAM separation.
- Human review of exact dedicated build identity, regional source transport, legacy disposition, initial-create scope, and separate post-create IAM review.
- Human review of main-only continuous deployment and public request reachability.
- Human review of Firebase Authorized domains owner action.
- Human review of the no-key, server-only Firestore, and fail-closed preservation rules.
- Human review and merge of B078 before implementation execution.
- Separate exact human invocation of `CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING` after merge.

NON_AUTHORIZATION:
Validator success, draft PR creation, source status, or routing completeness does not approve source promotion, merge, implementation execution, deployment, or cloud-resource mutation.

RULE_TYPE: REQUIREMENT
RULE_ID: B078_BUILD_PERMISSION_EVIDENCE_REQUIRED
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: Before the separately invoked first build, record effective principal, keyless state, explicit manual account selection, exact grant scopes, caller permissions, source-bucket controls, source-fetch identity, and initial-create approval; before later trigger builds or updates, also record explicit trigger selection and the post-create IAM review outcome.
RATIONALE: Source authorization cannot substitute for provider-verified least-privilege evidence or mutation approval.
ENFORCEMENT: Stop on missing or contradictory evidence; do not fall back to an implicit account or broader role.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- SOURCE_ACCEPTANCE

ACCEPTANCE_CRITERIA:
- B078 defines exact target `CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING`.
- B078 selects one Cloud Run service without authorizing unrelated Google Cloud architecture.
- B078 fixes application source root `app/`, project identity, region `us-central1`, standard HTTPS URL, public request boundary, and scale-to-zero posture.
- B078 keeps repository source authoritative for ZPE behavior and implementation authority.
- B078 preserves server-only Firestore and blocks browser Firestore authority.
- B078 preserves Google/Firebase authentication, secure server sessions, same-origin protection, role/scope/capability enforcement, Agency Setup, REP Activity, and fail-closed states.
- B078 defines one dedicated runtime service account, least privilege, attached service identity, ADC, and no downloadable key.
- The runtime Auth IAM plan uses only the proposed two-permission project IAM custom role after a separate role-resource approval and a separate runtime-binding approval; the already verified conditioned Firestore grant is preserved. Source approval does not create or bind the role.
- Any stale `roles/firebaseauth.admin` operational prescription or packaging assertion must be aligned under separate human approval for the exact app-artifact writes before an Auth IAM grant; those aligned artifacts do not authorize IAM role creation or binding, and hosted session effectiveness remains a later separately approved verification.
- B078 selects exactly one separate dedicated keyless build account for explicit manual and later main-trigger selection, while excluding implicit, Compute-default, and legacy execution.
- B078 separates build, provider-agent, runtime, caller, and trigger-administrator authority and requires effective least-privilege evidence without broad-role fallback.
- B078 selects the exact regional source-staging bucket and prefix, seven-day source-object lifecycle, uniform bucket-level access, public access prevention, Cloud Logging-only logs, and separately approved creation/upload/grants.
- B078 requires separately approved initial Cloud Run parent-scope create authority and a distinct evidence-based post-create narrowing review.
- B078 records the legacy account as retained unselected, with the provider contradiction unresolved and no IAM cleanup.
- B078 requires the Activity Truth credential path to become ADC-compatible without changing Activity semantics or schema.
- B078 defines public Firebase build configuration, hosted Firestore mode, non-secret server configuration, and Secret Manager only for proven genuine secrets.
- B078 defines one initial verified deployment and continuous deployment of merged `main` only.
- B078 defines Firebase Authorized domains as an explicit owner action.
- B078 defines hosted unauthenticated, ADMIN, Agency Setup, awaiting-REP, Activity, logging, commit/revision, responsive, and rollback verification.
- B078 defines operator documentation for prerequisites, owner actions, IAM, environment names, verification, logs, rollback, disablement, cost, and limitations.
- Later separately invoked implementation must update `app/docs/cloud-run-operations.md`, `app/cloudbuild.yaml`, and `app/tests/cloud-run-packaging.test.mjs`: replace the runbook incomplete "needs only" permission statement with separate lanes; explicitly select the build account in manual-build configuration; preserve `options.logging: CLOUD_LOGGING_ONLY`, exact `zpe-system` service, source-commit tag/label, and runtime-account attachment; add no key or secret; reject implicit/Compute-default/legacy build identity in packaging tests; require separate matching trigger selection; and run Docker validation when build configuration changes. None of those files changes in this PR.
- B078 separates hosted availability from product release or general availability.
- B078 enumerates hard exclusions and stop conditions.
- B078 routes through B000, B002, B066, REGISTRY-1, REGISTRY-2, and GRAPH-002.
- B078 authorizes only future separately invoked implementation after human-reviewed merge.
- This six-file B078 amendment PR changes no runtime code, deployment artifacts, environment, Firebase configuration, credentials, workflows, generated inventory, or Google Cloud resources. Source merge does not automatically authorize any cloud mutation or implementation execution.

VALIDATION_STATEMENT:
B078 is valid when a future implementation session can identify exactly what may be packaged, configured, deployed, verified, operated, and continuously delivered for the current merged app, while preserving ZPE source authority, application authorization, server-only Firestore, keyless runtime identity, main-only delivery, and every explicit exclusion without treating source approval as execution or release approval.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- IMPLEMENTATION_CONTROL

RULE_TYPE: AUTHORIZATION
RULE_ID: B078_FINAL_IMPLEMENTATION_AUTHORIZATION_RULE
APPLIES_TO:
- CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
STATEMENT: After B078 is human-reviewed and merged, a future exact human invocation may implement and initially deploy one keyless, server-only-Firestore, public-reachable Cloud Run service for the current merged `app/` in `us-central1`, then configure continuous deployment from merged GitHub `main`, only within B078 scope and exclusions.
RATIONALE: Persistent hosted availability is approved as a bounded implementation target, while product behavior, data authority, release authority, review, merge, and future deployment authority remain separately controlled.
ENFORCEMENT: Do not begin implementation or cloud-resource mutation from B078 alone; require merged source, exact human invocation, current provider verification, and satisfaction of every precondition and stop condition.
