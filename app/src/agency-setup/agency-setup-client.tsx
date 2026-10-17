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
  loadAgencySetup,
  saveAgencyUser,
} from "./api-client";
import {
  ADD_FIELDS,
  EDITOR_FIELDS,
  attemptSave,
  changedFieldCount,
  equalDraft,
  firstInvalidId,
  focusField,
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
    return "Access is inactive. Choose Ready for first sign-in and save to reactivate it.";
  }
  if (user.state === "SETUP_ISSUE") {
    return "Resolve the highlighted setup issue and save the user.";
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
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = window.requestAnimationFrame(() => initialRef.current?.focus());

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onEscape();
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
  }, [dialogRef, initialRef, onEscape, open]);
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
  const [draft, setDraft] = useState<EditableUser | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<AgencyRole | "">("");
  const [summaryFilter, setSummaryFilter] = useState<SummaryFilter | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [newUser, setNewUser] = useState<NewUserInput>(EMPTY_NEW_USER);
  const [addErrors, setAddErrors] = useState<FieldErrors>({});
  const [addError, setAddError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [guardOpen, setGuardOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [focusTarget, setFocusTarget] = useState<string | null>(null);
  const pendingActionRef = useRef<(() => void) | null>(null);
  const addDialogRef = useRef<HTMLDivElement>(null);
  const addInitialRef = useRef<HTMLInputElement>(null);
  const guardDialogRef = useRef<HTMLDivElement>(null);
  const guardInitialRef = useRef<HTMLButtonElement>(null);

  const selectedUser = useMemo(
    () => payload?.users.find((user) => user.id === selectedId) ?? null,
    [payload, selectedId],
  );
  const savedDraft = useMemo(
    () => (selectedUser ? toEditableUser(selectedUser) : null),
    [selectedUser],
  );
  const dirty = Boolean(draft && savedDraft && !equalDraft(draft, savedDraft));
  const hasFieldErrors = Object.values(fieldErrors).some(Boolean);

  const fetchSetup = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setLoadError(null);
    try {
      const next = await loadAgencySetup(signal);
      setPayload(next);
      const first = next.users[0] ?? null;
      setSelectedId((current) =>
        current && next.users.some((user) => user.id === current) ? current : first?.id ?? null,
      );
      setDraft((current) => {
        const target = next.users.find((user) => user.id === current?.id) ?? first;
        return target ? toEditableUser(target) : null;
      });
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
    if (!dirty) return;
    function warnBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
    }
    window.addEventListener("beforeunload", warnBeforeUnload);
    return () => window.removeEventListener("beforeunload", warnBeforeUnload);
  }, [dirty]);

  const closeAdd = useCallback(() => {
    if (adding) return;
    setAddOpen(false);
    setAddError(null);
    setAddErrors({});
  }, [adding]);
  const cancelGuard = useCallback(() => {
    if (saving) return;
    pendingActionRef.current = null;
    setGuardOpen(false);
  }, [saving]);

  useDialogIsolation(addOpen, addDialogRef);
  useDialogIsolation(guardOpen, guardDialogRef);
  useDialogFocus(addOpen, addDialogRef, addInitialRef, closeAdd);
  useDialogFocus(guardOpen, guardDialogRef, guardInitialRef, cancelGuard);

  useEffect(() => {
    if (!focusTarget || (guardOpen && !addOpen)) return;
    const frame = window.requestAnimationFrame(() => {
      focusField(focusTarget, (id) => document.getElementById(id));
      setFocusTarget(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [addOpen, focusTarget, guardOpen]);

  const requestAction = useCallback(
    (action: () => void) => {
      if (dirty) {
        pendingActionRef.current = action;
        setGuardOpen(true);
      } else {
        action();
      }
    },
    [dirty],
  );

  const selectUser = useCallback(
    (user: AgencySetupUser) => {
      requestAction(() => {
        setSelectedId(user.id);
        setDraft(toEditableUser(user));
        setFieldErrors({});
        setSaveError(null);
        setSaveSuccess(null);
      });
    },
    [requestAction],
  );

  const updateDraft = useCallback((patch: Partial<EditableUser>, fields: string[]) => {
    setDraft((current) => (current ? { ...current, ...patch } : current));
    setFieldErrors((current) => {
      const next = { ...current };
      fields.forEach((field) => delete next[field]);
      return next;
    });
    setSaveError(null);
    setSaveSuccess(null);
  }, []);

  const discardEditor = useCallback(() => {
    setDraft(savedDraft);
    setFieldErrors({});
    setSaveError(null);
    setSaveSuccess(null);
    setAnnouncement("Unsaved changes discarded.");
  }, [savedDraft]);

  const handleSave = useCallback(async (): Promise<boolean> => {
    if (!draft) return false;
    const errors = validateEditor(draft);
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
    setSaving(true);
    setFieldErrors({});
    setSaveError(null);
    setSaveSuccess(null);
    const result = await attemptSave(draft, saveAgencyUser);
    setSaving(false);
    if (result.kind === "saved") {
      const { user } = result;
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
      setDraft(toEditableUser(user));
      setSaveSuccess(`${user.displayName} was saved. Setup status is ${SETUP_STATE_LABELS[user.state].toLowerCase()}.`);
      setAnnouncement(`${user.displayName} was saved.`);
      if (sessionState.kind === "authenticated" && sessionState.context.user.id === user.id) {
        try {
          await refreshSession({ background: true });
        } catch {
          setSaveSuccess(`${user.displayName} was saved. Refresh this page to see updated personal access.`);
        }
      }
      return true;
    } else {
      const { error } = result;
      const apiError =
        error instanceof AgencySetupApiError
          ? error
          : new AgencySetupApiError("Agency Setup could not complete the request.", 503);
      setFieldErrors(apiError.fieldErrors ?? {});
      setSaveError(
        `Save failed. Nothing changed; your entries are still here. ${apiError.message}`,
      );
      if (apiError.fieldErrors && Object.keys(apiError.fieldErrors).length) {
        if (guardOpen) {
          pendingActionRef.current = null;
          setGuardOpen(false);
        }
        setFocusTarget(firstInvalidId(apiError.fieldErrors, EDITOR_FIELDS));
      }
      return false;
    }
  }, [draft, guardOpen, sessionState, refreshSession]);

  const handleCreate = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const errors = validateNewUser(newUser);
      if (Object.keys(errors).length) {
        setAddErrors(errors);
        setFocusTarget(firstInvalidId(errors, ADD_FIELDS));
        return;
      }
      setAdding(true);
      setAddErrors({});
      setAddError(null);
      try {
        const user = await createAgencyUser(newUser);
        setPayload((current) => {
          if (!current) return current;
          const users = [...current.users, user].sort(
            (left, right) =>
              left.displayName.localeCompare(right.displayName) || left.id.localeCompare(right.id),
          );
          return { ...current, summary: deriveOverview(users), users };
        });
        setSelectedId(user.id);
        setDraft(toEditableUser(user));
        setNewUser(EMPTY_NEW_USER);
        setAddOpen(false);
        setSaveSuccess(`${user.displayName} was added as a draft. Finish setup in the editor.`);
        setAnnouncement(`${user.displayName} was added as a draft.`);
      } catch (error) {
        const apiError =
          error instanceof AgencySetupApiError
            ? error
            : new AgencySetupApiError("Agency Setup could not add this user.", 503);
        setAddErrors(apiError.fieldErrors ?? {});
        setAddError(apiError.message);
        if (apiError.fieldErrors) setFocusTarget(firstInvalidId(apiError.fieldErrors, ADD_FIELDS));
      } finally {
        setAdding(false);
      }
    },
    [newUser],
  );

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

  function runPendingAction() {
    const action = pendingActionRef.current;
    pendingActionRef.current = null;
    setGuardOpen(false);
    action?.();
  }

  async function saveAndContinue() {
    if (await handleSave()) runPendingAction();
  }

  function discardAndContinue() {
    setDraft(savedDraft);
    setFieldErrors({});
    setSaveError(null);
    setSaveSuccess(null);
    runPendingAction();
  }

  function openAddUser() {
    requestAction(() => {
      setNewUser(EMPTY_NEW_USER);
      setAddErrors({});
      setAddError(null);
      setSaveSuccess(null);
      setAddOpen(true);
    });
  }

  function navigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    requestAction(() => window.location.assign(href));
  }

  const selectedTemplate = draft && payload ? roleTemplateFor(draft.role, payload.roles) : null;
  const linkedEmail = selectedUser?.provider.linked === true;
  const changeCount = draft && savedDraft ? changedFieldCount(draft, savedDraft) : 0;

  return (
    <main className={`${styles.root} ${dirty ? styles.rootDirty : ""}`}>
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
            onSignOutRequest={(performSignOut) => requestAction(() => void performSignOut())}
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
          <span aria-hidden="true">＋</span> Add User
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
            <div className={styles.sectionHeadingRow}>
              <div>
                <p className={styles.eyebrow}>People</p>
                <h2 id="setup-overview-title">Setup at a glance</h2>
              </div>
              <p className={styles.filterHint}>
                {summaryFilter ? (
                  <>
                    Showing {SUMMARY_CARDS.find((card) => card.id === summaryFilter)?.label.toLowerCase()}.{" "}
                    <button onClick={() => setSummaryFilter(null)} type="button">Clear filter</button>
                  </>
                ) : (
                  "Choose a count to filter the user list."
                )}
              </p>
            </div>
            <div className={styles.summaryGrid}>
              {SUMMARY_CARDS.map((card) => (
                <button
                  aria-pressed={summaryFilter === card.id}
                  className={styles.summaryCard}
                  key={card.id}
                  onClick={() => setSummaryFilter((current) => (current === card.id ? null : card.id))}
                  type="button"
                >
                  <span>{card.label}</span>
                  <strong>{payload.summary[card.id]}</strong>
                  <small>{summaryFilter === card.id ? "Selected" : "View users →"}</small>
                </button>
              ))}
            </div>
          </section>

          <div className={styles.workspace}>
            <aside className={styles.peoplePanel} aria-labelledby="people-list-title">
              <div className={styles.peopleHeading}>
                <div>
                  <p className={styles.eyebrow}>People</p>
                  <h2 id="people-list-title">Users</h2>
                </div>
                <span>{visibleUsers.length} shown</span>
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
              <label className={styles.filterField}>
                <span>Role</span>
                <select
                  onChange={(event) => setRoleFilter(event.target.value as AgencyRole | "")}
                  value={roleFilter}
                >
                  <option value="">All roles</option>
                  {AGENCY_ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
                </select>
              </label>
              <div className={styles.userList} aria-label="Agency users">
                {visibleUsers.length ? visibleUsers.map((user) => {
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
                          {isSelected && dirty ? <span className={styles.unsavedBadge}>Unsaved</span> : <StateBadge state={user.state} />}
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
                      <h2 id="selected-user-title">{draft.displayName || "Unnamed user"}</h2>
                      {dirty ? <span className={styles.unsavedBadge}>Unsaved</span> : null}
                    </div>
                    <div className={styles.savedStateLine}>
                      <StateBadge state={selectedUser.state} />
                      <span>{draft.approvedGoogleEmail || "Google email needed"}</span>
                    </div>
                  </div>
                </header>

                <dl className={styles.snapshot} aria-label="User setup snapshot">
                  <div><dt>Role</dt><dd>{selectedTemplate.label}</dd></div>
                  <div><dt>Agency access</dt><dd>{roleScope(draft.role)}</dd></div>
                  <div><dt>Google account</dt><dd>{providerLabel(selectedUser)}</dd></div>
                  <div><dt>Rep Profile</dt><dd>{repProfileLabel(selectedUser)}</dd></div>
                </dl>

                <div className={styles.formIntro}>
                  <strong>Complete this user&apos;s setup</strong>
                  <p>Fields marked <span className={styles.requiredMark}>Required</span> must be filled before saving. Rep fields are required for Reps and for Admins who turn on Rep participation.</p>
                </div>
                <ValidationSummary className={styles.validationSummary} errors={fieldErrors} fields={EDITOR_FIELDS} title="Check the fields below" />
                {saveError ? <div className={styles.saveError} role="alert">{saveError}</div> : null}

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
                          <span>{template.description}</span>
                        </label>
                      );
                    })}
                  </fieldset>
                  <FieldError id="role-error" message={fieldErrors.role} />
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
                  <div className={styles.permissionsPanel}>
                    <div>
                      <p className={styles.eyebrow}>Enabled permissions</p>
                      <h4>{selectedTemplate.label} template</h4>
                      {draft.role === "ADMIN" ? <p>Personal Rep permissions apply only after explicit participation and eligible Rep setup.</p> : null}
                    </div>
                    {selectedTemplate.permissions.length ? (
                      <ul>
                        {selectedTemplate.permissions.map((permission) => (
                          <li key={permission}>{permissionLabel(permission)}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>No operating surface is enabled for this role in this release.</p>
                    )}
                  </div>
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
                    <dl className={styles.nonBlockingGrid}>
                      <div><dt>Team</dt><dd>Unassigned</dd><small>Not required for this setup.</small></div>
                      <div><dt>Goal Profile</dt><dd>Unavailable</dd><small>Does not block this user.</small></div>
                      <div><dt>Personal production access</dt><dd>Derived</dd><small>Available only after eligible activation.</small></div>
                    </dl>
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
                    <ol className={styles.progressList}>
                      <li className={styles.progressComplete}><span>1</span><div><strong>Approved Google email</strong><small>Saved for this user</small></div></li>
                      <li className={selectedUser.provider.linked ? styles.progressComplete : styles.progressCurrent}><span>2</span><div><strong>{selectedUser.provider.linked ? "First Google sign-in received" : selectedUser.provider.status === "NOT_LINKED" ? "Awaiting first Google sign-in" : "Google sign-in needs attention"}</strong><small>{selectedUser.provider.linked ? "Identity received" : selectedUser.provider.status === "NOT_LINKED" ? "Automatic after matching sign-in" : providerLabel(selectedUser)}</small></div></li>
                      <li className={selectedUser.provider.linked ? styles.progressComplete : styles.progressPending}><span>3</span><div><strong>Google account verified</strong><small>{selectedUser.provider.linked ? "Exact email matched" : "Waiting for an exact match"}</small></div></li>
                      <li className={selectedUser.state === "ACTIVE" ? styles.progressComplete : styles.progressPending}><span>4</span><div><strong>Access active</strong><small>{selectedUser.state === "ACTIVE" ? "Ready to use ZPE" : "Activates only when setup is eligible"}</small></div></li>
                    </ol>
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
                <button className={styles.primaryButton} onClick={openAddUser} type="button">Add User</button>
              </section>
            )}
          </div>
        </>
      ) : null}

      {dirty && draft && savedDraft ? (
        <aside className={styles.saveBar} aria-label="Unsaved changes">
          <div>
            <span>{changeCount} {changeCount === 1 ? "change" : "changes"}</span>
            <strong>{draft.displayName || "This user"} has unsaved changes</strong>
            <small role={saveError ? "alert" : "status"}>{saving ? "Saving this user's setup…" : saveError ? "Save failed. Your entries are still here; correct any errors or retry." : hasFieldErrors ? "Correct the highlighted fields to save." : "One save updates access and Rep setup together."}</small>
          </div>
          <div className={styles.saveBarActions}>
            <button className={styles.primaryButton} disabled={saving || hasFieldErrors} onClick={() => void handleSave()} type="button">
              {saving ? "Saving…" : "Save changes"}
            </button>
            <button className={styles.secondaryButton} disabled={saving} onClick={discardEditor} type="button">Discard</button>
          </div>
        </aside>
      ) : null}

      {saveSuccess && !dirty ? (
        <div className={styles.successToast} role="status">
          <span>{saveSuccess}</span>
          <button aria-label="Dismiss success message" onClick={() => setSaveSuccess(null)} type="button">Close</button>
        </div>
      ) : null}

      {addOpen ? (
        <div className={styles.dialogBackdrop}>
          <div aria-labelledby="add-user-title" aria-modal="true" className={styles.dialog} ref={addDialogRef} role="dialog">
            <button aria-label="Close Add User" className={styles.dialogClose} disabled={adding} onClick={closeAdd} type="button">×</button>
            <p className={styles.eyebrow}>People</p>
            <h2 id="add-user-title">Add User</h2>
            <p>Enter the required basics now. You can finish Rep setup in the user editor.</p>
            <form noValidate onSubmit={handleCreate}>
              <ValidationSummary className={styles.validationSummary} errors={addErrors} fields={ADD_FIELDS} title="Check the fields below" />
              <div className={styles.formGridTwo}>
                <label className={styles.field}>
                  <span>Name <span className={styles.requiredMark}>Required</span></span>
                  <input
                    id={ADD_FIELDS.displayName.id}
                    aria-describedby={addErrors.displayName ? "add-name-error" : undefined}
                    aria-invalid={Boolean(addErrors.displayName)}
                    aria-required="true"
                    autoComplete="name"
                    onChange={(event) => { setNewUser((current) => ({ ...current, displayName: event.target.value })); setAddErrors((current) => ({ ...current, displayName: "" })); }}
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
                    onChange={(event) => { setNewUser((current) => ({ ...current, approvedGoogleEmail: event.target.value })); setAddErrors((current) => ({ ...current, approvedGoogleEmail: "" })); }}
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
                      setNewUser((current) => ({ ...current, role: event.target.value as NewUserInput["role"] }));
                      setAddErrors((current) => ({ ...current, role: "" }));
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
                  <select id={ADD_FIELDS.accessSetting.id} aria-required="true" aria-invalid={Boolean(addErrors.accessSetting)} aria-describedby={addErrors.accessSetting ? "add-access-error" : undefined} onChange={(event) => { setNewUser((current) => ({ ...current, accessSetting: event.target.value as NewUserInput["accessSetting"] })); setAddErrors((current) => ({ ...current, accessSetting: "" })); }} value={newUser.accessSetting}>
                    <option value="READY_FOR_FIRST_SIGN_IN">Ready for first sign-in</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                  <FieldError id="add-access-error" message={addErrors.accessSetting} />
                </label>
              </div>
              {addError ? <div className={styles.dialogError} role="alert">{addError}</div> : null}
              <div className={styles.dialogActions}>
                <button className={styles.primaryButton} disabled={adding || Object.values(addErrors).some(Boolean)} type="submit">{adding ? "Creating…" : "Create draft"}</button>
                <button className={styles.secondaryButton} disabled={adding} onClick={closeAdd} type="button">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {guardOpen && draft ? (
        <div className={styles.dialogBackdrop}>
          <div aria-labelledby="unsaved-user-title" aria-modal="true" className={`${styles.dialog} ${styles.guardDialog}`} ref={guardDialogRef} role="dialog">
            <p className={styles.eyebrow}>Unsaved user</p>
            <h2 id="unsaved-user-title">Save changes to {draft.displayName || "this user"}?</h2>
            <p>{hasFieldErrors ? "Correct the highlighted fields before saving. Cancel to return to the editor, or discard your changes." : "Save this user before continuing, or discard the changes."}</p>
            {saveError ? <div className={styles.dialogError} role="alert">{saveError}</div> : null}
            <div className={styles.dialogActions}>
              <button className={styles.primaryButton} disabled={saving || hasFieldErrors} onClick={() => void saveAndContinue()} ref={hasFieldErrors ? undefined : guardInitialRef} type="button">{saving ? "Saving…" : "Save changes"}</button>
              <button className={styles.dangerButton} disabled={saving} onClick={discardAndContinue} type="button">Discard changes</button>
              <button className={styles.secondaryButton} disabled={saving} onClick={cancelGuard} ref={hasFieldErrors ? guardInitialRef : undefined} type="button">Cancel</button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
