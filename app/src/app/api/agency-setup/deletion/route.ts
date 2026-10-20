import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function commandOnlyResponse() {
  return NextResponse.json(
    { ok: false, reason: "DELETION_COMMAND_ONLY" },
    { status: 403, headers: { "cache-control": "no-store" } },
  );
}

// This legacy URL cannot preview or perform deletion for any app session.
export function GET() {
  return commandOnlyResponse();
}

export function DELETE() {
  return commandOnlyResponse();
}
