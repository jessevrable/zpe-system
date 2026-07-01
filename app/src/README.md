# app/src placeholder

`app/src/` is a reserved application source placeholder path.

This file is non-runtime and non-executable. It exists only to mark the reserved path boundary and does not create or authorize application implementation work.

This file does not authorize frontend code, backend code, runtime behavior, package setup, tests, schema, auth, route guards, deployment, integrations, customer-data handling, business logic, broad `app/src` structure, or implementation tasks.

Current target-scoped exception: `app/src/roster-rep-status/**` may contain B016-approved lifecycle-owned roster/rep status boundary representation only. That exception does not authorize package setup, tests, schema, payloads, APIs, auth, route guards, deployment, integrations, customer-data handling, business logic, UI components, or broader `app/src` implementation.

Current branch-scoped exception: `app/src/august-mvp-shell/**` and the August MVP route wrappers under `app/src/app/**` may contain Phase 2 clickable shell/navigation implementation approved for the August MVP app frame only. That exception is display-only and does not authorize persistence, schema, APIs, auth/security, role enforcement, production data, scoring, formulas, imports, reports, exports, deployment, package changes, or source promotion.

Future implementation work requires exact source-controlled approval for the target, path, artifact class, validation scope, and exclusions. Human PR review and merge approval remain required before any source promotion.
