import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";
import {
  COMPETITION_BONUS_POINTS, COMPETITION_DAILY_GOAL_METRICS, COMPETITION_STANDARD_METRICS,
  type CompetitionDayBreakdown, type CompetitionDayInput, type CompetitionDailyGoalMetricId,
  type CompetitionPrivateScore, type CompetitionScoreInput, type CompetitionScoreResult,
  type ExactPoints,
} from "./domain";
import { isNonnegativeDecimal, validateCompetitionDefinition, validateCompetitionGoals } from "./validation";

const ZERO = BigInt(0), ONE = BigInt(1), TEN = BigInt(10);
export const ZERO_POINTS: ExactPoints = { numerator: "0", denominator: "1" };
function gcd(a: bigint, b: bigint): bigint {
  while (b !== ZERO) { const next = a % b; a = b; b = next; }
  return a;
}
export function exactPoints(numerator: bigint, denominator: bigint = ONE): ExactPoints {
  if (denominator <= ZERO || numerator < ZERO) throw new Error("Invalid nonnegative exact score.");
  const divisor = gcd(numerator, denominator);
  return { numerator: String(numerator / divisor), denominator: String(denominator / divisor) };
}
export function readExactPoints(value: ExactPoints): [bigint, bigint] {
  if (!value || !/^\d+$/.test(value.numerator) || !/^[1-9]\d*$/.test(value.denominator))
    throw new Error("Invalid exact score.");
  return [BigInt(value.numerator), BigInt(value.denominator)];
}
export function exactFromDecimal(value: string | number): ExactPoints {
  const text = String(value);
  if (!isNonnegativeDecimal(text)) throw new Error("Invalid nonnegative decimal.");
  const [whole, fraction = ""] = text.split(".");
  return exactPoints(BigInt((whole || "0") + fraction), TEN ** BigInt(fraction.length));
}
export function addExactPoints(a: ExactPoints, b: ExactPoints): ExactPoints {
  const [an, ad] = readExactPoints(a), [bn, bd] = readExactPoints(b);
  return exactPoints(an * bd + bn * ad, ad * bd);
}
export function multiplyExactPoints(a: ExactPoints, b: ExactPoints): ExactPoints {
  const [an, ad] = readExactPoints(a), [bn, bd] = readExactPoints(b);
  return exactPoints(an * bn, ad * bd);
}
export function divideExactPoints(a: ExactPoints, b: ExactPoints): ExactPoints {
  const [an, ad] = readExactPoints(a), [bn, bd] = readExactPoints(b);
  if (bn === ZERO) throw new Error("A positive denominator is required.");
  return exactPoints(an * bd, ad * bn);
}
export function compareExactPoints(a: ExactPoints, b: ExactPoints): -1 | 0 | 1 {
  const [an, ad] = readExactPoints(a), [bn, bd] = readExactPoints(b);
  const difference = an * bd - bn * ad;
  return difference < ZERO ? -1 : difference > ZERO ? 1 : 0;
}
export function sumExactPoints(values: readonly ExactPoints[]): ExactPoints {
  return values.reduce(addExactPoints, ZERO_POINTS);
}

function dateRange(startDate: string, endDate: string): string[] {
  if (endDate < startDate) return [];
  const result: string[] = [], end = new Date(endDate + "T00:00:00.000Z").getTime();
  for (let time = new Date(startDate + "T00:00:00.000Z").getTime(); time <= end; time += 86_400_000)
    result.push(new Date(time).toISOString().slice(0, 10));
  return result;
}
function quantityIsValid(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

/** Pure B088 computation. Only the server may certify complete authoritative inputs. */
export function scoreCompetition(input: CompetitionScoreInput): CompetitionScoreResult {
  const unavailable = (issues: string[]): CompetitionScoreResult => ({ status: "NOT_COMPUTABLE", issues, standings: [], privateScores: [] });
  if (!input || input.inputComplete !== true) return unavailable(["Complete authoritative competition inputs are required."]);
  const definitionIssues = validateCompetitionDefinition(input.definition, { allowNoEnabledScoring: input.allowNoEnabledScoring === true });
  if (definitionIssues.length) return unavailable(definitionIssues.map((issue) => `${issue.path}: ${issue.message}`));
  if (!isCalendarDateKey(input.throughDate ?? "")) return unavailable(["The authoritative agency date is unavailable."]);
  const { definition } = input;
  const participants = input.participants;
  if (!Array.isArray(participants) || participants.some((rep) => !rep || typeof rep.repId !== "string" ||
    typeof rep.displayName !== "string" || !rep.displayName.trim() || !definition.participantRepIds.includes(rep.repId)) ||
    new Set(participants.map((rep) => rep.repId)).size !== participants.length)
    return unavailable(["The preserved participant context is invalid."]);
  if (!Array.isArray(input.goals) || !Array.isArray(input.days)) return unavailable(["Required score inputs are unavailable."]);
  const goalIssues = validateCompetitionGoals(definition, input.goals, participants.map((rep) => rep.repId));
  if (goalIssues.length) return unavailable(goalIssues.map((issue) => `${issue.path}: ${issue.message}`));
  const participantIds = new Set(participants.map((rep) => rep.repId));
  const byRepDate = new Map<string, CompetitionDayInput>();
  const issues: string[] = [];
  const rules = new Map(definition.metrics.map((rule) => [rule.id, rule]));
  for (const day of input.days) {
    if (!day || !participantIds.has(day.repId) || !isCalendarDateKey(day.dateKey ?? "") ||
      day.dateKey < definition.startDate || day.dateKey > definition.endDate || day.dateKey > input.throughDate) {
      issues.push("A scoring row is outside its preserved participant/date context."); continue;
    }
    const key = day.repId + "\n" + day.dateKey;
    if (byRepDate.has(key)) { issues.push("Duplicate effective scoring rows are not authoritative."); continue; }
    if (!day.quantities || typeof day.quantities !== "object" || Array.isArray(day.quantities) ||
      !day.customCounts || typeof day.customCounts !== "object" || Array.isArray(day.customCounts)) {
      issues.push("A scoring row is incomplete."); continue;
    }
    if (Object.entries(day.quantities).some(([key, quantity]) =>
      !COMPETITION_STANDARD_METRICS.includes(key as typeof COMPETITION_STANDARD_METRICS[number]) || !quantityIsValid(quantity)))
      issues.push(`${day.repId}.${day.dateKey}: Invalid standard quantity.`);
    if (Object.entries(day.customCounts).some(([id, quantity]) => rules.get(id)?.kind !== "CUSTOM" || !quantityIsValid(quantity)))
      issues.push(`${day.repId}.${day.dateKey}: Invalid custom count or field identity.`);
    byRepDate.set(key, day);
  }
  const through = input.throughDate < definition.endDate ? input.throughDate : definition.endDate;
  const dates = dateRange(definition.startDate, through);
  if (definition.pyramidBonusEnabled) for (const rep of participants) for (const dateKey of dates) {
    if (typeof byRepDate.get(rep.repId + "\n" + dateKey)?.bonusEligible !== "boolean")
      issues.push(`${rep.repId}.${dateKey}: Authoritative bonus eligibility is unavailable.`);
  }
  if (issues.length) return unavailable(issues);
  const privateScores: CompetitionPrivateScore[] = [];
  for (const rep of participants) {
    const days: CompetitionDayBreakdown[] = [];
    const metricTotals: Record<string, number> = Object.fromEntries(definition.metrics.map((rule) => [rule.id, 0]));
    for (const dateKey of dates) {
      const day = byRepDate.get(rep.repId + "\n" + dateKey);
      const goalContext = input.goals.find((goal) => goal.repId === rep.repId && goal.monthKey === dateKey.slice(0, 7));
      const contributions = definition.metrics.filter((rule) => rule.enabled).map((rule) => {
        const quantity = rule.kind === "STANDARD" ? day?.quantities[rule.metricId!] ?? 0 : day?.customCounts[rule.id] ?? 0;
        const goal = rule.mode === "DAILY_GOAL_PROGRESS" ? goalContext!.targets[rule.metricId as CompetitionDailyGoalMetricId]! : null;
        let contribution = multiplyExactPoints(exactFromDecimal(quantity), exactFromDecimal(rule.points));
        if (goal !== null) contribution = divideExactPoints(contribution, exactFromDecimal(goal));
        contribution = multiplyExactPoints(multiplyExactPoints(contribution, exactFromDecimal(rule.multiplier)), exactFromDecimal(rule.factor));
        return { metricRuleId: rule.id, name: rule.name, quantity, mode: rule.mode, points: rule.points,
          multiplier: rule.multiplier, factor: rule.factor, goal, contribution };
      });
      for (const rule of definition.metrics) {
        const quantity = rule.kind === "STANDARD" ? day?.quantities[rule.metricId!] ?? 0 : day?.customCounts[rule.id] ?? 0;
        const total = metricTotals[rule.id] + quantity;
        if (!Number.isSafeInteger(total)) return unavailable([`${rep.repId}.${rule.id}: Period quantity exceeds exact supported integer range.`]);
        metricTotals[rule.id] = total;
      }
      const bonusEligible = definition.pyramidBonusEnabled && day?.bonusEligible === true;
      const goalsHit = bonusEligible ? COMPETITION_DAILY_GOAL_METRICS.filter((metric) =>
        (day?.quantities[metric] ?? 0) >= goalContext!.targets[metric]!).length : 0;
      const bonus = exactFromDecimal(COMPETITION_BONUS_POINTS[goalsHit]);
      days.push({ dateKey, contributions, bonusEligible, goalsHit, bonus,
        total: sumExactPoints([...contributions.map((entry) => entry.contribution), bonus]) });
    }
    privateScores.push({ repId: rep.repId, displayName: rep.displayName, rank: 0, metricTotals,
      total: sumExactPoints(days.map((day) => day.total)), days });
  }
  privateScores.sort((a, b) => -compareExactPoints(a.total, b.total));
  for (let index = 0; index < privateScores.length; index += 1)
    privateScores[index].rank = index > 0 && compareExactPoints(privateScores[index].total, privateScores[index - 1].total) === 0
      ? privateScores[index - 1].rank : index + 1;
  return { status: "COMPUTABLE", privateScores,
    standings: privateScores.map(({ repId, displayName, rank, metricTotals, total }) => ({ repId, displayName, rank,
      metricTotals: Object.fromEntries(definition.metrics.filter((rule) => rule.showOnBoard)
        .map((rule) => [rule.id, metricTotals[rule.id]])), total })) };
}
