# ZPE August MVP Application

This package contains the bounded August MVP application shell and the first
production Activity Truth slice. The current production slice is limited to
Firebase Google authentication, Firebase Admin session cookies, server-resolved
REP identity, current-rep Activity reads/writes, and personal-only downstream
consumption boundaries.

The browser is not authoritative for user, rep, agency, role, capability,
lifecycle, test status, or Activity ownership. Protected Activity requests use
only the HttpOnly server session cookie, and the server re-resolves operational
identity and the active primary user-to-rep mapping from Firestore on every
request.

Local Activity persistence and the local/Firestore mode switch remain temporary
scaffolding. Firestore mode never falls back to local rows. Removing the local
path is a separate follow-up tranche after human review of this foundation.

The first slice does not authorize manager/admin/team access, direct browser
Firestore, Leaderboard or Competition consumption, Operating Overview official
metrics, reports, exports, compensation, CRM, Allstate integrations, or feature
expansion.

ACTIVE B078 authorizes only the reviewed implementation path for one current-main
Cloud Run service. The packaging in this directory does not authorize deployment
by itself. See `docs/cloud-run-operations.md` for the Phase B owner gate and the
exact one-service operating boundary.

See `tests/README.md` for non-secret local configuration names, operational
identity record expectations, and validation commands. Hosted server access uses
the attached Cloud Run service identity through Application Default Credentials.
Never commit environment files, tokens, private keys, credential JSON, or other
credential material.
