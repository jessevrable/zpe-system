import type { CompetitionStanding, ExactPoints } from "./domain";
import { compareExactPoints, exactPoints, readExactPoints } from "./scoring";

const ZERO = BigInt(0), ONE = BigInt(1), TWO = BigInt(2), FIVE = BigInt(5), TEN = BigInt(10);
export type FormattedCompetitionPoints = {
  text: string;
  exact: string;
  approximate: boolean;
};

/** The normalized exact fraction is also suitable for keyboard-accessible detail. */
export function exactPointsText(value: ExactPoints): string {
  const [n, d] = readExactPoints(value), normalized = exactPoints(n, d);
  return normalized.denominator === "1" ? normalized.numerator : `${normalized.numerator}/${normalized.denominator}`;
}

function finiteDecimal(value: ExactPoints): string | null {
  const [n, d] = readExactPoints(value), normalized = exactPoints(n, d);
  let denominator = BigInt(normalized.denominator), twos = 0, fives = 0;
  while (denominator % TWO === ZERO) { denominator /= TWO; twos += 1; }
  while (denominator % FIVE === ZERO) { denominator /= FIVE; fives += 1; }
  if (denominator !== ONE) return null;
  const places = Math.max(twos, fives);
  // Large exact representations stay available as fractions; avoid enormous display strings.
  if (places > 1000) return null;
  const scaled = BigInt(normalized.numerator) * TWO ** BigInt(places - twos) * FIVE ** BigInt(places - fives);
  if (places === 0) return String(scaled);
  const digits = String(scaled).padStart(places + 1, "0");
  return (digits.slice(0, -places) + "." + digits.slice(-places)).replace(/0+$/, "").replace(/\.$/, "");
}

export function formatExactPoints(value: ExactPoints, maximumFractionDigits = 2): FormattedCompetitionPoints {
  const exact = exactPointsText(value), finite = finiteDecimal(value);
  // A short terminating decimal is both exact and easier to read than its fraction.
  if (finite !== null && finite.length <= 16 && (finite.split(".")[1]?.length ?? 0) <= maximumFractionDigits)
    return { text: finite, exact, approximate: false };
  const [n, d] = readExactPoints(value);
  const places = Math.max(0, Math.min(12, Math.floor(maximumFractionDigits))), scale = TEN ** BigInt(places);
  const rounded = (n * scale * TWO + d) / (d * TWO);
  const digits = String(rounded).padStart(places + 1, "0");
  const decimal = places === 0 ? digits : (digits.slice(0, -places) + "." + digits.slice(-places)).replace(/0+$/, "").replace(/\.$/, "");
  // A very large point total remains exact inline instead of overflowing a numeric conversion.
  if (decimal.length > 18) return { text: exact, exact, approximate: false };
  return { text: `\u2248 ${decimal}`, exact, approximate: true };
}

/** Distinct ranked scores cannot look tied just because their compact labels collide. */
export function formatRankedPoints(rows: readonly Pick<CompetitionStanding, "repId" | "total">[]): Record<string, FormattedCompetitionPoints> {
  const result: Record<string, FormattedCompetitionPoints> = Object.create(null) as Record<string, FormattedCompetitionPoints>;
  const groups = new Map<string, typeof rows[number][]>();
  for (const row of rows) {
    result[row.repId] = formatExactPoints(row.total);
    const text = result[row.repId].text.replace(/^\u2248 /, "");
    groups.set(text, [...(groups.get(text) ?? []), row]);
  }
  for (const group of groups.values()) if (group.some((row) => compareExactPoints(row.total, group[0].total) !== 0))
    for (const row of group) {
      const exact = exactPointsText(row.total);
      result[row.repId] = { text: exact, exact, approximate: false };
    }
  return result;
}
