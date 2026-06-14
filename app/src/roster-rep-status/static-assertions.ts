import type { RosterRepStatusValue } from "./boundary";
import type { SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS } from "./static-data";

type AssertTrue<T extends true> = T;

type IsExact<A, B> = (<T>() => T extends A ? 1 : 2) extends <
  T,
>() => T extends B ? 1 : 2
  ? (<T>() => T extends B ? 1 : 2) extends <T>() => T extends A ? 1 : 2
    ? true
    : false
  : false;

export type AssertSyntheticRosterRepStatusesCoverBoundaryStatuses =
  AssertTrue<
    IsExact<
      (typeof SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS)[number]["lifecycleStatus"],
      RosterRepStatusValue
    >
  >;

export type AssertSyntheticRosterRepProjectionStaysSynthetic =
  AssertTrue<
    (typeof SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS)[number]["dataKind"] extends "SYNTHETIC_NON_PRODUCTION_ROSTER_REP_READ_MODEL_SAMPLE"
      ? true
      : false
  >;
