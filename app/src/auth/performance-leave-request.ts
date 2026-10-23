/** A mounted agency report editor may cancel navigation while saving or with unsaved inputs. */
export function requestPerformanceDeparture(): boolean {
  return window.dispatchEvent(new CustomEvent("zpe:performance-before-leave", { cancelable: true }));
}
