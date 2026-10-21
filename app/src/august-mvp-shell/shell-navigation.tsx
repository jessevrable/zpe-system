"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { requestActivityDeparture } from "../auth/activity-leave-request";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../auth";
import { navItems, surfaces, type SurfaceId } from "./content";

function GuardedLink({ children, className, href, ...props }: {
  children: ReactNode;
  className: string;
  href: string;
  "aria-current"?: "page";
  "data-nav-item"?: SurfaceId;
}) {
  const router = useRouter();
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      event.currentTarget.target && event.currentTarget.target !== "_self" || event.currentTarget.hasAttribute("download")) return;
    if (!requestActivityDeparture(() => router.push(href))) event.preventDefault();
  }
  return <Link className={className} href={href} onClick={onClick} {...props}>{children}</Link>;
}

export function SurfaceBrand() {
  const { state } = useAuthSession();
  const href = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    resolveAuthenticatedPersonalRepContext(state).kind !== "resolved" ? "/agency-setup" : "/";
  return (
    <GuardedLink className="august-brand" href={href}>
      <span>Zimmerman Performance Engine</span>
      <strong>August MVP</strong>
    </GuardedLink>
  );
}

export function SurfaceNavigation({ activeId }: { activeId: SurfaceId }) {
  const { state } = useAuthSession();
  if (state.kind !== "authenticated") return null;
  const hasPersonalRep = resolveAuthenticatedPersonalRepContext(state).kind === "resolved";
  return (
    <nav className="august-nav" aria-label="August MVP navigation">
      {navItems.filter((item) => {
        if (["home", "activity", "goals", "repStats"].includes(item.id)) return hasPersonalRep;
        if (item.id === "agencySetup" || item.id === "operatingOverview") return state.context.role === "ADMIN";
        return true;
      }).map((item) => (
        <GuardedLink
          aria-current={item.id === activeId ? "page" : undefined}
          className="august-nav__link"
          data-nav-item={item.id}
          href={item.href}
          key={item.id}
        >{item.label}</GuardedLink>
      ))}
    </nav>
  );
}

export function ActionRow({ surfaceId }: { surfaceId: SurfaceId }) {
  const { state } = useAuthSession();
  const surface = surfaces[surfaceId];
  const hasPersonalRep = resolveAuthenticatedPersonalRepContext(state).kind === "resolved";
  const actions = surface.actions.filter((action) => {
    if (["/", "/activity", "/goals", "/rep-stats"].includes(action.href.split("?")[0])) return hasPersonalRep;
    if (["/agency-setup", "/operating-overview"].includes(action.href)) return state.kind === "authenticated" && state.context.role === "ADMIN";
    return true;
  });
  if (!actions.length) return null;
  return (
    <div className="august-actions" aria-label={`${surface.title} actions`}>
      {actions.map((action) => (
        <GuardedLink
          className={action.variant === "primary" ? "august-button august-button--primary" : action.variant === "secondary" ? "august-button august-button--secondary" : "august-button"}
          href={action.href}
          key={`${surface.id}-${action.href}-${action.label}`}
        >{action.label}</GuardedLink>
      ))}
    </div>
  );
}
