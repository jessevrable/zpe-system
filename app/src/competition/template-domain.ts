import type { CompetitionMetricRule } from "./domain";

/** Configuration only. A preset has no entrants, dated goals, facts or result. */
export type CompetitionTemplateSettings = { metrics: CompetitionMetricRule[]; pyramidBonusEnabled: boolean };
export type CompetitionTemplateSummary = { id: string; name: string; version: number };
export type CompetitionTemplate = CompetitionTemplateSummary & { settings: CompetitionTemplateSettings };
