function installCompetitionFixture(scenario) {
  const native = [["CALLS", "Calls"], ["TALK_TIME_MINUTES", "Talk minutes"], ["POLICY_QUOTES", "Quotes"], ["SOLD_POLICIES", "Policies"], ["SOLD_ALLSTATE_ITEMS", "Allstate items"], ["SOLD_NON_ALLSTATE_ITEMS", "Non-Allstate items"], ["TOTAL_HOUSEHOLDS_SOLD", "Households"], ["BUNDLED_HOUSEHOLDS", "Bundled households"], ["FINANCIAL_SERVICES_REFERRALS", "FS referrals"]];
  const reps = [{ id: "sam", displayName: "Sam Carter" }, { id: "courtney", displayName: "Courtney Miller" }, { id: "alex", displayName: "Alex Rivera" }, { id: "drew", displayName: "Drew Jones" }, { id: "lee", displayName: "Lee Morgan" }];
  const metrics = native.map(([metricId, name], i) => ({ id: metricId, kind: "STANDARD", metricId, name, definition: "", mode: i < 2 ? "DAILY_GOAL_PROGRESS" : "UNIT", points: i === 0 ? "50" : i === 1 ? "25" : i === 2 ? "8" : i === 4 ? "25" : "0", multiplier: "1", factor: "1", enabled: i < 5, showOnBoard: i !== 1 && i < 5 }));
  metrics.push({ id: "appointments", kind: "CUSTOM", name: "Appointments set", definition: "An appointment agreed with a household for a specific date and time.", mode: "UNIT", points: "15", multiplier: "1", factor: "1", enabled: true, showOnBoard: true });
  const definition = { name: "October Team Sprint", startDate: scenario === "emptySingleDay" ? "2026-10-30" : "2026-10-26", endDate: scenario === "emptySingleDay" ? "2026-10-30" : "2026-11-01", participantRepIds: reps.map((r) => r.id), pyramidBonusEnabled: true, metrics };
  const repScenario = ["rep", "nonparticipantRep"].includes(scenario);
  const management = scenario.startsWith("management"), excluded = scenario === "managementExcluded" ? ["lee"] : [];
  if (scenario === "precision") { definition.pyramidBonusEnabled = false; for (const rule of metrics) { rule.enabled = rule.id === "CALLS"; rule.showOnBoard = rule.id === "CALLS"; } }
  if (management) {
    definition.pyramidBonusEnabled = false;
    for (const rule of metrics) {
      rule.mode = "UNIT";
      rule.enabled = rule.id === "CALLS" || rule.id === "appointments";
      rule.points = rule.id === "CALLS" ? "1" : rule.id === "appointments" ? "5" : "0";
      rule.showOnBoard = rule.enabled;
    }
  }
  const rows = reps.map((rep, i) => ({ repId: rep.id, displayName: rep.displayName, rank: [1, 1, 3, 4, 5][i], total: scenario === "precision" ? [{ numerator: "2051", denominator: "2" }, { numerator: "2051", denominator: "2" }, { numerator: "1000", denominator: "1" }, { numerator: "1", denominator: "3" }, { numerator: "333333", denominator: "1000000" }][i] : [{ numerator: "2051", denominator: "2" }, { numerator: "2051", denominator: "2" }, { numerator: "1000", denominator: "1" }, { numerator: "400", denominator: "1" }, { numerator: "100", denominator: "1" }][i], metricTotals: scenario === "precision" ? { CALLS: [2051, 2051, 2000, 1, 333333][i] } : { CALLS: [125, 125, 100, 100, 60][i], TALK_TIME_MINUTES: 0, POLICY_QUOTES: [41, 41, 30, 5, 0][i], SOLD_POLICIES: [5, 5, 5, 0, 0][i], SOLD_ALLSTATE_ITEMS: [13, 13, 16, 2, 1][i], appointments: [4, 4, 4, 4, 3][i] } }));
  // Main quantities reconcile to every contribution and bonus. Precision uses
  // Calls / preserved goal * 50, including two distinct scores near one third.
  const active = { id: "active", name: definition.name, startDate: definition.startDate, endDate: definition.endDate, state: "ACTIVE", version: 2, definitionVersion: 1, cutoffAt: "2026-11-02T18:00:00.000Z", hasResult: false };
  const ended = { ...active, id: "ended", name: "Completed October Sprint", startDate: "2026-10-19", endDate: "2026-10-25", state: "AWAITING_FINALIZATION", version: 3, cutoffAt: "2026-10-26T17:00:00.000Z", canFinalize: true };
  const finished = { ...ended, id: "finished", name: "September Team Sprint", startDate: "2026-09-21", endDate: "2026-09-27", state: "FINALIZED", version: 4, cutoffAt: "2026-09-28T17:00:00.000Z", hasResult: true, canFinalize: false };
  const extra = [
    { ...active, id: "upcoming", name: "November Sprint", state: "UPCOMING", startDate: "2026-11-02", endDate: "2026-11-08", cutoffAt: "2026-11-09T18:00:00.000Z" },
    { ...active, id: "retained-draft", name: "Retained custom dates", state: "DRAFT", startDate: "2026-12-02", endDate: "2026-12-05", version: 1, definitionVersion: 0 },
    { ...ended, id: "not-due", name: "Waiting for cutoff", startDate: "2026-10-28", endDate: "2026-10-29", cutoffAt: "2026-10-31T17:00:00.000Z", canFinalize: false },
    ...[["monday-result", "Monday result", "2026-10-12", "2026-10-19"], ["sunday-result", "Sunday result", "2026-10-20", "2026-10-25"], ["cross-week-result", "Cross-week result", "2026-10-10", "2026-10-23"], ["outside-before", "Outside before", "2026-10-10", "2026-10-18"], ["outside-after", "Outside after", "2026-10-20", "2026-10-26"]].map(([id, name, startDate, endDate]) => ({ ...finished, id, name, startDate, endDate })),
    { ...ended, id: "cancelled", name: "Cancelled last week", state: "DEACTIVATED", canFinalize: false },
    { ...ended, id: "old-draft", name: "Never activated last week", state: "DRAFT", definitionVersion: 0, canFinalize: false }
  ];
  if (scenario === "resultsEmpty") for (let index = extra.length - 1; index >= 0; index--) if (extra[index].state === "FINALIZED") extra.splice(index, 1);
  const summaries = new Map([active, ended, finished, ...extra].map((c) => [c.id, c]));
  if (scenario === "resultsEmpty") summaries.delete("finished");
  for (const id of ["monday-result", "sunday-result", "cross-week-result", "outside-before", "outside-after"]) {
    const item = summaries.get(id); if (!item) continue; const cutoff = new Date(item.endDate + "T17:00:00Z"); cutoff.setUTCDate(cutoff.getUTCDate() + 1); item.cutoffAt = cutoff.toISOString();
  }
  const definitions = new Map([...summaries].map(([id, c]) => [id, structuredClone({ ...definition, name: c.name, startDate: c.startDate, endDate: c.endDate })]));
  if (["noActive", "upcomingOnly", "awaitingOnly", "finalizedOnly", "cancelledOnly"].includes(scenario)) {
    const keep = { upcomingOnly: "upcoming", awaitingOnly: "ended", finalizedOnly: "finished", cancelledOnly: "cancelled" }[scenario];
    for (const id of summaries.keys()) if (id !== keep) summaries.delete(id);
  }
  const templateSettings = structuredClone({ metrics, pyramidBonusEnabled: true });
  const disabledRule = templateSettings.metrics.find((r) => r.id === "FINANCIAL_SERVICES_REFERRALS");
  Object.assign(disabledRule, { enabled: false, showOnBoard: true, points: "007.50", multiplier: "1.25", factor: "2" });
  if (scenario === "nativeSubset") { templateSettings.metrics = templateSettings.metrics.filter(rule => rule.metricId === "CALLS"); templateSettings.pyramidBonusEnabled = false; }
  const templates = /* @__PURE__ */ new Map([["team-template", { id: "team-template", name: "Team scoring preset", version: 3, settings: templateSettings, deleted: false }]]);
  const q = {
    errors: [],
    unexpectedRequests: [],
    requests: [],
    navigations: [],
    confirmations: [],
    applied: 0,
    templateApplied: 0,
    failRead: scenario === "offline",
    failResultsRead: scenario === "resultsOffline",
    heldResultReleases: {},
    lostAck: false,
    forceConflict: false,
    forceGoals: false,
    forceOverlap: false,
    overlapBlocker: "valid",
    confirm: true,
    holdActivation: false,
    inputEpoch: 0,
    previewUnavailable: false,
    invalidPreview: false,
    holdPreview: false,
    inactiveRepIds: scenario === "retainedInactive" ? ["lee"] : [],
    today: scenario === "weekRollover" ? "2026-11-01" : "2026-10-30",
    currentWeek: { startDate: "2026-10-26", endDate: "2026-11-01" },
    context: { role: repScenario ? "REP" : "ADMIN", scope: repScenario ? "OWN_REP" : "AGENCY", capabilities: repScenario ? ["VIEW_LEADERBOARD", "VIEW_COMPETITION_STANDINGS"] : ["VIEW_COMPETITION_SETUP", "MANAGE_COMPETITION_SETUP", "VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"], user: { id: repScenario ? "user-sam" : "admin", agencyId: "agency", displayName: "Jesse", email: "admin@example.com" }, ...repScenario || scenario === "adminRep" ? { rep: { id: scenario === "nonparticipantRep" ? "outsider" : "sam", displayName: scenario === "nonparticipantRep" ? "Nonparticipant Rep" : "Sam Carter" }, repParticipation: true } : { repParticipation: false } }
  };
  window.__competitionQA = q;
  window.confirm = (message) => {
    q.confirmations.push(message);
    return q.confirm;
  };
  const deletedDrafts = new Map();
  const receipts = /* @__PURE__ */ new Map(), previews = /* @__PURE__ */ new Map();
  let previewSequence = 0, contestSequence = 0, templateSequence = 0;
  const facts = reps.map((rep, index) => ({ repId: rep.id, calls: [150, 120, 90, 60, 30][index], appointments: 2 }));
  q.originalFacts = structuredClone(facts);
  q.inspect = () => structuredClone({ summaries: [...summaries.values()], definitions: [...definitions], templates: [...templates.values()], deletedDrafts: [...deletedDrafts], facts });
  q.changeContestState = (state, id = "active") => {
    const c = summaries.get(id);
    if (!c) return;
    summaries.set(id, { ...c, state, version: c.version + (state === "FINALIZED" ? 1 : 0), hasResult: state === "FINALIZED" });
  };
  q.deleteDraftElsewhere = (id = "retained-draft") => {
    const item = summaries.get(id);
    if (!item || item.state !== "DRAFT" || item.definitionVersion !== 0) throw Error("Only a saved Draft can be removed by this fixture control");
    deletedDrafts.set(id, item.version + 1); summaries.delete(id); definitions.delete(id);
  };
  q.changeTemplate = (state, id = "team-template") => {
    const item = templates.get(id);
    item.version++;
    item.deleted = state === "DELETED";
  };
  function json(value, status = 200) {
    return new Response(JSON.stringify(value), { status, headers: { "content-type": "application/json" } });
  }
  function reject(reason, message, status = 400) {
    return json({ ok: false, reason, message, receiptOutcome: "NOT_ACCEPTED" }, status);
  }
  function unexpected(method, url, action) {
    const message = `Unexpected synthetic competition request: ${method} ${url.pathname}${url.search}${action ? ` action=${action}` : ""}`;
    q.unexpectedRequests.push(message);
    throw Error(message);
  }
  function managedBoard(def) {
    const calls = def.metrics.find((r) => r.id === "CALLS"), custom = def.metrics.find((r) => r.id === "appointments");
    const values = facts.filter((r) => !excluded.includes(r.repId)).map((r) => ({ ...r, points: (calls.enabled ? r.calls * Number(calls.points) * Number(calls.multiplier) * Number(calls.factor) : 0) + (custom.enabled ? r.appointments * Number(custom.points) * Number(custom.multiplier) * Number(custom.factor) : 0) }));
    return { status: "COMPUTABLE", rows: values.map((r) => ({ repId: r.repId, displayName: reps.find((rep) => rep.id === r.repId).displayName, rank: 1 + values.filter((other) => other.points > r.points).length, total: { numerator: String(r.points), denominator: "1" }, metricTotals: { CALLS: r.calls, appointments: r.appointments } })), issues: [], asOf: "2026-10-30T18:05:00.000Z", hasAcceptedInputs: true };
  }
  function preservedCallGoal(repId) { return scenario === "precision" ? ({ drew: 150, lee: 50000000 }[repId] || 100) : 100; }
  function fraction(numerator, denominator = 1n) { let a = numerator, b = denominator; while (b) [a, b] = [b, a % b]; return { numerator: String(numerator / (a || 1n)), denominator: String(denominator / (a || 1n)) }; }
  function decimal(value) { const [whole, part = ""] = value.split("."); return { n: BigInt((whole || "0") + part), d: 10n ** BigInt(part.length) }; }
  function contribution(rule, quantity, goal) { const p = decimal(rule.points), m = decimal(rule.multiplier), f = decimal(rule.factor); return fraction(BigInt(quantity) * p.n * m.n * f.n, p.d * m.d * f.d * BigInt(goal || 1)); }
  function breakdown(repId, def, board) {
    const row = board.rows.find(item => item.repId === repId); if (!row) return null;
    const completeZero = ["zero", "empty", "emptySingleDay"].includes(scenario);
    const contributions = def.metrics.filter(rule => rule.enabled).map(rule => { const quantity = row.metricTotals[rule.id] || 0, goal = rule.mode === "DAILY_GOAL_PROGRESS" ? rule.id === "CALLS" ? preservedCallGoal(repId) : 180 : null;
      return { metricRuleId: rule.id, name: rule.name, quantity, mode: rule.mode, points: rule.points, multiplier: rule.multiplier, factor: rule.factor, goal, contribution: contribution(rule, quantity, goal) }; });
    const index = reps.findIndex(rep => rep.id === repId), goalsHit = completeZero || scenario === "precision" || management ? 0 : [3, 3, 3, 2, 0][index], bonus = def.pyramidBonusEnabled && !completeZero ? [0, 150, 200, 250, 300][goalsHit] : 0;
    return { ...row, days: [{ dateKey: def.endDate < q.today ? def.endDate : q.today, contributions, bonusEligible: !completeZero, goalsHit, bonus: fraction(BigInt(bonus)), total: row.total }] };
  }
  function detail(id, repId) {
    const summary = id && summaries.get(id);
    if (!summary) return null;
    const board = summary.state === "DEACTIVATED" ? { status: "NOT_COMPUTABLE", rows: [], issues: ["Deactivated without Results."], asOf: "2026-10-30T18:05:00.000Z", hasAcceptedInputs: false } : management ? managedBoard(definitions.get(summary.id)) : { status: scenario === "invalid" ? "NOT_COMPUTABLE" : "COMPUTABLE", rows: scenario === "invalid" || scenario === "noEntrants" ? [] : ["zero", "empty", "emptySingleDay"].includes(scenario) ? rows.map((r) => ({ ...r, rank: 1, total: { numerator: "0", denominator: "1" }, metricTotals: {} })) : rows, issues: scenario === "invalid" ? ["Required frozen goal context is unavailable."] : [], asOf: "2026-10-30T18:05:00.000Z", hasAcceptedInputs: !["empty", "emptySingleDay"].includes(scenario) };
    return { summary: structuredClone(summary), definition: structuredClone(definitions.get(summary.id)), participants: scenario === "noEntrants" ? [] : reps.map((rep) => ({ repId: rep.id, displayName: rep.displayName })), board, breakdown: repId && summary.state !== "DEACTIVATED" ? breakdown(repId, definitions.get(summary.id), board) : null, goals: repId ? [{ repId, monthKey: summary.endDate.slice(0, 7), targets: { CALLS: preservedCallGoal(repId), TALK_TIME_MINUTES: 180, POLICY_QUOTES: 5, SOLD_POLICIES: 2 }, provenance: "Individual override \xB7 version 3; position defaults \xB7 version 2." }] : [], excludedParticipantRepIds: management ? excluded : [], result: summary.hasResult ? { finalizedAt: "2026-10-30T18:00:00.000Z", cutoffAt: summary.cutoffAt, board } : null };
  }
  window.fetch = async (input, init = {}) => {
    const url = new URL(String(input), location.origin), method = init.method || "GET";
    if (url.origin !== location.origin || !["/api/competitions", "/api/competitions/leaderboard", "/api/competitions/results", "/api/competition-templates"].includes(url.pathname) || !["GET", "POST"].includes(method)) return unexpected(method, url);
    if (method === "POST") {
      if (url.search) return unexpected(method, url);
      const command = JSON.parse(String(init.body));
      q.requests.push({ method, url: url.pathname + url.search, command });
      const templateAction = ["SAVE_TEMPLATE", "SAVE_RULES_AS_TEMPLATE", "DELETE_TEMPLATE"].includes(command.action);
      if (url.pathname === "/api/competition-templates" ? !templateAction : url.pathname !== "/api/competitions" || !["PREVIEW_SCORING", "SAVE_DRAFT", "DELETE_DRAFT", "ACTIVATE", "SAVE_SCORING", "DEACTIVATE", "FINALIZE"].includes(command.action)) return unexpected(method, url, command.action);
      if (q.context.role !== "ADMIN") return reject("FORBIDDEN", "Admin access is required.", 403);
      if (command.action === "PREVIEW_SCORING") {
        if (q.holdPreview) await new Promise((resolve) => q.finishPreview = () => {
          q.holdPreview = false;
          resolve(void 0);
        });
        if (q.previewUnavailable) return reject("UNAVAILABLE", "The scoring preview is unavailable.", 503);
        const current2 = summaries.get(command.contestId);
        if (current2.version !== command.expectedVersion) return reject("CONFLICT", "Saved competition changed. Reload and review.", 409);
        const token = (++previewSequence).toString(16).padStart(64, "0");
        previews.set(token, { version: current2.version, epoch: q.inputEpoch, definition: JSON.stringify(command.definition) });
        return json({ ok: true, preview: { contestId: command.contestId, version: current2.version, previewToken: token, definition: command.definition, startDate: current2.startDate, endDate: current2.endDate, participants: reps.map((rep) => ({ repId: rep.id, displayName: rep.displayName })), excludedParticipantRepIds: excluded, currentBoard: managedBoard(definitions.get(command.contestId)), proposedBoard: { ...managedBoard(command.definition), ...q.invalidPreview ? { rows: [] } : {} } } });
      }
      const receiptKey = url.pathname + ":" + command.commandId;
      if (receipts.has(receiptKey)) {
        const receipt = receipts.get(receiptKey);
        const current2 = templateAction ? templates.get(receipt.templateId) : summaries.get(receipt.contestId);
        const terminal = !templateAction && deletedDrafts.get(receipt.contestId);
        return json({ ...receipt, replayed: true, ...terminal ? { current: { state: "DELETED", version: terminal } } : current2 && (templateAction || command.action === "SAVE_DRAFT" || command.action === "DELETE_DRAFT") ? { current: { state: current2.deleted ? "DELETED" : "AVAILABLE", version: current2.version } } : {} });
      }
      if (templateAction) {
        const id2 = command.templateId || `created-template-${++templateSequence}`, current2 = templates.get(id2);
        if (q.forceTemplateConflict) {
          q.forceTemplateConflict = false;
          if (current2) current2.version++;
          if (q.holdAckAction === command.action) await new Promise(resolve => q.finishCommandAck = () => { q.holdAckAction = null; resolve(); });
          return reject("CONFLICT", "Saved template changed. Reload and review.", 409);
        }
        if (current2?.deleted || command.expectedVersion != null && current2?.version !== command.expectedVersion) return reject("CONFLICT", "Saved template changed. Reload and review.", 409);
        if (command.action === "SAVE_RULES_AS_TEMPLATE") {
          const source = summaries.get(command.contestId);
          if (!source || source.version !== command.expectedContestVersion) return reject("CONFLICT", "Saved competition changed. Reload and review.", 409);
        }
        const settings = command.action === "SAVE_RULES_AS_TEMPLATE" ? (({ metrics: metrics2, pyramidBonusEnabled }) => ({ metrics: metrics2, pyramidBonusEnabled }))(definitions.get(command.contestId)) : command.settings;
        const next2 = command.action === "DELETE_TEMPLATE" ? { ...current2, version: current2.version + 1, deleted: true } : { id: id2, name: command.name, version: (current2?.version || 0) + 1, settings: structuredClone(settings), deleted: false };
        templates.set(id2, next2);
        q.templateApplied++;
        const result2 = { ok: true, templateId: id2, version: next2.version, replayed: false, current: { state: next2.deleted ? "DELETED" : "AVAILABLE", version: next2.version } };
        receipts.set(receiptKey, result2);
        if (q.holdAckAction === command.action) await new Promise(resolve => q.finishCommandAck = () => { q.holdAckAction = null; resolve(); });
        if (q.lostTemplateAck) {
          q.lostTemplateAck = false;
          throw Error("Synthetic lost template acknowledgement");
        }
        return json(result2);
      }
      if (q.forceConflict) {
        q.forceConflict = false;
        const c = summaries.get(command.contestId);
        if (c) summaries.set(c.id, { ...c, version: c.version + 1 });
        if (q.holdAckAction === command.action) await new Promise(resolve => q.finishCommandAck = () => { q.holdAckAction = null; resolve(); });
        return reject("CONFLICT", "Saved competition changed. Reload and review.", 409);
      }
      if (q.forceGoals && command.action === "ACTIVATE") return json({ ok: false, reason: "GOALS_REQUIRED", message: "Positive goals are required.", issues: ["Courtney \xB7 November 2026 \xB7 Calls: positive daily goal required."], receiptOutcome: "NOT_ACCEPTED" }, 400);
      if (q.forceOverlap && command.action === "ACTIVATE") return json({ ok: false, reason: "OVERLAP", message: "These dates overlap an activated competition.", receiptOutcome: "NOT_ACCEPTED", ...q.overlapBlocker === "missing" ? {} : { blockingCompetition: { id: q.overlapBlocker === "invalid" ? "//foreign.example" : "active", name: active.name, startDate: active.startDate, endDate: active.endDate } } }, 400);
      if (q.holdActivation && command.action === "ACTIVATE") await new Promise((resolve) => q.finishActivation = () => {
        q.holdActivation = false;
        resolve(void 0);
      });
      if (q.forceDeleteActivation && command.action === "DELETE_DRAFT") { q.forceDeleteActivation = false; const saved = summaries.get(command.contestId); summaries.set(saved.id, { ...saved, state: "ACTIVE", version: saved.version + 1, definitionVersion: 1 }); }
      const id = command.contestId || `saved-${++contestSequence}`, current = summaries.get(id);
      let next;
      if (deletedDrafts.has(id)) return reject("CONFLICT", "Draft was deleted. Reload and review.", 409);
      if (command.action !== "SAVE_DRAFT" && !current) return reject("NOT_FOUND", "Competition is unavailable.", 404);
      if (current && current.version !== command.expectedVersion) return reject("CONFLICT", "Saved competition changed. Reload and review.", 409);
      if (command.action === "ACTIVATE" && current.state !== "DRAFT" || command.action === "SAVE_SCORING" && current.state !== "ACTIVE" || command.action === "DEACTIVATE" && !["ACTIVE", "UPCOMING"].includes(current.state) || command.action === "FINALIZE" && current.state !== "AWAITING_FINALIZATION") return reject("CONFLICT", "Competition phase changed. Reload and review.", 409);
      if (["SAVE_DRAFT", "DELETE_DRAFT"].includes(command.action) && current && (current.state !== "DRAFT" || current.definitionVersion !== 0 || current.hasResult)) return reject("CONFLICT", "Competition phase changed. Reload and review.", 409);
      if (command.action === "DELETE_DRAFT") {
        const version = current.version + 1;
        deletedDrafts.set(id, version); summaries.delete(id); definitions.delete(id); q.applied++;
        const result = { ok: true, contestId: id, version, replayed: false, current: { state: "DELETED", version } };
        receipts.set(receiptKey, result);
        if (q.holdAckAction === command.action) await new Promise(resolve => q.finishCommandAck = () => { q.holdAckAction = null; resolve(); });
        if (q.lostAck) { q.lostAck = false; throw Error("Synthetic lost acknowledgement"); }
        return json(result);
      }
      if (command.action === "SAVE_DRAFT") {
        next = { id, name: command.definition.name, startDate: command.definition.startDate, endDate: command.definition.endDate, state: "DRAFT", version: (current?.version || 0) + 1, definitionVersion: 0, cutoffAt: "2026-11-02T18:00:00.000Z", hasResult: false };
        definitions.set(id, structuredClone(command.definition));
      } else if (command.action === "ACTIVATE") next = { ...current, state: current.startDate > q.today ? "UPCOMING" : "ACTIVE", version: current.version + 1, definitionVersion: 1 };
      else if (command.action === "SAVE_SCORING") {
        const preview = previews.get(command.previewToken);
        if (!preview || preview.version !== current.version || preview.epoch !== q.inputEpoch || preview.definition !== JSON.stringify(command.definition)) return reject("CONFLICT", "Activity changed after the preview. Preview the scoring changes again.", 409);
        definitions.set(id, structuredClone(command.definition));
        next = { ...current, version: current.version + 1, scoringVersion: (current.scoringVersion || 1) + 1 };
      } else if (command.action === "DEACTIVATE") next = { ...current, state: "DEACTIVATED", version: current.version + 1, hasResult: false };
      else if (command.action === "FINALIZE") {
        if (Date.parse(current.cutoffAt) > Date.parse(q.today + "T18:00:00Z")) return reject("NOT_DUE", "Finalization is not available before cutoff.");
        next = { ...current, state: "FINALIZED", version: current.version + 1, hasResult: true };
      } else return unexpected(method, url, command.action);
      summaries.set(id, next);
      q.applied++;
      const result = { ok: true, contestId: id, version: next.version, replayed: false, ...command.action === "SAVE_DRAFT" ? { current: { state: "AVAILABLE", version: next.version } } : {} };
      receipts.set(receiptKey, result);
      if (q.holdAckAction === command.action) await new Promise(resolve => q.finishCommandAck = () => { q.holdAckAction = null; resolve(); });
      if (q.lostAck) {
        q.lostAck = false;
        throw Error("Synthetic lost acknowledgement");
      }
      return json(result);
    }
    q.requests.push({ method, url: url.pathname + url.search });
    const allowed = url.pathname === "/api/competition-templates" ? ["templateId", "expectedVersion"] : url.pathname === "/api/competitions/leaderboard" ? ["view", "repId"] : url.pathname === "/api/competitions/results" ? [] : ["contestId", "repId"];
    if ([...url.searchParams.keys()].some((k) => !allowed.includes(k))) return unexpected(method, url);
    if (q.forbidRead) return reject("FORBIDDEN", "Access removed.", 403);
    if (q.failRead) return reject("UNAVAILABLE", "Synthetic read unavailable.", 503);
    const isAdmin = q.context.role === "ADMIN", ownRepId = q.context.rep?.id || null, repId = isAdmin ? url.searchParams.get("repId") : ownRepId;
    if (!isAdmin && url.searchParams.has("repId") && url.searchParams.get("repId") !== ownRepId) return reject("FORBIDDEN", "Another Rep's private detail is unavailable.", 403);
    if (isAdmin && q.inactiveRepIds.includes(repId)) return reject("FORBIDDEN", "Selected Rep is unavailable.", 403);
    const base = { agencyId: q.context.user.agencyId, userId: q.context.user.id, ownRepId, isAdmin, today: q.today, eligibleReps: isAdmin ? reps.filter((rep) => !q.inactiveRepIds.includes(rep.id)) : [] };
    if (url.pathname === "/api/competitions/results") {
      if (q.failResultsRead) return reject("UNAVAILABLE", "Synthetic Results index unavailable.", 503);
      const response = { ok: true, snapshot: { agencyId: base.agencyId, userId: base.userId, ownRepId, isAdmin, today: q.today, results: [...summaries.values()].filter(item => item.state === "FINALIZED" && item.hasResult).sort((a, b) => b.endDate.localeCompare(a.endDate) || a.id.localeCompare(b.id)).map(item => structuredClone(item)) } };
      if (q.holdResultsRead) { q.holdResultsRead = false; await new Promise(resolve => q.finishResultsRead = resolve); }
      return json(response);
    }
    if (url.pathname === "/api/competition-templates") {
      if (!isAdmin) return reject("FORBIDDEN", "Admin access is required.", 403);
      const id = url.searchParams.get("templateId");
      if (!id) return json({ ok: true, snapshot: { agencyId: base.agencyId, userId: base.userId, templates: [...templates.values()].filter((item2) => !item2.deleted).map(({ id: id2, name, version }) => ({ id: id2, name, version })) } });
      const item = templates.get(id);
      if (!item || item.deleted) return reject("NOT_FOUND", "Template is no longer available.", 404);
      if (Number(url.searchParams.get("expectedVersion")) !== item.version) return reject("CONFLICT", "Saved template changed. Reload and review.", 409);
      const template = structuredClone(item);
      delete template.deleted;
      const response = { ok: true, snapshot: { ...base, currentWeek: q.currentWeek, template: structuredClone(template) } };
      if (q.holdTemplateRead) await new Promise((resolve) => q.finishTemplateRead = () => {
        q.holdTemplateRead = false;
        resolve(void 0);
      });
      return json(response);
    }
    if (url.pathname === "/api/competitions/leaderboard") {
      const view = url.searchParams.get("view");
      if (!["current", "last-week"].includes(view)) return unexpected(method, url);
      const matching = [...summaries.values()].filter((c) => c.endDate >= "2026-10-19" && c.endDate <= "2026-10-25");
      const response = { ok: true, snapshot: { ...base, view, window: view === "last-week" ? { startDate: "2026-10-19", endDate: "2026-10-25" } : null, current: view === "current" ? detail([...summaries.values()].find((c) => c.state === "ACTIVE")?.id || null, repId) : null, results: view === "last-week" && scenario !== "noLastWeek" ? matching.filter((c) => c.state === "FINALIZED").map((c) => detail(c.id, repId)) : [], pending: view === "last-week" && scenario !== "noLastWeek" ? matching.filter((c) => c.state === "AWAITING_FINALIZATION" && c.definitionVersion > 0) : [] } };
      if (q.holdLeaderboardView === view || q.holdDetailRep === repId && repId) await new Promise((resolve) => {
        q.finishLeaderboardRead = () => {
          q.holdLeaderboardView = null;
          q.holdDetailRep = null;
          resolve(void 0);
        };
      });
      return json(response);
    }
    const response = { ok: true, snapshot: { ...base, contests: [...summaries.values()].filter((c) => isAdmin || c.state !== "DRAFT"), selected: detail(url.searchParams.get("contestId") || (summaries.has("active") ? "active" : [...summaries.keys()][0]), repId) } };
    if (q.holdResultReadId === url.searchParams.get("contestId")) { q.holdResultReadId = null; await new Promise(resolve => q.heldResultReleases[url.searchParams.get("contestId")] = resolve); }
    if (q.holdCompetitionRead) { q.holdCompetitionRead = false; await new Promise(resolve => q.finishCompetitionRead = () => resolve()); }
    return json(response);
  };
  return q;
}
export {
  installCompetitionFixture
};
