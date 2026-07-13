# App Test Surface

This folder contains one approved narrow executable smoke validation.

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
- `ZPE_ACTIVITY_TRUTH_AUTHENTICATED_USER_ID`: server-side authenticated user id
  used by the current local slice to resolve the actor.
- `ZPE_ACTIVITY_TRUTH_CURRENT_REP_SELF_ENTRY_CAPABILITY`: server-side
  current-rep self-entry capability flag. The current source checks for
  `enabled`.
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
- `ZPE_ACTIVITY_TRUTH_LIVE_BASE_URL`: optional read-only live smoke base URL.
  The first harness allows only `http://localhost:3000` or
  `http://127.0.0.1:3000`.

Use placeholders in notes and examples only, for example:

```powershell
$env:NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE="<local-mode>"
$env:ZPE_ACTIVITY_TRUTH_AUTHENTICATED_USER_ID="<local-user-id>"
$env:ZPE_ACTIVITY_TRUTH_FIRESTORE_PROJECT_ID="<local-project-id>"
```

### Smoke and Validation Commands

Run from the `app` package root:

```powershell
npm.cmd run smoke:activity-truth
npm.cmd run lint
npm.cmd run build
```

The smoke command validates the Activity truth boundary, missing-config
protected state, personal computation row-set expectations, rep-facing copy
guard, downstream isolation, live Firestore opt-in boundary, and optional
read-only live Firestore verification.

Live Firestore read smoke is skipped by default. When explicitly enabled, the
dependency-free smoke script performs only a `GET` through an already-running
local dev server at `/api/august-mvp/activity-truth`. It does not perform POST
requests, write/readback verification, or smoke/test row creation.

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
- `SKIP live Firestore write/read smoke: not implemented; schema-safe write
  marker not approved`: expected write/readback boundary. No live writes or
  smoke/test rows are implemented.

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

No live write/readback smoke exists yet. The smoke script does not create,
mutate, delete, or overwrite Firestore rows, and it does not approve downstream
consumers such as Leaderboard, Competition, Operating Overview official metrics,
manager/admin/team/shared surfaces, reports, exports, compensation, CRM, or
Allstate integrations.

The current executable scope is Activity truth boundary and personal computation smoke validation only.
