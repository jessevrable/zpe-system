/**
 * B016/B027/B029-scoped roster/rep status boundary exports.
 *
 * This module exposes lifecycle-owned boundary representation plus
 * visibly synthetic, read-only module-local projection artifacts. It
 * does not define schema, payloads, APIs, auth, route guards, UI
 * components, integrations, customer-data handling, business logic,
 * persistence, synchronization, recalculation, or executable workflow
 * behavior.
 */

export * from "./boundary";
export * from "./projection";
export * from "./static-data";
export type * from "./static-assertions";
