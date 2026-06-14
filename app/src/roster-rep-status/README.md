# Roster/Rep Status Boundary

This directory contains the B016/B027/B029/B030/B031-scoped roster/rep status boundary representation for the first runtime build target selection.

## Current artifacts

- `boundary.ts` defines lifecycle-owned roster/rep status boundary values, types, notes, preservation rules, and non-ownership boundaries.
- `static-data.ts` defines visibly synthetic, non-production, module-local roster/rep read-model sample records.
- `projection.ts` defines deterministic, read-only, non-mutating projection helpers for the synthetic records.
- `read-only-display.tsx` defines a module-local, display-only component for the B029 synthetic projection.
- `prototype-surface.tsx` defines the B031 module-local static prototype surface used by the dedicated read-only route.
- `static-assertions.ts` defines TypeScript-level assertions consumed by existing type/build tooling.
- `index.ts` re-exports the module-local boundary, static data, projection, read-only display, prototype surface, and assertion artifacts.

## Boundary

This module may expose lifecycle-owned roster/rep status boundary representation, visibly synthetic non-production read-model data, deterministic read-only projection helpers, display-only B030 presentation, and B031 static prototype presentation for the B029/B030 projection only.

It does not define schema, payloads, APIs, authentication, authorization, route guards, shared UI systems, integrations, customer-data handling, business logic, executable workflow behavior, executable tests, package configuration, deployment, persistence, synchronization, recalculation, compensation, scoring, mutation behavior, forms, user input, client-side presentation state, interactions, search, filters, tabs, toggles, or runtime task sequencing.

## Source authority

The controlling source route remains ZPE-BUILD-016, ZPE-BUILD-024, ZPE-BUILD-027, ZPE-BUILD-028, ZPE-BUILD-029, ZPE-BUILD-030, ZPE-BUILD-031, ZPE-APP-002, ZPE-LIFECYCLE-001, ZPE-LIFECYCLE-002, and ZPE-IDENTITY-001.
