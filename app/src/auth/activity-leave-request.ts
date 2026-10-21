/** A mounted Activity editor may cancel a departure until its draft is resolved. */
export function requestActivityDeparture(continueNavigation: () => void): boolean {
  return window.dispatchEvent(new CustomEvent("zpe:activity-before-leave", {
    cancelable: true,
    detail: { continueNavigation },
  }));
}
