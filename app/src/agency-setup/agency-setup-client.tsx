"use client";

import Link from "next/link";
import {
  type FormEvent,
  type MouseEvent,
  type RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AuthControls, useAuthSession } from "../auth";
import { hasRepParticipation } from "../auth/rep-participation";
import {
  AgencySetupApiError,
  createAgencyUser,
  deleteAgencyUser,
  loadAgencySetup,
  loadDeletionPreview,
  saveAgencyUser,
  type AgencySetupDeleteInput,
  type AgencySetupDeletionPreview,
} from "./api-client";
import {
  ADD_FIELDS,
  EDITOR_FIELDS,
  attemptSave,
  changedFieldCount,
  createLatestRequestGate,
  equalDraft,
  equalNewUser,
  firstInvalidId,
  focusField,
  isSaveShortcut,
  mergeConfirmedDraft,
  reconcileDeletedSelection,
  retainSelectedUser,
  requiresEditorGuard,
  requiresLeaveGuard,
  validateEditor,
  validateNewUser,
  type FieldErrors,
} from "./form-feedback";
import { permissionLabel, roleTemplateFor } from "./role-templates";
import { ValidationSummary } from "./validation-summary";
import styles from "./agency-setup.module.css";
import {
  ACCESS_SETTING_LABELS,
  AGENCY_ROLES,
  SETUP_STATE_LABELS,
  toEditableUser,
  type AgencyRole,
  type AgencySetupOverview,
  type AgencySetupPayload,
  type AgencySetupUser,
  type EditableUser,
  type NewUserInput,
  type SetupState,
} from "./types";

type SummaryFilter =
  | "activeUsers"
  | "awaitingFirstSignIn"
  | "inactiveUsers"
  | "setupIssues"
  | "activeRepProfiles"
  | "missingRepSetup";

const EMPTY_NEW_USER: NewUserInput = {
  accessSetting: "READY_FOR_FIRST_SIGN_IN",
  approvedGoogleEmail: "",
  displayName: "",
  role: "",
  repParticipation: false,
  repDisplayName: "",
  hireDate: "",
};

const SUMMARY_CARDS: Array<{
  id: SummaryFilter;
  label: string;
}> = [
  { id: "activeUsers", label: "Active users" },
  { id: "awaitingFirstSignIn", label: "Awaiting first sign-in" },
  { id: "inactiveUsers", label: "Inactive users" },
  { id: "setupIssues", label: "Setup issues" },
  { id: "activeRepProfiles", label: "Active Rep profiles" },
  { id: "missingRepSetup", label: "Missing Rep setup" },
];

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/activity", label: "Activity" },
  { href: "/goals", label: "Goals" },
  { href: "/rep-stats", label: "Stats" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/agency-setup", label: "Setup" },
] as const;

const DELETION_BLOCKER_LABELS: Record<string, string> = {
  SELF_DELETION_NOT_ALLOWED: "You cannot delete your own ZPE setup.",
  LAST_ACTIVE_ADMIN: "This is the last active Admin account.",
  OPERATIONAL_HISTORY: "This user has operational history that must be retained.",
  ACTOR_HISTORY: "This user is referenced in saved activity history.",
  SHARED_REP: "The Rep profile is shared with another setup.",
  SETUP_DEPENDENCY_CONFLICT: "A setup dependency needs review.",
  BOOTSTRAP_IDENTITY: "The first Admin identity cannot be deleted.",
  UNREADABLE_HISTORY: "History could not be verified. Try again later.",
};

function deletionBlockerLabel(reason: string): string {
  return DELETION_BLOCKER_LABELS[reason] ?? "A deletion safeguard needs review.";
}

function deriveOverview(users: AgencySetupUser[]): AgencySetupOverview {
  return users.reduce<AgencySetupOverview>(
    (summary, user) => {
      if (user.state === "ACTIVE") summary.activeUsers += 1;
      if (user.state === "AWAITING_FIRST_SIGN_IN") summary.awaitingFirstSignIn += 1;
      if (user.state === "INACTIVE") summary.inactiveUsers += 1;
      if (user.state === "SETUP_ISSUE") summary.setupIssues += 1;
      if (hasRepParticipation(user) && user.repProfile?.lifecycleStatus === "ACTIVE") summary.activeRepProfiles += 1;
      if (
        hasRepParticipation(user) &&
        (!user.repProfile?.displayName || !user.repProfile.hireDate || user.repSetupIssue)
      ) {
        summary.missingRepSetup += 1;
      }
      return summary;
    },
    {
      activeRepProfiles: 0,
      activeUsers: 0,
      awaitingFirstSignIn: 0,
      inactiveUsers: 0,
      missingRepSetup: 0,
      setupIssues: 0,
    },
  );
}

function matchesSummary(user: AgencySetupUser, filter: SummaryFilter | null): boolean {
  if (!filter) return true;
  if (filter === "activeUsers") return user.state === "ACTIVE";
  if (filter === "awaitingFirstSignIn") return user.state === "AWAITING_FIRST_SIGN_IN";
  if (filter === "inactiveUsers") return user.state === "INACTIVE";
  if (filter === "setupIssues") return user.state === "SETUP_ISSUE";
  if (filter === "activeRepProfiles") {
    return hasRepParticipation(user) && user.repProfile?.lifecycleStatus === "ACTIVE";
  }
  return (
    hasRepParticipation(user) &&
    (!user.repProfile?.displayName || !user.repProfile.hireDate || Boolean(user.repSetupIssue))
  );
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return `${parts[0]?.[0] ?? ""}${parts.length > 1 ? parts.at(-1)?.[0] ?? "" : ""}`.toUpperCase();
}

function providerLabel(user: AgencySetupUser): string {
  if (user.provider.status === "LINKED") return "Linked";
  if (user.provider.status === "EMAIL_MISMATCH") return "Email mismatch";
  if (user.provider.status === "DUPLICATE_CONFLICT") return "Duplicate/conflict";
  if (user.state === "AWAITING_FIRST_SIGN_IN") return "Awaiting first sign-in";
  return "Not linked yet";
}

function repProfileLabel(user: AgencySetupUser): string {
  if (!hasRepParticipation(user)) return user.role === "ADMIN" ? "Not enabled" : "Not required";
  if (user.repSetupIssue) return "Needs attention";
  if (!user.repProfile?.displayName || !user.repProfile.hireDate) return "Needs setup";
  if (user.repProfile.lifecycleStatus === "ACTIVE") return "Active";
  return "Ready";
}

function roleScope(role: AgencyRole): string {
  if (role === "REP") return "Personal production";
  if (role === "ADMIN") return "Agency administration";
  if (role === "MANAGER") return "Manager template";
  return "View-only template";
}

function stateTone(state: SetupState): string {
  if (state === "ACTIVE") return styles.stateActive;
  if (state === "AWAITING_FIRST_SIGN_IN") return styles.stateAwaiting;
  if (state === "INACTIVE") return styles.stateInactive;
  if (state === "SETUP_ISSUE") return styles.stateIssue;
  return styles.stateDraft;
}

function nextSetupAction(user: AgencySetupUser): string {
  if (user.state === "INACTIVE") {
    if (hasRepParticipation(user) && (!user.repProfile?.displayName || !user.repProfile.hireDate || user.repSetupIssue)) {
      return "Review Rep setup below and complete the required fields or resolve its issue before reactivating.";
    }
    return "Access is inactive. Choose Ready for first sign-in and save to reactivate it.";
  }
  if (user.state === "SETUP_ISSUE") {
    if (user.provider.status === "EMAIL_MISMATCH") return "Have this person sign in with the exact approved Google account.";
    if (user.provider.status === "DUPLICATE_CONFLICT") return "Review the conflicting Google account before granting access.";
    if (user.repSetupIssue) return "Review the Rep setup issue below before changing this user.";
    return "Review the saved setup issues below before changing this user.";
  }
  if (user.state === "DRAFT") {
    return "Complete the required setup fields, then save changes.";
  }
  if (user.state === "AWAITING_FIRST_SIGN_IN") {
    return "Automatic after matching sign-in. No Admin action is needed.";
  }
  return "Ready to use ZPE. No Admin action is needed.";
}

function useDialogFocus(
  open: boolean,
  dialogRef: RefObject<HTMLDivElement | null>,
  initialRef: RefObject<HTMLElement | null>,
  onEscape: () => void,
) {
  const onEscapeRef = useRef(onEscape);
  useEffect(() => { onEscapeRef.current = onEscape; }, [onEscape]);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = window.requestAnimationFrame(() => initialRef.current?.focus());

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onEscapeRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [dialogRef, initialRef, open]);
}

function useDialogIsolation(
  open: boolean,
  dialogRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const backdrop = dialogRef.current?.parentElement;
    const root = backdrop?.parentElement;
    if (!backdrop || !root) return;

    const previousOverflow = document.body.style.overflow;
    const isolated = Array.from(root.children)
      .filter((element): element is HTMLElement => element !== backdrop && element instanceof HTMLElement)
      .map((element) => ({
        element,
        inert: element.inert,
        ariaHidden: element.getAttribute("aria-hidden"),
      }));

    document.body.style.overflow = "hidden";
    isolated.forEach(({ element }) => {
      element.inert = true;
      element.setAttribute("aria-hidden", "true");
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      isolated.forEach(({ element, inert, ariaHidden }) => {
        element.inert = inert;
        if (ariaHidden === null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", ariaHidden);
      });
    };
  }, [dialogRef, open]);
}

function StateBadge({ state }: { state: SetupState }) {
  return (
    <span className={`${styles.stateBadge} ${stateTone(state)}`}>
      {SETUP_STATE_LABELS[state]}
    </span>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span className={styles.fieldError} id={id}>
      {message}
    </span>
  );
}

export function AgencySetupClient() {
  const { state: sessionState, refreshSession } = useAuthSession();
  const [payload, setPayload] = useState<AgencySetupPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<AgencySetupApiError | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [removedUser, setRemovedUser] = useState<AgencySetupUser | null>(null);
  const [draft, setDraft] = useState<EditableUser | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<AgencyRole | "">("");
  const [summaryFilter, setSummaryFilter] = useState<SummaryFilter | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveUncertain, setSaveUncertain] = useState(false);
  const [saveConflict, setSaveConflict] = useState<{ user: AgencySetupUser; baseline: EditableUser } | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newUser, setNewUser] = useState<NewUserInput>(EMPTY_NEW_USER);
  const [addErrors, setAddErrors] = useState<FieldErrors>({});
  const [addError, setAddError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [addUncertain, setAddUncertain] = useState(false);
  const [addConfirmDiscard, setAddConfirmDiscard] = useState(false);
  const [addPendingNavigation, setAddPendingNavigation] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletePreview, setDeletePreview] = useState<AgencySetupDeletionPreview | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [deleteUncertain, setDeleteUncertain] = useState(false);
  const [guardOpen, setGuardOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [focusTarget, setFocusTarget] = useState<string | null>(null);
  const pendingActionRef = useRef<{ action: () => void; nativeNavigation: boolean } | null>(null);
  const allowConfirmedNavigationRef = useRef(false);
  const historyGuardRef = useRef<{
    marker: string;
    markerState: Record<string, unknown>;
    url: string;
  } | null>(null);
  const draftRef = useRef<EditableUser | null>(null);
  const savedDraftRef = useRef<EditableUser | null>(null);
  const createAttemptRef = useRef<{ input: NewUserInput; requestId: string } | null>(null);
  const saveAttemptRef = useRef<{ input: EditableUser; saved: EditableUser; requestId: string } | null>(null);
  const deleteAttemptRef = useRef<AgencySetupDeleteInput | null>(null);
  const deletePreviewGateRef = useRef(createLatestRequestGate());
  const savingRef = useRef(false);
  const deletingRef = useRef(false);
  const addDialogRef = useRef<HTMLDivElement>(null);
  const addInitialRef = useRef<HTMLInputElement>(null);
  const addRetryRef = useRef<HTMLButtonElement>(null);
  const guardDialogRef = useRef<HTMLDivElement>(null);
  const guardInitialRef = useRef<HTMLButtonElement>(null);
  const deleteDialogRef = useRef<HTMLDivElement>(null);
  const deleteInitialRef = useRef<HTMLButtonElement>(null);
  const deleteOpenerRef = useRef<HTMLButtonElement>(null);
  const editorTitleRef = useRef<HTMLHeadingElement>(null);
  const selectedUserRef = useRef<AgencySetupUser | null>(null);

  const selectedUser = useMemo(
    () => payload?.users.find((user) => user.id === selectedId) ??
      (removedUser?.id === selectedId ? removedUser : null),
    [payload, removedUser, selectedId],
  );
  useEffect(() => { selectedUserRef.current = selectedUser; }, [selectedUser]);
  const savedDraft = useMemo(
    () => (selectedUser ? toEditableUser(selectedUser) : null),
    [selectedUser],
  );
  const dirty = Boolean(draft && savedDraft && !equalDraft(draft, savedDraft));
  const editorNeedsGuard = requiresEditorGuard(draft, savedDraft, saveUncertain, Boolean(saveConflict), saving);
  const addDirty = !equalNewUser(newUser, EMPTY_NEW_USER);
  const hasFieldErrors = Object.values(fieldErrors).some(Boolean);
  const leaveNeedsGuard = requiresLeaveGuard({
    editorNeedsGuard, saving, addDirty, adding, addUncertain, deleteUncertain, deleting,
  });

  const fetchSetup = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setLoadError(null);
    try {
      const next = await loadAgencySetup(signal);
      const current = draftRef.current;
      const priorSaved = savedDraftRef.current;
      const target = next.users.find((user) => user.id === current?.id) ?? next.users[0] ?? null;
      const localDirty = Boolean(current && priorSaved && !equalDraft(current, priorSaved)) || Boolean(saveAttemptRef.current);
      if (localDirty && !next.users.some((user) => user.id === current?.id)) {
        saveAttemptRef.current = null;
        setSaveUncertain(false);
        setRemovedUser(selectedUserRef.current);
        setPayload(next);
        setSaveError("This user is no longer in the latest People list. Your unsaved entries remain here for review.");
        return;
      }
      setRemovedUser(null);
      setPayload(next);
      const first = next.users[0] ?? null;
      setSelectedId((current) =>
        current && next.users.some((user) => user.id === current) ? current : first?.id ?? null,
      );
      const nextSaved = target ? toEditableUser(target) : null;
      savedDraftRef.current = nextSaved;
      if (localDirty && current) {
        if (priorSaved && target && nextSaved && !equalDraft(priorSaved, nextSaved)) {
          saveAttemptRef.current = null;
          setSaveUncertain(false);
          setSaveConflict({ user: target, baseline: priorSaved });
          setSaveError("This user changed elsewhere. Review the latest saved values before applying your edits.");
        }
      } else {
        draftRef.current = nextSaved;
        setDraft(nextSaved);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setLoadError(
        error instanceof AgencySetupApiError
          ? error
          : new AgencySetupApiError("Agency Setup is temporarily unavailable. Try again.", 503),
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => void fetchSetup(controller.signal), 0);
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [fetchSetup]);

  useEffect(() => {
    if (!leaveNeedsGuard) return;
    function warnBeforeUnload(event: BeforeUnloadEvent) {
      if (allowConfirmedNavigationRef.current) return;
      event.preventDefault();
    }
    window.addEventListener("beforeunload", warnBeforeUnload);
    return () => window.removeEventListener("beforeunload", warnBeforeUnload);
  }, [leaveNeedsGuard]);

  const closeAdd = useCallback(() => {
    if (adding) return;
    if (addUncertain) {
      pendingActionRef.current = null;
      setAddPendingNavigation(false);
      setAddConfirmDiscard(false);
      setAddOpen(false);
      return;
    }
    if (addDirty) {
      setAddConfirmDiscard(true);
      return;
    }
    pendingActionRef.current = null;
    setAddPendingNavigation(false);
    setAddConfirmDiscard(false);
    createAttemptRef.current = null;
    setAddOpen(false);
    setAddError(null);
    setAddErrors({});
  }, [addDirty, addUncertain, adding]);
  const cancelGuard = useCallback(() => {
    if (saving) return;
    pendingActionRef.current = null;
    setGuardOpen(false);
  }, [saving]);
  const closeDelete = useCallback(() => {
    if (!deletingRef.current) {
      deletePreviewGateRef.current.invalidate();
      setDeleteOpen(false);
    }
  }, []);

  useDialogIsolation(addOpen, addDialogRef);
  useDialogIsolation(guardOpen, guardDialogRef);
  useDialogIsolation(deleteOpen, deleteDialogRef);
  useDialogFocus(addOpen, addDialogRef, addUncertain ? addRetryRef : addInitialRef, closeAdd);
  useDialogFocus(guardOpen, guardDialogRef, guardInitialRef, cancelGuard);
  useDialogFocus(deleteOpen, deleteDialogRef, deleteInitialRef, closeDelete);

  useEffect(() => {
    if (!focusTarget || (guardOpen && !addOpen)) return;
    const frame = window.requestAnimationFrame(() => {
      focusField(focusTarget, (id) => document.getElementById(id));
      setFocusTarget(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [addOpen, focusTarget, guardOpen]);

  useEffect(() => {
    if (!addConfirmDiscard) return;
    const frame = window.requestAnimationFrame(() => document.getElementById("add-keep-editing")?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [addConfirmDiscard]);

  const requestAction = useCallback(
    (action: () => void, nativeNavigation = false) => {
      if (savingRef.current) {
        setAnnouncement("Wait for the current Save to finish.");
        return;
      }
      if ((addDirty || addUncertain) && !addOpen) {
        setAddOpen(true);
        setAnnouncement("Finish or review the pending Add User form before leaving.");
        return;
      }
      if (deleteUncertain && !deleteOpen) {
        setDeleteOpen(true);
        setAnnouncement("Confirm the pending deletion result before leaving.");
        return;
      }
      if (editorNeedsGuard) {
        pendingActionRef.current = { action, nativeNavigation };
        setGuardOpen(true);
      } else {
        action();
      }
    },
    [addDirty, addOpen, addUncertain, deleteOpen, deleteUncertain, editorNeedsGuard],
  );

  const runConfirmedNativeNavigation = useCallback((action: () => void) => {
    allowConfirmedNavigationRef.current = true;
    try {
      action();
    } finally {
      // Restore the guard if navigation had no destination or did not complete.
      window.setTimeout(() => { allowConfirmedNavigationRef.current = false; }, 1000);
    }
  }, []);
  const continueHistoryBack = useCallback(() => {
    runConfirmedNativeNavigation(() => window.history.go(-2));
  }, [runConfirmedNativeNavigation]);
  const runConfirmedSignOut = useCallback(async (performSignOut: () => Promise<void>) => {
    allowConfirmedNavigationRef.current = true;
    try {
      await performSignOut();
    } finally {
      // location.replace can return before its unload event reaches this page.
      window.setTimeout(() => { allowConfirmedNavigationRef.current = false; }, 1000);
    }
  }, []);

  useEffect(() => {
    if (!leaveNeedsGuard) {
      const prior = historyGuardRef.current;
      if (prior && (allowConfirmedNavigationRef.current || pendingActionRef.current?.nativeNavigation)) return;
      historyGuardRef.current = null;
      if (prior && window.history.state?.__zpeAgencySetupGuard === prior.marker) {
        // Move off the extra same-page entry once there is nothing left to guard.
        window.history.back();
      }
      return;
    }
    const browserNavigation = (window as Window & { navigation?: { canGoBack?: boolean } }).navigation;
    if (window.history.length <= 1 || browserNavigation?.canGoBack === false) return;
    if (!historyGuardRef.current) {
      const marker = crypto.randomUUID();
      const currentState = window.history.state;
      const markerState = {
        ...(currentState && typeof currentState === "object" ? currentState : {}),
        __zpeAgencySetupGuard: marker,
      };
      historyGuardRef.current = { marker, markerState, url: window.location.href };
      window.history.pushState(markerState, "", window.location.href);
    }
    function guardHistoryNavigation(event: PopStateEvent) {
      const guard = historyGuardRef.current;
      if (!guard || allowConfirmedNavigationRef.current || window.history.state?.__zpeAgencySetupGuard === guard.marker) return;
      // The first Back lands on the original Agency Setup entry. Re-arm before
      // the next Back while all router listeners still see the same URL.
      if (window.location.href !== guard.url) event.stopImmediatePropagation();
      window.history.pushState(guard.markerState, "", guard.url);
      if (adding || deleting || savingRef.current) {
        setAnnouncement("Wait for the current request to finish before leaving.");
        return;
      }
      if (addDirty || addUncertain) {
        pendingActionRef.current = { action: continueHistoryBack, nativeNavigation: true };
        setAddPendingNavigation(true);
        setAddOpen(true);
        if (!addUncertain) setAddConfirmDiscard(true);
        setAnnouncement("Review the Add User form before leaving.");
        return;
      }
      if (deleteUncertain) {
        setDeleteOpen(true);
        setAnnouncement("Confirm the pending deletion result before leaving.");
        return;
      }
      requestAction(continueHistoryBack, true);
    }
    window.addEventListener("popstate", guardHistoryNavigation, true);
    return () => window.removeEventListener("popstate", guardHistoryNavigation, true);
  }, [addDirty, addUncertain, adding, continueHistoryBack, deleteUncertain, deleting, leaveNeedsGuard, requestAction]);

  const selectUser = useCallback(
    (user: AgencySetupUser) => {
      if (user.id === selectedId) {
        if (window.matchMedia("(max-width: 860px)").matches) {
          editorTitleRef.current?.scrollIntoView({ block: "start" });
          editorTitleRef.current?.focus();
        }
        return;
      }
      requestAction(() => {
        setSelectedId(user.id);
        setRemovedUser(null);
        const next = toEditableUser(user);
        draftRef.current = next;
        savedDraftRef.current = next;
        setDraft(next);
        setFieldErrors({});
        setSaveError(null);
        setSaveSuccess(null);
        setSaveConflict(null);
        if (window.matchMedia("(max-width: 860px)").matches) {
          window.requestAnimationFrame(() => {
            editorTitleRef.current?.scrollIntoView({ block: "start" });
            editorTitleRef.current?.focus();
          });
        }
      });
    },
    [requestAction, selectedId],
  );

  const updateDraft = useCallback((patch: Partial<EditableUser>, fields: string[]) => {
    const next = draftRef.current ? { ...draftRef.current, ...patch } : null;
    draftRef.current = next;
    setDraft(next);
    setFieldErrors((current) => {
      const next = { ...current };
      fields.forEach((field) => delete next[field]);
      return next;
    });
    setSaveError(null);
    setSaveSuccess(null);
  }, []);

  const discardEditor = useCallback(() => {
    if (saveUncertain) return;
    saveAttemptRef.current = null;
    const nextUser = removedUser ? payload?.users[0] ?? null : null;
    const nextDraft = removedUser ? (nextUser ? toEditableUser(nextUser) : null) : savedDraft;
    if (removedUser) {
      setSelectedId(nextUser?.id ?? null);
      setRemovedUser(null);
      savedDraftRef.current = nextDraft;
    }
    draftRef.current = nextDraft;
    setDraft(nextDraft);
    setFieldErrors({});
    setSaveError(null);
    setSaveSuccess(null);
    setSaveConflict(null);
    setAnnouncement("Unsaved changes discarded.");
  }, [payload, removedUser, savedDraft, saveUncertain]);

  const handleSave = useCallback(async (): Promise<boolean> => {
    const pending = saveAttemptRef.current;
    const submitted = pending?.input ?? draftRef.current;
    const submissionBaseline = pending?.saved ?? savedDraft;
    if (!submitted || !submissionBaseline || savingRef.current || saveConflict || removedUser) return false;
    const errors = validateEditor(submitted, submissionBaseline);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      setSaveError(null);
      setSaveSuccess(null);
      if (guardOpen) {
        pendingActionRef.current = null;
        setGuardOpen(false);
      }
      setFocusTarget(firstInvalidId(errors, EDITOR_FIELDS));
      return false;
    }
    savingRef.current = true;
    const attempt = pending ?? { input: submitted, saved: submissionBaseline, requestId: crypto.randomUUID() };
    saveAttemptRef.current = attempt;
    setSaving(true);
    setFieldErrors({});
    setSaveError(null);
    setSaveSuccess(null);
    async function acceptConfirmed(user: AgencySetupUser): Promise<boolean> {
      saveAttemptRef.current = null;
      setSaveUncertain(false);
      setPayload((current) => {
        if (!current) return current;
        const users = current.users
          .map((candidate) => (candidate.id === user.id ? user : candidate))
          .sort(
            (left, right) =>
              left.displayName.localeCompare(right.displayName) || left.id.localeCompare(right.id),
          );
        return { ...current, summary: deriveOverview(users), users };
      });
      const currentDraft = draftRef.current?.id === submitted!.id ? draftRef.current : submitted!;
      const merged = mergeConfirmedDraft(submitted!, currentDraft, user);
      savedDraftRef.current = toEditableUser(user);
      draftRef.current = merged;
      setDraft(merged);
      const clean = equalDraft(merged, toEditableUser(user));
      setSaveSuccess(clean
        ? `${user.displayName} was saved. Setup status is ${SETUP_STATE_LABELS[user.state].toLowerCase()}.`
        : `${user.displayName} was saved. Edits made during Save still need saving.`);
      setAnnouncement(`${user.displayName} was saved.`);
      if (sessionState.kind === "authenticated" && sessionState.context.user.id === user.id) {
        try {
          await refreshSession({ background: true });
        } catch {
          setSaveSuccess(`${user.displayName} was saved. Refresh this page to see updated personal access.`);
        }
      }
      return clean;
    }
    try {
      const result = await attemptSave(submitted, (input) => saveAgencyUser(input, submissionBaseline, attempt.requestId));
      if (result.kind === "saved") return await acceptConfirmed(result.user);
      const { error } = result;
      const apiError =
        error instanceof AgencySetupApiError
          ? error
          : new AgencySetupApiError("The save could not be confirmed. Check the latest saved state before retrying.", 503);
      const mustReconcile = apiError.status === 404 || apiError.reason === "SETUP_CHANGED_RELOAD_REQUIRED" ||
        apiError.reason === "SAVE_RETRY_CONFLICT" || apiError.reason === "SAVE_ALREADY_REMOVED" ||
        apiError.status >= 500;
      if (mustReconcile) {
        try {
          const latest = await loadAgencySetup();
          const confirmed = latest.users.find((user) => user.id === submitted.id);
          if (!confirmed) {
            setRemovedUser(selectedUserRef.current);
            setPayload(latest);
            setSelectedId(submitted.id);
            setSaveError("This user was removed from Agency Setup. Your unsaved entries remain here; Discard returns to the latest People list.");
            saveAttemptRef.current = null;
            setSaveUncertain(false);
            if (guardOpen) {
              pendingActionRef.current = null;
              setGuardOpen(false);
            }
            return false;
          }
          setPayload(latest);
          const canonical = toEditableUser(confirmed);
          if (confirmed.setupVersion > submitted.setupVersion) {
            if (apiError.status >= 500 && equalDraft({ ...submitted, setupVersion: confirmed.setupVersion }, canonical)) {
              setSaveUncertain(true);
              setSaveError("The latest saved values match this request, but Save was not confirmed. Retry the same request for confirmation.");
              return false;
            }
            saveAttemptRef.current = null;
            setSaveUncertain(false);
            savedDraftRef.current = canonical;
            setSaveConflict({ user: confirmed, baseline: submissionBaseline });
            setSaveError("This user changed elsewhere. Review the latest saved values before applying your edits.");
            if (guardOpen) {
              pendingActionRef.current = null;
              setGuardOpen(false);
            }
            return false;
          }
          if (apiError.reason === "SAVE_RETRY_CONFLICT" || apiError.reason === "SAVE_ALREADY_REMOVED") {
            saveAttemptRef.current = null;
            setSaveUncertain(false);
            setSaveError("The previous Save request cannot be retried. Your entries remain here; review the latest saved values before saving again.");
            return false;
          }
          setSaveUncertain(true);
          setSaveError("The save was not confirmed. Your entries remain here; retry the same request to confirm it. Any newer edits will remain unsaved.");
          return false;
        } catch {
          if (apiError.status === 404) {
            saveAttemptRef.current = null;
            setSaveUncertain(false);
            setSaveError("This user was removed, but the latest People list is unavailable. Your entries remain here; refresh when the connection returns.");
            return false;
          }
          setSaveUncertain(true);
          setSaveError("The save could not be confirmed because Agency Setup is unavailable. Your entries remain here; retry when the connection returns.");
          return false;
        }
      }
      saveAttemptRef.current = null;
      setSaveUncertain(false);
      setFieldErrors(apiError.fieldErrors ?? {});
      setSaveError(`Save failed. Your entries remain here. ${apiError.message}`);
      if (apiError.fieldErrors && Object.keys(apiError.fieldErrors).length) {
        if (guardOpen) {
          pendingActionRef.current = null;
          setGuardOpen(false);
        }
        setFocusTarget(firstInvalidId(apiError.fieldErrors, EDITOR_FIELDS));
      }
      return false;
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }, [guardOpen, savedDraft, saveConflict, removedUser, sessionState, refreshSession]);

  useEffect(() => {
    if (!dirty || addOpen || guardOpen || deleteOpen || saveConflict) return;
    function saveFromKeyboard(event: KeyboardEvent) {
      if (!isSaveShortcut(event)) return;
      event.preventDefault();
      void handleSave();
    }
    window.addEventListener("keydown", saveFromKeyboard);
    return () => window.removeEventListener("keydown", saveFromKeyboard);
  }, [addOpen, deleteOpen, dirty, guardOpen, handleSave, saveConflict]);

  const handleCreate = useCallback(
    async (event?: FormEvent<HTMLFormElement>) => {
      event?.preventDefault();
      if (adding) return;
      const errors = validateNewUser(newUser);
      if (Object.keys(errors).length) {
        setAddErrors(errors);
        setFocusTarget(firstInvalidId(errors, ADD_FIELDS));
        return;
      }
      setAdding(true);
      setAddErrors({});
      setAddError(null);
      const attempt = createAttemptRef.current ?? {
        input: { ...newUser },
        requestId: crypto.randomUUID(),
      };
      createAttemptRef.current = attempt;
      try {
        const user = await createAgencyUser({ ...attempt.input, requestId: attempt.requestId });
        setPayload((current) => {
          if (!current) return current;
          const users = [...current.users.filter((candidate) => candidate.id !== user.id), user].sort(
            (left, right) =>
              left.displayName.localeCompare(right.displayName) || left.id.localeCompare(right.id),
          );
          return { ...current, summary: deriveOverview(users), users };
        });
        setSelectedId(user.id);
        const nextDraft = toEditableUser(user);
        setRemovedUser(null);
        draftRef.current = nextDraft;
        savedDraftRef.current = nextDraft;
        setDraft(nextDraft);
        createAttemptRef.current = null;
        setNewUser({ ...EMPTY_NEW_USER });
        setAddOpen(false);
        setAddUncertain(false);
        setAddConfirmDiscard(false);
        setSearch("");
        setRoleFilter("");
        setSummaryFilter(null);
        setSaveSuccess(`${user.displayName} was created. Setup status is ${SETUP_STATE_LABELS[user.state].toLowerCase()}.`);
        setAnnouncement(`${user.displayName} was created.`);
        if (window.matchMedia("(max-width: 860px)").matches) {
          window.requestAnimationFrame(() => {
            editorTitleRef.current?.scrollIntoView({ block: "start" });
            editorTitleRef.current?.focus();
          });
        }
        const pending = pendingActionRef.current;
        pendingActionRef.current = null;
        setAddPendingNavigation(false);
        pending?.action();
      } catch (error) {
        const apiError =
          error instanceof AgencySetupApiError
            ? error
            : new AgencySetupApiError("The create request could not be confirmed.", 503);
        setAddErrors(apiError.fieldErrors ?? {});
        if (apiError.status >= 500) {
          setAddUncertain(true);
          setAddError("Creation could not be confirmed. Your entries are still here. Retry to check the same request; it will not create a second user.");
        } else {
          createAttemptRef.current = null;
          setAddUncertain(false);
          setAddError(apiError.message);
        }
        if (apiError.fieldErrors) setFocusTarget(firstInvalidId(apiError.fieldErrors, ADD_FIELDS));
      } finally {
        setAdding(false);
      }
    },
    [adding, newUser],
  );

  function updateNewUser(patch: Partial<NewUserInput>, fields: string[]) {
    if (addUncertain || adding) return;
    setNewUser((current) => ({ ...current, ...patch }));
    createAttemptRef.current = null;
    setAddErrors((current) => {
      const next = { ...current };
      fields.forEach((field) => delete next[field]);
      return next;
    });
    setAddError(null);
  }

  function discardNewUser() {
    if (adding || addUncertain) return;
    const pendingAction = pendingActionRef.current;
    pendingActionRef.current = null;
    setAddPendingNavigation(false);
    createAttemptRef.current = null;
    setNewUser({ ...EMPTY_NEW_USER });
    setAddErrors({});
    setAddError(null);
    setAddUncertain(false);
    setAddConfirmDiscard(false);
    setAddOpen(false);
    setAnnouncement("New user form discarded.");
    pendingAction?.action();
  }

  function resolveSaveConflict(keepLocal: boolean) {
    if (!saveConflict) return;
    const confirmed = toEditableUser(saveConflict.user);
    const current = draftRef.current ?? saveConflict.baseline;
    const next = keepLocal
      ? mergeConfirmedDraft(saveConflict.baseline, current, saveConflict.user)
      : confirmed;
    draftRef.current = next;
    savedDraftRef.current = confirmed;
    setDraft(next);
    setSaveConflict(null);
    setSaveError(null);
    setFieldErrors({});
    setAnnouncement(keepLocal
      ? "Your edits were applied to the latest saved version. Review and save them."
      : "The latest saved version is now shown.");
  }

  const visibleUsers = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return (payload?.users ?? []).filter((user) => {
      if (!matchesSummary(user, summaryFilter)) return false;
      if (roleFilter && user.role !== roleFilter) return false;
      if (!query) return true;
      return [user.displayName, user.approvedGoogleEmail, user.role]
        .join(" ")
        .toLocaleLowerCase()
        .includes(query);
    });
  }, [payload, roleFilter, search, summaryFilter]);
  const displayedUsers = retainSelectedUser(visibleUsers, selectedUser);
  const selectedOutsideFilter = displayedUsers.length > visibleUsers.length;

  function runPendingAction() {
    const pending = pendingActionRef.current;
    pendingActionRef.current = null;
    setGuardOpen(false);
    pending?.action();
  }

  async function saveAndContinue() {
    if (await handleSave()) runPendingAction();
  }

  function discardAndContinue() {
    if (saveUncertain) return;
    saveAttemptRef.current = null;
    const nextUser = removedUser ? payload?.users[0] ?? null : null;
    const nextDraft = removedUser ? (nextUser ? toEditableUser(nextUser) : null) : savedDraft;
    if (removedUser) {
      setSelectedId(nextUser?.id ?? null);
      setRemovedUser(null);
      savedDraftRef.current = nextDraft;
    }
    draftRef.current = nextDraft;
    setDraft(nextDraft);
    setFieldErrors({});
    setSaveError(null);
    setSaveSuccess(null);
    setSaveConflict(null);
    runPendingAction();
  }

  function openAddUser() {
    requestAction(() => {
      if (!addDirty) {
        setNewUser({ ...EMPTY_NEW_USER });
        setAddErrors({});
        setAddError(null);
        setAddUncertain(false);
      }
      setSaveSuccess(null);
      setAddOpen(true);
    });
  }

  async function beginDelete(userId: string) {
    const requestId = deletePreviewGateRef.current.begin();
    if (deleteAttemptRef.current) {
      setDeleteOpen(true);
      return;
    }
    setDeleteOpen(true);
    setDeleteLoading(true);
    setDeletePreview(null);
    setDeleteConfirmation("");
    setDeleteError(null);
    try {
      const preview = await loadDeletionPreview(userId);
      if (deletePreviewGateRef.current.accepts(requestId)) setDeletePreview(preview);
    } catch (error) {
      if (deletePreviewGateRef.current.accepts(requestId)) {
        setDeleteError(error instanceof AgencySetupApiError ? error.message : "The deletion preview is unavailable. Try again.");
      }
    } finally {
      if (deletePreviewGateRef.current.accepts(requestId)) setDeleteLoading(false);
    }
  }

  async function confirmDelete() {
    const pending = deleteAttemptRef.current;
    const preview = deletePreview;
    if (!pending && (!preview?.eligible || !preview.previewRef || deleteConfirmation !== "DELETE")) return;
    const input: AgencySetupDeleteInput = pending ?? {
      userId: preview!.userId,
      setupVersion: preview!.setupVersion,
      previewRef: preview!.previewRef!,
      confirmUserId: preview!.userId,
      confirmation: "DELETE",
    };
    deleteAttemptRef.current = input;
    deletingRef.current = true;
    setDeleting(true);
    setDeleteError(null);
    try {
      const result = await deleteAgencyUser(input);
      if (result.deletedUserId !== input.userId) {
        throw new AgencySetupApiError("The deletion response did not match this user. Retry confirmation.", 503);
      }
      deleteAttemptRef.current = null;
      setDeleteUncertain(false);
      deletePreviewGateRef.current.invalidate();
      setDeleteOpen(false);
      setDeletePreview(null);
      setDeleteConfirmation("");
      const { nextUser, retainDraft } = reconcileDeletedSelection(
        payload?.users ?? [], input.userId, selectedId, draftRef.current,
      );
      setPayload((current) => {
        if (!current) return current;
        const users = current.users.filter((user) => user.id !== input.userId);
        return { ...current, users, summary: deriveOverview(users) };
      });
      setSelectedId(nextUser?.id ?? null);
      if (!retainDraft) {
        const nextDraft = nextUser ? toEditableUser(nextUser) : null;
        draftRef.current = nextDraft;
        savedDraftRef.current = nextDraft;
        setDraft(nextDraft);
        setFieldErrors({});
        setSaveError(null);
      }
      setDeleteSuccess(`${preview?.displayName ?? "User"} was deleted.`);
      setAnnouncement(`${preview?.displayName ?? "User"} was deleted.`);
      window.requestAnimationFrame(() => {
        (editorTitleRef.current ?? document.getElementById("people-list-title"))?.focus();
      });
    } catch (error) {
      const apiError = error instanceof AgencySetupApiError ? error :
        new AgencySetupApiError("Deletion could not be confirmed. Retry the same request.", 503);
      if (apiError.status >= 500) {
        setDeleteUncertain(true);
        setDeleteError(`${apiError.message} This exact request can be retried safely; no new preview is needed.`);
      } else {
        deleteAttemptRef.current = null;
        setDeleteUncertain(false);
        setDeleteConfirmation("");
        setDeleteError([apiError.message, ...(apiError.blockingReasons ?? []).map(deletionBlockerLabel)].join(" "));
        if (["DELETE_PREVIEW_STALE", "DELETE_PREVIEW_INVALID", "DELETE_BLOCKED"].includes(apiError.reason ?? "")) {
          const requestId = deletePreviewGateRef.current.begin();
          try {
            const nextPreview = await loadDeletionPreview(input.userId);
            if (deletePreviewGateRef.current.accepts(requestId)) setDeletePreview(nextPreview);
          } catch {
            if (deletePreviewGateRef.current.accepts(requestId)) setDeletePreview(null);
          }
        }
      }
    } finally {
      deletingRef.current = false;
      setDeleting(false);
    }
  }

  function navigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    requestAction(() => runConfirmedNativeNavigation(() => {
      if (window.history.state?.__zpeAgencySetupGuard) window.location.replace(href);
      else window.location.assign(href);
    }), true);
  }

  const selectedTemplate = draft && payload ? roleTemplateFor(draft.role, payload.roles) : null;
  const linkedEmail = selectedUser?.provider.linked === true;
  const changeCount = draft && savedDraft ? changedFieldCount(draft, savedDraft) : 0;

  return (
    <main className={`${styles.root} ${editorNeedsGuard ? styles.rootDirty : ""}`}>
      <header className={styles.topbar}>
        <Link className={styles.brand} href="/" onClick={(event) => navigate(event, "/")}>
          <span className={styles.brandMark} aria-hidden="true">Z</span>
          <span>
            <strong>Zimmerman Performance Engine</strong>
            <small>Agency Setup</small>
          </span>
        </Link>
        <nav className={styles.nav} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              aria-current={item.href === "/agency-setup" ? "page" : undefined}
              className={styles.navLink}
              href={item.href}
              key={item.href}
              onClick={(event) => navigate(event, item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.auth}>
          <AuthControls
            onSignOutRequest={(performSignOut) => requestAction(() => void runConfirmedSignOut(performSignOut), true)}
          />
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="agency-setup-title">
        <div>
          <p className={styles.eyebrow}>Agency settings</p>
          <h1 id="agency-setup-title">Agency Setup</h1>
          <p className={styles.heroSummary}>
            Create each person once, set their access, and let ZPE connect the approved Google account automatically.
          </p>
        </div>
        <button className={styles.primaryButton} onClick={openAddUser} type="button">
          <span aria-hidden="true">＋</span> {addUncertain ? "Review create request" : "Add User"}
        </button>
      </section>

      <p className={styles.srOnly} aria-live="polite">{announcement}</p>

      {loading ? (
        <section className={styles.messagePanel} aria-busy="true" aria-live="polite">
          <span className={styles.spinner} aria-hidden="true" />
          <h2>Loading Agency Setup</h2>
          <p>Getting the latest saved users and setup states.</p>
        </section>
      ) : loadError ? (
        <section className={styles.messagePanel} role="alert">
          <p className={styles.eyebrow}>Agency Setup</p>
          <h2>{loadError.status === 401 || loadError.status === 403 ? "Admin access required" : "Setup unavailable"}</h2>
          <p>{loadError.message}</p>
          {loadError.status === 401 || loadError.status === 403 ? (
            <AuthControls />
          ) : (
            <button className={styles.primaryButton} onClick={() => void fetchSetup()} type="button">
              Try again
            </button>
          )}
        </section>
      ) : payload ? (
        <>
          <section className={styles.overview} aria-labelledby="setup-overview-title">
            <h2 id="setup-overview-title">People overview</h2>
            <div className={styles.compactSummary} aria-label="Saved setup counts">
              <span><strong>{payload.users.length}</strong> total</span>
              <span><strong>{payload.summary.activeUsers}</strong> active</span>
              <span><strong>{payload.summary.awaitingFirstSignIn}</strong> awaiting sign-in</span>
              <span><strong>{payload.summary.setupIssues}</strong> setup issues</span>
            </div>
          </section>

          <div className={styles.workspace}>
            <aside className={styles.peoplePanel} aria-labelledby="people-list-title">
              <div className={styles.peopleHeading}>
                <div>
                  <p className={styles.eyebrow}>People</p>
                  <h2 id="people-list-title" tabIndex={-1}>Users</h2>
                </div>
                <span>{visibleUsers.length} matching</span>
              </div>
              <label className={styles.searchField}>
                <span className={styles.srOnly}>Search users</span>
                <span aria-hidden="true">⌕</span>
                <input
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search name, email, or role"
                  type="search"
                  value={search}
                />
              </label>
              <div className={styles.peopleFilters}>
                <label className={styles.filterField}>
                  <span>Status</span>
                  <select onChange={(event) => setSummaryFilter(event.target.value as SummaryFilter || null)} value={summaryFilter ?? ""}>
                    <option value="">All statuses</option>
                    {SUMMARY_CARDS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                  </select>
                </label>
                <label className={styles.filterField}>
                  <span>Role</span>
                  <select onChange={(event) => setRoleFilter(event.target.value as AgencyRole | "")} value={roleFilter}>
                    <option value="">All roles</option>
                    {AGENCY_ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
                  </select>
                </label>
              </div>
              {selectedOutsideFilter ? (
                <p className={styles.filterHint} role="status">
                  Selected user stays visible outside these filters. <button onClick={() => { setSearch(""); setRoleFilter(""); setSummaryFilter(null); }} type="button">Clear filters</button>
                </p>
              ) : null}
              <div className={styles.userList} aria-label="Agency users">
                {displayedUsers.length ? displayedUsers.map((user) => {
                  const isSelected = user.id === selectedId;
                  const display = isSelected && draft ? draft : toEditableUser(user);
                  return (
                    <button
                      aria-current={isSelected ? "true" : undefined}
                      className={`${styles.userRow} ${isSelected ? styles.userRowSelected : ""}`}
                      key={user.id}
                      onClick={() => selectUser(user)}
                      type="button"
                    >
                      <span className={styles.avatar} aria-hidden="true">{initials(display.displayName)}</span>
                      <span className={styles.userRowBody}>
                        <span className={styles.userRowTop}>
                          <strong>{display.displayName || "Unnamed user"}</strong>
                          {removedUser?.id === user.id ? <span className={styles.unsavedBadge}>Removed</span> : isSelected && dirty ? <span className={styles.unsavedBadge}>Unsaved</span> : <StateBadge state={user.state} />}
                        </span>
                        <small>{display.approvedGoogleEmail || "Google email needed"}</small>
                        <span className={styles.userMeta}>
                          <span>{display.role}</span>
                          <span>{providerLabel(user)}</span>
                        </span>
                      </span>
                    </button>
                  );
                }) : (
                  <div className={styles.emptyList}>
                    <strong>No users match</strong>
                    <p>Clear a filter or search for another name, email, or role.</p>
                  </div>
                )}
              </div>
            </aside>

            {selectedUser && draft && selectedTemplate ? (
              <article className={styles.editor} aria-labelledby="selected-user-title">
                <header className={styles.editorHeader}>
                  <div>
                    <p className={styles.eyebrow}>User setup</p>
                    <div className={styles.titleLine}>
                      <h2 id="selected-user-title" ref={editorTitleRef} tabIndex={-1}>{draft.displayName || "Unnamed user"}</h2>
                      {dirty ? <span className={styles.unsavedBadge}>Unsaved</span> : null}
                    </div>
                    <div className={styles.savedStateLine}>
                      <StateBadge state={selectedUser.state} />
                      <span>{selectedUser.approvedGoogleEmail || "Google email needed"}</span>
                    </div>
                  </div>
                  {!removedUser ? <button className={styles.dangerButton} onClick={() => {
                    if (deleteAttemptRef.current) void beginDelete(selectedUser.id);
                    else requestAction(() => void beginDelete(selectedUser.id));
                  }}
                    ref={deleteOpenerRef} type="button">
                    {deleteUncertain ? "Review pending delete" : "Delete user"}
                  </button> : null}
                </header>

                <dl className={styles.snapshot} aria-label="Saved user setup">
                  <div><dt>Saved role</dt><dd>{roleTemplateFor(selectedUser.role, payload.roles).label}</dd></div>
                  <div><dt>Saved access</dt><dd>{ACCESS_SETTING_LABELS[selectedUser.accessSetting]}</dd></div>
                  <div><dt>Google account</dt><dd>{providerLabel(selectedUser)}</dd></div>
                  <div><dt>Rep Profile</dt><dd>{repProfileLabel(selectedUser)}</dd></div>
                </dl>

                {removedUser ? (
                  <div className={styles.removedNotice} role="alert">
                    <strong>This user was removed from the latest People list.</strong>
                    <p>Your entries remain in the form for review. Copy anything you need before leaving this editor.</p>
                    <button className={styles.secondaryButton} onClick={discardEditor} type="button">Discard entries and show latest People list</button>
                  </div>
                ) : null}

                <div className={styles.formIntro}>
                  <strong>Complete this user&apos;s setup</strong>
                  <p>Fields marked <span className={styles.requiredMark}>Required</span> must be filled before saving. Rep fields are required for Reps and for Admins who turn on Rep participation.</p>
                </div>
                <ValidationSummary className={styles.validationSummary} errors={fieldErrors} fields={EDITOR_FIELDS} title="Check the fields below" />
                {saveError ? <div className={styles.saveError} role="alert">{saveError}</div> : null}
                {saveConflict ? (
                  <div className={styles.conflictPanel} role="group" aria-labelledby="setup-conflict-title">
                    <h3 id="setup-conflict-title">Saved setup changed</h3>
                    <p>Latest saved values are below. Your entries remain in the form. Choose which version to review before saving again.</p>
                    <dl>
                      <div><dt>Name</dt><dd>{saveConflict.user.displayName}</dd></div>
                      <div><dt>Google email</dt><dd>{saveConflict.user.approvedGoogleEmail}</dd></div>
                      <div><dt>Role</dt><dd>{saveConflict.user.role}</dd></div>
                      <div><dt>Access</dt><dd>{ACCESS_SETTING_LABELS[saveConflict.user.accessSetting]}</dd></div>
                      <div><dt>Rep participation</dt><dd>{hasRepParticipation(saveConflict.user) ? "Enabled" : "Not enabled"}</dd></div>
                      {hasRepParticipation(saveConflict.user) ? (
                        <>
                          <div><dt>Rep display name</dt><dd>{saveConflict.user.repProfile?.displayName || "Missing"}</dd></div>
                          <div><dt>Hire date</dt><dd>{saveConflict.user.repProfile?.hireDate || "Missing"}</dd></div>
                        </>
                      ) : null}
                    </dl>
                    <div className={styles.dialogActions}>
                      <button className={styles.secondaryButton} onClick={() => resolveSaveConflict(false)} type="button">Use latest saved values</button>
                      <button className={styles.primaryButton} onClick={() => resolveSaveConflict(true)} type="button">Keep my edits to review</button>
                    </div>
                  </div>
                ) : null}

                <section className={styles.editorSection} aria-labelledby="user-details-title">
                  <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>User details</p>
                    <h3 id="user-details-title">User Details</h3>
                    <p>Who is this person?</p>
                  </div>
                  <div className={styles.formGrid}>
                    <label className={styles.field}>
                      <span>Name <span className={styles.requiredMark}>Required</span></span>
                      <input
                        id={EDITOR_FIELDS.displayName.id}
                        aria-describedby={fieldErrors.displayName ? "name-error" : undefined}
                        aria-invalid={Boolean(fieldErrors.displayName)}
                        aria-required="true"
                        onChange={(event) => updateDraft({ displayName: event.target.value }, ["displayName"])}
                        value={draft.displayName}
                      />
                      <FieldError id="name-error" message={fieldErrors.displayName} />
                    </label>
                    <label className={styles.field}>
                      <span>Approved Google email <span className={styles.requiredMark}>Required</span></span>
                      <input
                        id={EDITOR_FIELDS.approvedGoogleEmail.id}
                        aria-describedby={`google-email-help${fieldErrors.approvedGoogleEmail ? " google-email-error" : ""}`}
                        aria-invalid={Boolean(fieldErrors.approvedGoogleEmail)}
                        aria-required="true"
                        inputMode="email"
                        onChange={(event) => updateDraft({ approvedGoogleEmail: event.target.value }, ["approvedGoogleEmail"])}
                        readOnly={linkedEmail}
                        type="email"
                        value={draft.approvedGoogleEmail}
                      />
                      <small id="google-email-help">
                        {linkedEmail ? "Linked Google emails cannot be replaced." : "This is the Google account the user must sign in with."}
                      </small>
                      <FieldError id="google-email-error" message={fieldErrors.approvedGoogleEmail} />
                    </label>
                    <label className={styles.field}>
                      <span>Access setting <span className={styles.requiredMark}>Required</span></span>
                      <select
                        id={EDITOR_FIELDS.accessSetting.id}
                        aria-describedby={fieldErrors.accessSetting ? "access-setting-error" : undefined}
                        aria-invalid={Boolean(fieldErrors.accessSetting)}
                        aria-required="true"
                        onChange={(event) => updateDraft(
                          { accessSetting: event.target.value as EditableUser["accessSetting"] },
                          ["accessSetting"],
                        )}
                        value={draft.accessSetting}
                      >
                        <option value="READY_FOR_FIRST_SIGN_IN">Ready for first sign-in</option>
                        <option value="INACTIVE">Inactive</option>
                      </select>
                      <small>Choose whether this user should be able to sign in.</small>
                      <FieldError id="access-setting-error" message={fieldErrors.accessSetting} />
                    </label>
                  </div>
                </section>

                <section className={styles.editorSection} aria-labelledby="access-title">
                  <div className={styles.sectionHeadingRow}>
                    <div className={styles.sectionHeading}>
                      <p className={styles.eyebrow}>Access</p>
                      <h3 id="access-title">Access</h3>
                      <p>What can they do?</p>
                    </div>
                    <span className={styles.lockedBadge}>Choose one role · Required</span>
                  </div>
                  <fieldset className={styles.roleGrid} aria-describedby={fieldErrors.role ? "role-error" : undefined} aria-invalid={Boolean(fieldErrors.role)}>
                    <legend className={styles.srOnly}>Choose one locked role. Required.</legend>
                    {AGENCY_ROLES.map((role) => {
                      const template = roleTemplateFor(role, payload.roles);
                      const selected = draft.role === role;
                      return (
                        <label className={`${styles.roleCard} ${selected ? styles.roleCardSelected : ""}`} key={role}>
                          <input
                            id={`setup-role-${role}`}
                            aria-describedby={fieldErrors.role ? "role-error" : undefined}
                            checked={selected}
                            name="agency-role"
                            onChange={() => updateDraft({ role, repParticipation: role === "ADMIN" && draft.role === "ADMIN" && draft.repParticipation }, ["role", "repParticipation", "repProfile.displayName", "repProfile.hireDate"])}
                            type="radio"
                            value={role}
                          />
                          <span className={styles.roleCardTitle}>
                            <strong>{template.label}</strong>
                            {selected ? <small>Selected</small> : null}
                          </span>
                          <span className={styles.roleScope}>{roleScope(role)}</span>
                        </label>
                      );
                    })}
                  </fieldset>
                  <FieldError id="role-error" message={fieldErrors.role} />
                  <p className={styles.roleDescription} role="status">{selectedTemplate.description}</p>
                  {draft.role === "ADMIN" ? (
                    <div className={styles.participationPanel}>
                      <label className={styles.participationOption}>
                        <input id={EDITOR_FIELDS.repParticipation.id} type="checkbox" checked={draft.repParticipation}
                          aria-invalid={Boolean(fieldErrors.repParticipation)}
                          aria-describedby={`rep-participation-help${fieldErrors.repParticipation ? " rep-participation-error" : ""}`}
                          onChange={(event) => updateDraft({ repParticipation: event.target.checked }, ["repParticipation", "repProfile.displayName", "repProfile.hireDate"])} />
                        <strong>Also participates as a Rep</strong>
                      </label>
                      <p id="rep-participation-help">This keeps the Admin role. When turned on, Rep display name and hire date below are required before Save. Personal Activity, Home, Goals and Stats become available after eligible setup is saved.</p>
                      <FieldError id="rep-participation-error" message={fieldErrors.repParticipation} />
                      <p>Saved Rep participation: {selectedUser.repParticipation ? "Enabled" : "Not enabled"}{dirty ? " · Changes are not saved yet" : ""}</p>
                    </div>
                  ) : null}
                  <details className={styles.permissionsPanel}>
                    <summary>{selectedTemplate.label} permissions</summary>
                    {draft.role === "ADMIN" ? <p>Personal Rep permissions apply only after explicit participation and eligible Rep setup.</p> : null}
                    {selectedTemplate.permissions.length ? (
                      <ul>{selectedTemplate.permissions.map((permission) => <li key={permission}>{permissionLabel(permission)}</li>)}</ul>
                    ) : <p>No operating surface is enabled for this role in this release.</p>}
                  </details>
                </section>

                {hasRepParticipation(draft) ? (
                  <section className={styles.editorSection} aria-labelledby="rep-profile-title">
                    <div className={styles.sectionHeading}>
                      <p className={styles.eyebrow}>Rep profile</p>
                      <h3 id="rep-profile-title">Rep Profile</h3>
                      <p>Required while this person participates as a Rep.{draft.role === "ADMIN" ? " Their access role remains Admin." : ""}</p>
                      {selectedUser.repSetupIssue ? <p role="status">{selectedUser.repSetupIssue}</p> : null}
                    </div>
                    <div className={styles.formGridTwo}>
                      <label className={styles.field}>
                        <span>Rep display name <span className={styles.requiredMark}>Required</span></span>
                        <input
                          id={EDITOR_FIELDS["repProfile.displayName"].id}
                          aria-describedby={fieldErrors["repProfile.displayName"] ? "rep-name-error" : undefined}
                          aria-invalid={Boolean(fieldErrors["repProfile.displayName"])}
                          aria-required="true"
                          onChange={(event) => updateDraft({ repDisplayName: event.target.value }, ["repProfile.displayName"])}
                          value={draft.repDisplayName}
                        />
                        <FieldError id="rep-name-error" message={fieldErrors["repProfile.displayName"]} />
                      </label>
                      <label className={styles.field}>
                        <span>Hire date <span className={styles.requiredMark}>Required</span></span>
                        <input
                          id={EDITOR_FIELDS["repProfile.hireDate"].id}
                          aria-describedby={fieldErrors["repProfile.hireDate"] ? "hire-date-error" : undefined}
                          aria-invalid={Boolean(fieldErrors["repProfile.hireDate"])}
                          aria-required="true"
                          onChange={(event) => updateDraft({ hireDate: event.target.value }, ["repProfile.hireDate"])}
                          type="date"
                          value={draft.hireDate}
                        />
                        <FieldError id="hire-date-error" message={fieldErrors["repProfile.hireDate"]} />
                      </label>
                    </div>
                    <p className={styles.fieldNote}>Team and goal settings are separate from this setup. Personal production access follows eligible Rep participation.</p>
                  </section>
                ) : null}

                <section className={styles.editorSection} aria-labelledby="google-connection-title">
                  <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>Google connection</p>
                    <h3 id="google-connection-title">Google Connection</h3>
                    <p>ZPE connects the exact approved Google account automatically on first sign-in.</p>
                  </div>
                  <div className={styles.connectionGrid}>
                    <div className={styles.connectionSummary}>
                      <span>Approved Google email</span>
                      <strong>{selectedUser.approvedGoogleEmail}</strong>
                      <span>Connection</span>
                      <strong>{providerLabel(selectedUser)}</strong>
                      {selectedUser.provider.verifiedEmail ? (
                        <><span>Verified Google email</span><strong>{selectedUser.provider.verifiedEmail}</strong></>
                      ) : null}
                    </div>
                    <details className={styles.connectionDetails}>
                    <summary>View connection steps</summary>
                    <ol className={styles.progressList}>
                      <li className={styles.progressComplete}><span>1</span><div><strong>Approved Google email</strong><small>Saved for this user</small></div></li>
                      <li className={selectedUser.provider.linked ? styles.progressComplete : styles.progressCurrent}><span>2</span><div><strong>{selectedUser.provider.linked ? "First Google sign-in received" : selectedUser.provider.status === "NOT_LINKED" ? "Awaiting first Google sign-in" : "Google sign-in needs attention"}</strong><small>{selectedUser.provider.linked ? "Identity received" : selectedUser.provider.status === "NOT_LINKED" ? "Automatic after matching sign-in" : providerLabel(selectedUser)}</small></div></li>
                      <li className={selectedUser.provider.linked ? styles.progressComplete : styles.progressPending}><span>3</span><div><strong>Google account verified</strong><small>{selectedUser.provider.linked ? "Exact email matched" : "Waiting for an exact match"}</small></div></li>
                      <li className={selectedUser.state === "ACTIVE" ? styles.progressComplete : styles.progressPending}><span>4</span><div><strong>Access active</strong><small>{selectedUser.state === "ACTIVE" ? "Ready to use ZPE" : "Activates only when setup is eligible"}</small></div></li>
                    </ol>
                    </details>
                  </div>
                </section>

                <section className={styles.editorSection} aria-labelledby="setup-status-title">
                  <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>Setup status</p>
                    <h3 id="setup-status-title">Setup Status</h3>
                    <p>The saved state and next real action for this user.</p>
                  </div>
                  <div className={`${styles.setupStatus} ${stateTone(selectedUser.state)}`}>
                    <div>
                      <StateBadge state={selectedUser.state} />
                      <h4>{nextSetupAction(selectedUser)}</h4>
                      <p>Access setting: {ACCESS_SETTING_LABELS[selectedUser.accessSetting]}</p>
                    </div>
                    {selectedUser.validationIssues.length ? (
                      <ul>
                        {selectedUser.validationIssues.map((issue) => <li key={issue}>{issue}</li>)}
                      </ul>
                    ) : (
                      <p>{selectedUser.repSetupIssue ?? "No saved setup issues."}</p>
                    )}
                  </div>
                </section>
              </article>
            ) : (
              <section className={styles.emptyEditor}>
                <p className={styles.eyebrow}>User setup</p>
                <h2>No user selected</h2>
                <p>Add a user to create the first prepared setup for this agency.</p>
                <button className={styles.primaryButton} onClick={openAddUser} type="button">{addUncertain ? "Review create request" : "Add User"}</button>
              </section>
            )}
          </div>
        </>
      ) : null}

      {editorNeedsGuard && draft && savedDraft ? (
        <aside className={styles.saveBar} aria-label={saveUncertain ? "Save confirmation" : "Unsaved changes"}>
          <div>
            <span>{saveUncertain ? "Confirmation needed" : `${changeCount} ${changeCount === 1 ? "change" : "changes"}`}</span>
            <strong>{saveUncertain ? "Save result needs confirmation" : `${draft.displayName || "This user"} has unsaved changes`}</strong>
            <small role={saveError ? "alert" : "status"}>{removedUser ? "This user was removed. Copy entries if needed, then Discard to return to the latest People list." : saving ? "Saving this user's setup…" : saveConflict ? "Review the latest saved version before saving again." : saveUncertain ? "Retry the previous Save to confirm it. New edits will remain unsaved." : saveError ? "Your entries are still here; correct any errors or retry." : hasFieldErrors ? "Correct the highlighted fields to save." : saveSuccess ? saveSuccess : "One save updates access and Rep setup together."}</small>
          </div>
          <div className={styles.saveBarActions}>
            <button className={styles.primaryButton} disabled={saving || hasFieldErrors || Boolean(saveConflict) || Boolean(removedUser)} onClick={() => void handleSave()} type="button">
              {saving ? "Saving…" : saveUncertain ? "Retry confirmation" : "Save changes"}
            </button>
            <button className={styles.secondaryButton} disabled={saving || saveUncertain} onClick={discardEditor} type="button">Discard</button>
          </div>
        </aside>
      ) : null}

      {deleteSuccess || (saveSuccess && !dirty) ? (
        <div className={styles.successToast} role="status">
          <span>{deleteSuccess ?? saveSuccess}</span>
          <button aria-label="Dismiss success message" onClick={() => { setDeleteSuccess(null); setSaveSuccess(null); }} type="button">Close</button>
        </div>
      ) : null}

      {addOpen ? (
        <div className={styles.dialogBackdrop}>
          <div aria-labelledby="add-user-title" aria-modal="true" className={styles.dialog} ref={addDialogRef} role="dialog">
            <button aria-label="Close Add User" className={styles.dialogClose} disabled={adding} onClick={closeAdd} type="button">×</button>
            <p className={styles.eyebrow}>People</p>
            <h2 id="add-user-title">Add User</h2>
            <p>Complete this person&apos;s setup in one save. Fields marked <span className={styles.requiredMark}>Required</span> must be filled.</p>
            {addConfirmDiscard ? (
              <div className={styles.discardPrompt} role="alert">
                <strong>Leave this form?</strong>
                <p>{addUncertain
                  ? "The create request may have completed. Keep this form and retry confirmation before adding this email again."
                  : "Your entries have not been saved."}</p>
                <div className={styles.dialogActions}>
                  <button className={styles.primaryButton} id="add-keep-editing" onClick={() => { pendingActionRef.current = null; setAddPendingNavigation(false); setAddConfirmDiscard(false); }} type="button">Keep editing</button>
                  <button className={styles.primaryButton} disabled={adding} onClick={() => { setAddConfirmDiscard(false); void handleCreate(); }} type="button">{addPendingNavigation ? (addUncertain ? "Retry and continue" : "Create user and continue") : "Create user"}</button>
                  <button className={styles.secondaryButton} disabled={addUncertain} onClick={discardNewUser} type="button">Discard form</button>
                </div>
              </div>
            ) : (
            <form noValidate onSubmit={handleCreate}>
              <ValidationSummary className={styles.validationSummary} errors={addErrors} fields={ADD_FIELDS} title="Check the fields below" />
              <fieldset className={styles.addFieldset} disabled={adding || addUncertain}>
              <div className={styles.formGridTwo}>
                <label className={styles.field}>
                  <span>Name <span className={styles.requiredMark}>Required</span></span>
                  <input
                    id={ADD_FIELDS.displayName.id}
                    aria-describedby={addErrors.displayName ? "add-name-error" : undefined}
                    aria-invalid={Boolean(addErrors.displayName)}
                    aria-required="true"
                    autoComplete="name"
                    onChange={(event) => updateNewUser({ displayName: event.target.value }, ["displayName"])}
                    placeholder="Full name"
                    ref={addInitialRef}
                    value={newUser.displayName}
                  />
                  <FieldError id="add-name-error" message={addErrors.displayName} />
                </label>
                <label className={styles.field}>
                  <span>Approved Google email <span className={styles.requiredMark}>Required</span></span>
                  <input
                    id={ADD_FIELDS.approvedGoogleEmail.id}
                    aria-describedby={addErrors.approvedGoogleEmail ? "add-email-error" : undefined}
                    aria-invalid={Boolean(addErrors.approvedGoogleEmail)}
                    aria-required="true"
                    autoComplete="email"
                    inputMode="email"
                    onChange={(event) => updateNewUser({ approvedGoogleEmail: event.target.value }, ["approvedGoogleEmail"])}
                    placeholder="name@example.com"
                    type="email"
                    value={newUser.approvedGoogleEmail}
                  />
                  <FieldError id="add-email-error" message={addErrors.approvedGoogleEmail} />
                </label>
                <label className={styles.field}>
                  <span>Role <span className={styles.requiredMark}>Required</span></span>
                  <select
                    id={ADD_FIELDS.role.id}
                    aria-describedby={addErrors.role ? "add-role-error" : undefined}
                    aria-invalid={Boolean(addErrors.role)}
                    aria-required="true"
                    onChange={(event) => {
                      const role = event.target.value as NewUserInput["role"];
                      updateNewUser({ role, repParticipation: role === "ADMIN" && newUser.repParticipation }, ["role", "repProfile.displayName", "repProfile.hireDate"]);
                    }}
                    value={newUser.role}
                  >
                    <option disabled value="">Select a locked role</option>
                    {AGENCY_ROLES.map((role) => <option key={role} value={role}>{roleTemplateFor(role, payload?.roles ?? []).label}</option>)}
                  </select>
                  <FieldError id="add-role-error" message={addErrors.role} />
                </label>
                <label className={styles.field}>
                  <span>Access setting <span className={styles.requiredMark}>Required</span></span>
                  <select id={ADD_FIELDS.accessSetting.id} aria-required="true" aria-invalid={Boolean(addErrors.accessSetting)} aria-describedby={`add-access-help${addErrors.accessSetting ? " add-access-error" : ""}`} onChange={(event) => updateNewUser({ accessSetting: event.target.value as NewUserInput["accessSetting"] }, ["accessSetting"])} value={newUser.accessSetting}>
                    <option value="READY_FOR_FIRST_SIGN_IN">Ready for first sign-in</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                  <small id="add-access-help">Ready allows the approved Google account to connect after matching sign-in. Inactive denies access.</small>
                  <FieldError id="add-access-error" message={addErrors.accessSetting} />
                </label>
              </div>
              {newUser.role === "ADMIN" ? (
                <div className={styles.participationPanel}>
                  <label className={styles.participationOption}>
                    <input id="add-rep-participation" type="checkbox" checked={newUser.repParticipation}
                      aria-describedby="add-rep-participation-help"
                      onChange={(event) => updateNewUser({ repParticipation: event.target.checked }, ["repProfile.displayName", "repProfile.hireDate"])} />
                    <strong>Also participates as a Rep</strong>
                  </label>
                  <p id="add-rep-participation-help">The role stays Admin. Turn this on only if this person records their own production; Rep display name and hire date then become required.</p>
                </div>
              ) : null}
              {(newUser.role === "REP" || (newUser.role === "ADMIN" && newUser.repParticipation)) ? (
                <div className={styles.addRepFields}>
                  <h3>Rep profile</h3>
                  <p>Required for personal Activity and Stats, including when initial access is Inactive.</p>
                  <div className={styles.formGridTwo}>
                    <label className={styles.field}>
                      <span>Rep display name <span className={styles.requiredMark}>Required</span></span>
                      <input id={ADD_FIELDS["repProfile.displayName"].id} aria-required="true"
                        aria-invalid={Boolean(addErrors["repProfile.displayName"])}
                        aria-describedby={addErrors["repProfile.displayName"] ? "add-rep-name-error" : undefined}
                        onChange={(event) => updateNewUser({ repDisplayName: event.target.value }, ["repProfile.displayName"])}
                        value={newUser.repDisplayName} />
                      <FieldError id="add-rep-name-error" message={addErrors["repProfile.displayName"]} />
                    </label>
                    <label className={styles.field}>
                      <span>Hire date <span className={styles.requiredMark}>Required</span></span>
                      <input id={ADD_FIELDS["repProfile.hireDate"].id} type="date" aria-required="true"
                        aria-invalid={Boolean(addErrors["repProfile.hireDate"])}
                        aria-describedby={addErrors["repProfile.hireDate"] ? "add-hire-date-error" : undefined}
                        onChange={(event) => updateNewUser({ hireDate: event.target.value }, ["repProfile.hireDate"])}
                        value={newUser.hireDate} />
                      <FieldError id="add-hire-date-error" message={addErrors["repProfile.hireDate"]} />
                    </label>
                  </div>
                </div>
              ) : null}
              </fieldset>
              {addError ? <div className={styles.dialogError} role="alert">{addError}</div> : null}
              {adding ? <p role="status" aria-live="polite">Creating this user&apos;s setup.</p> : null}
              <div className={styles.dialogActions}>
                <button className={styles.primaryButton} disabled={adding || Object.values(addErrors).some(Boolean)} ref={addRetryRef} type="submit">{adding ? "Creating…" : addPendingNavigation ? (addUncertain ? "Retry and continue" : "Create user and continue") : addUncertain ? "Retry confirmation" : "Create user"}</button>
                <button className={styles.secondaryButton} disabled={adding} onClick={closeAdd} type="button">Cancel</button>
              </div>
            </form>
            )}
          </div>
        </div>
      ) : null}

      {deleteOpen ? (
        <div className={styles.dialogBackdrop}>
          <div aria-labelledby="delete-user-title" aria-modal="true" className={styles.dialog} ref={deleteDialogRef} role="dialog">
            <p className={styles.eyebrow}>People</p>
            <h2 id="delete-user-title">Delete user</h2>
            {deleteLoading ? <p role="status">Checking deletion safeguards...</p> : null}
            {deletePreview ? (
              <>
                <p className={styles.deleteIdentity}><strong>{deletePreview.displayName}</strong><span>{payload?.users.find((user) => user.id === deletePreview.userId)?.approvedGoogleEmail}</span></p>
                {deleteUncertain && selectedId !== deletePreview.userId ? (
                  <p role="status">This pending request is for {deletePreview.displayName}. The currently selected user and their unsaved entries will stay in place.</p>
                ) : null}
                {deletePreview.blockingReasons.length ? (
                  <div className={styles.deleteBlockers} role="status">
                    <strong>Deletion is blocked</strong>
                    <ul>{deletePreview.blockingReasons.map((reason) => <li key={reason}>{deletionBlockerLabel(reason)}</li>)}</ul>
                  </div>
                ) : null}
                <div className={styles.deleteEffects}>
                  <strong>What deleting this user will do</strong>
                  <ul>{deletePreview.effects.map((effect) => <li key={effect}>{effect}</li>)}</ul>
                </div>
                {deletePreview.eligible && deletePreview.previewRef ? (
                  <label className={styles.field}>
                    <span>Type DELETE to confirm <span className={styles.requiredMark}>Required</span></span>
                    <input aria-required="true" autoComplete="off" onChange={(event) => setDeleteConfirmation(event.target.value)}
                      value={deleteConfirmation} disabled={deleting || deleteUncertain} />
                  </label>
                ) : null}
              </>
            ) : null}
            {deleteUncertain ? <p className={styles.deleteUncertain} role="status">The result is unconfirmed. Retry confirmation with the same request. You can close this panel and return to it later.</p> : null}
            {deleteError ? <div className={styles.dialogError} role="alert">{deleteError}</div> : null}
            <div className={styles.dialogActions}>
              <button className={styles.dangerButton}
                disabled={deleting || deleteLoading || (!deleteUncertain && (!deletePreview?.eligible || !deletePreview.previewRef || deleteConfirmation !== "DELETE"))}
                onClick={() => void confirmDelete()} type="button">
                {deleting ? "Deleting..." : deleteUncertain ? "Retry confirmation" : "Delete user"}
              </button>
              <button className={styles.secondaryButton} disabled={deleting} onClick={closeDelete} ref={deleteInitialRef} type="button">Close</button>
            </div>
          </div>
        </div>
      ) : null}

      {guardOpen && draft ? (
        <div className={styles.dialogBackdrop}>
          <div aria-labelledby="unsaved-user-title" aria-modal="true" className={`${styles.dialog} ${styles.guardDialog}`} ref={guardDialogRef} role="dialog">
            <p className={styles.eyebrow}>Unsaved user</p>
            <h2 id="unsaved-user-title">{saveUncertain ? "Confirm the prior Save for" : "Save changes to"} {draft.displayName || "this user"}?</h2>
            <p>{saveUncertain ? "Retry the previous Save to confirm its result, or cancel to review your entries." : removedUser ? "This user was removed. Cancel to review and copy your entries, or discard them to continue." : hasFieldErrors ? "Correct the highlighted fields before saving. Cancel to return to the editor, or discard your changes." : "Save this user before continuing, or discard the changes."}</p>
            {saveError ? <div className={styles.dialogError} role="alert">{saveError}</div> : null}
            <div className={styles.dialogActions}>
              <button className={styles.primaryButton} disabled={saving || hasFieldErrors || Boolean(saveConflict) || Boolean(removedUser)} onClick={() => void saveAndContinue()} ref={hasFieldErrors || saveConflict || removedUser ? undefined : guardInitialRef} type="button">{saving ? "Saving…" : saveUncertain ? "Retry confirmation" : "Save changes"}</button>
              <button className={styles.dangerButton} disabled={saving || saveUncertain} onClick={discardAndContinue} type="button">Discard changes</button>
              <button className={styles.secondaryButton} disabled={saving} onClick={cancelGuard} ref={hasFieldErrors || saveConflict || removedUser ? guardInitialRef : undefined} type="button">Cancel</button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
