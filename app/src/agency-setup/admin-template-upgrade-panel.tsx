"use client";

import { useRef, useState } from "react";
import { AgencySetupApiError, upgradeAgencyAdminTemplate } from "./api-client";
import { permissionLabel } from "./role-templates";
import type { AgencySetupPayload, AgencySetupUser } from "./types";
import styles from "./agency-setup.module.css";

export function AdminTemplateUpgradePanel({
  actorUserId, disabled, grants, onComplete, user,
}: {
  actorUserId: string;
  disabled: boolean;
  grants: AgencySetupPayload["adminTemplateUpgrade"]["grants"];
  onComplete: () => Promise<boolean>;
  user: AgencySetupUser;
}) {
  const [confirmed, setConfirmed] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);
  const requestId = useRef<string | null>(null);
  const inFlight = useRef(false);

  if (user.role !== "ADMIN" || user.templateVersion !== 1 || user.provider.linked !== true ||
    user.state !== "ACTIVE" || actorUserId === user.id) return null;

  async function submit() {
    if (!confirmed || disabled || inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setError(null);
    const stableId = requestId.current ?? crypto.randomUUID();
    requestId.current = stableId;
    try {
      await upgradeAgencyAdminTemplate({
        userId: user.id,
        setupVersion: user.setupVersion,
        templateVersion: 1,
        requestId: stableId,
      });
      if (!await onComplete()) throw new Error("The permission update could not be refreshed.");
      requestId.current = null;
      setRetrying(false);
    } catch (cause) {
      const known = cause instanceof AgencySetupApiError ? cause : null;
      if (known && known.status !== 503) requestId.current = null;
      if (known?.status === 409) await onComplete();
      setRetrying(known?.status === 503 || !known);
      setError(known?.message ?? "The upgrade result could not be confirmed. Retry the same request.");
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <section className={styles.conflictPanel} aria-label="Admin permission template upgrade">
      <h3>Upgrade Admin permission template</h3>
      <p>This separate change upgrades {user.displayName} from locked Admin template v1 to v2. It grants these permissions in this agency:</p>
      <ul>
        {grants.map(({ permission, scope }) => (
          <li key={permission}>{permissionLabel(permission)} ({permission}; {scope})</li>
        ))}
      </ul>
      <label>
        <input checked={confirmed} disabled={disabled || pending} onChange={(event) => setConfirmed(event.target.checked)} type="checkbox" />
        I confirm this Admin permission upgrade.
      </label>
      {error ? <p role="alert">{error}</p> : null}
      <button className={styles.secondaryButton} disabled={!confirmed || disabled || pending} onClick={() => void submit()} type="button">
        {pending ? "Upgrading…" : retrying ? "Confirm prior upgrade request" : "Upgrade Admin template to v2"}
      </button>
    </section>
  );
}
