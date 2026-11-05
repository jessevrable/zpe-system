import "server-only";
import type { AuthenticatedOperationalContext } from "../../auth/auth-session";
import { AgencySetupError, createFirestoreAgencySetupService } from "../agency-setup/firestore-service";
import { isCompatibleRoleTemplateVersion, LOCKED_ROLE_TEMPLATES, roleHasPermissions } from "../agency-setup/domain";
import { createFirestoreOperationalIdentityStore } from "./firestore-identity-store";
import { REP_CAPABILITIES, resolveOperationalIdentity, type OperationalIdentityStore } from "./operational-identity";
import { AppAdmissionError, type AppAdmissionResult } from "./app-admission";
import { verifyAdmittedServerSession } from "./admitted-session";
import { getSessionFailureHttpStatus, SessionVerificationError } from "./session";

export class AppWorkspaceError extends Error {
  constructor(readonly reason: string) { super(reason); }
}

type WorkspaceDependencies = {
  identityStore: () => OperationalIdentityStore;
  setupService: () => Pick<ReturnType<typeof createFirestoreAgencySetupService>, "resolveActor">;
};

export async function readAppWorkspaceSession(
  cookie: string | undefined,
  dependencies: WorkspaceDependencies & { verifySession: typeof verifyAdmittedServerSession } = {
    identityStore: createFirestoreOperationalIdentityStore,
    setupService: createFirestoreAgencySetupService,
    verifySession: verifyAdmittedServerSession,
  },
) {
  try {
    const admission = await dependencies.verifySession(cookie);
    const context = await resolveAppWorkspace(admission, dependencies);
    return { ok: true as const, admission, context };
  } catch (error) {
    if (error instanceof SessionVerificationError) return { ok: false as const, reason: error.reason, status: getSessionFailureHttpStatus(error.reason), authenticated: false };
    if (error instanceof AppAdmissionError || error instanceof AppWorkspaceError) return { ok: false as const, reason: error.reason, status: 403, authenticated: true };
    if (error instanceof AgencySetupError && error.reason === "FORBIDDEN") return { ok: false as const, reason: "ADMIN_ACCESS_REQUIRED", status: 403, authenticated: true };
    return { ok: false as const, reason: "AUTH_PROVIDER_UNAVAILABLE", status: 503, authenticated: false };
  }
}

/** Login, every app page and the session DTO must agree on workspace availability. */
export async function resolveAppWorkspace(
  admission: Extract<AppAdmissionResult, { ok: true }>,
  dependencies: WorkspaceDependencies = {
    identityStore: createFirestoreOperationalIdentityStore,
    setupService: createFirestoreAgencySetupService,
  },
): Promise<AuthenticatedOperationalContext> {
  if (admission.user.role === "ADMIN") {
    const actor = await dependencies.setupService().resolveActor(admission.providerUid);
    const assignment = await dependencies.identityStore().findRoleAssignmentByUserId?.(actor.userId)
      .catch(() => undefined);
    const hasValidAssignment = assignment?.userId === actor.userId &&
      assignment.agencyId === actor.agencyId && assignment.roleId === "ADMIN" &&
      assignment.status === "ACTIVE" && isCompatibleRoleTemplateVersion(assignment.templateVersion);
    let personalRep: Extract<AuthenticatedOperationalContext, { role: "ADMIN" }>["personalRep"];
    if (admission.user.repParticipation === true) {
      try {
        const own = await resolveOperationalIdentity({ providerUid: admission.providerUid,
          requiredCapabilities: REP_CAPABILITIES, store: dependencies.identityStore() });
        if (own.ok && own.context.role === "ADMIN" && own.context.user.id === actor.userId && own.context.user.agencyId === actor.agencyId) {
          personalRep = { capabilities: own.context.capabilities,
            rep: { displayName: own.context.rep.displayName, id: own.context.rep.id }, scope: "OWN_REP" };
        }
      } catch {
        // Optional personal context fails closed without revoking verified Admin access.
      }
    }
    return {
      capabilities: LOCKED_ROLE_TEMPLATES.ADMIN.permissions.filter((permission) =>
        LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes[permission] !== "OWN_REP" &&
        hasValidAssignment && roleHasPermissions("ADMIN", [permission], assignment.templateVersion)),
      role: "ADMIN", scope: "AGENCY",
      repParticipation: admission.user.repParticipation === true,
      ...(personalRep ? { personalRep } : {}),
      user: { agencyId: actor.agencyId, displayName: admission.user.displayName, email: admission.email, id: actor.userId },
    };
  }
  if (admission.user.role === "MANAGER") {
    if (admission.user.repParticipation !== true) throw new AppWorkspaceError("ROLE_SURFACE_UNAVAILABLE");
    const resolution = await resolveOperationalIdentity({
      providerUid: admission.providerUid, requiredCapabilities: REP_CAPABILITIES,
      store: dependencies.identityStore(),
    });
    if (!resolution.ok || resolution.context.role !== "MANAGER")
      throw new AppWorkspaceError(resolution.ok ? "MISSING_REQUIRED_CAPABILITY" : resolution.reason);
    return {
      capabilities: [], role: "MANAGER", scope: "PERSONAL", repParticipation: true,
      personalRep: {
        capabilities: resolution.context.capabilities,
        rep: { displayName: resolution.context.rep.displayName, id: resolution.context.rep.id },
        scope: "OWN_REP",
      },
      user: { agencyId: resolution.context.user.agencyId, displayName: admission.user.displayName,
        email: admission.email, id: resolution.context.user.id },
    };
  }
  if (admission.user.role !== "REP") throw new AppWorkspaceError("ROLE_SURFACE_UNAVAILABLE");
  const resolution = await resolveOperationalIdentity({
    providerUid: admission.providerUid, requiredCapabilities: REP_CAPABILITIES, store: dependencies.identityStore(),
  });
  if (!resolution.ok) throw new AppWorkspaceError(resolution.reason);
  return {
    capabilities: resolution.context.capabilities,
    rep: { displayName: resolution.context.rep.displayName, id: resolution.context.rep.id },
    role: "REP", scope: "OWN_REP",
    user: { agencyId: resolution.context.user.agencyId, displayName: resolution.context.user.displayName, email: admission.email, id: resolution.context.user.id },
  };
}
