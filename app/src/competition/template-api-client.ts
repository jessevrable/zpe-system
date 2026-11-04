import type { TemplateCommand, TemplateCopySnapshot, TemplateListSnapshot, TemplateMutationResult } from "./template-api";
import { CompetitionApiError } from "./api-client";
import { competitionWeekWindow } from "./periods";
import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";
import { validateCompetitionScoringSettings } from "./validation";

export const COMPETITION_TEMPLATES_CHANGED = "zpe:competition-templates-changed";
const validId = (value: unknown): value is string => typeof value === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(value);
const validVersion = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value >= 1;
const object = (value: unknown): value is Record<string, unknown> => Boolean(value && typeof value === "object" && !Array.isArray(value));
async function responseBody(response: Response, mutation = false, replay = false): Promise<Record<string, unknown>> {
  const value: unknown = await response.json().catch(() => null);
  if (!object(value) || typeof value.ok !== "boolean") throw new CompetitionApiError("UNAVAILABLE", mutation ? "Save outcome is unknown. Check the original request." : "Templates are unavailable.", [], mutation ? "UNKNOWN" : "KNOWN_REJECTION");
  if (!response.ok || !value.ok) throw new CompetitionApiError(typeof value.reason === "string" ? value.reason : "UNAVAILABLE",
    typeof value.message === "string" ? value.message : "Templates are unavailable.",
    Array.isArray(value.issues) ? value.issues.filter((issue): issue is string => typeof issue === "string") : [],
    mutation && (value.reason === "UNAVAILABLE" || replay && value.receiptOutcome !== "NOT_ACCEPTED") ? "UNKNOWN" : "KNOWN_REJECTION");
  return value;
}
const summary = (value: unknown) => object(value) && validId(value.id) && validVersion(value.version) && typeof value.name === "string" && Boolean(value.name.trim());
const context = (value: unknown): value is Record<string, unknown> => object(value) && typeof value.agencyId === "string" && Boolean(value.agencyId) && typeof value.userId === "string" && Boolean(value.userId);
export async function loadCompetitionTemplates(signal?: AbortSignal): Promise<TemplateListSnapshot> {
  const body = await responseBody(await fetch("/api/competition-templates", { cache: "no-store", credentials: "same-origin", signal }));
  const snapshot = body.snapshot;
  if (!context(snapshot) || !Array.isArray(snapshot.templates) || snapshot.templates.some(item => !summary(item)) ||
    new Set(snapshot.templates.map(item => item.id)).size !== snapshot.templates.length) throw new CompetitionApiError("UNAVAILABLE", "A complete template list is unavailable.");
  return snapshot as TemplateListSnapshot;
}
export async function loadCompetitionTemplate(templateId: string, expectedVersion: number, signal?: AbortSignal): Promise<TemplateCopySnapshot> {
  const q = new URLSearchParams({ templateId, expectedVersion: String(expectedVersion) });
  const body = await responseBody(await fetch(`/api/competition-templates?${q}`, { cache: "no-store", credentials: "same-origin", signal }));
  const snapshot = body.snapshot;
  let valid = false;
  try {
    if (context(snapshot) && typeof snapshot.today === "string" && isCalendarDateKey(snapshot.today) && object(snapshot.currentWeek) &&
      object(snapshot.template) && summary(snapshot.template) && snapshot.template.id === templateId && snapshot.template.version === expectedVersion &&
      object(snapshot.template.settings) && !validateCompetitionScoringSettings(snapshot.template.settings as TemplateCopySnapshot["template"]["settings"], { allowNoEnabledScoring: true }).length &&
      Array.isArray(snapshot.eligibleReps) && snapshot.eligibleReps.every(rep => object(rep) && typeof rep.id === "string" && rep.id && typeof rep.displayName === "string" && rep.displayName.trim()) &&
      new Set(snapshot.eligibleReps.map(rep => rep.id)).size === snapshot.eligibleReps.length) {
      const week = competitionWeekWindow(snapshot.today);
      valid = snapshot.currentWeek.startDate === week.startDate && snapshot.currentWeek.endDate === week.endDate;
    }
  } catch { valid = false; }
  if (!valid) throw new CompetitionApiError("UNAVAILABLE", "A complete current template is unavailable. Your draft is retained.");
  return snapshot as TemplateCopySnapshot;
}
export async function mutateCompetitionTemplate(command: TemplateCommand, replay = false): Promise<Extract<TemplateMutationResult, { ok: true }>> {
  let response: Response;
  try {
    response = await fetch("/api/competition-templates", { method: "POST", cache: "no-store", credentials: "same-origin",
      headers: { "content-type": "application/json" }, body: JSON.stringify(command) });
  } catch { throw new CompetitionApiError("UNAVAILABLE", "Save outcome is unknown. Check the original request.", [], "UNKNOWN"); }
  const body = await responseBody(response, true, replay);
  const acceptedVersion = command.action === "SAVE_RULES_AS_TEMPLATE" || command.expectedVersion === null ? 1 : command.expectedVersion + 1;
  if (!validId(body.templateId) || !validVersion(body.version) || typeof body.replayed !== "boolean" || !object(body.current) ||
    (body.current.state !== "AVAILABLE" && body.current.state !== "DELETED") || !validVersion(body.current.version) || body.current.version < body.version ||
    body.version !== acceptedVersion || command.action === "DELETE_TEMPLATE" && (body.current.state !== "DELETED" || body.current.version !== body.version) ||
    "templateId" in command && command.templateId !== undefined && command.templateId !== body.templateId)
    throw new CompetitionApiError("UNAVAILABLE", "Save outcome is unknown. Check the original request.", [], "UNKNOWN");
  if (typeof window !== "undefined") window.dispatchEvent(new Event(COMPETITION_TEMPLATES_CHANGED));
  return body as Extract<TemplateMutationResult, { ok: true }>;
}
