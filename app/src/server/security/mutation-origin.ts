import type { NextRequest } from "next/server";

export const ZPE_CLOUD_RUN_ORIGIN =
  "https://zpe-system-ajuiplwb6q-uc.a.run.app";

const DEVELOPMENT_ORIGINS = new Set([
  "http://127.0.0.1:3000",
  "http://localhost:3000",
]);

function canonicalOrigin(value: string | null): string | undefined {
  if (!value || value !== value.trim() || value === "null" || value.includes(",")) {
    return undefined;
  }

  try {
    const parsed = new URL(value);

    if (
      parsed.origin !== value ||
      parsed.username ||
      parsed.password ||
      (parsed.protocol !== "https:" && parsed.protocol !== "http:")
    ) {
      return undefined;
    }

    return parsed.origin;
  } catch {
    return undefined;
  }
}

export function hasTrustedMutationOrigin(
  request: Pick<NextRequest, "headers">,
  environment = process.env.NODE_ENV,
): boolean {
  const origin = canonicalOrigin(request.headers.get("origin"));

  if (!origin) {
    return false;
  }

  if (origin === ZPE_CLOUD_RUN_ORIGIN) {
    return true;
  }

  return environment === "development" && DEVELOPMENT_ORIGINS.has(origin);
}
