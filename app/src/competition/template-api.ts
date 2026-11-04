import type { CompetitionFailure } from "./api";
import type { CompetitionTemplate, CompetitionTemplateSettings, CompetitionTemplateSummary } from "./template-domain";
import type { CompetitionWeekWindow } from "./periods";

export type TemplateListSnapshot = { agencyId: string; userId: string; templates: CompetitionTemplateSummary[] };
export type TemplateCopySnapshot = { agencyId: string; userId: string; today: string; currentWeek: CompetitionWeekWindow;
  eligibleReps: { id: string; displayName: string }[]; template: CompetitionTemplate };
export type TemplateCommand = { action: "SAVE_TEMPLATE"; templateId?: string; commandId: string;
  expectedVersion: number | null; name: string; settings: CompetitionTemplateSettings } |
  { action: "SAVE_RULES_AS_TEMPLATE"; commandId: string; name: string; contestId: string; expectedContestVersion: number } |
  { action: "DELETE_TEMPLATE"; templateId: string; commandId: string; expectedVersion: number };
export type TemplateMutationResult = { ok: true; templateId: string; version: number; replayed: boolean;
  current: { state: "AVAILABLE" | "DELETED"; version: number } } | CompetitionFailure;
