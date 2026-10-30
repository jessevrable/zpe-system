/** A returned contest identity can only target this app's fixed Setup route. */
export function competitionSetupHref(contestId: string): string | null {
  return /^[A-Za-z0-9_-]{1,128}$/.test(contestId)
    ? `/competition-setup?contestId=${encodeURIComponent(contestId)}` : null;
}
