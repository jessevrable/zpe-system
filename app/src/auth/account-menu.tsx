"use client";

import { useEffect, useId, useRef, useState } from "react";

export function AccountMenu({ name, email, busy, onSignOut }: {
  name: string; email: string; busy: boolean; onSignOut: () => void | Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const action = useRef<HTMLButtonElement>(null);
  const displayName = name.trim() || "Account";

  useEffect(() => {
    if (!open) return;
    action.current?.focus();
    function outside(event: Event) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    }
    function keyboard(event: KeyboardEvent) {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); trigger.current?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", keyboard);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", keyboard);
    };
  }, [open]);

  return (
    <div className="account-menu" ref={container}>
      <button aria-controls={open ? id : undefined} aria-expanded={open} aria-haspopup="menu" className="account-menu__trigger" ref={trigger} type="button"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => { if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); setOpen(true); } }}>
        <span>{displayName}</span><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open ? (
        <div aria-label={`${displayName} account`} className="account-menu__panel" id={id} role="menu">
          <div className="account-menu__identity" role="none"><strong>{displayName}</strong><p>{email}</p></div>
          <button className="account-menu__signout" disabled={busy} ref={action} role="menuitem" type="button"
            onKeyDown={(event) => { if (event.key === "Tab") setOpen(false); if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) { event.preventDefault(); action.current?.focus(); } }}
            onClick={() => { setOpen(false); trigger.current?.focus(); void onSignOut(); }}>
            {busy ? "Signing out…" : "Sign Out"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
