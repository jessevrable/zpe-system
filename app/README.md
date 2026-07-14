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
metrics, reports, exports, compensation, CRM, Allstate integrations, deployment,
or production rollout.

See `tests/README.md` for non-secret local configuration names, operational
identity record expectations, and validation commands. Never commit `.env.local`,
tokens, private keys, service-account JSON, or other credential material.
