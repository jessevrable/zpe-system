export type DeletionCommandScope = {
  projectId: string;
  databaseId: string;
  agencyId: string;
  userId: string;
};

export type DeletionExecuteArguments = DeletionCommandScope & {
  mode: "execute";
  setupVersion: number;
  previewRef: string;
  confirmProjectId: string;
  confirmDatabaseId: string;
  confirmAgencyId: string;
  confirmUserId: string;
  confirmation: "DELETE";
};

export type DeletionCommandArguments = (DeletionCommandScope & { mode: "preview" }) |
  DeletionExecuteArguments;

export class DeletionCommandError extends Error {
  constructor(readonly code: string) {
    super(code);
    this.name = "DeletionCommandError";
  }
}

const OPTIONS = new Set([
  "--mode", "--project-id", "--database-id", "--agency-id", "--user-id",
  "--setup-version", "--preview-ref", "--confirm-project-id", "--confirm-database-id",
  "--confirm-agency-id", "--confirm-user-id", "--confirmation",
]);

function validId(value: string): boolean {
  return value.length > 0 && value.length <= 128 && value !== "." && value !== ".." &&
    !/[\/\u0000-\u001f\u007f]/.test(value) && !value.includes("\\") && value.trim() === value;
}

export function parseDeletionCommandArguments(argv: readonly string[]): DeletionCommandArguments {
  const values = new Map<string, string>();
  if (argv.length % 2 !== 0) throw new DeletionCommandError("INVALID_ARGUMENTS");
  for (let index = 0; index < argv.length; index += 2) {
    const option = argv[index];
    const value = argv[index + 1];
    if (!option || !OPTIONS.has(option) || value === undefined || value.startsWith("--") ||
      values.has(option)) throw new DeletionCommandError("INVALID_ARGUMENTS");
    values.set(option, value);
  }

  const mode = values.get("--mode");
  const scope = {
    projectId: values.get("--project-id") ?? "",
    databaseId: values.get("--database-id") ?? "",
    agencyId: values.get("--agency-id") ?? "",
    userId: values.get("--user-id") ?? "",
  };
  if (!Object.values(scope).every(validId)) throw new DeletionCommandError("INVALID_SCOPE");
  if (mode === "preview") {
    if (values.size !== 5) throw new DeletionCommandError("INVALID_ARGUMENTS");
    return { mode, ...scope };
  }
  if (mode !== "execute" || values.size !== 12) {
    throw new DeletionCommandError("INVALID_ARGUMENTS");
  }
  const rawVersion = values.get("--setup-version") ?? "";
  const setupVersion = Number(rawVersion);
  const previewRef = values.get("--preview-ref") ?? "";
  const confirmProjectId = values.get("--confirm-project-id") ?? "";
  const confirmDatabaseId = values.get("--confirm-database-id") ?? "";
  const confirmAgencyId = values.get("--confirm-agency-id") ?? "";
  const confirmUserId = values.get("--confirm-user-id") ?? "";
  const confirmation = values.get("--confirmation");
  if (!/^[1-9]\d*$/.test(rawVersion) || !Number.isSafeInteger(setupVersion) ||
    !previewRef || previewRef.length > 4096 || !/^[A-Za-z0-9_-]+$/.test(previewRef) ||
    confirmProjectId !== scope.projectId || confirmDatabaseId !== scope.databaseId ||
    confirmAgencyId !== scope.agencyId ||
    confirmUserId !== scope.userId || confirmation !== "DELETE") {
    throw new DeletionCommandError("INVALID_CONFIRMATION");
  }
  return { mode, ...scope, setupVersion, previewRef, confirmProjectId,
    confirmDatabaseId, confirmAgencyId, confirmUserId, confirmation };
}

export function normalizeDeletionToken(value: string, stdinIsTerminal: boolean): string {
  if (stdinIsTerminal) throw new DeletionCommandError("TOKEN_STDIN_REQUIRED");
  const token = value.trim();
  if (!token || /\s/.test(token)) throw new DeletionCommandError("TOKEN_INVALID");
  return token;
}
