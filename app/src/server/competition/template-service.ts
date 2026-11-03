import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { FieldValue, type Firestore, type Transaction } from "firebase-admin/firestore";
import type { CompetitionTemplate, CompetitionTemplateSettings } from "../../competition/template-domain";
import type { TemplateCommand, TemplateCopySnapshot, TemplateListSnapshot, TemplateMutationResult } from "../../competition/template-api";
import { competitionWeekWindow } from "../../competition/periods";
import { validateCompetitionScoringSettings } from "../../competition/validation";
import { getAgencyCalendarDate } from "../../august-mvp-shell/activity/agency-calendar";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import { AGENCY_SETUP_COLLECTIONS } from "../agency-setup/domain";
import { assertCompetitionTemplateAuthority } from "./authority";
import { CompetitionError, object, preciseTime, timeDate, validId, validVersion } from "./control";
import { readAcceptedCompetitionRules, readCompetitionEligibleReps, type CompetitionActor } from "./service";

type StoredTemplate = { schemaVersion: 1; agencyId: string; id: string; version: number; state: "AVAILABLE";
  name: string; settings: CompetitionTemplateSettings } | { schemaVersion: 1; agencyId: string; id: string; version: number; state: "DELETED" };
type Accepted = { ok: true; templateId: string; version: number };
type Rejected = { ok: false; reason: "INVALID" | "CONFLICT" | "NOT_FOUND"; message: string; issues: string[]; receiptOutcome: "NOT_ACCEPTED" };
const hash = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const fields = (value: Record<string, unknown>, keys: string[]) => Object.keys(value).every(key => keys.includes(key));
const collections = (db: Firestore, agencyId: string) => {
  const agency = db.collection("zpeAgencies").doc(agencyId);
  return { templates: agency.collection("competitionTemplates"), requests: agency.collection("competitionTemplateRequests"), audit: agency.collection("competitionTemplateAudit") };
};
function validSettings(value: unknown): value is CompetitionTemplateSettings {
  if (!object(value) || !fields(value, ["metrics", "pyramidBonusEnabled"]) || !Array.isArray(value.metrics) ||
    value.metrics.some(metric => !object(metric) || typeof metric.definition !== "string" || !fields(metric, ["id", "kind", "metricId", "name", "definition", "mode", "points", "multiplier", "factor", "enabled", "showOnBoard"]))) return false;
  return validateCompetitionScoringSettings(value as CompetitionTemplateSettings, { allowNoEnabledScoring: true }).length === 0;
}
export function parseTemplateCommand(input: unknown): TemplateCommand {
  if (!object(input) || !validId(input.commandId)) throw new CompetitionError("INVALID");
  if (input.action === "SAVE_TEMPLATE") {
    if (!fields(input, ["action", "templateId", "commandId", "expectedVersion", "name", "settings"]) ||
      input.templateId !== undefined && !validId(input.templateId) ||
      input.expectedVersion !== null && !validVersion(input.expectedVersion) ||
      input.expectedVersion !== null && !input.templateId || typeof input.name !== "string" || !input.name.trim() || !validSettings(input.settings)) throw new CompetitionError("INVALID");
  } else if (input.action === "DELETE_TEMPLATE") {
    if (!fields(input, ["action", "templateId", "commandId", "expectedVersion"]) || !validId(input.templateId) || !validVersion(input.expectedVersion)) throw new CompetitionError("INVALID");
  } else if (input.action === "SAVE_RULES_AS_TEMPLATE") {
    if (!fields(input, ["action", "commandId", "name", "contestId", "expectedContestVersion"]) || typeof input.name !== "string" || !input.name.trim() || !validId(input.contestId) || !validVersion(input.expectedContestVersion)) throw new CompetitionError("INVALID");
  } else throw new CompetitionError("INVALID");
  if (Buffer.byteLength(JSON.stringify(input), "utf8") > 800 * 1024) throw new CompetitionError("INVALID", ["These template settings exceed the storage budget."]);
  return input as TemplateCommand;
}
function parseStored(id: string, value: unknown, agencyId: string): StoredTemplate {
  if (!object(value) || value.schemaVersion !== 1 || value.agencyId !== agencyId || value.id !== id || !validId(id) || !validVersion(value.version) ||
    (value.state !== "AVAILABLE" && value.state !== "DELETED")) throw new CompetitionError("DATA_INVALID");
  if (value.state === "AVAILABLE" ? typeof value.name !== "string" || !value.name.trim() || !validSettings(value.settings) : value.settings !== undefined || value.name !== undefined) throw new CompetitionError("DATA_INVALID");
  return value as StoredTemplate;
}
const available = (template: Extract<StoredTemplate, { state: "AVAILABLE" }>): CompetitionTemplate =>
  ({ id: template.id, name: template.name, version: template.version, settings: structuredClone(template.settings) });

export async function readCompetitionTemplates(actor: CompetitionActor, db = getFirebaseAdminFirestore()): Promise<TemplateListSnapshot> {
  return db.runTransaction(async tx => {
    await assertCompetitionTemplateAuthority(tx, db, actor, false);
    const docs = await tx.get(collections(db, actor.agencyId).templates);
    const templates = docs.docs.map(doc => parseStored(doc.id, doc.data(), actor.agencyId)).flatMap(template => template.state === "AVAILABLE" ?
      [{ id: template.id, name: template.name, version: template.version }] : []).sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
    return { agencyId: actor.agencyId, userId: actor.userId, templates };
  });
}
/** A complete fresh snapshot is the copy boundary; selection/cached list data is never a copy. */
export async function readCompetitionTemplate(actor: CompetitionActor, id: string, expectedVersion: number, db = getFirebaseAdminFirestore()): Promise<TemplateCopySnapshot> {
  if (!validId(id) || !validVersion(expectedVersion)) throw new CompetitionError("INVALID");
  return db.runTransaction(async tx => {
    await assertCompetitionTemplateAuthority(tx, db, actor, true);
    const doc = await tx.get(collections(db, actor.agencyId).templates.doc(id));
    if (!doc.exists) throw new CompetitionError("NOT_FOUND");
    const template = parseStored(doc.id, doc.data(), actor.agencyId);
    if (template.state === "DELETED" || template.version !== expectedVersion) throw new CompetitionError("CONFLICT");
    const eligibleReps = await readCompetitionEligibleReps(tx, db, actor.agencyId);
    const today = getAgencyCalendarDate(timeDate(preciseTime(doc.readTime)));
    return { agencyId: actor.agencyId, userId: actor.userId, today, currentWeek: competitionWeekWindow(today), eligibleReps, template: available(template) };
  });
}
function record(tx: Transaction, db: Firestore, actor: CompetitionActor, command: TemplateCommand, templateId: string, fingerprint: string, result: Accepted | Rejected) {
  const c = collections(db, actor.agencyId);
  const value = { schemaVersion: 1, agencyId: actor.agencyId, actorUserId: actor.userId, commandId: command.commandId,
    action: command.action, templateId, expectedVersion: command.action === "SAVE_RULES_AS_TEMPLATE" ? null : command.expectedVersion,
    ...(command.action === "SAVE_RULES_AS_TEMPLATE" ? { sourceContestId: command.contestId, sourceContestVersion: command.expectedContestVersion } : {}),
    fingerprint, result, acceptedAt: FieldValue.serverTimestamp() };
  // Existing account-deletion guard retains actors with administrative audit history.
  tx.set(db.collection(AGENCY_SETUP_COLLECTIONS.users).doc(actor.userId), { hasAdministrativeHistory: true }, { merge: true });
  tx.create(c.requests.doc(hash([actor.userId, command.commandId])), value);
  tx.create(c.audit.doc(), value);
}
/** Never writes the score-input journal, epoch, contest, native Activity, or competition-history markers. */
export async function mutateCompetitionTemplate(actor: CompetitionActor, input: unknown, db = getFirebaseAdminFirestore()): Promise<TemplateMutationResult> {
  const command = parseTemplateCommand(input), fingerprint = hash(command);
  const freshId = "templateId" in command && command.templateId ? command.templateId : randomUUID();
  const result = await db.runTransaction(async tx => {
    await assertCompetitionTemplateAuthority(tx, db, actor, true);
    const c = collections(db, actor.agencyId), priorDoc = await tx.get(c.requests.doc(hash([actor.userId, command.commandId])));
    let prior: Accepted | Rejected | null = null;
    if (priorDoc.exists) {
      const receipt = priorDoc.data()!;
      if (receipt.schemaVersion !== 1 || receipt.agencyId !== actor.agencyId || receipt.actorUserId !== actor.userId || receipt.commandId !== command.commandId || receipt.fingerprint !== fingerprint || !object(receipt.result)) throw new CompetitionError("CONFLICT");
      if (receipt.result.ok !== true && receipt.result.ok !== false) throw new CompetitionError("DATA_INVALID");
      prior = receipt.result as Accepted | Rejected;
      if (prior.ok === false) {
        if (!["INVALID", "CONFLICT", "NOT_FOUND"].includes(prior.reason) || prior.receiptOutcome !== "NOT_ACCEPTED" || typeof prior.message !== "string" || !Array.isArray(prior.issues) || prior.issues.some(issue => typeof issue !== "string")) throw new CompetitionError("DATA_INVALID");
        return { ok: false as const, reason: prior.reason, message: prior.message, issues: prior.issues, receiptOutcome: "NOT_ACCEPTED" as const };
      }
      if (!validId(prior.templateId) || !validVersion(prior.version)) throw new CompetitionError("DATA_INVALID");
    }
    const id = prior?.ok ? prior.templateId : freshId, ref = c.templates.doc(id), doc = await tx.get(ref);
    const current = doc.exists ? parseStored(id, doc.data(), actor.agencyId) : null;
    if (prior?.ok) {
      if (!current || current.version < prior.version) throw new CompetitionError("DATA_INVALID");
      return { ok: true as const, templateId: prior.templateId, version: prior.version, replayed: true, current: { state: current.state, version: current.version } };
    }
    const reject = (reason: Rejected["reason"], message: string, issues: string[] = []) => {
      const rejected: Rejected = { ok: false, reason, message, issues, receiptOutcome: "NOT_ACCEPTED" };
      record(tx, db, actor, command, id, fingerprint, rejected); return rejected;
    };
    const expected = command.action === "SAVE_RULES_AS_TEMPLATE" ? null : command.expectedVersion;
    if ((current?.version ?? null) !== expected || current?.state === "DELETED") return reject("CONFLICT", "This template changed or was deleted. Refresh before retrying.");
    const version = (current?.version ?? 0) + 1;
    let next: StoredTemplate;
    if (command.action === "DELETE_TEMPLATE") {
      if (!current) return reject("NOT_FOUND", "This template is unavailable.");
      next = { schemaVersion: 1, agencyId: actor.agencyId, id, version, state: "DELETED" };
    } else {
      let settings: CompetitionTemplateSettings;
      if (command.action === "SAVE_RULES_AS_TEMPLATE") {
        try {
          const definition = await readAcceptedCompetitionRules(tx, db, actor, command.contestId, command.expectedContestVersion);
          settings = { metrics: definition.metrics, pyramidBonusEnabled: definition.pyramidBonusEnabled };
        } catch (error) {
          if (error instanceof CompetitionError && ["CONFLICT", "NOT_FOUND", "INVALID"].includes(error.reason)) return reject(error.reason as Rejected["reason"], "The saved competition rules changed or are unavailable. Refresh before copying.");
          throw error;
        }
      } else settings = command.settings;
      if (!validSettings(settings) || Buffer.byteLength(JSON.stringify(settings), "utf8") > 790 * 1024) return reject("INVALID", "These template settings cannot be saved.");
      next = { schemaVersion: 1, agencyId: actor.agencyId, id, version, state: "AVAILABLE", name: command.name.trim(), settings: structuredClone(settings) };
    }
    if (Buffer.byteLength(JSON.stringify(next), "utf8") + 2048 > 800 * 1024) return reject("INVALID", "These template settings exceed the storage budget.");
    tx.set(ref, { ...next, updatedByUserId: actor.userId, acceptedAt: FieldValue.serverTimestamp() });
    const accepted: Accepted = { ok: true, templateId: id, version };
    record(tx, db, actor, command, id, fingerprint, accepted);
    return { ...accepted, replayed: false, current: { state: next.state, version } };
  });
  return result;
}
