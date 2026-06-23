# Roster/Rep Status Boundary

This directory contains the B016/B027/B029/B030/B031/B032-scoped roster/rep status boundary representation for the first runtime build target selection.

## Current artifacts

- `boundary.ts` defines lifecycle-owned roster/rep status boundary values, types, notes, preservation rules, and non-ownership boundaries.
- `static-data.ts` defines visibly synthetic, non-production, module-local roster/rep read-model sample records.
- `projection.ts` defines deterministic, read-only, non-mutating projection helpers for the synthetic records.
- `read-only-display.tsx` defines a module-local, display-only component for the B029 synthetic projection.
- `scenario-data.ts` defines visibly synthetic, non-production B032 roster/rep prototype scenarios and static scenario groups.
- `scenario-projection.ts` defines deterministic, read-only B032 scenario grouping, lifecycle status count, dashboard summary, source/boundary projection, and display-section helpers.
- `daily-action.ts` defines B042/B045/B046/B047/B054/B056 module-local, deterministic, visibly synthetic daily-action display assistance, local focus-mode projection, local planning-target simulation, Rep Home shell display context, B056 focus interpretation output, and non-authoritative control-impact display notes for one selected local/prototype rep context.
- `daily-action-control.tsx` defines the B045/B046/B047/B054/B056/B057 module-local client presentation controls and Rep Home demo surface for selecting one non-persisted local prototype focus mode and one non-persisted local planning-target mode.
- `daily-action-control.module.css` defines module-local B047/B054/B056/B057 presentation styles for the roster/rep status route only.
- `prototype-surface.tsx` defines the B032 module-local prototype surface used by the dedicated read-only route.
- `static-assertions.ts` defines TypeScript-level assertions consumed by existing type/build tooling.
- `index.ts` re-exports the module-local boundary, static data, projection, read-only display, scenario data, scenario projection, prototype surface, and assertion artifacts.

## Boundary

This module may expose lifecycle-owned roster/rep status boundary representation, visibly synthetic non-production read-model data, deterministic read-only projection helpers, display-only B030 presentation, B031 static prototype presentation, B032 static synthetic scenario data/projection helpers, and B045/B046/B047/B054/B056/B057 local-only client presentation state for non-persisted daily focus, planning-target selectors, focus interpretation display, focus-card display-density refinement, and Rep Home shell display context.

It does not define schema, payloads, APIs, authentication, authorization, route guards, shared UI systems, integrations, customer-data handling, real data, production data, seed data, migration data, business logic, executable workflow behavior, executable tests, package configuration, deployment, persistence, synchronization, recalculation, compensation, scoring, mutation behavior, official forms, persisted user input, browser storage, shared interactions, search, filters, tabs, toggles beyond the local B045/B046 focus and planning-target selectors, or runtime task sequencing.

## B032 scenario expansion

The B032 scenario artifacts are static, synthetic, read-only, deterministic, non-mutating, and module-local. Scenario groups are display/projection groups only and must not be treated as workflow state, authorization groups, manager hierarchy, route access, operational assignment, schema fields, API resources, persistence collections, or production status.

The B032 scenario projection helpers may group, summarize, count, label, derive static display context, and expose source/boundary references from synthetic data only. They must not read external state, call APIs, read Firestore, persist data, mutate state, synchronize data, recalculate operational values, validate production data, authorize access, define workflow transitions, score reps, calculate compensation, or create business-rule results.

## Source authority

The B042/B045/B046/B047/B054/B056/B057 daily-action helper is local/prototype display assistance only. It may show selected synthetic rep context, local planning target context, visible gap values, a non-persisted local focus mode, a non-persisted local planning-target mode, today-focused guidance, a B056 focus interpretation, B057 display-density refinement, pyramid/streak context, private planning context, a compact synthetic leaderboard snapshot, and deterministic control-impact display notes, but it does not create official state, official formulas, projection engines, production persistence, shared outputs, workflow assignments, activity tracking, compensation, scoring, ranking, official leaderboard truth, backend behavior, schema, auth, API, security rules, or real data handling.

B056 adds a module-local focus interpretation layer for the Rep Home prototype. It emits one primary focus, one concise reason, a source-safe signal class, a B055 source handoff label, explanatory secondary context, and an explicit non-authorization boundary. The interpretation remains local display assistance only; it is not a task, not official activity tracking, not manager approved, not leaderboard-driven, and not product implementation authority beyond this prototype surface.

B057 refines only the local/prototype display density of the existing Rep Home focus card by keeping the primary focus, reason, and non-authority boundary prominent while moving secondary explanatory context into a softer collapsed review area. B057 does not change source authority, focus selection logic, official activity tracking, formulas, persistence, leaderboard truth, ranking, scoring, compensation, schema, API, backend, auth, security, or real-data behavior.

The controlling source route remains ZPE-BUILD-016, ZPE-BUILD-024, ZPE-BUILD-027, ZPE-BUILD-028, ZPE-BUILD-029, ZPE-BUILD-030, ZPE-BUILD-031, ZPE-BUILD-032, ZPE-BUILD-041, ZPE-BUILD-052, ZPE-BUILD-053, ZPE-BUILD-055, ZPE-APP-002, ZPE-LIFECYCLE-001, ZPE-LIFECYCLE-002, ZPE-IDENTITY-001, ZPE-GOALS-001, ZPE-GOALS-002, ZPE-ACTIVITY-006, ZPE-COMP-002, ZPE-OUTPUT-002, ZPE-AUTH-001, ZPE-AUTH-002, and ZPE-AUTH-003.
