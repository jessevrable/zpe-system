import "server-only";

import type { Auth, DecodedIdToken } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";
import type {
  DeletionCommandScope,
  DeletionExecuteArguments,
} from "../../../scripts/agency-setup-deletion-command-core";
import {
  FirestoreAgencySetupDeletionService,
  type AgencySetupDeletionPreview,
} from "./deletion-service";
import { AGENCY_SETUP_COLLECTIONS } from "./domain";
import {
  createFirestoreAgencySetupService,
  type AgencySetupActor,
} from "./firestore-service";

export type MaintenanceDeletionPins = {
  ownerProviderUid: string;
  ownerUserId: string;
  ownerApprovedEmail: string;
  agencyId: string;
  projectId: string;
  databaseId: string;
};

// These owner-controlled pins have not been established. No live maintenance
// deletion can be opened until a separately reviewed change fills every pin.
export const PRODUCTION_MAINTENANCE_DELETION_PINS: Readonly<MaintenanceDeletionPins> = Object.freeze({
  ownerProviderUid: "",
  ownerUserId: "",
  ownerApprovedEmail: "",
  agencyId: "",
  projectId: "",
  databaseId: "",
});

export class MaintenanceDeletionError extends Error {
  constructor(readonly code: string) {
    super(code);
    this.name = "MaintenanceDeletionError";
  }
}

function pinsComplete(pins: Readonly<MaintenanceDeletionPins>): boolean {
  const required = [pins.ownerProviderUid, pins.ownerUserId, pins.ownerApprovedEmail,
    pins.agencyId, pins.projectId, pins.databaseId];
  return required.every((value) => typeof value === "string" &&
    Boolean(value.trim()) && value === value.trim()) &&
    pins.ownerApprovedEmail === pins.ownerApprovedEmail.toLowerCase();
}

export function assertMaintenanceDeletionScope(
  scope: DeletionCommandScope,
  pins: Readonly<MaintenanceDeletionPins> = PRODUCTION_MAINTENANCE_DELETION_PINS,
): void {
  if (!pinsComplete(pins)) throw new MaintenanceDeletionError("MAINTENANCE_NOT_CONFIGURED");
  if (scope.projectId !== pins.projectId || scope.databaseId !== pins.databaseId ||
    scope.agencyId !== pins.agencyId || !scope.userId) {
    throw new MaintenanceDeletionError("SCOPE_MISMATCH");
  }
}

export function assertMaintenanceFirestoreIdentity(
  firestore: Firestore,
  scope: DeletionCommandScope,
): void {
  try {
    const serialized = (firestore as Firestore & { toJSON?: () => unknown }).toJSON?.();
    const projectId = serialized && typeof serialized === "object" && "projectId" in serialized
      ? serialized.projectId : undefined;
    if (projectId !== scope.projectId || firestore.databaseId !== scope.databaseId) {
      throw new Error("Firestore client is outside the requested scope");
    }
  } catch {
    throw new MaintenanceDeletionError("FIRESTORE_IDENTITY_MISMATCH");
  }
}

export function assertMaintenanceDeletionPrincipal(
  decoded: Pick<DecodedIdToken, "uid" | "auth_time" | "email" | "email_verified" | "firebase">,
  actor: AgencySetupActor,
  currentApprovedEmail: unknown,
  pins: Readonly<MaintenanceDeletionPins> = PRODUCTION_MAINTENANCE_DELETION_PINS,
  nowSeconds = Math.floor(Date.now() / 1000),
): AgencySetupActor {
  if (!pinsComplete(pins)) throw new MaintenanceDeletionError("MAINTENANCE_NOT_CONFIGURED");
  const authTime = decoded.auth_time;
  if (typeof authTime !== "number" || !Number.isInteger(authTime) ||
    authTime > nowSeconds + 60 || nowSeconds - authTime > 5 * 60) {
    throw new MaintenanceDeletionError("TOKEN_NOT_RECENT");
  }
  if (decoded.firebase?.sign_in_provider !== "google.com" ||
    !Array.isArray(decoded.firebase.identities?.["google.com"])) {
    throw new MaintenanceDeletionError("GOOGLE_PROVIDER_REQUIRED");
  }
  if (decoded.email_verified !== true || typeof decoded.email !== "string" ||
    decoded.email.trim().toLowerCase() !== pins.ownerApprovedEmail ||
    currentApprovedEmail !== pins.ownerApprovedEmail) {
    throw new MaintenanceDeletionError("OWNER_IDENTITY_MISMATCH");
  }
  if (decoded.uid !== pins.ownerProviderUid || actor.providerUid !== pins.ownerProviderUid ||
    actor.userId !== pins.ownerUserId || actor.agencyId !== pins.agencyId) {
    throw new MaintenanceDeletionError("OWNER_IDENTITY_MISMATCH");
  }
  return { ...actor, authTimeSeconds: authTime };
}

type DeletionCore = Pick<FirestoreAgencySetupDeletionService, "preview" | "delete">;
type OpenInput = {
  auth: Pick<Auth, "verifyIdToken">;
  firestore: Firestore;
  idToken: string;
  scope: DeletionCommandScope;
};
type OpenDependencies = {
  pins: Readonly<MaintenanceDeletionPins>;
  resolveActor: (providerUid: string) => Promise<AgencySetupActor>;
  readApprovedEmail: (userId: string) => Promise<unknown>;
  core: DeletionCore;
};

/** Production always uses the default-closed owner pins and the real proof service. */
export class MaintenanceDeletionService {
  private constructor(
    private readonly core: DeletionCore,
    private readonly actor: AgencySetupActor,
    private readonly scope: DeletionCommandScope,
    private readonly idToken: string,
  ) {}

  private static async open(input: OpenInput, dependencies: OpenDependencies): Promise<MaintenanceDeletionService> {
    assertMaintenanceDeletionScope(input.scope, dependencies.pins);
    assertMaintenanceFirestoreIdentity(input.firestore, input.scope);
    let decoded: DecodedIdToken;
    try {
      decoded = await input.auth.verifyIdToken(input.idToken, true);
    } catch {
      throw new MaintenanceDeletionError("TOKEN_INVALID");
    }
    const actor = await dependencies.resolveActor(decoded.uid);
    const currentApprovedEmail = await dependencies.readApprovedEmail(actor.userId);
    const verifiedActor = assertMaintenanceDeletionPrincipal(decoded, actor, currentApprovedEmail,
      dependencies.pins);
    return new MaintenanceDeletionService(
      dependencies.core, verifiedActor, input.scope, input.idToken,
    );
  }

  static openProduction(input: OpenInput): Promise<MaintenanceDeletionService> {
    return this.open(input, {
      pins: PRODUCTION_MAINTENANCE_DELETION_PINS,
      resolveActor: (providerUid) => createFirestoreAgencySetupService(input.firestore)
        .resolveActor(providerUid),
      readApprovedEmail: async (userId) => {
        const snapshot = await input.firestore.collection(AGENCY_SETUP_COLLECTIONS.users)
          .doc(userId).get();
        return snapshot.data()?.approvedEmail;
      },
      core: new FirestoreAgencySetupDeletionService(input.firestore),
    });
  }

  // Synthetic fixtures cannot override the production command's pins.
  static openSyntheticForTests(input: OpenInput & OpenDependencies): Promise<MaintenanceDeletionService> {
    if (process.env.NODE_ENV !== "test" || !input.scope.projectId.startsWith("demo-")) {
      throw new MaintenanceDeletionError("SYNTHETIC_ONLY");
    }
    return this.open(input, input);
  }

  preview(): Promise<AgencySetupDeletionPreview> {
    return this.core.preview(this.actor, this.scope.userId, this.idToken);
  }

  delete(input: DeletionExecuteArguments): Promise<{ deletedUserId: string; replayed: boolean }> {
    if (input.projectId !== this.scope.projectId || input.databaseId !== this.scope.databaseId ||
      input.agencyId !== this.scope.agencyId || input.userId !== this.scope.userId ||
      input.confirmProjectId !== this.scope.projectId ||
      input.confirmDatabaseId !== this.scope.databaseId ||
      input.confirmAgencyId !== this.scope.agencyId || input.confirmUserId !== this.scope.userId) {
      throw new MaintenanceDeletionError("SCOPE_MISMATCH");
    }
    return this.core.delete(this.actor, input, this.idToken);
  }
}
