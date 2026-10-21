/** Restore a tab's selection only after the latest authorized People list contains it. */
export function resolveSelectedAgencyUserId(
  users: readonly { id: string }[],
  currentId: string | null | undefined,
  rememberedId: string | null | undefined,
): string | null {
  if (currentId && users.some((user) => user.id === currentId)) return currentId;
  if (rememberedId && users.some((user) => user.id === rememberedId)) return rememberedId;
  return users[0]?.id ?? null;
}

export function wasRememberedAgencyUserRemoved(
  users: readonly { id: string }[],
  currentId: string | null | undefined,
  rememberedId: string | null | undefined,
): boolean {
  return !currentId && Boolean(rememberedId) && !users.some((user) => user.id === rememberedId);
}
