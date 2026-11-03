import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";
import {
  COMPETITION_DAILY_GOAL_METRICS, COMPETITION_STANDARD_METRICS,
  type CompetitionDefinition, type CompetitionGoalSnapshot, type CompetitionIssue,
  type CompetitionDailyGoalMetricId,
} from "./domain";

export function isNonnegativeDecimal(value: unknown): value is string {
  return typeof value === "string" && /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) && value.length <= 1000;
}

export function competitionMonths(startDate: string, endDate: string): string[] {
  if (!isCalendarDateKey(startDate) || !isCalendarDateKey(endDate) || endDate < startDate) return [];
  const months: string[] = [];
  let year = Number(startDate.slice(0, 4)), month = Number(startDate.slice(5, 7));
  const end = endDate.slice(0, 7);
  while (`${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}` <= end) {
    months.push(`${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}`);
    month += 1;
    if (month === 13) { month = 1; year += 1; }
  }
  return months;
}

export function validateCompetitionDefinition(value: CompetitionDefinition, options: { allowNoEnabledScoring?: boolean } = {}): CompetitionIssue[] {
  const issues: CompetitionIssue[] = [];
  if (!value || typeof value !== "object") return [{ path: "definition", message: "Competition definition is missing." }];
  if (typeof value.name !== "string" || !value.name.trim()) issues.push({ path: "name", message: "Enter a competition name." });
  if (!isCalendarDateKey(value.startDate ?? "")) issues.push({ path: "startDate", message: "Choose a valid start date." });
  if (!isCalendarDateKey(value.endDate ?? "") || value.endDate < value.startDate) issues.push({ path: "endDate", message: "Choose an end date on or after the start." });
  if (!Array.isArray(value.participantRepIds) || !value.participantRepIds.length ||
    value.participantRepIds.some((id) => typeof id !== "string" || !id) ||
    new Set(value.participantRepIds).size !== value.participantRepIds.length)
    issues.push({ path: "participantRepIds", message: "Select eligible participants once each." });
  return [...issues, ...validateCompetitionScoringSettings(value, options)];
}

/** Preset validation shares metric truth without inventing entrants, dates or goals. */
export function validateCompetitionScoringSettings(value: Pick<CompetitionDefinition, "metrics" | "pyramidBonusEnabled">,
  options: { allowNoEnabledScoring?: boolean } = {}): CompetitionIssue[] {
  const issues: CompetitionIssue[] = [];
  if (!value || typeof value !== "object") return [{ path: "settings", message: "Scoring settings are missing." }];
  if (typeof value.pyramidBonusEnabled !== "boolean") issues.push({ path: "pyramidBonusEnabled", message: "Choose whether to use the daily Pyramid bonus." });
  if (!Array.isArray(value.metrics)) return [...issues, { path: "metrics", message: "Review the scoring metrics." }];
  const ids = new Set<string>(), standardMetrics = new Set<string>();
  value.metrics.forEach((metric, index) => {
    const path = `metrics.${index}`;
    if (!metric || typeof metric !== "object") { issues.push({ path, message: "Metric configuration is missing." }); return; }
    if (typeof metric.id !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(metric.id) || ids.has(metric.id))
      issues.push({ path: path + ".id", message: "Every metric needs a unique stable identity." });
    ids.add(metric.id);
    if (metric.kind !== "STANDARD" && metric.kind !== "CUSTOM") issues.push({ path: path + ".kind", message: "Choose a supported metric." });
    if (metric.kind === "STANDARD") {
      if (!COMPETITION_STANDARD_METRICS.includes(metric.metricId as typeof COMPETITION_STANDARD_METRICS[number]) ||
        standardMetrics.has(metric.metricId ?? ""))
        issues.push({ path: path + ".metricId", message: "Use each supported standard metric once." });
      standardMetrics.add(metric.metricId ?? "");
    } else if (metric.metricId !== undefined) issues.push({ path: path + ".metricId", message: "A custom count has its own identity." });
    if (typeof metric.name !== "string" || !metric.name.trim()) issues.push({ path: path + ".name", message: "Enter a metric name." });
    if (metric.kind === "CUSTOM" && (typeof metric.definition !== "string" || !metric.definition.trim()))
      issues.push({ path: path + ".definition", message: "Define what this custom count measures." });
    if (metric.mode !== "UNIT" && metric.mode !== "DAILY_GOAL_PROGRESS") issues.push({ path: path + ".mode", message: "Choose points per unit or daily goal progress." });
    if (metric.mode === "DAILY_GOAL_PROGRESS" && (metric.kind !== "STANDARD" ||
      !COMPETITION_DAILY_GOAL_METRICS.includes(metric.metricId as CompetitionDailyGoalMetricId)))
      issues.push({ path: path + ".mode", message: "Daily goal progress is available for calls, talk minutes, quotes and policies." });
    for (const key of ["points", "multiplier", "factor"] as const) {
      if (!isNonnegativeDecimal(metric[key])) issues.push({ path: path + "." + key, message: "Enter an explicit nonnegative decimal." });
    }
    if (typeof metric.enabled !== "boolean" || typeof metric.showOnBoard !== "boolean")
      issues.push({ path, message: "Scoring and board visibility must be explicit." });
  });
  if (!options.allowNoEnabledScoring && !value.metrics.some((metric) => metric?.enabled) && !value.pyramidBonusEnabled)
    issues.push({ path: "metrics", message: "Enable a scoring metric or the daily bonus." });
  return issues;
}

/** Validate every frozen entrant/month, including future months, before activation. */
export function validateCompetitionGoals(definition: CompetitionDefinition, goals: readonly CompetitionGoalSnapshot[],
  repIds: readonly string[] = definition.participantRepIds): CompetitionIssue[] {
  const required = new Set<CompetitionDailyGoalMetricId>(definition.pyramidBonusEnabled ? COMPETITION_DAILY_GOAL_METRICS : []);
  for (const rule of definition.metrics) if (rule.enabled && rule.mode === "DAILY_GOAL_PROGRESS" && rule.kind === "STANDARD")
    required.add(rule.metricId as CompetitionDailyGoalMetricId);
  if (!required.size) return [];
  if (!Array.isArray(goals)) return [{ path: "goals", message: "Complete frozen goal contexts are required." }];
  const issues: CompetitionIssue[] = [];
  for (const repId of repIds) for (const monthKey of competitionMonths(definition.startDate, definition.endDate)) {
    const matches = goals.filter((goal) => goal && goal.repId === repId && goal.monthKey === monthKey);
    if (matches.length !== 1) {
      issues.push({ path: `${repId}.${monthKey}`, message: "A complete frozen goal context is required." }); continue;
    }
    for (const metricId of required) {
      const goal = matches[0].targets?.[metricId];
      if (typeof goal !== "number" || !Number.isSafeInteger(goal) || goal <= 0)
        issues.push({ path: `${repId}.${monthKey}.${metricId}`, message: "A positive resolved daily goal is required." });
    }
  }
  return issues;
}

/** Active edits change scoring controls, never the identity/window/goals giving a fact meaning. */
export function validateCompetitionScoringRevision(original: CompetitionDefinition, candidate: CompetitionDefinition): CompetitionIssue[] {
  const issues = validateCompetitionDefinition(candidate, { allowNoEnabledScoring: true });
  if (issues.length || !original || !Array.isArray(original.metrics)) return issues.length ? issues : [{ path: "definition", message: "Original competition rules are unavailable." }];
  const fixed = (definition: CompetitionDefinition) => ({ name: definition.name, startDate: definition.startDate,
    endDate: definition.endDate, participantRepIds: definition.participantRepIds,
    metrics: definition.metrics.map(({ id, kind, metricId, name, definition }) => ({ id, kind, metricId, name, definition })) });
  if (JSON.stringify(fixed(original)) !== JSON.stringify(fixed(candidate)))
    issues.push({ path: "definition", message: "Active scoring edits cannot change dates, participants or metric identities and definitions." });
  const definitionKeys = ["name", "startDate", "endDate", "participantRepIds", "metrics", "pyramidBonusEnabled"];
  const metricKeys = ["id", "kind", "metricId", "name", "definition", "mode", "points", "multiplier", "factor", "enabled", "showOnBoard"];
  if (Object.keys(candidate).some((key) => !definitionKeys.includes(key)) ||
      candidate.metrics.some((metric) => Object.keys(metric).some((key) => !metricKeys.includes(key))))
    issues.push({ path: "definition", message: "Only the listed scoring controls can change." });
  return issues;
}
