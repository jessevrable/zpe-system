/**
 * B016-scoped roster/rep status boundary representation.
 *
 * This module mirrors lifecycle-owned source vocabulary from
 * ZPE-LIFECYCLE-001 without defining schema, payloads, APIs, auth,
 * route guards, UI components, integrations, customer-data handling,
 * business logic, or executable workflow behavior.
 */

export const ROSTER_REP_STATUS_SOURCE = "ZPE-LIFECYCLE-001" as const;

export const ROSTER_REP_STATUS_VALUES = [
  "PENDING",
  "ACTIVE",
  "INACTIVE",
  "ARCHIVED",
  "TEST",
] as const;

export type RosterRepStatusValue = (typeof ROSTER_REP_STATUS_VALUES)[number];

export const ROSTER_REP_STATUS_BOUNDARY_NOTES = [
  "PENDING marks roster or rep context that is created but not yet operationally active.",
  "ACTIVE marks an operationally active non-TEST rep participating in current operational workflows and activity contexts.",
  "INACTIVE marks an operationally inactive rep preserved for possible future reactivation and historical continuity.",
  "ARCHIVED marks a historically preserved rep excluded from active operational contexts by default while remaining available for history, audit, reconstruction, reporting, and explicitly approved historical views.",
  "TEST marks an explicitly non-production rep intended for operational testing or isolated validation behavior.",
] as const;

export const ROSTER_REP_STATUS_PRESERVATION_RULES = [
  "Reps associated with operational history must not be deleted.",
  "Rep IDs must never be reassigned to materially different operational identities.",
  "Roster/rep status transitions must not silently rewrite prior operational interpretation.",
  "Historical operational outputs must remain reconstructable according to the roster/rep status context that existed at the time of the historical event.",
] as const;

export const ROSTER_REP_STATUS_NON_OWNERSHIP_BOUNDARIES = [
  "Roster/rep status does not define user-to-rep mapping implementation.",
  "Roster/rep status does not define visibility authorization, action authorization, role scope authority, or route guards.",
  "Roster/rep status does not define authoritative-state validity, invalidation, restoration, or retirement semantics.",
  "Roster/rep status does not define synchronization topology, recalculation mechanics, computational authority, schema, frontend implementation, backend implementation, deployment, integrations, customer-data handling, or business logic.",
] as const;
