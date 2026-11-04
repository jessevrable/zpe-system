import type { CompetitionDefinition, CompetitionGoalSnapshot, CompetitionPrivateScore, CompetitionStanding, CompetitionState } from "./domain";

export type CompetitionSummary = { id: string; name: string; startDate: string; endDate: string;
  state: CompetitionState; version: number; definitionVersion: number; scoringVersion?: number; cutoffAt: string; hasResult: boolean; canFinalize?: boolean };
export type CompetitionBoard = { status: "COMPUTABLE" | "NOT_COMPUTABLE"; rows: CompetitionStanding[];
  issues: string[]; asOf: string; hasAcceptedInputs: boolean };
export type CompetitionResult = { finalizedAt: string; cutoffAt: string; board: CompetitionBoard };
export type CompetitionDetail = { summary: CompetitionSummary; definition: CompetitionDefinition;
  board: CompetitionBoard; breakdown: CompetitionPrivateScore | null; goals: CompetitionGoalSnapshot[];
  result: CompetitionResult | null; excludedParticipantRepIds: string[]; participants: { repId: string; displayName: string }[] };
export type CompetitionSnapshot = { agencyId: string; userId: string; ownRepId: string | null; isAdmin: boolean;
  today: string; eligibleReps: { id: string; displayName: string }[]; contests: CompetitionSummary[];
  selected: CompetitionDetail | null };
/** Shared finalized headers only. Preserved score details are loaded on selection. */
export type CompetitionResultsSnapshot = { agencyId: string; userId: string; ownRepId: string | null;
  isAdmin: boolean; today: string; results: CompetitionSummary[] };
export type CompetitionCurrentState = { state: "AVAILABLE" | "DELETED"; version: number };
export type CompetitionCommand = { action: "SAVE_DRAFT"; contestId?: string; commandId: string;
  expectedVersion: number | null; definition: CompetitionDefinition } |
  { action: "ACTIVATE" | "FINALIZE" | "DEACTIVATE" | "DELETE_DRAFT"; contestId: string; commandId: string; expectedVersion: number } |
  { action: "SAVE_SCORING"; contestId: string; commandId: string; expectedVersion: number;
    definition: CompetitionDefinition; previewToken: string };
export type CompetitionScoringPreviewRequest = { action: "PREVIEW_SCORING"; contestId: string;
  expectedVersion: number; definition: CompetitionDefinition };
export type CompetitionScoringPreview = { contestId: string; version: number; previewToken: string;
  definition: CompetitionDefinition; currentBoard: CompetitionBoard; proposedBoard: CompetitionBoard;
  participants: { repId: string; displayName: string }[]; excludedParticipantRepIds: string[]; startDate: string; endDate: string };
export type CompetitionScoringPreviewResult = { ok: true; preview: CompetitionScoringPreview } | CompetitionFailure;
export type CompetitionActivationBlocker = { id: string; name: string; startDate: string; endDate: string };
export type CompetitionFailure = { ok: false; reason: "INVALID" | "FORBIDDEN" | "CONFLICT" | "NOT_FOUND" |
  "DATA_INVALID" | "UNAVAILABLE" | "OOO" | "GOALS_REQUIRED" | "NOT_DUE" | "OVERLAP"; message: string; issues?: string[]; receiptOutcome?: "NOT_ACCEPTED"; blockingCompetition?: CompetitionActivationBlocker };
export type CompetitionMutationResult = { ok: true; contestId: string; version: number; replayed: boolean;
  current?: CompetitionCurrentState } | CompetitionFailure;
export type CompetitionReadResult = { ok: true; snapshot: CompetitionSnapshot } | CompetitionFailure;
export type CompetitionCountRow = { contestId: string; definitionVersion: number; dateKey: string;
  counts: Record<string, number>; version: number };
export type CompetitionActivityContest = { id: string; name: string; startDate: string; endDate: string;
  definitionVersion: number; showInTable: boolean; fields: { id: string; name: string; definition: string }[] };
export type CompetitionActivitySnapshot = { agencyId: string; userId: string; repId: string; monthKey: string;
  today: string; firstEditableDay: string; isAdmin: boolean; contests: CompetitionActivityContest[]; rows: CompetitionCountRow[] };
export type CompetitionCountCommand = { action: "SAVE_COUNTS"; commandId: string; contestId: string;
  definitionVersion: number; repId?: string; dateKey: string; counts: Record<string, number>; expectedVersion: number | null };
export type CompetitionActivityReadResult = { ok: true; snapshot: CompetitionActivitySnapshot } | CompetitionFailure;
export type CompetitionCountMutationResult = { ok: true; row: CompetitionCountRow; replayed: boolean } | CompetitionFailure;
