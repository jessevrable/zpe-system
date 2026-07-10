# App Test Surface

This folder contains one approved narrow executable smoke validation.

## Activity Truth Smoke

Run from the `app` package root:

```powershell
npm.cmd run smoke:activity-truth
```

The smoke script is dependency-free and uses Node built-ins only. It validates the Activity truth boundary, missing-config protected state, personal computation row-set expectations, rep-facing copy guard, downstream isolation, and the live Firestore opt-in boundary.

This is not a general testing framework and does not approve broad test infrastructure.

Live Firestore write/read smoke is skipped unless explicitly enabled with:

```powershell
$env:ZPE_ACTIVITY_TRUTH_LIVE_SMOKE="enabled"
npm.cmd run smoke:activity-truth
```

The current executable scope is Activity truth boundary and personal computation smoke validation only.
