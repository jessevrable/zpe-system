import {
  ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
  ROSTER_REP_RECORD_READ_MODEL_SOURCE,
  ROSTER_REP_STATUS_SOURCE,
} from "./boundary";
import type {
  RosterRepRecordBoundaryConcept,
  RosterRepStatusValue,
} from "./boundary";

export const SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND =
  "SYNTHETIC_NON_PRODUCTION_ROSTER_REP_READ_MODEL_SAMPLE" as const;

export type SyntheticRosterRepReadModelRecord = Readonly<{
  dataKind: typeof SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND;
  concept: RosterRepRecordBoundaryConcept;
  syntheticRepIdentityRef: `SYNTHETIC_REP_${string}`;
  syntheticDisplayName: `Synthetic ${string}`;
  syntheticUserMappingContext:
    | `SYNTHETIC_USER_MAPPING_${string}`
    | "SYNTHETIC_USER_MAPPING_NONE";
  lifecycleStatus: RosterRepStatusValue;
  syntheticLifecycleClassification:
    | "SYNTHETIC_NON_TEST_REP_CONTEXT"
    | "SYNTHETIC_TEST_REP_CONTEXT";
  lifecycleStatusSource: typeof ROSTER_REP_STATUS_SOURCE;
  lifecycleRecordSource: typeof ROSTER_REP_RECORD_READ_MODEL_SOURCE;
  identityContextSource: typeof ROSTER_REP_IDENTITY_CONTEXT_SOURCE;
  representationLimit:
    "SOURCE_BOUNDARY_ONLY_NOT_SCHEMA_DTO_PAYLOAD_API_AUTH_UI_OR_BUSINESS_OBJECT";
}>;

export const SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS = [
  {
    dataKind: SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND,
    concept: "REP_RECORD",
    syntheticRepIdentityRef: "SYNTHETIC_REP_ALPHA",
    syntheticDisplayName: "Synthetic Pending Rep",
    syntheticUserMappingContext: "SYNTHETIC_USER_MAPPING_NONE",
    lifecycleStatus: "PENDING",
    syntheticLifecycleClassification: "SYNTHETIC_NON_TEST_REP_CONTEXT",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "SOURCE_BOUNDARY_ONLY_NOT_SCHEMA_DTO_PAYLOAD_API_AUTH_UI_OR_BUSINESS_OBJECT",
  },
  {
    dataKind: SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND,
    concept: "REP_RECORD",
    syntheticRepIdentityRef: "SYNTHETIC_REP_BRAVO",
    syntheticDisplayName: "Synthetic Active Rep",
    syntheticUserMappingContext: "SYNTHETIC_USER_MAPPING_ACTIVE",
    lifecycleStatus: "ACTIVE",
    syntheticLifecycleClassification: "SYNTHETIC_NON_TEST_REP_CONTEXT",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "SOURCE_BOUNDARY_ONLY_NOT_SCHEMA_DTO_PAYLOAD_API_AUTH_UI_OR_BUSINESS_OBJECT",
  },
  {
    dataKind: SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND,
    concept: "REP_RECORD",
    syntheticRepIdentityRef: "SYNTHETIC_REP_CHARLIE",
    syntheticDisplayName: "Synthetic Inactive Rep",
    syntheticUserMappingContext: "SYNTHETIC_USER_MAPPING_INACTIVE",
    lifecycleStatus: "INACTIVE",
    syntheticLifecycleClassification: "SYNTHETIC_NON_TEST_REP_CONTEXT",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "SOURCE_BOUNDARY_ONLY_NOT_SCHEMA_DTO_PAYLOAD_API_AUTH_UI_OR_BUSINESS_OBJECT",
  },
  {
    dataKind: SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND,
    concept: "REP_RECORD",
    syntheticRepIdentityRef: "SYNTHETIC_REP_DELTA",
    syntheticDisplayName: "Synthetic Archived Rep",
    syntheticUserMappingContext: "SYNTHETIC_USER_MAPPING_ARCHIVED",
    lifecycleStatus: "ARCHIVED",
    syntheticLifecycleClassification: "SYNTHETIC_NON_TEST_REP_CONTEXT",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "SOURCE_BOUNDARY_ONLY_NOT_SCHEMA_DTO_PAYLOAD_API_AUTH_UI_OR_BUSINESS_OBJECT",
  },
  {
    dataKind: SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND,
    concept: "REP_RECORD",
    syntheticRepIdentityRef: "SYNTHETIC_REP_ECHO",
    syntheticDisplayName: "Synthetic Test Rep",
    syntheticUserMappingContext: "SYNTHETIC_USER_MAPPING_TEST",
    lifecycleStatus: "TEST",
    syntheticLifecycleClassification: "SYNTHETIC_TEST_REP_CONTEXT",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "SOURCE_BOUNDARY_ONLY_NOT_SCHEMA_DTO_PAYLOAD_API_AUTH_UI_OR_BUSINESS_OBJECT",
  },
] as const satisfies readonly SyntheticRosterRepReadModelRecord[];
