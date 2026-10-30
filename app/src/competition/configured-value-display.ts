/** Display only: preserve raw decimal strings in inputs, saved definitions and commands. */
export function formatConfiguredCompetitionDecimal(value: string): string {
  const match = /^(\d*)(?:\.(\d*))?$/.exec(value);
  if (!match || value === "" || value === ".") return value;
  const whole = match[1].replace(/^0+/, "") || "0";
  const fraction = (match[2] ?? "").replace(/0+$/, "");
  return fraction ? `${whole}.${fraction}` : whole;
}
