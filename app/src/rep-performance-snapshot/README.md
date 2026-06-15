# Rep Performance Snapshot Prototype

This directory contains the B033-scoped static synthetic rep performance snapshot prototype.

## Current artifacts

- `boundary.ts` defines module-local prototype boundary constants and types.
- `static-data.ts` defines visibly synthetic, non-production snapshot records.
- `projection.ts` defines deterministic read-only projection helpers for static display.
- `static-assertions.ts` defines TypeScript-only assertions consumed by existing type/build tooling.
- `prototype-surface.tsx` defines the static display surface used by the dedicated route.
- `index.ts` re-exports the module-local artifacts.

## Boundary

This module is synthetic only, read-only, deterministic, non-production, non-mutating, and display-only.

It does not define schema, APIs, auth, route guards, persistence, telemetry, production data handling, CRM data, Allstate data, real customer/user/rep data, seed data, migration data, imports, exports, official call logs, official quote logs, official talk-time logs, official pyramid-hit tracking, official goals, official target values, official formulas, workflow logic, synchronization, recalculation, business logic, scoring, compensation, ranking, leaderboard logic, forms, user input, local React state, interactions, browser storage, package/config changes, deployment, or generated artifacts.

## Source authority

The controlling implementation gate is `ZPE-BUILD-033`. Adjacent concepts remain owned by `ZPE-ACTIVITY-002`, `ZPE-ACTIVITY-006`, `ZPE-GOALS-001`, `ZPE-GOALS-002`, `ZPE-COMP-002`, `ZPE-OUTPUT-002`, and `ZPE-APP-002`.
