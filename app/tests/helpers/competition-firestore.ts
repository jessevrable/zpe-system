import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";
import { FieldPath, FieldValue, Timestamp, type Firestore } from "firebase-admin/firestore";

export type SyntheticDocument = Record<string, unknown>;
type Entry = { value: SyntheticDocument; version: number; createTime?: Timestamp; updateTime?: Timestamp };
type Filter = { field: string | FieldPath; operator: string; value: unknown };
type Write = { kind: "set" | "create" | "update" | "delete"; reference: SyntheticReference; value?: SyntheticDocument; merge?: boolean };
export type SyntheticAttempt = { transactionId: number; attempt: number; readTime: Timestamp; readPaths: string[]; writePaths: string[]; conflicted: boolean; conflictReadPaths: string[] };

function clone<T>(value: T): T {
  if (value instanceof Timestamp) return new Timestamp(value.seconds, value.nanoseconds) as T;
  if (value instanceof FieldValue) return value;
  if (Array.isArray(value)) return value.map(clone) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, clone(entry)])) as T;
  return value;
}
function compare(left: unknown, right: unknown): number {
  if (left instanceof Timestamp && right instanceof Timestamp)
    return left.seconds - right.seconds || left.nanoseconds - right.nanoseconds;
  if (typeof left === "number" && typeof right === "number") return left - right;
  if (typeof left === "string" && typeof right === "string") return left < right ? -1 : left > right ? 1 : 0;
  return left === right ? 0 : Number.NaN;
}
function requestTime(value: Timestamp): Timestamp {
  return new Timestamp(value.seconds, Math.floor(value.nanoseconds / 1_000_000) * 1_000_000);
}
function nextNano(value: Timestamp): Timestamp {
  return value.nanoseconds === 999999999 ? new Timestamp(value.seconds + 1, 0) : new Timestamp(value.seconds, value.nanoseconds + 1);
}

class SyntheticSnapshot {
  readonly id: string;
  constructor(readonly ref: SyntheticReference, private readonly value: SyntheticDocument | undefined,
    readonly readTime: Timestamp, readonly createTime?: Timestamp, readonly updateTime?: Timestamp) { this.id = ref.id; }
  get exists() { return this.value !== undefined; }
  data() { return this.value === undefined ? undefined : clone(this.value); }
  get(field: string) { return this.data()?.[field]; }
}
class SyntheticQuery {
  constructor(readonly store: CompetitionFirestore, readonly path: string,
    readonly filters: readonly Filter[] = [], readonly maximum?: number) {}
  where(field: string | FieldPath, operator: string, value: unknown) {
    assert.ok(["==", ">", "<", ">=", "<="].includes(operator), `Unsupported synthetic operator ${operator}`);
    return new SyntheticQuery(this.store, this.path, [...this.filters, { field, operator, value }], this.maximum);
  }
  limit(maximum: number) { return new SyntheticQuery(this.store, this.path, this.filters, maximum); }
  async get() { return this.store.query(this, this.store.entries(), this.store.time); }
}
class SyntheticCollection extends SyntheticQuery {
  doc(id = this.store.nextId()) { return new SyntheticReference(this.store, this.path + "/" + id); }
}
class SyntheticReference {
  readonly id: string;
  constructor(readonly store: CompetitionFirestore, readonly path: string) { this.id = path.slice(path.lastIndexOf("/") + 1); }
  collection(name: string) { return new SyntheticCollection(this.store, this.path + "/" + name); }
  async get() { return this.store.document(this, this.store.entries(), this.store.time); }
}

export class CompetitionTransaction {
  readonly writes: Write[] = [];
  readonly readVersions = new Map<string, number>();
  readonly queryVersions = new Map<string, number>();
  private writeStarted = false;
  constructor(readonly store: CompetitionFirestore, readonly snapshot: Map<string, Entry>, readonly readTime: Timestamp,
    readonly collectionsAtRead: Map<string, number>) {}
  async get(reference: SyntheticReference | SyntheticQuery) {
    if (this.writeStarted) throw new Error("SYNTHETIC_TRANSACTION_READ_AFTER_WRITE");
    this.store.assertReadable(reference.path);
    if (reference instanceof SyntheticReference) {
      this.readVersions.set(reference.path, this.snapshot.get(reference.path)?.version ?? 0);
      return this.store.document(reference, this.snapshot, this.readTime);
    }
    const query = this.store.query(reference, this.snapshot, this.readTime);
    for (const doc of query.docs) this.readVersions.set(doc.ref.path, this.snapshot.get(doc.ref.path)!.version);
    if (this.store.trackQueryPhantoms) this.queryVersions.set(reference.path, this.collectionsAtRead.get(reference.path) ?? 0);
    return query;
  }
  set(reference: SyntheticReference, value: SyntheticDocument, options?: { merge?: boolean }) {
    this.writeStarted = true; this.writes.push({ kind: "set", reference, value: clone(value), merge: options?.merge === true }); return this;
  }
  create(reference: SyntheticReference, value: SyntheticDocument) {
    this.writeStarted = true; this.writes.push({ kind: "create", reference, value: clone(value) }); return this;
  }
  update(reference: SyntheticReference, value: SyntheticDocument) {
    this.writeStarted = true; this.writes.push({ kind: "update", reference, value: clone(value), merge: true }); return this;
  }
  delete(reference: SyntheticReference) { this.writeStarted = true; this.writes.push({ kind: "delete", reference }); return this; }
}

/** A deterministic test store, not an emulator or production adapter.
 * Reads use one immutable snapshot. Server timestamps model millisecond REQUEST_TIME;
 * immutable createTime/updateTime metadata separately models the atomic commit boundary.
 * Commits resolve transforms, verify read versions and retry optimistic conflicts. Query phantom checking
 * can be disabled to prove that the competition's own epoch guards a new-row race.
 */
export class CompetitionFirestore {
  private data = new Map<string, Entry>();
  private revisions = new Map<string, number>();
  private serial = 0;
  private transactionSerial = 0;
  private hooks: { predicate: (tx: CompetitionTransaction) => boolean; callback: (tx: CompetitionTransaction) => void | Promise<void> }[] = [];
  readonly attempts: SyntheticAttempt[] = [];
  readonly failedReadPrefixes = new Set<string>();
  failCommitPrefix: string | null = null;
  committedWriteCount = 0;
  time: Timestamp;
  readonly trackQueryPhantoms: boolean;
  constructor(seed: Record<string, SyntheticDocument> = {}, options: { time?: Timestamp; trackQueryPhantoms?: boolean } = {}) {
    this.time = options.time ?? Timestamp.fromDate(new Date("2026-10-26T14:00:00Z"));
    this.trackQueryPhantoms = options.trackQueryPhantoms !== false;
    for (const [path, value] of Object.entries(seed)) this.put(path, value);
  }
  get firestore(): Firestore { return this as unknown as Firestore; }
  collection(path: string) { return new SyntheticCollection(this, path); }
  doc(path: string) { return new SyntheticReference(this, path); }
  nextId() { this.serial += 1; return "synthetic-" + this.serial; }
  setTime(time: Timestamp | Date | string) { this.time = typeof time === "string" ? Timestamp.fromDate(new Date(time)) : time instanceof Date ? Timestamp.fromDate(time) : time; }
  entries() { return new Map([...this.data].map(([path, entry]) => [path, clone(entry)])); }
  getDocument(path: string): SyntheticDocument | undefined { const entry = this.data.get(path); return entry ? clone(entry.value) : undefined; }
  put(path: string, value: SyntheticDocument) {
    const prior = this.data.get(path);
    if (prior && isDeepStrictEqual(prior.value, value)) return;
    const changedAt = prior ? nextNano(this.time) : clone(this.time);
    this.data.set(path, { value: clone(value), version: (prior?.version ?? 0) + 1,
      createTime: prior ? clone(prior.createTime) : changedAt, updateTime: changedAt });
    this.time = changedAt;
    const collection = path.slice(0, path.lastIndexOf("/")); this.revisions.set(collection, (this.revisions.get(collection) ?? 0) + 1);
  }
  /** Inject invalid server metadata for fail-closed tests; never a production API. */
  setDocumentMetadata(path: string, metadata: { createTime: Timestamp | undefined; updateTime: Timestamp | undefined }) {
    const prior = this.data.get(path); assert.ok(prior, "Metadata corruption must target an existing document.");
    this.data.set(path, { ...prior, ...clone(metadata), version: prior.version + 1 });
    const collection = path.slice(0, path.lastIndexOf("/")); this.revisions.set(collection, (this.revisions.get(collection) ?? 0) + 1);
  }
  documents(collection: string) {
    return [...this.data].filter(([path]) => path.slice(0, path.lastIndexOf("/")) === collection)
      .map(([path, entry]) => ({ path, value: clone(entry.value) }));
  }
  onBeforeCommitOnce(predicate: (tx: CompetitionTransaction) => boolean, callback: (tx: CompetitionTransaction) => void | Promise<void>) {
    this.hooks.push({ predicate, callback });
  }
  assertReadable(path: string) {
    if ([...this.failedReadPrefixes].some((prefix) => path.startsWith(prefix))) throw new Error("SYNTHETIC_READ_FAILURE: " + path);
  }
  document(reference: SyntheticReference, snapshot: Map<string, Entry>, readTime: Timestamp) {
    this.assertReadable(reference.path);
    const entry = snapshot.get(reference.path);
    return new SyntheticSnapshot(reference, entry?.value, readTime, entry?.createTime, entry?.updateTime);
  }
  query(query: SyntheticQuery, snapshot: Map<string, Entry>, readTime: Timestamp) {
    this.assertReadable(query.path);
    const matching = [...snapshot].filter(([path, entry]) => {
      if (path.slice(0, path.lastIndexOf("/")) !== query.path) return false;
      return query.filters.every(({ field, operator, value }) => {
        const candidate = typeof field === "string" ? entry.value[field] : path.slice(path.lastIndexOf("/") + 1);
        const order = compare(candidate, value);
        return operator === "==" ? order === 0 : operator === ">" ? order > 0 : operator === "<" ? order < 0 : operator === ">=" ? order >= 0 : order <= 0;
      });
    }).sort(([left], [right]) => left.localeCompare(right));
    const docs = (query.maximum === undefined ? matching : matching.slice(0, query.maximum))
      .map(([path, entry]) => new SyntheticSnapshot(this.doc(path), entry.value, readTime, entry.createTime, entry.updateTime));
    return { docs, size: docs.length, empty: docs.length === 0, readTime };
  }
  private resolve(value: unknown, prior: unknown, serverProcessedAt: Timestamp): unknown {
    if (value instanceof FieldValue) {
      if (value.isEqual(FieldValue.serverTimestamp())) return clone(serverProcessedAt);
      if (value.isEqual(FieldValue.increment(1))) return (typeof prior === "number" ? prior : 0) + 1;
      if (value.isEqual(FieldValue.delete())) return undefined;
      throw new Error("SYNTHETIC_UNSUPPORTED_TRANSFORM");
    }
    if (value instanceof Timestamp) return clone(value);
    if (Array.isArray(value)) return value.map((entry, index) => this.resolve(entry, Array.isArray(prior) ? prior[index] : undefined, serverProcessedAt));
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).flatMap(([key, entry]) => {
      const next = this.resolve(entry, prior && typeof prior === "object" ? (prior as SyntheticDocument)[key] : undefined, serverProcessedAt);
      return next === undefined ? [] : [[key, next]];
    }));
    if (value === undefined) throw new Error("SYNTHETIC_UNDEFINED_FIRESTORE_VALUE");
    return value;
  }
  async runTransaction<T>(callback: (tx: CompetitionTransaction) => Promise<T>): Promise<T> {
    const transactionId = ++this.transactionSerial;
    for (let attempt = 1; attempt <= 8; attempt += 1) {
      const tx = new CompetitionTransaction(this, this.entries(), clone(this.time), new Map(this.revisions));
      const result = await callback(tx);
      // The write request is processed before the optional delay to its commit.
      // Every serverTimestamp in this transaction gets this same millisecond value.
      const serverProcessedAt = requestTime(this.time);
      if (tx.writes.length) {
        const index = this.hooks.findIndex((hook) => hook.predicate(tx));
        if (index !== -1) { const [hook] = this.hooks.splice(index, 1); await hook.callback(tx); }
      }
      const conflictReadPaths = [...tx.readVersions].filter(([path, version]) => (this.data.get(path)?.version ?? 0) !== version).map(([path]) => path);
      const conflicted = conflictReadPaths.length > 0 || [...tx.queryVersions].some(([path, version]) => (this.revisions.get(path) ?? 0) !== version);
      this.attempts.push({ transactionId, attempt, readTime: tx.readTime, readPaths: [...tx.readVersions.keys()],
        writePaths: tx.writes.map((write) => write.reference.path), conflicted, conflictReadPaths });
      if (conflicted) continue;
      if (!tx.writes.length) return result;
      const pending = this.entries(), committedAt = nextNano(this.time), touched: string[] = [];
      for (const write of tx.writes) {
        const path = write.reference.path;
        if (this.failCommitPrefix && path.startsWith(this.failCommitPrefix)) throw new Error("SYNTHETIC_ATOMIC_COMMIT_FAILURE");
        const prior = pending.get(path);
        if (write.kind === "create") assert.equal(prior, undefined, "A synthetic create must target absence.");
        if (write.kind === "update") assert.ok(prior, "A synthetic update must target an existing document.");
        if (write.kind === "delete") pending.delete(path);
        else {
          const base = write.merge ? prior?.value ?? {} : {};
          const resolved = this.resolve(write.value, base, serverProcessedAt) as SyntheticDocument;
          const value = write.merge ? { ...clone(base), ...resolved } : resolved;
          // Top-level delete transforms remove the field after merge.
          for (const [key, entry] of Object.entries(write.value ?? {})) if (entry instanceof FieldValue && entry.isEqual(FieldValue.delete())) delete value[key];
          pending.set(path, prior && isDeepStrictEqual(prior.value, value) ? prior : {
            value, version: (prior?.version ?? 0) + 1,
            createTime: prior ? clone(prior.createTime) : clone(committedAt), updateTime: clone(committedAt) });
        }
        touched.push(path.slice(0, path.lastIndexOf("/")));
      }
      this.data = pending;
      for (const collection of touched) this.revisions.set(collection, (this.revisions.get(collection) ?? 0) + 1);
      this.time = committedAt; this.committedWriteCount += tx.writes.length;
      return result;
    }
    throw new Error("SYNTHETIC_TRANSACTION_RETRY_EXHAUSTED");
  }
}
