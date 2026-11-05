export const APP_PAGE_PATHS = [
  "/", "/activity", "/goals", "/rep-stats", "/leaderboard", "/operating-overview", "/agency-setup",
  "/competition-setup", "/competition-results",
  "/roster-rep-status", "/rep-performance-snapshot", "/persisted-rep-goal-foundation",
] as const;

export function safeReturnPath(value: unknown, fallback = "/"): string {
  if (typeof value !== "string" || value !== value.trim() || !value.startsWith("/") || value.startsWith("//") || /[\\\u0000-\u001f\u007f]/.test(value)) return fallback;
  try {
    const decoded = decodeURIComponent(value);
    if (/[\\\u0000-\u001f\u007f]/.test(decoded) || decoded.startsWith("//")) return fallback;
    const url = new URL(value, "https://zpe.invalid");
    if (url.origin !== "https://zpe.invalid" || !APP_PAGE_PATHS.includes(url.pathname as typeof APP_PAGE_PATHS[number])) return fallback;
    return url.pathname + url.search + url.hash;
  } catch { return fallback; }
}

export function defaultAppPath(role: string): string | undefined {
  return role === "ADMIN" ? "/agency-setup" : role === "REP" || role === "MANAGER" ? "/" : undefined;
}

export function loginPath(returnTo: unknown, reason?: string): string {
  const query = new URLSearchParams({ returnTo: safeReturnPath(returnTo) });
  if (reason) query.set("reason", reason);
  return "/login?" + query.toString();
}
