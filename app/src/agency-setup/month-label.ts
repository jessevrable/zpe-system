const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

/** Keep YYYY-MM as the period key; format only text shown to a person. */
export function formatAgencyMonth(month: string): string {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(month);
  if (!match) return month;
  return `${monthNames[Number(match[2]) - 1]}, ${match[1]}`;
}

export function formatEffectiveMonth(month: string): string {
  return month === "0000-01" ? "Initial default" : formatAgencyMonth(month);
}
