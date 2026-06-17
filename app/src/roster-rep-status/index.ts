/**
 * B016/B027/B029/B030/B031/B032-scoped roster/rep status boundary exports.
 *
 * This module exposes lifecycle-owned boundary representation plus
 * visibly synthetic, read-only module-local projection artifacts. It
 * does not define schema, payloads, APIs, auth, route guards, shared
 * UI systems, integrations, customer-data handling, business logic,
 * persistence, synchronization, recalculation, persisted user input,
 * mutation, or executable workflow behavior. B045/B046/B047 permit module-local,
 * client-only presentation state for local prototype daily focus and
 * planning-target selection.
 */

export * from "./boundary";
export * from "./daily-action";
export * from "./projection";
export * from "./prototype-surface";
export * from "./read-only-display";
export * from "./scenario-data";
export * from "./scenario-projection";
export * from "./static-data";
export type * from "./static-assertions";
