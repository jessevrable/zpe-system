import type { NextRequest } from "next/server";
import { CompetitionError, validId, validVersion } from "../../../server/competition/control";
import { competitionActor, competitionFailure, competitionResponse, requireCompetitionOrigin } from "../../../server/competition/endpoint";
import { mutateCompetitionTemplate, readCompetitionTemplate, readCompetitionTemplates } from "../../../server/competition/template-service";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams, id = q.get("templateId"), version = q.get("expectedVersion");
    if ([...q.keys()].some(key => key !== "templateId" && key !== "expectedVersion") || q.getAll("templateId").length > 1 || q.getAll("expectedVersion").length > 1 ||
      (id === null) !== (version === null) || id !== null && (!validId(id) || !version || !/^[1-9]\d*$/.test(version) || !validVersion(Number(version)))) throw new CompetitionError("INVALID");
    const actor = await competitionActor(request);
    return competitionResponse({ ok: true, snapshot: id === null ? await readCompetitionTemplates(actor) : await readCompetitionTemplate(actor, id, Number(version)) });
  } catch (error) { return competitionFailure(error); }
}
export async function POST(request: NextRequest) {
  try {
    requireCompetitionOrigin(request);
    const actor = await competitionActor(request), input: unknown = await request.json().catch(() => { throw new CompetitionError("INVALID"); });
    const result = await mutateCompetitionTemplate(actor, input);
    return competitionResponse(result, result.ok ? 200 : result.reason === "CONFLICT" ? 409 : result.reason === "NOT_FOUND" ? 404 : 400);
  } catch (error) { return competitionFailure(error); }
}
