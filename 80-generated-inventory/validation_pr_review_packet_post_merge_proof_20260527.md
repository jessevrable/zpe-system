# PR Review Packet Post-Merge Validation Probe

This generated probe is intentionally non-doctrine.

Purpose: open a tiny validation-only PR after PR #29 merged so the default-branch `workflow_run` integration can prove that it generates and uploads the `zpe-pr-review-packet` artifact.

Expected handling: close this PR after validation unless the team intentionally decides to retain this generated probe.

Safety boundary:
- No source doctrine is changed.
- No runtime/frontend/backend behavior is changed.
- No merge approval is implied by this probe.
