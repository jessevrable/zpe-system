# Current-main Cloud Run operations

This is the Phase A implementation record for
`CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING`, aligned with merged ACTIVE B078
v0.3. It is operating guidance, not ZPE source doctrine or permission to mutate
Google Cloud. Named resources and grants below are future prerequisites, not
claims that they exist.

## Phase B stop gate

Do not run any command in this document until this implementation PR has been
human-reviewed and merged, and the owner explicitly continues Phase B for the
same target. The deployed commit must be an ancestor of current merged `main`.
Never deploy this PR branch, another feature branch, a tag, or a preview.

Stop and return for a human/source decision if the path needs another service,
another region, a schema/data/rules change, broader IAM, a material secret,
weaker authentication or authorization, or any behavior outside ACTIVE B078.

## Fixed boundary

- Existing Google Cloud/Firebase project: `zpe1-21505`.
- Region: `us-central1`.
- Cloud Run service: `zpe-system` (exactly one).
- Standard service URL: discover after deployment; no custom domain.
- Repository: `jessevrable/zpe-system`.
- Source branch: `main`; branch regex: `^main$`.
- Build context: `app/` from the repository-root Cloud Build source.
- Dockerfile: `app/Dockerfile`.
- Build/deploy configuration: `app/cloudbuild.yaml`.
- Artifact repository: `cloud-run-source-deploy` in `us-central1`.
- Dedicated keyless build/deploy account:
  `zpe-cloud-build-deployer@zpe1-21505.iam.gserviceaccount.com`.
- Manual source bucket: `gs://zpe1-21505_us-central1_cloudbuild`.
- Manual source prefix: `gs://zpe1-21505_us-central1_cloudbuild/source`.
- Runtime service account:
  `zpe-cloud-run-runtime@zpe1-21505.iam.gserviceaccount.com`.
- Minimum instances: `0`.
- Maximum instances: `3`.
- Request reachability: public Cloud Run edge; ZPE application session,
  identity, role, scope, capability, and protected-state checks remain the data
  and action authority.

Before a separately approved first build, create and verify the source bucket
in `us-central1` with uniform bucket-level access, public access prevention,
and no public access. Its lifecycle must delete source objects after 7 days.
It holds only source objects: no build logs, credentials, application data, or
unrelated artifacts. Build logs go to Cloud Logging only.

No Secret Manager secret is required. The five browser values are public build
inputs, and server access uses the attached runtime identity through ADC.

## Reproducible configuration

Supply these at image build time; Next.js freezes `NEXT_PUBLIC_` values into the
browser bundle:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE=firestore`

The four Firebase values must identify the existing `zpe1-21505` web app. They
are not Firestore credentials or ZPE authority. Keep the existing Firebase API
key restrictions appropriate for the web client. The only optional server
configuration is `ZPE_ACTIVITY_TRUTH_FIRESTORE_DATABASE_ID` when the project
uses a non-default database.

Do not configure credential files, raw access tokens, private keys, Firebase ID
tokens, session cookies, smoke identity, or visual-QA bypass values. In
particular, do not set `GOOGLE_APPLICATION_CREDENTIALS`; Cloud Run service
identity is the hosted ADC source. Do not use owner-user ADC for the hosted
runtime or build.

## Phase B prerequisites and authority lanes

The owner must confirm billing and the existing project before separately
approving only the provider services required by Cloud Run, Cloud Build,
Artifact Registry, Firestore, and Firebase Authentication. Every account,
bucket, IAM grant, repository, build, and deployment action remains separately
gated.

### Human caller and trigger administrator

Before the first manual build, verify the human caller's effective Cloud Build
submission and read permissions, `serviceusage.services.use`, and
`iam.serviceAccounts.actAs` on the dedicated build account. Verify source-bucket
creation and upload authority before the separately approved first build.
Record effective permissions and scope; do not prescribe a redundant broad role
when existing effective permissions suffice. Later trigger administration
requires its own permission review. Caller authority does not become build
account authority.

### Cloud Build service agent

The Google-managed Cloud Build service agent retains its provider-managed
service-agent role only. It is not the ZPE build execution identity. This
artifact PR grants it no Firestore, Firebase, runtime-data, or application
deployment role.

### Dedicated build/deploy account

The keyless `zpe-cloud-build-deployer@zpe1-21505.iam.gserviceaccount.com` is the
one explicitly selected Cloud Build execution identity. Its future grant
boundary, each grant subject to separate approval and effective verification, is:

- `roles/logging.logWriter` on project `zpe1-21505` for Cloud Logging-only logs.
- `roles/artifactregistry.writer` only on
  `projects/zpe1-21505/locations/us-central1/repositories/cloud-run-source-deploy`.
- `roles/iam.serviceAccountUser` only on the runtime account
  `zpe-cloud-run-runtime@zpe1-21505.iam.gserviceaccount.com`.
- Conditional `roles/storage.objectViewer` only on
  `gs://zpe1-21505_us-central1_cloudbuild`, and only if provider verification
  proves this account is the effective source-fetch principal.
- Separately approved, provider-verified narrow Cloud Run create/update/read
  authority under the first-create boundary below.

Do not grant this account Owner, Editor, Cloud Run Admin, Firebase Admin,
Firestore roles, Service Account Token Creator, Storage Admin, Artifact
Registry Admin, `roles/cloudbuild.builds.builder`, provider service-agent roles,
runtime-data roles, or service-account keys. Do not use a broad fallback role
for an unverified permission gap. It receives no Firebase Authentication or
Firestore access.

### Runtime account

Create or select only `zpe-cloud-run-runtime@zpe1-21505.iam.gserviceaccount.com`
for attachment to the one Cloud Run service. Preserve its `roles/datastore.user`
Firestore binding for current server-side entity reads/writes, restricted by
`resource.name=="projects/zpe1-21505/databases/(default)"`. Do not broaden that
binding to other databases or an unconditioned project-wide grant.

The future project IAM role for current Firebase session operations is
`projects/zpe1-21505/roles/zpeRuntimeAuthSession`. Its included permissions are
exactly:

- `firebaseauth.users.createSession`
- `firebaseauth.users.get`

Before seeking any Auth IAM grant, align this operations record and the
packaging test through separately approved exact artifact writes, validation,
and a human-reviewed merge. Those aligned artifacts and source approval do
not authorize role creation or binding.

Before each future IAM action, recheck current official method/permission
support, installed Admin SDK behavior, project, runtime account, role inventory,
and IAM policy. The owner must separately approve creation of the exact role,
then separately approve its binding to the exact runtime account. Verify the
role definition, exact two-permission set, binding, and audit evidence. Verify
effective hosted Auth session behavior only under later separately approved
workload/deployment authority.

Stop if provider or installed Admin SDK behavior requires another permission,
or the runtime adds another Auth method. Role-definition updates require renewed
source review and separately approved cloud mutation. Do not fall back to broader
predefined Firebase Authentication roles or silently widen the permission set.

Do not grant Owner, Editor, Firebase Admin, a service-agent role, Cloud Run
administration, build, deploy, or artifact permissions to the runtime account.

### First Cloud Run service creation

Before `zpe-system` exists, `run.services.create` is evaluated on the parent
project/location. A service-level grant cannot create a nonexistent service.
Any temporary project-level `roles/run.developer` grant for first creation
requires a separate owner-approved IAM mutation and provider verification.
Cloud Run Admin remains prohibited. After creation and initial verification,
a separate review must determine whether the project grant can be removed and
replaced with narrower service-level update/read authority. Do not promise
that narrowing until current provider mechanics and effective permissions
prove it feasible; stop if the post-create IAM review is skipped.

### Default-account disposition

The Compute default account and legacy Cloud Build account are not selected
for ZPE. The observed legacy provisioning contradiction remains unresolved.
Neither account is altered by this PR, and no cleanup or revocation is
authorized.

## First merged-main deployment

From a clean checkout, fetch `origin/main`, record the full merge commit, and
prove the checkout descends from it. Build and deploy `app/cloudbuild.yaml` only
with that full commit as `COMMIT_SHA`, its seven-character prefix as
`SHORT_SHA`, and the four reviewed public Firebase substitutions. The config
fixes service, project, region, runtime identity, port, min/max instances, image
tag, revision suffix, and source-commit label.

The following is a **future command shape**, not an instruction to submit a
build from this PR. Run it only from a clean repository-root checkout of the
verified full merged-main SHA, after separate approval and verification of the
source bucket, its controls and IAM, caller upload permission, and dedicated
keyless build account. The YAML `serviceAccount` and CLI `--service-account`
selections must match exactly. Stop on any account, bucket, region, or
substitution mismatch. Replace placeholders with reviewed public values only;
do not record live Firebase values in this document.

```powershell
gcloud builds submit . `
  --project=zpe1-21505 `
  --region=us-central1 `
  --config=app/cloudbuild.yaml `
  --gcs-source-staging-dir=gs://zpe1-21505_us-central1_cloudbuild/source `
  --service-account=zpe-cloud-build-deployer@zpe1-21505.iam.gserviceaccount.com `
  --substitutions=COMMIT_SHA=<FULL_MERGED_MAIN_SHA>,SHORT_SHA=<SEVEN_CHARACTER_SHA>,_NEXT_PUBLIC_FIREBASE_API_KEY=<REVIEWED_PUBLIC_VALUE>,_NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=<REVIEWED_PUBLIC_VALUE>,_NEXT_PUBLIC_FIREBASE_PROJECT_ID=zpe1-21505,_NEXT_PUBLIC_FIREBASE_APP_ID=<REVIEWED_PUBLIC_VALUE>
```

The first deployment is private until the owner makes the exact `zpe-system`
service publicly reachable. Current Cloud Run guidance prefers disabling the
Invoker IAM check for a public service. This affects network reachability only;
the app must continue returning protected/anonymous states without a valid ZPE
session.

Discover and record the stable URL and revision without copying credentials:

```powershell
gcloud run services describe zpe-system --project=zpe1-21505 --region=us-central1 --format="value(status.url,status.latestReadyRevisionName)"
```

Add only the resulting Cloud Run hostname to Firebase Authentication authorized
domains if Google sign-in requires it. This is an owner console action under
Firebase Authentication settings; it is not a custom-domain deployment.

## First-deployment verification

Before enabling continuous deployment, record pass/fail evidence for:

- stable HTTPS URL and public opening of the anonymous/sign-in surface;
- protected routes remaining unavailable without a valid session;
- Google sign-in and secure, HttpOnly, SameSite server session behavior;
- Jesse's existing ADMIN state and Agency Setup access;
- awaiting-REP restriction and current REP own-scope restriction;
- one current-rep Activity write and readback through the server route;
- no browser Firestore SDK/data call or browser-derived role/scope authority;
- server-only Firestore using the attached runtime account;
- request/container/system logs without tokens, cookies, or credential values;
- image digest, full source commit label, revision name, and `K_REVISION` trace;
- desktop and narrow viewport checks;
- rollback and non-destructive disablement steps below.

Do not treat a healthy revision as approval to merge, broaden scope, or enable a
trigger. Human review remains required.

## Logs, rollback, and disablement

Read service logs in Cloud Logging or with the supported Cloud Run logs command,
and correlate each event to the recorded revision. Never add token/cookie or
credential logging.

Preserve the last healthy revision. Roll back by assigning 100 percent traffic
to its recorded immutable revision:

```powershell
gcloud run services update-traffic zpe-system --project=zpe1-21505 --region=us-central1 --to-revisions=<LAST_HEALTHY_REVISION>=100
```

Roll forward only with a newer reviewed commit on merged `main`. To disable
without deleting evidence, first disable the `zpe-system-main` Cloud Build
trigger, then re-enable the Cloud Run Invoker IAM check on `zpe-system` so it is
not publicly reachable. Keep min instances at zero. Do not delete revisions,
the service, Firestore data, or Firebase configuration as an emergency shortcut.

## Main-only continuous deployment

Only after the first merged-main revision passes every verification item,
create one Cloud Build GitHub trigger named `zpe-system-main`:

- repository `jessevrable/zpe-system`;
- push events only;
- branch regex `^main$` exactly;
- config file `app/cloudbuild.yaml`;
- explicit trigger service account
  `zpe-cloud-build-deployer@zpe1-21505.iam.gserviceaccount.com`;
- the same four reviewed public Firebase substitutions;
- no pull-request event, feature branch, tag, preview, or second service.

The account selected in trigger configuration controls trigger-invoked build
execution. Cloud Build ignores the YAML `serviceAccount` field for a triggered
build; the YAML field does not prove trigger identity. Never leave the trigger
account implicit or defaulted. Do not create a trigger until the initial
merged-main deployment and hosted verification pass. GitHub/Developer Connect
and any Secret Manager implications require a separate later decision and
approval.

Confirm a later reviewed `main` commit produces one new `zpe-system` revision
whose image tag, label, and revision suffix match the commit. Preserve the last
healthy revision for rollback.

Configure a conservative Google Cloud billing budget/alert for `zpe1-21505`.
An alert is notification evidence, not a hard spending cap.

## Stop conditions for build identity and source transport

Stop before a build, deployment, or trigger if the dedicated build account is
absent or has a user-managed key; YAML, CLI, or trigger account selections
differ; the source bucket, region, prefix, lifecycle, uniform bucket-level
access, or public access prevention differs; the source-fetch principal cannot
be verified; or a broad role is proposed. Stop if first-create parent-scope
authority lacks separate approval, post-create IAM review is skipped, provider
behavior materially differs from B078, or any build or deployment would use
unmerged code. Do not fall back to a Compute-default or legacy account.
