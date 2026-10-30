import { parseDateInput } from "./validation";

export type ActivityContext = { repId: string; month: string; date?: string };
export type ActivityContextIntent = { kind: "none" } |
  { kind: "invalid"; key: string; message: string } |
  { kind: "requested"; key: string; context: ActivityContext };

const keys = ["repId", "month", "date"] as const;
function validContext(context: ActivityContext): boolean {
  return typeof context.repId === "string" && context.repId.length > 0 && context.repId.length <= 200 &&
    !/[\s\u0000-\u001f\u007f/\\]/.test(context.repId) &&
    /^\d{4}-\d{2}$/.test(context.month) && Boolean(parseDateInput(`${context.month}-01`)) &&
    (context.date === undefined || Boolean(parseDateInput(context.date)) && context.date.slice(0, 7) === context.month);
}

/** Syntax only: the consumer must independently verify current actor/target authority. */
export function activityContextHref(context: ActivityContext): string | null {
  if (!validContext(context)) return null;
  const query = new URLSearchParams({ repId: context.repId, month: context.month });
  if (context.date !== undefined) query.set("date", context.date);
  return `/activity?${query}`;
}

export function parseActivityContext(search: string): ActivityContextIntent {
  const query = new URLSearchParams(search);
  if (!keys.some((key) => query.has(key))) return { kind: "none" };
  const invalid = (): ActivityContextIntent => ({ kind: "invalid", key: search,
    message: "This Activity link is invalid. Choose a Rep and month directly." });
  if (keys.some((key) => query.getAll(key).length > 1)) return invalid();
  const context: ActivityContext = { repId: query.get("repId") ?? "", month: query.get("month") ?? "",
    ...(query.has("date") ? { date: query.get("date")! } : {}) };
  return validContext(context) ? { kind: "requested", key: search, context } : invalid();
}

/** Explicit navigation alone may move focus; passive verification never calls this. */
export function focusActivityContextDate(date: string): boolean {
  if (!parseDateInput(date)) return false;
  const row = document.querySelector<HTMLElement>(`tr[data-activity-date="${date}"]`);
  if (!row) return false;
  const calls = row.querySelector<HTMLInputElement>('input[aria-label^="Calls"]');
  const target = calls && !calls.disabled && !calls.readOnly ? calls : row.querySelector<HTMLElement>(".activity-date-button");
  if (!target) return false;
  row.scrollIntoView({ block: "nearest", inline: "nearest" });
  target.focus({ preventScroll: true });
  return true;
}
