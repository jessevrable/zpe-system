# August MVP Runtime Boundary

This folder holds the Phase 7C app-local runtime model and storage-adapter skeleton.

It is intentionally not a persistence layer. It defines source-state vocabulary, protected states, record-family envelopes, repository/provider interfaces, a synthetic seed adapter, a dogfood session-memory Activity adapter skeleton, and a future official-persistence placeholder that denies writes.

Out of scope here: Firestore or database schema, API routes, server actions, auth/security enforcement, route guards, package changes, deployment, reports/exports, compensation, CRM/Allstate ingestion, full competition setup, Competition Audit, Hall of Fame, and production persistence.
