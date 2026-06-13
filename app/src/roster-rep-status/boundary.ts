/**
 * B016/B027-scoped roster/rep status and read-model boundary representation.
 *
 * This module mirrors lifecycle-owned source vocabulary from
 * ZPE-LIFECYCLE-001 and ZPE-LIFECYCLE-002 without defining schema,
 * payloads, APIs, auth, route guards, UI components, integrations,
 * customer-data handling, business logic, or executable workflow behavior.
 */

export const ROSTER_REP_STATUS_SOURCE = "ZPE-LIFECYCLE-001" as const;
export const ROSTER_REP_RECORD_READ_MODEL_SOURCE =
  "ZPE-LIFECYCLE-002" as const;
export const ROSTER_REP_IDENTITY_CONTEXT_SOURCE =
  "ZPE-IDENTITY-001" as const;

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

export const ROSTER_REP_RECORD_READ_MODEL_CONCEPTS = [
  {
    concept: "ROSTER_REP_RECORD",
    label: "roster/rep record",
    source: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    boundary:
      "Lifecycle-domain conceptual record for interpreting a rep identity in roster context.",
  },
  {
    concept: "REP_RECORD",
    label: "rep record",
    source: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    boundary:
      "Lifecycle-readable representation of one rep identity in roster context, not the rep identity itself.",
  },
  {
    concept: "ROSTER",
    label: "roster",
    source: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    boundary:
      "Lifecycle-domain conceptual set of rep records relevant to an operational roster view or roster interpretation.",
  },
  {
    concept: "ROSTER_REP_READ_MODEL",
    label: "roster/rep read model",
    source: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    boundary:
      "Future app-facing projection boundary for approved identity display context and lifecycle roster/rep status context.",
  },
  {
    concept: "CONCEPTUAL_ATTRIBUTE_BOUNDARY",
    label: "conceptual attribute boundary",
    source: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    boundary:
      "Semantic requirements a future app projection must preserve, not future field names or object shapes.",
  },
  {
    concept: "LIFECYCLE_TO_IDENTITY_HANDOFF",
    label: "lifecycle-to-identity handoff",
    source: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    boundary:
      "Lifecycle may reference identity-owned rep identity and user-to-rep mapping context without owning or redefining it.",
  },
  {
    concept: "LIFECYCLE_TO_APP_PROJECTION_BOUNDARY",
    label: "lifecycle-to-app projection boundary",
    source: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    boundary:
      "Lifecycle-owned display context may be projected to app runtime while app source controls display and official-state boundaries.",
  },
] as const;

export type RosterRepRecordReadModelConcept =
  (typeof ROSTER_REP_RECORD_READ_MODEL_CONCEPTS)[number]["concept"];

export type RosterRepRecordBoundaryConcept = Extract<
  RosterRepRecordReadModelConcept,
  "ROSTER_REP_RECORD" | "REP_RECORD" | "ROSTER"
>;

export type RosterRepReadModelBoundaryConcept = Extract<
  RosterRepRecordReadModelConcept,
  | "ROSTER_REP_READ_MODEL"
  | "CONCEPTUAL_ATTRIBUTE_BOUNDARY"
  | "LIFECYCLE_TO_IDENTITY_HANDOFF"
  | "LIFECYCLE_TO_APP_PROJECTION_BOUNDARY"
>;

export type RosterRepRecordBoundaryRepresentation = Readonly<{
  boundaryKind: "SOURCE_BOUNDARY_ROSTER_REP_RECORD";
  concept: RosterRepRecordBoundaryConcept;
  lifecycleStatusContext: RosterRepStatusValue;
  identityContextSource: typeof ROSTER_REP_IDENTITY_CONTEXT_SOURCE;
  lifecycleSource: typeof ROSTER_REP_RECORD_READ_MODEL_SOURCE;
  representationLimit: "NOT_SCHEMA_DTO_PAYLOAD_API_UI_STATE_OR_BUSINESS_OBJECT";
}>;

export type RosterRepReadModelBoundaryRepresentation = Readonly<{
  boundaryKind: "SOURCE_BOUNDARY_ROSTER_REP_READ_MODEL";
  concept: RosterRepReadModelBoundaryConcept;
  lifecycleStatusContext: RosterRepStatusValue;
  identityContextSource: typeof ROSTER_REP_IDENTITY_CONTEXT_SOURCE;
  lifecycleSource: typeof ROSTER_REP_RECORD_READ_MODEL_SOURCE;
  representationLimit: "DISPLAY_CONTEXT_NOT_AUTHORITY_TRUTH_SCHEMA_OR_RUNTIME_BEHAVIOR";
}>;

export type RosterRepBoundaryRepresentation =
  | RosterRepRecordBoundaryRepresentation
  | RosterRepReadModelBoundaryRepresentation;

export const ROSTER_REP_RECORD_READ_MODEL_NON_OWNERSHIP_BOUNDARIES = [
  "Roster/rep record and read-model terms are conceptual lifecycle boundaries, not storage records, schemas, DTOs, payloads, API contracts, auth claims, or UI state contracts.",
  "Rep identity, user identity, and user-to-rep mapping remain identity-owned under ZPE-IDENTITY-001.",
  "Lifecycle status context must not be treated as authorization, authoritative-state validity, synchronization topology, computation authority, output eligibility, business logic, or implementation behavior.",
  "A roster/rep read-model projection may display approved lifecycle and identity context, but display does not become source truth, authorization, schema, payload, API, or UI state contract.",
] as const;

export function getRosterRepStatusBoundaryNote(
  status: RosterRepStatusValue,
): (typeof ROSTER_REP_STATUS_BOUNDARY_NOTES)[number] {
  return ROSTER_REP_STATUS_BOUNDARY_NOTES[
    ROSTER_REP_STATUS_VALUES.indexOf(status)
  ];
}

export function getRosterRepRecordReadModelConceptLabel(
  concept: RosterRepRecordReadModelConcept,
): (typeof ROSTER_REP_RECORD_READ_MODEL_CONCEPTS)[number]["label"] {
  return ROSTER_REP_RECORD_READ_MODEL_CONCEPTS.find(
    (entry) => entry.concept === concept,
  )!.label;
}

export function getRosterRepRecordReadModelSourceReferences() {
  return [
    ROSTER_REP_STATUS_SOURCE,
    ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
  ] as const;
}

export function groupRosterRepRecordReadModelConceptsByBoundary() {
  return {
    record: ROSTER_REP_RECORD_READ_MODEL_CONCEPTS.filter((entry) =>
      ["ROSTER_REP_RECORD", "REP_RECORD", "ROSTER"].includes(entry.concept),
    ),
    readModel: ROSTER_REP_RECORD_READ_MODEL_CONCEPTS.filter((entry) =>
      [
        "ROSTER_REP_READ_MODEL",
        "CONCEPTUAL_ATTRIBUTE_BOUNDARY",
        "LIFECYCLE_TO_IDENTITY_HANDOFF",
        "LIFECYCLE_TO_APP_PROJECTION_BOUNDARY",
      ].includes(entry.concept),
    ),
  } as const;
}
