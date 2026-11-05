import { requestPerformanceDeparture } from "../../auth/performance-leave-request";

type GoalsView = "official" | "personal";
const readView = (): GoalsView => new URLSearchParams(window.location.search).get("goalsView") === "personal" ? "personal" : "official";
function readIndex(): number | undefined {
  const marker = window.history.state?.zpeGoalsView;
  return marker?.path === window.location.pathname && Number.isInteger(marker.index) ? marker.index : undefined;
}

/** Keep accepted view state stable while a cancelled browser traversal is reversed. */
export function createGoalsViewStore() {
  let view: GoalsView = "official";
  let index: number | undefined;
  let url = "";
  let restoring = false;
  const listeners = new Set<() => void>();
  function accept() {
    view = readView(); index = readIndex(); url = window.location.href;
    listeners.forEach((listener) => listener());
  }
  return {
    getSnapshot: () => view,
    getServerSnapshot: (): GoalsView => "official",
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (readIndex() === undefined) {
        // The URL is unchanged; preserve the router's existing entry metadata.
        window.history.replaceState({ ...window.history.state, zpeGoalsView: { path: window.location.pathname, index: 0 } }, "", window.location.href);
      }
      accept();
      let focusFrame: number | undefined;
      function onHistory(event: PopStateEvent) {
        const destination = readIndex();
        if (restoring) {
          event.stopImmediatePropagation();
          if (window.location.href === url) restoring = false;
          else if (index !== undefined && destination !== undefined && index !== destination) window.history.go(index - destination);
          return;
        }
        if (readView() !== view && index !== undefined && destination !== undefined && destination !== index && !requestPerformanceDeparture()) {
          // Do not let the router render the rejected destination or create a replacement entry.
          event.stopImmediatePropagation(); restoring = true;
          window.history.go(index - destination);
          return;
        }
        accept();
        if (focusFrame !== undefined) window.cancelAnimationFrame(focusFrame);
        focusFrame = window.requestAnimationFrame(() => document.getElementById(`goals-tab-${view}`)?.focus({ preventScroll: true }));
      }
      window.addEventListener("popstate", onHistory, true);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("popstate", onHistory, true);
        if (focusFrame !== undefined) window.cancelAnimationFrame(focusFrame);
      };
    },
    choose(next: GoalsView) {
      if (restoring) return false;
      if (next === view) return true;
      if (!requestPerformanceDeparture()) return false;
      const nextUrl = new URL(window.location.href);
      if (next === "personal") nextUrl.searchParams.set("goalsView", "personal");
      else nextUrl.searchParams.delete("goalsView");
      // Next's native-history integration adds its own metadata to the new entry.
      window.history.pushState({ zpeGoalsView: { path: window.location.pathname, index: (index ?? 0) + 1 } }, "", nextUrl);
      accept();
      return true;
    },
  };
}
