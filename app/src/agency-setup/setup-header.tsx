"use client";

import type { MouseEvent } from "react";
import { AuthControls } from "../auth";
import { SurfaceBrand, SurfaceNavigation } from "../august-mvp-shell/shell-navigation";
import styles from "./setup-header.module.css";

export function SetupHeader({ onNavigate, onSignOutRequest }: {
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
  onSignOutRequest?: (performSignOut: () => Promise<void>) => void;
}) {
  return (
    <header className={`agency-topbar ${styles.header}`}>
      <SurfaceBrand onNavigate={onNavigate} />
      <SurfaceNavigation activeId="agencySetup" onNavigate={onNavigate} />
      <AuthControls onSignOutRequest={onSignOutRequest} />
    </header>
  );
}
