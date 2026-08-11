# Current-main Cloud Run operations

This is the Phase A implementation record for
`CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING`. It is operating guidance, not ZPE
source doctrine and not permission to mutate Google Cloud.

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
- Runtime service account:
  `zpe-cloud-run-runtime@zpe1-21505.iam.gserviceaccount.com`.
- Minimum instances: `0`.
- Maximum instances: `3`.
- Request reachability: public Cloud Run edge; ZPE application session,
  identity, role, scope, capability, and protected-state checks remain the data
  and action authority.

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

## Phase B prerequisites and IAM

The owner must confirm billing and the existing project before enabling only the
provider services required by Cloud Run, Cloud Build, Artifact Registry,
Firestore, and Firebase Authentication. Create or select only the named runtime
service account and attach it to the one service.

Grant the runtime account only:

- `roles/datastore.user` for current server-side Firestore entity reads/writes.
- `roles/firebaseauth.admin`, the narrowest current product-specific predefined
  Firebase Authentication role that includes `firebaseauth.users.createSession`
  plus the user reads used by revoked-token/session verification. This is not
  the broader `roles/firebase.admin` role.

Do not grant Owner, Editor, Firebase Admin, a service-agent role, Cloud Run
administration, build, or artifact permissions to the runtime account.

The provider-managed Cloud Build identity is a separate build/deploy principal.
It needs only Artifact Registry write access to the named repository, Cloud Run
Developer for the named service, and Service Account User on the named runtime
account. It receives no Firestore or Firebase Authentication role. The owner
performs the one-time public-reachability action; the build identity does not
receive Cloud Run Admin merely to change public IAM.

## First merged-main deployment

From a clean checkout, fetch `origin/main`, record the full merge commit, and
prove the checkout descends from it. Build and deploy `app/cloudbuild.yaml` only
with that full commit as `COMMIT_SHA`, its seven-character prefix as
`SHORT_SHA`, and the four reviewed public Firebase substitutions. The config
fixes service, project, region, runtime identity, port, min/max instances, image
tag, revision suffix, and source-commit label.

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
- the same four reviewed public Firebase substitutions;
- no pull-request event, feature branch, tag, preview, or second service.

Confirm a later reviewed `main` commit produces one new `zpe-system` revision
whose image tag, label, and revision suffix match the commit. Preserve the last
healthy revision for rollback.

Configure a conservative Google Cloud billing budget/alert for `zpe1-21505`.
An alert is notification evidence, not a hard spending cap.
