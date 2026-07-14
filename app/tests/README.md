# App Test Surface

This folder contains the narrow Activity smoke and focused auth/session/mapping
validation for the approved first Activity Truth slice.

## Activity Truth Setup and Preflight Notes

These notes are local/developer setup guidance for the existing first Activity
Truth slice. They are not source doctrine, schema design, credential guidance, or
approval for production rollout.

The current approved Firestore slice scope is limited to:

- first Activity Truth slice
- current-rep self-entry
- current-rep readback
- personal Home, Goals, and Rep Stats compute-on-read

This does not approve Leaderboard consumption, Competition consumption,
Operating Overview official metrics, manager/admin/team/shared surfaces,
reports, exports, compensation, CRM, or Allstate integrations.

### Current Modes

- Local preview: default mode when the public Firestore slice flag is absent or
  not set to `firestore`. Activity rows save to browser-local preview storage.
- Firestore slice: enabled only when
  `NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE` is set to `firestore`. The
  Activity repository uses `/api/august-mvp/activity-truth`.
- Firestore protected/needs-setup state: expected when Firestore slice mode is
  selected but server-side actor, capability, or Firestore config is missing or
  invalid. Missing or unavailable production Activity is protected state, not
  zero performance.

### Non-Secret Environment Names

Use local, uncommitted environment values only. Do not commit `.env.local`, real
credentials, access tokens, private keys, or service-account JSON.

- `NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE`: public client mode flag. Set to
  `firestore` only when intentionally testing the Firestore slice.
- `NEXT_PUBLIC_FIREBASE_API_KEY`: Firebase web API key used only by the Firebase
  client Authentication SDK.
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`: Firebase Authentication web auth domain.
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`: Firebase client project id. It must match
  the Activity Firestore project id.
- `NEXT_PUBLIC_FIREBASE_APP_ID`: Firebase web app id.
- `ZPE_ACTIVITY_TRUTH_FIRESTORE_PROJECT_ID`: Firestore project id for the local
  slice.
- `ZPE_ACTIVITY_TRUTH_FIRESTORE_DATABASE_ID`: Firestore database id. The route
  falls back to `(default)` when this is not set.
- `ZPE_ACTIVITY_TRUTH_FIRESTORE_ACCESS_TOKEN`: local short-lived access token
  path used for local verification.
- `ZPE_ACTIVITY_TRUTH_FIRESTORE_SERVICE_ACCOUNT_JSON`: local service-account
  JSON value for environments that use service-account material.
- `ZPE_ACTIVITY_TRUTH_FIRESTORE_CLIENT_EMAIL`: service-account client email when
  not supplied through JSON.
- `ZPE_ACTIVITY_TRUTH_FIRESTORE_PRIVATE_KEY`: service-account private key when
  not supplied through JSON.
- `ZPE_ACTIVITY_TRUTH_LIVE_SMOKE`: optional smoke opt-in flag recognized by the
  dependency-free smoke script.
- `ZPE_ACTIVITY_TRUTH_LIVE_WRITE_CONFIRM`: second explicit opt-in required for
  the B075 write/readback smoke.
- `ZPE_ACTIVITY_TRUTH_SMOKE_DATE`: required explicit route-valid smoke date in
  `YYYY-MM-DD` form. It has no default and must be non-future and inside the
  existing editable window.
- `ZPE_ACTIVITY_TRUTH_SMOKE_USER_ID`: required dedicated non-operational smoke
  user id for write/readback.
- `ZPE_ACTIVITY_TRUTH_SMOKE_REP_ID`: required dedicated non-operational smoke
  rep id for write/readback. It must not identify an operational rep.
- `ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL`: optional live smoke base URL.
  The first harness allows only `http://localhost:3000` or
  `http://127.0.0.1:3000`.

Use placeholders in notes and examples only, for example:

```powershell
$env:NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE="<local-mode>"
$env:NEXT_PUBLIC_FIREBASE_PROJECT_ID="<firebase-project-id>"
$env:ZPE_ACTIVITY_TRUTH_FIRESTORE_PROJECT_ID="<local-project-id>"
```

### Operational Identity Records

The server reads three Firestore record classes on each protected request. They
are not browser-readable authority and this tranche provides no create/update UI
or seed/import workflow for them.

- `zpeOperationalUsers/{internalUserId}`: required `providerUid`, `displayName`,
  `agencyId`, `status`, `operationalStatus`, and `role`; optional
  `verifiedEmail` and `emailVerified` display/diagnostic metadata.
- `zpeOperationalUserRepMappings/{mappingId}`: `userId`, `repId`, `agencyId`,
  `status`, `active`, and `primary`.
- `zpeOperationalReps/{repId}`: `displayName`, `agencyId`, `lifecycleStatus`, and
  `operationalStatus`.

The accepted first-tranche values are one ACTIVE/OPERATIONAL user with role REP,
one ACTIVE primary mapping, and one ACTIVE/OPERATIONAL rep in the same agency.
Email is optional display/diagnostic context only and is never required for,
or used to derive, identity, rep mapping, or authorization. The fixed
server-side REP profile contains
`VIEW_OWN_ACTIVITY`, `EDIT_OWN_RECENT_ACTIVITY`, `VIEW_HOME_REP_MODE`,
`VIEW_OWN_GOALS`, and `VIEW_OWN_STATS`, all at `OWN_REP`.

### Smoke and Validation Commands

Run from the `app` package root:

```powershell
npm.cmd run smoke:activity-truth
npm.cmd run test:auth
npm.cmd run lint
npm.cmd exec tsc -- --noEmit
npm.cmd run build
```

The smoke command validates the Activity truth boundary, missing-config
protected state, personal computation row-set expectations, rep-facing copy
guard, downstream isolation, live Firestore opt-in boundary, and optional
read-only live Firestore verification.

Live Firestore read and write/readback smoke are skipped by default. Read-only
smoke uses `GET` through an already-running local dev server at
`/api/august-mvp/activity-truth` when the live smoke flag is enabled.

To run the optional read-only live smoke, start the local dev server separately,
then run the smoke command with explicit local-only opt-in:

```powershell
$env:ZPE_ACTIVITY_TRUTH_LIVE_SMOKE="enabled"
$env:ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL="http://localhost:3000"
npm.cmd run smoke:activity-truth
```

Only `http://localhost:3000` and `http://127.0.0.1:3000` are accepted as base
URLs in this first harness. Do not default to production, do not use remote
URLs, and do not commit secrets or `.env.local`.

To run the optional B075 write/readback smoke, the local dev server and smoke
process must both receive all explicit values below:

```powershell
$env:ZPE_ACTIVITY_TRUTH_LIVE_SMOKE="enabled"
$env:ZPE_ACTIVITY_TRUTH_LIVE_WRITE_CONFIRM="enabled"
$env:ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL="http://localhost:3000"
$env:ZPE_ACTIVITY_TRUTH_SMOKE_DATE="<YYYY-MM-DD inside editable window>"
$env:ZPE_ACTIVITY_TRUTH_SMOKE_USER_ID="<dedicated user-smoke id>"
$env:ZPE_ACTIVITY_TRUTH_SMOKE_REP_ID="<dedicated rep-smoke id>"
npm.cmd run smoke:activity-truth
```

The script posts only through the existing Activity Truth API route and reads
back through that same route. The route resolves the dedicated smoke identity
server-side only when both opt-ins, the localhost smoke request marker, the
explicit date, and dedicated identity env values are valid. Normal runtime
continues to block test/smoke identity use. Repeated runs may overwrite only the
dedicated smoke rep's row for the explicit date.

There is no delete, cleanup, or overwrite-back behavior. Smoke rows may remain
as evidence. Successful write/readback is evidence only; it does not approve
default Firestore mode, production rollout, auth/session or security-rule
design, schema expansion, downstream consumers, or official/shared metric use.

Live read PASS is evidence only. It does not approve downstream consumers,
default Firestore mode, write/readback verification, production rollout, source
promotion, PR approval, merge, auto-approval, or auto-merge.

### Protected-State Troubleshooting

- `Local preview`: Firestore slice mode is not enabled; rows save to local
  browser preview storage.
- `Firestore slice / Protected / Not saved`: Firestore slice mode is enabled,
  but provider, read, write, auth, mapping, capability, validation, or protected
  context blocked success.
- `Needs setup`: required local setup is missing or unresolved.
- `SKIP live Firestore read smoke: not enabled`: expected default smoke output
  when live verification is not explicitly opted in.
- `FAIL live Firestore read smoke: missing required env name:
  ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL`: live smoke was enabled without the explicit
  local dev server base URL.
- `SKIP live Firestore write/read smoke: not enabled`: expected unless the
  second write confirmation and all B075 preconditions are explicitly set.

## Activity Truth Smoke

Run from the `app` package root:

```powershell
npm.cmd run smoke:activity-truth
```

The smoke script is dependency-free and uses Node built-ins only. It validates the Activity truth boundary, missing-config protected state, personal computation row-set expectations, rep-facing copy guard, downstream isolation, the live Firestore opt-in boundary, and optional read-only live Firestore verification.

This is not a general testing framework and does not approve broad test infrastructure.

Live Firestore read smoke is skipped unless explicitly enabled. The current
dependency-free script requires both an opt-in flag and a localhost-only base
URL:

```powershell
$env:ZPE_ACTIVITY_TRUTH_LIVE_SMOKE="enabled"
$env:ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL="http://localhost:3000"
npm.cmd run smoke:activity-truth
```

The local dev server must already be running before the optional live read is
enabled. Protected provider, auth, mapping, config, malformed, unreachable, or
non-JSON route responses fail live verification because the explicit live smoke
is evidence of a successful read-only route outcome.

The optional B075 write/readback smoke may create or overwrite only the
dedicated smoke identity's row for the explicit smoke date through the existing
API route. It never calls Firestore directly and never deletes or cleans up.
Smoke identity and rows remain excluded from Leaderboard, Competition,
Operating Overview official metrics, manager/admin/team/shared surfaces,
reports, exports, compensation, CRM, Allstate integrations, and agency or rep
aggregates. Do not commit secrets or environment files.

The current executable scope is Activity truth boundary and personal computation smoke validation only.
