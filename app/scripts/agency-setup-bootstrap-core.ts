import { canonicalizeApprovedEmail } from "../src/server/agency-setup/domain";

export const BOOTSTRAP_MAX_TOKEN_AGE_SECONDS = 5 * 60;

export type BootstrapArguments = {
  agencyId: string;
  displayName: string;
  approvedEmail: string;
};

export type BootstrapDecodedToken = {
  auth_time?: number;
  email?: string;
  email_verified?: boolean;
  firebase?: {
    identities?: Record<string, unknown>;
    sign_in_provider?: string;
  };
  uid?: string;
};

export type VerifiedBootstrapPrincipal = {
  authTime: number;
  providerUid: string;
  verifiedEmail: string;
};

export type BootstrapFailureCode =
  | "INVALID_ARGUMENTS"
  | "INVALID_AGENCY_ID"
  | "INVALID_DISPLAY_NAME"
  | "INVALID_APPROVED_EMAIL"
  | "TOKEN_STDIN_REQUIRED"
  | "TOKEN_MISSING"
  | "TOKEN_INVALID"
  | "TOKEN_NOT_RECENT"
  | "GOOGLE_PROVIDER_REQUIRED"
  | "VERIFIED_EMAIL_REQUIRED"
  | "EMAIL_MISMATCH";

export class BootstrapValidationError extends Error {
  constructor(readonly code: BootstrapFailureCode) {
    super(code);
    this.name = "BootstrapValidationError";
  }
}

const OPTIONS = {
  "--agency-id": "agencyId",
  "--display-name": "displayName",
  "--email": "approvedEmail",
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AGENCY_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/;
const CONTROL_CHARACTER_PATTERN = /[\u0000-\u001f\u007f]/;

export function canonicalizeBootstrapEmail(value: string): string {
  return canonicalizeApprovedEmail(value);
}

export function parseBootstrapArguments(argv: readonly string[]): BootstrapArguments {
  const values: Partial<Record<(typeof OPTIONS)[keyof typeof OPTIONS], string>> = {};

  for (let index = 0; index < argv.length; index += 2) {
    const option = argv[index] as keyof typeof OPTIONS | undefined;
    const value = argv[index + 1];

    if (!option || !(option in OPTIONS) || value === undefined || value.startsWith("--")) {
      throw new BootstrapValidationError("INVALID_ARGUMENTS");
    }

    const key = OPTIONS[option];
    if (values[key] !== undefined) {
      throw new BootstrapValidationError("INVALID_ARGUMENTS");
    }

    values[key] = value;
  }

  const agencyId = values.agencyId?.trim() ?? "";
  const displayName = values.displayName?.trim() ?? "";
  const approvedEmail = canonicalizeBootstrapEmail(values.approvedEmail ?? "");

  if (!AGENCY_ID_PATTERN.test(agencyId)) {
    throw new BootstrapValidationError("INVALID_AGENCY_ID");
  }

  if (
    !displayName ||
    displayName.length > 120 ||
    CONTROL_CHARACTER_PATTERN.test(displayName)
  ) {
    throw new BootstrapValidationError("INVALID_DISPLAY_NAME");
  }

  if (
    !approvedEmail ||
    approvedEmail.length > 254 ||
    !EMAIL_PATTERN.test(approvedEmail)
  ) {
    throw new BootstrapValidationError("INVALID_APPROVED_EMAIL");
  }

  return { agencyId, displayName, approvedEmail };
}

export function normalizeTokenFromStdin(value: string, stdinIsTerminal: boolean): string {
  if (stdinIsTerminal) {
    throw new BootstrapValidationError("TOKEN_STDIN_REQUIRED");
  }

  const token = value.trim();
  if (!token || /\s/.test(token)) {
    throw new BootstrapValidationError("TOKEN_MISSING");
  }

  return token;
}

export function verifyBootstrapClaims(
  decoded: BootstrapDecodedToken,
  configuredApprovedEmail: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): VerifiedBootstrapPrincipal {
  const providerUid = decoded.uid?.trim() ?? "";
  if (!providerUid) {
    throw new BootstrapValidationError("TOKEN_INVALID");
  }

  const authTime = decoded.auth_time;
  if (
    typeof authTime !== "number" ||
    !Number.isFinite(authTime) ||
    authTime > nowSeconds + 60 ||
    nowSeconds - authTime > BOOTSTRAP_MAX_TOKEN_AGE_SECONDS
  ) {
    throw new BootstrapValidationError("TOKEN_NOT_RECENT");
  }

  if (decoded.firebase?.sign_in_provider !== "google.com") {
    throw new BootstrapValidationError("GOOGLE_PROVIDER_REQUIRED");
  }

  const hasGoogleIdentity = Array.isArray(decoded.firebase.identities?.["google.com"]);
  if (!hasGoogleIdentity) {
    throw new BootstrapValidationError("GOOGLE_PROVIDER_REQUIRED");
  }

  if (decoded.email_verified !== true || typeof decoded.email !== "string") {
    throw new BootstrapValidationError("VERIFIED_EMAIL_REQUIRED");
  }

  const verifiedEmail = canonicalizeBootstrapEmail(decoded.email);
  if (!verifiedEmail || verifiedEmail !== canonicalizeBootstrapEmail(configuredApprovedEmail)) {
    throw new BootstrapValidationError("EMAIL_MISMATCH");
  }

  return { authTime, providerUid, verifiedEmail };
}
