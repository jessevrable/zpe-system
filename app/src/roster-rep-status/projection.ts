import {
  getRosterRepRecordReadModelConceptLabel,
  getRosterRepRecordReadModelSourceReferences,
  getRosterRepStatusBoundaryNote,
  ROSTER_REP_STATUS_VALUES,
} from "./boundary";
import type { RosterRepStatusValue } from "./boundary";
import {
  SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND,
  SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS,
} from "./static-data";
import type { SyntheticRosterRepReadModelRecord } from "./static-data";

export type RosterRepStatusReadOnlyProjectionRecord = Readonly<{
  projectionKind: "STATIC_READ_ONLY_ROSTER_REP_STATUS_RECORD";
  syntheticRepIdentityRef: SyntheticRosterRepReadModelRecord["syntheticRepIdentityRef"];
  syntheticDisplayName: SyntheticRosterRepReadModelRecord["syntheticDisplayName"];
  lifecycleStatus: RosterRepStatusValue;
  lifecycleStatusNote: ReturnType<typeof getRosterRepStatusBoundaryNote>;
  conceptLabel: ReturnType<typeof getRosterRepRecordReadModelConceptLabel>;
  identityContextSource: SyntheticRosterRepReadModelRecord["identityContextSource"];
  representationLimit:
    "READ_ONLY_PROJECTION_NOT_SCHEMA_DTO_PAYLOAD_API_AUTH_PERSISTENCE_UI_ROUTE_OR_BUSINESS_LOGIC";
}>;

export type RosterRepStatusReadOnlyProjectionStatusSummary = Readonly<{
  lifecycleStatus: RosterRepStatusValue;
  lifecycleStatusNote: ReturnType<typeof getRosterRepStatusBoundaryNote>;
  syntheticRecordCount: number;
}>;

export type RosterRepStatusReadOnlyProjection = Readonly<{
  projectionKind: "MODULE_LOCAL_STATIC_READ_ONLY_ROSTER_REP_STATUS_PROJECTION";
  sourceDataKind: typeof SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND;
  sourceReferences: ReturnType<typeof getRosterRepRecordReadModelSourceReferences>;
  records: readonly RosterRepStatusReadOnlyProjectionRecord[];
  statusSummary: readonly RosterRepStatusReadOnlyProjectionStatusSummary[];
  projectionLimit:
    "MODULE_LOCAL_STATIC_NON_MUTATING_NO_EXTERNAL_STATE_NO_API_NO_PERSISTENCE_NO_UI_ROUTE";
}>;

export function projectSyntheticRosterRepStatusReadModel(
  records: readonly SyntheticRosterRepReadModelRecord[] =
    SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS,
): RosterRepStatusReadOnlyProjection {
  return {
    projectionKind: "MODULE_LOCAL_STATIC_READ_ONLY_ROSTER_REP_STATUS_PROJECTION",
    sourceDataKind: SYNTHETIC_ROSTER_REP_READ_MODEL_DATA_KIND,
    sourceReferences: getRosterRepRecordReadModelSourceReferences(),
    records: records.map((record) => ({
      projectionKind: "STATIC_READ_ONLY_ROSTER_REP_STATUS_RECORD",
      syntheticRepIdentityRef: record.syntheticRepIdentityRef,
      syntheticDisplayName: record.syntheticDisplayName,
      lifecycleStatus: record.lifecycleStatus,
      lifecycleStatusNote: getRosterRepStatusBoundaryNote(
        record.lifecycleStatus,
      ),
      conceptLabel: getRosterRepRecordReadModelConceptLabel(record.concept),
      identityContextSource: record.identityContextSource,
      representationLimit:
        "READ_ONLY_PROJECTION_NOT_SCHEMA_DTO_PAYLOAD_API_AUTH_PERSISTENCE_UI_ROUTE_OR_BUSINESS_LOGIC",
    })),
    statusSummary: ROSTER_REP_STATUS_VALUES.map((status) => ({
      lifecycleStatus: status,
      lifecycleStatusNote: getRosterRepStatusBoundaryNote(status),
      syntheticRecordCount: records.filter(
        (record) => record.lifecycleStatus === status,
      ).length,
    })),
    projectionLimit:
      "MODULE_LOCAL_STATIC_NON_MUTATING_NO_EXTERNAL_STATE_NO_API_NO_PERSISTENCE_NO_UI_ROUTE",
  };
}

export function getSyntheticRosterRepStatusProjectionRecordsByStatus(
  status: RosterRepStatusValue,
  projection: RosterRepStatusReadOnlyProjection =
    projectSyntheticRosterRepStatusReadModel(),
): readonly RosterRepStatusReadOnlyProjectionRecord[] {
  return projection.records.filter((record) => record.lifecycleStatus === status);
}

export const SYNTHETIC_ROSTER_REP_STATUS_READ_ONLY_PROJECTION =
  projectSyntheticRosterRepStatusReadModel();
