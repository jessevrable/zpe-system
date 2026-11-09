"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { requestActivityDeparture } from "../auth/activity-leave-request";
import { requestPerformanceDeparture } from "../auth/performance-leave-request";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../auth";
import { activityFocusTodayEvent } from "./activity/activity-editing";
import { surfaces, visibleNavItems, type SurfaceId } from "./content";
import { homeDefaultViewEvent } from "./home-view-navigation";

type NavigationHandler = (event: MouseEvent<HTMLAnchorElement>, href: string) => void;

function GuardedLink({ children, className, href, onNavigate, ...props }: {
  children: ReactNode;
  className: string;
  href: string;
  onNavigate?: NavigationHandler;
  "aria-current"?: "page";
  "data-nav-item"?: SurfaceId;
}) {
  const router = useRouter();
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (onNavigate) {
      onNavigate(event, href);
      return;
    }
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      event.currentTarget.target && event.currentTarget.target !== "_self" || event.currentTarget.hasAttribute("download")) return;
    if (href === "/activity?focus=today" && window.location.pathname === "/activity") {
      event.preventDefault();
      window.dispatchEvent(new Event(activityFocusTodayEvent));
      return;
    }
    if (href === "/") {
      if (!requestPerformanceDeparture()) { event.preventDefault(); return; }
      const continueHome = () => {
        window.dispatchEvent(new Event(homeDefaultViewEvent));
        router.push(href);
      };
      if (!requestActivityDeparture(continueHome)) { event.preventDefault(); return; }
      window.dispatchEvent(new Event(homeDefaultViewEvent));
      return;
    }
    if (!requestPerformanceDeparture() || !requestActivityDeparture(() => router.push(href))) event.preventDefault();
  }
  return <Link className={className} href={href} onClick={onClick} {...props}>{children}</Link>;
}

export function SurfaceBrand({ onNavigate }: { onNavigate?: NavigationHandler } = {}) {
  return (
    <GuardedLink className="august-brand" href="/" onNavigate={onNavigate}>
      <span className="august-brand__mark" aria-hidden="true">Z</span>
      <strong>Zimmerman Performance Engine</strong>
    </GuardedLink>
  );
}

export function SurfaceNavigation({ activeId, onNavigate, setupActive = false, suppressActive = false }: {
  activeId: SurfaceId; onNavigate?: NavigationHandler; setupActive?: boolean; suppressActive?: boolean;
}) {
  const { state } = useAuthSession();
  const [setupOpen, setSetupOpen] = useState(false);
  const setupDismissedRef = useRef(false);
  const setupRef = useRef<HTMLDivElement>(null);
  const pointerIntentRef = useRef(false);
  useEffect(() => {
    function closeOnOutside(event: PointerEvent) {
      if (event.target instanceof Node && !setupRef.current?.contains(event.target)) setSetupOpen(false);
    }
    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, []);
  if (state.kind !== "authenticated") return null;
  const hasPersonalRep = resolveAuthenticatedPersonalRepContext(state).kind === "resolved";
  return (
    <nav className="august-nav" aria-label="Primary navigation">
      {visibleNavItems(hasPersonalRep, state.context.role === "ADMIN",
        state.context.role === "ADMIN" && state.context.capabilities?.includes("VIEW_REP_ACTIVITY") === true,
        state.context.role === "ADMIN" && state.context.capabilities.includes("VIEW_REP_STATS") && state.context.capabilities.includes("VIEW_REP_DATA")).map((item) => (
        item.id === "agencySetup" ? (
          <div className={`august-setup-menu${setupOpen ? " august-setup-menu--open" : ""}`} key={item.id} ref={setupRef}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                setupDismissedRef.current = false;
                setSetupOpen(true);
              }
            }}
            onPointerLeave={() => { if (!setupRef.current?.contains(document.activeElement)) setSetupOpen(false); }}
            onPointerDown={() => { pointerIntentRef.current = true; }}
            onFocus={() => { if (!pointerIntentRef.current && !setupDismissedRef.current) setSetupOpen(true); }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setSetupOpen(false); setupDismissedRef.current = false; pointerIntentRef.current = false;
              }
            }}
            onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
              if (event.key === "Escape") {
                event.stopPropagation(); setupDismissedRef.current = true; setSetupOpen(false);
                setupRef.current?.querySelector("button")?.focus();
              }
            }}>
            <button aria-controls="agency-setup-menu" aria-expanded={setupOpen}
              aria-current={!suppressActive && (setupActive || activeId === "agencySetup") ? "page" : undefined}
              className="august-nav__link august-setup-menu__trigger" type="button"
              onClick={() => {
                pointerIntentRef.current = false; setupDismissedRef.current = false;
                setSetupOpen(true);
              }}>Setup</button>
            <div className="august-setup-menu__items" id="agency-setup-menu">
              {[
                { label: "People", href: "/agency-setup" },
                { label: "Positions & goals", href: "/agency-setup/positions" },
                { label: "Agency settings", href: "/agency-setup/settings" },
                ...(state.context.capabilities.includes("VIEW_COMPETITION_SETUP") ? [{ label: "Competition Setup", href: "/competition-setup" }] : []),
              ].map((link) => (
                <GuardedLink className="august-setup-menu__item" href={link.href} key={link.href}
                  onNavigate={onNavigate}>{link.label}</GuardedLink>
              ))}
            </div>
          </div>
        ) : (
        <GuardedLink
          aria-current={!suppressActive && !setupActive && item.id === activeId ? "page" : undefined}
          className="august-nav__link"
          data-nav-item={item.id}
          href={item.href}
          key={item.id}
          onNavigate={onNavigate}
        >{item.label}</GuardedLink>
        )
      ))}
    </nav>
  );
}

export function ActionRow({ surfaceId }: { surfaceId: SurfaceId }) {
  const { state } = useAuthSession();
  const surface = surfaces[surfaceId];
  const hasPersonalRep = resolveAuthenticatedPersonalRepContext(state).kind === "resolved";
  const actions = surface.actions.filter((action) => {
    if (action.href.split("?")[0] === "/rep-stats" && state.kind === "authenticated" && state.context.role === "ADMIN")
      return state.context.capabilities.includes("VIEW_REP_STATS") && state.context.capabilities.includes("VIEW_REP_DATA");
    if (action.href === "/goals") return hasPersonalRep || state.kind === "authenticated" && state.context.role === "ADMIN";
    if (["/", "/activity", "/rep-stats"].includes(action.href.split("?")[0])) return hasPersonalRep;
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
