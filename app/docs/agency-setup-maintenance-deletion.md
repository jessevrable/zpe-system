# Restricted Agency Setup deletion command

Agency Setup has no in-app deletion control. The former deletion URL returns HTTP 403 for every request, including an ADMIN session. The local `maintenance:delete-agency-user` command is the only application entrypoint to the no-history deletion service. Normal Create, Save, and deactivation remain available in Agency Setup.

## Current state

The command is **disabled by default**. Its owner Firebase UID, linked ZPE user ID, verified Google email, agency ID, Firebase project ID, and Firestore database ID are intentionally empty in `PRODUCTION_MAINTENANCE_DELETION_PINS`. Do not infer these values from an ADMIN role, command flags, ADC identity, or the operator's email. Filling the pins is a separate owner-reviewed activation change. This draft does not authorize a live deletion.

## Preconditions before an activation decision

1. The owner confirms the exact operator Firebase UID, linked active ADMIN ZPE user ID, verified Google email, agency ID, project ID, and database ID. Each becomes an owner-controlled pin in reviewed code.
2. A complete target-scoped baseline inventory and its report digest are independently verified for that exact project and database. The `zpeAgencySetupDeletionProofCoverage/current` record, root/descendant/index manifests, writer generation, query version, and release digest must agree. The deployment also needs `ZPE_AGENCY_SETUP_DELETION_REPORT_SHA256`, `ZPE_AGENCY_SETUP_DELETION_PROJECT_ID`, and `ZPE_AGENCY_SETUP_DELETION_DATABASE_ID` set to the reviewed values.
3. Every queried index and registered writer fence is deployed and verified in the target environment. The command does not create indexes, backfill data, change IAM, or repair history.
4. The operator has approved ADC access for the exact Firebase project and a fresh, unrevoked Firebase ID token for the pinned Google identity. The token must have a verified email and a Google sign-in within five minutes. Supply it through redirected standard input; never use an argument or environment variable for it.
5. The target agency and user IDs are selected explicitly. Preview must return `eligible: true` and a `previewRef`. Execute requires the same ID token within the five-minute preview lifetime, the preview's setup version and reference, the exact project, database, agency, and target user IDs repeated as typed confirmations, and the literal `DELETE` confirmation.

The command compares the explicit project/database/agency scope with the owner-controlled pins, checks the actual initialized Firestore client identity, verifies the token with revocation checking, and resolves the actor again from current ZPE records. The existing deletion service then proves no operational or administrative history, checks identity and setup lineage, blocks shared or unknown dependencies, and reruns the proof inside the final transaction. Its audit, tombstones, authentication cutoffs, and writer/concurrency fences remain in force. An absent or inconsistent prerequisite fails closed.

## Command interface

From `app`, use `npm run maintenance:delete-agency-user --` with:

- Preview: `--mode preview --project-id <id> --database-id <id> --agency-id <id> --user-id <id>`
- Execute: the same scope with `--mode execute --setup-version <n> --preview-ref <ref> --confirm-project-id <same-project-id> --confirm-database-id <same-database-id> --confirm-agency-id <same-agency-id> --confirm-user-id <same-user-id> --confirmation DELETE`

The short-lived token is read from redirected standard input for each invocation. The command prints bounded JSON with the preview or confirmed result and does not print the token. Keep preview references in trusted local handling; a stale or changed proof requires a new preview. There is no command flag that supplies or overrides owner identity or the pinned environment.
