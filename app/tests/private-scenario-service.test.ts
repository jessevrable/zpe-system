import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";
import * as scenario from "../src/august-mvp-shell/goals/private-scenario";

type RecordData = Record<string, unknown>;
class Ref {
  constructor(readonly path: string, readonly db: MemoryDb) {}
  collection(name: string) { return new Query(`${this.path}/${name}`, this.db); }
  get() { return Promise.resolve({ exists: this.db.docs.has(this.path), data: () => this.db.docs.get(this.path) }); }
}
class Query {
  constructor(readonly path: string, readonly db: MemoryDb, readonly filters: { op: string; value: string }[] = []) {}
  doc(id: string) { return new Ref(`${this.path}/${id}`, this.db); }
  where(_field: unknown, op: string, value: string) {
    return new Query(this.path, this.db, [...this.filters, { op, value }]);
  }
}
class MemoryDb {
  docs = new Map<string, RecordData>();
  collection(name: string) { return new Query(name, this); }
  async runTransaction<T>(run: (tx: {
    get(ref: Ref | Query): Promise<unknown>; set(ref: Ref, data: RecordData): void;
  }) => Promise<T>) {
    const writes: { path: string; data: RecordData }[] = [];
    const result = await run({
      get: async (ref) => ref instanceof Ref ? ref.get() : { docs: [...this.docs]
        .filter(([path]) => path.startsWith(ref.path + "/"))
        .filter(([path]) => ref.filters.every(({ op, value }) => op === ">=" ? path.split("/").at(-1)! >= value : path.split("/").at(-1)! <= value))
        .map(([path, data]) => ({ id: path.split("/").at(-1)!, data: () => data })) },
      set: (ref, data) => { writes.push({ path: ref.path, data }); },
    });
    for (const write of writes) this.docs.set(write.path, write.data);
    return result;
  }
}

function isolatedService() {
  const source = readFileSync(resolve("src/server/agency-setup/private-scenario-service.ts"), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  } }).outputText;
  const exports = {} as { savePrivateScenario(scope: RecordData, assumption: scenario.ScenarioAssumption | null,
    version: number, db: MemoryDb): Promise<{ version: number; savedAssumption: scenario.ScenarioAssumption | null }> };
  const modules: Record<string, unknown> = {
    "server-only": {},
    "firebase-admin/firestore": { FieldPath: { documentId: () => "__name__" }, Timestamp: { now: () => "time" } },
    "../firebase/admin": { getFirebaseAdminFirestore: () => { throw new Error("Production DB forbidden in test"); } },
    "../activity/activity-truth-write": { parseStoredRow: ({ fields }: { fields: { rowJson: { stringValue: string } } }) =>
      JSON.parse(fields.rowJson.stringValue) },
    "../activity/selected-activity-read": { assertReadableAdminRow: () => {} },
    "../working-calendar/service": { readWorkingCalendar: () => { throw new Error("No calendar read for writes"); } },
    "../working-calendar/authority": { assertWorkingCalendarAuthority: (_tx: unknown, _db: unknown, scope: { repId: string }) => scope.repId },
    "./domain": { AGENCY_SETUP_COLLECTIONS: { agencies: "zpeAgencies" } },
    "../../august-mvp-shell/goals/private-scenario": scenario,
  };
  vm.runInNewContext(compiled, { exports, Date, require: (name: string) => {
    assert.ok(name in modules, `Unexpected dependency ${name}`); return modules[name];
  } });
  return exports;
}

test("private assumption save rechecks ten own accepted dates, versions, and stores no projected values", async () => {
  const db = new MemoryDb();
  const scope = { userId: "person-one", agencyId: "agency-one", repId: "rep-one", today: "2026-11-05",
    providerUid: "provider-one", approvedEmail: "person@example.invalid", role: "REP" };
  const save = isolatedService().savePrivateScenario;
  const assumption: scenario.ScenarioAssumption = { metric: "soldAllstateItems", amount: 40,
    cadence: "MONTHLY_TOTAL", windowMonths: 1 };
  const rowPath = "zpeFirstActivityTruthSliceReps/rep-one/activityRows/";
  for (let day = 1; day <= 9; day++) {
    const date = `2026-10-${String(day).padStart(2, "0")}`;
    db.docs.set(rowPath + date, { rowJson: JSON.stringify({ date, values: { soldAllstateItems: 1 } }) });
  }
  await assert.rejects(save(scope, assumption, 0, db), /LOCKED/);
  assert.equal([...db.docs.keys()].some((key) => key.includes("privateGoalScenarios")), false);
  db.docs.set(rowPath + "2026-10-10", { rowJson: JSON.stringify({ date: "2026-10-10",
    values: { soldAllstateItems: 1 } }) });
  assert.equal((await save(scope, assumption, 0, db)).version, 1);
  const stored = db.docs.get("zpeAgencies/agency-one/privateGoalScenarios/person-one")!;
  assert.deepEqual(Object.keys(stored).sort(), ["agencyId", "assumption", "repId", "updatedAt", "userId", "version"]);
  assert.equal(stored.assumption, assumption);
  await assert.rejects(save(scope, assumption, 0, db), /CONFLICT/);
  assert.equal((await save(scope, null, 1, db)).savedAssumption, null);
});
