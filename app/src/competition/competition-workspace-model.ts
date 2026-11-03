import { COMPETITION_METRIC_LABELS, COMPETITION_STANDARD_METRICS, type CompetitionDefinition, type CompetitionMetricRule } from "./domain";
import { competitionWeekWindow } from "./periods";

export function freshCompetitionMetrics(): CompetitionMetricRule[] {
  return COMPETITION_STANDARD_METRICS.map((metricId) => ({ id: metricId, kind: "STANDARD", metricId,
    name: COMPETITION_METRIC_LABELS[metricId], definition: "", enabled: false, showOnBoard: false,
    mode: "UNIT", points: "0", multiplier: "1", factor: "1" }));
}

/** Called only for an intentional new form; retained drafts own their dates and identities. */
export function freshCompetitionDefinition(today: string, repIds: readonly string[]): CompetitionDefinition {
  return { name: "", ...competitionWeekWindow(today), participantRepIds: [...repIds], pyramidBonusEnabled: false,
    metrics: freshCompetitionMetrics() };
}

export function competitionFromTemplate(copy: { today: string; currentWeek: { startDate: string; endDate: string };
  eligibleReps: readonly { id: string }[]; template: { settings: { metrics: CompetitionMetricRule[]; pyramidBonusEnabled: boolean } } },
  customId: () => string): CompetitionDefinition {
  return { name: "", ...copy.currentWeek, participantRepIds: copy.eligibleReps.map((rep) => rep.id),
    pyramidBonusEnabled: copy.template.settings.pyramidBonusEnabled,
    metrics: copy.template.settings.metrics.map((rule) => ({ ...rule, ...(rule.kind === "CUSTOM" ? { id: customId() } : {}) })) };
}

