# PR_AUTO Label Dispatch Validation Probe

Validation ID: VALIDATE_PR_AUTO_LABEL_DISPATCH_20260527
Date: 2026-05-27

## Purpose

This generated validation probe exists only to validate the approved PR_AUTO label-dispatch workflow after PR #36 merged.

It is intended to prove that applying the `zpe:run-pr-auto` label to an open same-repository pull request against `main` causes the dispatcher to:

- post or update a dispatch receipt comment
- upload a dispatch receipt artifact
- trigger `ZPE Command Runner`
- run the fixed PR_AUTO input pattern for the labeled PR

## Safety Boundary

- This file is generated validation evidence only.
- It is not source doctrine.
- It does not change runtime, frontend, backend, or application behavior.
- This PR should be closed without merge after validation unless explicitly retained.
