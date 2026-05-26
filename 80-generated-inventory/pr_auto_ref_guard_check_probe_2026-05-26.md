# PR_AUTO Ref Guard Check Probe

Generated probe file for validating the ZPE Command Runner PR-number ref guard behavior.

Purpose:
- Create a harmless validation PR from current `main`.
- Provide a small changed file under `80-generated-inventory/`.
- Allow manual `ZPE Command Runner` execution with an intentionally invalid PR-number + non-AUTO ref input.

Intentional failure validation input:
- `command`: `governance`
- `target`: `AUTO`
- `ref`: `main`
- `pr_number`: this PR number

Expected validation result:
- Workflow fails during input validation.
- Error includes: `ERROR: ref must be AUTO when pr_number is provided.`

Non-goals:
- No doctrine change.
- No runtime change.
- No source rewrite.
- No auto-fix, auto-merge, or autonomous mutation.

Safety:
- This PR must not be merged.
- Close this PR after the expected failure is confirmed.
