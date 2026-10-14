export const OWN_REP_SCOPE = "OWN_REP" as const;

export const REP_CAPABILITIES = [
  "VIEW_OWN_ACTIVITY",
  "EDIT_OWN_RECENT_ACTIVITY",
  "VIEW_HOME_REP_MODE",
  "VIEW_OWN_GOALS",
  "VIEW_OWN_STATS",
] as const;

export type RepCapability = (typeof REP_CAPABILITIES)[number];

export type OperationalUser = {
  id: string;
  providerUid?: string;
  displayName: string;
  verifiedEmail?: string;
  emailVerified?: boolean;
  approvedEmail?: string;
  accessSetting?: "READY_FOR_FIRST_SIGN_IN" | "INACTIVE";
  draft?: boolean;
  setupIssue?: string;
  agencyId: string;
  status: "ACTIVE" | "INACTIVE";
  operationalStatus: "OPERATIONAL" | "TEST";
  role: "REP" | "MANAGER" | "ADMIN" | "VIEWER";
};

export type OperationalRep = {
  id: string;
  displayName: string;
  agencyId: string;
  lifecycleStatus: "PENDING" | "ACTIVE" | "INACTIVE" | "ARCHIVED" | "TEST";
  operationalStatus: "OPERATIONAL" | "TEST";
};

export type OperationalUserRepMapping = {
  id: string;
  userId: string;
  repId: string;
  agencyId: string;
  status: "ACTIVE" | "INACTIVE";
  active: boolean;
  primary: boolean;
};

export interface OperationalIdentityStore {
  findUsersByProviderUid(providerUid: string): Promise<readonly OperationalUser[]>;
  findMappingsByUserId(userId: string): Promise<readonly OperationalUserRepMapping[]>;
  findRepById(repId: string): Promise<OperationalRep | undefined>;
}

export type OperationalIdentityFailureReason =
  | "UNKNOWN_PROVIDER_UID"
  | "AMBIGUOUS_INTERNAL_USER"
  | "INACTIVE_USER"
  | "TEST_USER"
  | "UNKNOWN_ROLE"
  | "NO_ACTIVE_PRIMARY_MAPPING"
  | "MULTIPLE_ACTIVE_PRIMARY_MAPPINGS"
  | "INACTIVE_MAPPING"
  | "AGENCY_MISMATCH"
  | "MISSING_REP"
  | "INACTIVE_REP"
  | "TEST_REP"
  | "MISSING_REP_ROLE"
  | "MISSING_REQUIRED_CAPABILITY";

export type ResolvedOperationalIdentity = {
  providerUid: string;
  user: OperationalUser;
  mapping: OperationalUserRepMapping;
  rep: OperationalRep;
  role: "REP";
  scope: typeof OWN_REP_SCOPE;
  capabilities: readonly RepCapability[];
};

export type ResolvedBaseOperationalIdentity = {
  providerUid: string;
  user: OperationalUser;
  role: OperationalUser["role"];
};

export type BaseOperationalIdentityResolution =
  | { ok: true; context: ResolvedBaseOperationalIdentity }
  | { ok: false; reason: OperationalIdentityFailureReason };

export type OperationalIdentityResolution =
  | { ok: true; context: ResolvedOperationalIdentity }
  | { ok: false; reason: OperationalIdentityFailureReason };

function fail(reason: OperationalIdentityFailureReason): OperationalIdentityResolution {
  return { ok: false, reason };
}

function baseFail(
  reason: OperationalIdentityFailureReason,
): BaseOperationalIdentityResolution {
  return { ok: false, reason };
}

export async function resolveBaseOperationalIdentity({
  providerUid,
  store,
}: {
  providerUid: string;
  store: OperationalIdentityStore;
}): Promise<BaseOperationalIdentityResolution> {
  const users = await store.findUsersByProviderUid(providerUid);

  if (users.length === 0) return baseFail("UNKNOWN_PROVIDER_UID");
  if (users.length !== 1) return baseFail("AMBIGUOUS_INTERNAL_USER");

  const user = users[0];

  if (user.status !== "ACTIVE") return baseFail("INACTIVE_USER");
  if (user.operationalStatus !== "OPERATIONAL") return baseFail("TEST_USER");
  if (!["REP", "MANAGER", "ADMIN", "VIEWER"].includes(user.role)) {
    return baseFail("UNKNOWN_ROLE");
  }

  return { ok: true, context: { providerUid, role: user.role, user } };
}

export async function resolveOperationalIdentity({
  providerUid,
  requiredCapabilities,
  store,
}: {
  providerUid: string;
  requiredCapabilities: readonly RepCapability[];
  store: OperationalIdentityStore;
}): Promise<OperationalIdentityResolution> {
  const base = await resolveBaseOperationalIdentity({ providerUid, store });

  if (!base.ok) return fail(base.reason);

  const { user } = base.context;

  if (user.role !== "REP") {
    return fail("MISSING_REP_ROLE");
  }

  const mappings = await store.findMappingsByUserId(user.id);
  const activePrimaryMappings = mappings.filter(
    (mapping) => mapping.active && mapping.status === "ACTIVE" && mapping.primary,
  );

  if (activePrimaryMappings.length > 1) {
    return fail("MULTIPLE_ACTIVE_PRIMARY_MAPPINGS");
  }

  if (activePrimaryMappings.length === 0) {
    const hasInactivePrimary = mappings.some(
      (mapping) => mapping.primary && (!mapping.active || mapping.status !== "ACTIVE"),
    );

    return fail(hasInactivePrimary ? "INACTIVE_MAPPING" : "NO_ACTIVE_PRIMARY_MAPPING");
  }

  const mapping = activePrimaryMappings[0];

  if (mapping.userId !== user.id || mapping.agencyId !== user.agencyId) {
    return fail("AGENCY_MISMATCH");
  }

  const rep = await store.findRepById(mapping.repId);

  if (!rep) {
    return fail("MISSING_REP");
  }

  if (rep.agencyId !== user.agencyId || rep.agencyId !== mapping.agencyId) {
    return fail("AGENCY_MISMATCH");
  }

  if (rep.lifecycleStatus === "TEST" || rep.operationalStatus !== "OPERATIONAL") {
    return fail("TEST_REP");
  }

  if (rep.lifecycleStatus !== "ACTIVE") {
    return fail("INACTIVE_REP");
  }

  if (requiredCapabilities.some((capability) => !REP_CAPABILITIES.includes(capability))) {
    return fail("MISSING_REQUIRED_CAPABILITY");
  }

  return {
    ok: true,
    context: {
      providerUid,
      user,
      mapping,
      rep,
      role: "REP",
      scope: OWN_REP_SCOPE,
      capabilities: REP_CAPABILITIES,
    },
  };
}
