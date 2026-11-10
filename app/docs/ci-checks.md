# Existing app CI checks

This is developer guidance for validating existing code, not ZPE source doctrine,
a new implementation target, deployment approval, or evidence of production
readiness. Source authority and human review boundaries remain unchanged.

## Reproduce the gate

Use Node 22 and the package manager pinned in `app/package.json` (pnpm 11.6.0).
From `app/`:

```sh
pnpm install --frozen-lockfile
pnpm run check
```

`check` runs unit tests, ESLint, Next route type generation plus TypeScript, and a
local production compilation in order. It stops on failure and returns nonzero;
it does not suppress inherited failures. For full diagnosis after a failure, run
the individual commands `pnpm run test:unit`, `pnpm run lint`,
`pnpm run typecheck`, and `pnpm run build`. This build is not a deployment.
No Firebase project configuration, account credentials, running server, or live
service is supplied by this workflow. Builds use the existing default local
configuration and do not validate the separately configured hosted container.

The `App CI` workflow runs on pull requests and main pushes, with read-only
repository permissions and no stored checkout credentials. Its separate
`Governance tooling tests` job runs `python -m unittest discover -s tests -v`
from the repository root using Python 3.11. No branch protection settings are
changed; a human decides whether to make these job names required checks.

## Test coverage and exclusions

`pnpm run test:unit:list` lists the plan without running tests. The runner
recursively discovers `*.test.ts`, `*.test.tsx`, `*.test.js`, `*.test.mjs`, and
`*.test.cjs` under the app, ignoring dependencies and generated build directories.
It includes tests under `scripts/` and is not limited to the older named package
scripts. New unit files are automatically included. Naming alone is not a safety
review: reviewers must keep unit tests free of live-service access.

TypeScript tests run with `react-server` unless they are TSX presentation tests
or directly import `react-dom/server`; these use normal React exports instead.
Plain JavaScript tests run without the TSX loader or React server condition. Each
group is a separate Node test-runner invocation, and all groups run even if one
fails. New tests requiring a different condition need a reviewed runner update.

The explicit `integrationTests` mapping in `scripts/run-unit-tests.mjs` excludes
these existing browser harnesses:

- activity-rendered-browser
- agency-setup-rendered-browser
- competition-activity-browser
- competition-rendered-browser
- goals-management-rendered-browser
- home-admin-rendered-browser
- official-goals-workflow-browser
- setup-header-rendered-browser

It also excludes `agency-setup-deletion-emulator.test.ts`, which requires a
separately provisioned loopback Firestore emulator and performs synthetic data
resets. This is not covered by the unit gate. `pnpm run test:emulator` exposes its
existing integration test separately; the test requires
`FIRESTORE_EMULATOR_HOST=127.0.0.1:<port>` and demo project
`demo-zpe-agency-setup`, and rejects missing or nonlocal emulator configuration.
This CI change does not provision an emulator or authorize live deletion.

`activity-truth-smoke.mjs` is deliberately not part of the unit pattern and is
never run by CI; its optional live read/write behavior remains subject to the
existing setup and explicit opt-ins in `tests/README.md`. Browser harnesses are
also not invoked. Tests with new browser/emulator/smoke names fail classification
until their boundary is reviewed, rather than silently joining the unit gate.
A regression test protects the explicit exclusions and automatic discovery.

## Workflow input handling

PR titles are untrusted text. The governance pipeline passes titles through
`PR_TITLE` environment data and quotes expansion into the Python argument. The
selected governance target similarly uses `GOVERNANCE_TARGET`. Never interpolate
PR titles, bodies, or branch names directly inside a `run` script: shell quoting
around a GitHub expression is not sufficient to prevent shell code execution.
The manual patch and source-ops workflows likewise pass path/DOC_ID inputs via
quoted environment variables; command-runner failure details use the same
boundary. Root regression tests cover these workflows and exercise hostile PR
titles in Bash on Linux CI. The Bash execution test is skipped on Windows.

A green check is validation evidence only. It does not approve doctrine, product
implementation, source promotion, deployment, merge, or use of live data.
