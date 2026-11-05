import { NextResponse, type NextRequest } from "next/server";
import { readAppWorkspaceSession } from "../../../server/auth/app-workspace";
import { ZPE_SESSION_COOKIE_NAME } from "../../../server/auth/session";
import { hasTrustedMutationOrigin } from "../../../server/security/mutation-origin";
import { ownOfficialGoalReadScope } from "../../../server/agency-setup/personal-goal-read-access";
import { PrivateScenarioError, readPrivateScenario, savePrivateScenario, type PrivateScenarioScope } from
  "../../../server/agency-setup/private-scenario-service";
import { SCENARIO_WINDOWS, validScenarioAssumption, type ScenarioWindow } from
  "../../../august-mvp-shell/goals/private-scenario";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const response = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });

async function scope(request: NextRequest): Promise<PrivateScenarioScope> {
  const access = await readAppWorkspaceSession(request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value);
  if (!access.ok) throw new PrivateScenarioError("FORBIDDEN");
  const own = ownOfficialGoalReadScope(access.context);
  const personal = access.context.role === "REP" ? access.context : access.context.personalRep;
  if (!own || !personal?.capabilities.includes("VIEW_PRIVATE_PLANNING") ||
    !personal.capabilities.includes("EDIT_OWN_PRIVATE_PLANNING") ||
    (access.context.role !== "REP" && access.context.role !== "ADMIN" && access.context.role !== "MANAGER"))
    throw new PrivateScenarioError("FORBIDDEN");
  return { userId: own.userId, agencyId: own.agencyId, repId: own.repId, today: own.date,
    providerUid: access.admission.providerUid, approvedEmail: access.admission.email,
    role: access.context.role, ...(access.admission.authTimeSeconds === undefined ? {} :
      { authTimeSeconds: access.admission.authTimeSeconds }) };
}
function failure(error: unknown) {
  if (error instanceof PrivateScenarioError) return response({ ok: false, reason: error.reason },
    error.reason === "INVALID" ? 400 : error.reason === "FORBIDDEN" ? 403 :
      error.reason === "CONFLICT" || error.reason === "LOCKED" ? 409 : 503);
  return response({ ok: false, reason: "DATA_UNAVAILABLE" }, 503);
}
export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams;
    const value = query.get("window");
    if ([...query.keys()].some((key) => key !== "window") || query.getAll("window").length > 1 ||
      (value !== null && !SCENARIO_WINDOWS.includes(Number(value) as ScenarioWindow)))
      throw new PrivateScenarioError("INVALID");
    return response({ ok: true, ...(await readPrivateScenario(await scope(request), value === null ? undefined : Number(value) as ScenarioWindow)) });
  } catch (error) { return failure(error); }
}
export async function POST(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) return response({ ok: false, reason: "FORBIDDEN" }, 403);
  try {
    const context = await scope(request);
    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new PrivateScenarioError("INVALID");
    const input = body as Record<string, unknown>;
    if (Object.keys(input).some((key) => !["action", "assumption", "expectedVersion"].includes(key)) ||
      !["SAVE", "RESET"].includes(String(input.action)) ||
      !Number.isSafeInteger(input.expectedVersion) || (input.expectedVersion as number) < 0 ||
      (input.action === "SAVE" && !validScenarioAssumption(input.assumption)) ||
      (input.action === "RESET" && input.assumption !== undefined)) throw new PrivateScenarioError("INVALID");
    const result = await savePrivateScenario(context, input.action === "SAVE" ? input.assumption as never : null,
      input.expectedVersion as number);
    return response({ ok: true, ...result });
  } catch (error) { return failure(error); }
}
