import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";
import type { ReactElement } from "react";
import { homeDefaultViewEvent } from "../src/august-mvp-shell/home-view-navigation";

const nodeRequire = createRequire(import.meta.url);

test("primary Home waits for Activity draft resolution before restoring the default Home", () => {
  const source = readFileSync("src/august-mvp-shell/shell-navigation.tsx", "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
  const window = Object.assign(new EventTarget(), { location: { pathname: "/" } });
  let overviewEvents = 0;
  window.addEventListener(homeDefaultViewEvent, () => { overviewEvents += 1; });
  const pushes: string[] = [];
  let continueNavigation: (() => void) | undefined;
  let allowDeparture = false;
  const modules: Record<string, unknown> = {
    "next/link": { __esModule: true, default: () => null },
    "next/navigation": { useRouter: () => ({ push: (href: string) => pushes.push(href) }) },
    "react": {},
    "react/jsx-runtime": nodeRequire("react/jsx-runtime"),
    "../auth/activity-leave-request": { requestActivityDeparture: (continueHome: () => void) => {
      continueNavigation = continueHome;
      return allowDeparture;
    } },
    "../auth/performance-leave-request": { requestPerformanceDeparture: () => true },
    "../auth": {},
    "./activity/activity-editing": { activityFocusTodayEvent: "zpe:activity-focus-today" },
    "./content": { surfaces: {}, visibleNavItems: () => [] },
    "./home-view-navigation": { homeDefaultViewEvent },
  };
  const exports: Record<string, unknown> = {};
  vm.runInNewContext(compiled, { exports, window, Event, require: (name: string) => {
    if (!(name in modules)) throw new Error(`Unexpected navigation dependency ${name}`);
    return modules[name];
  } });
  const brand = (exports.SurfaceBrand as () => ReactElement)();
  const link = (brand.type as (props: unknown) => ReactElement)(brand.props);
  const onClick = (link.props as { onClick: (event: unknown) => void }).onClick;
  function clickHome() {
    const event = { defaultPrevented: false, button: 0, metaKey: false, ctrlKey: false,
      shiftKey: false, altKey: false, currentTarget: { target: "", hasAttribute: () => false },
      preventDefault() { this.defaultPrevented = true; } };
    onClick(event);
    return event.defaultPrevented;
  }
  assert.equal(clickHome(), true);
  assert.equal(overviewEvents, 0);
  assert.deepEqual(pushes, []);
  assert.equal(typeof continueNavigation, "function");
  continueNavigation!();
  assert.equal(overviewEvents, 1);
  assert.deepEqual(pushes, ["/"]);
  allowDeparture = true;
  window.location.pathname = "/goals";
  assert.equal(clickHome(), false);
  assert.equal(overviewEvents, 2);
  assert.deepEqual(pushes, ["/"], "allowed navigation remains with Next Link");
});
