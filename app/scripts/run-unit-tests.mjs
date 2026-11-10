import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

export const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// Deliberate integration boundaries, not a list of unit tests to remember to run.
export const integrationTests = {
  "tests/activity-rendered-browser.test.mjs": "browser harness",
  "tests/agency-setup-rendered-browser.test.mjs": "browser harness",
  "tests/competition-activity-browser.test.mjs": "browser harness",
  "tests/competition-rendered-browser.test.mjs": "browser harness",
  "tests/goals-management-rendered-browser.test.mjs": "browser harness",
  "tests/home-admin-rendered-browser.test.mjs": "browser harness",
  "tests/official-goals-workflow-browser.test.mjs": "browser harness",
  "tests/setup-header-rendered-browser.test.mjs": "browser harness",
  "tests/agency-setup-deletion-emulator.test.ts": "loopback Firestore emulator integration",
};

export function discoverTests(root = appRoot) {
  const found = [];
  function visit(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (["node_modules", ".next", ".git", "out"].includes(entry.name)) continue;
      const path = join(directory, entry.name);
      if (entry.isDirectory()) visit(path);
      else if (/\.test\.(?:[cm]?js|tsx?)$/.test(entry.name)) {
        found.push(relative(root, path).replaceAll("\\", "/"));
      }
    }
  }
  visit(root);
  return found.sort();
}

export function testPlan(root = appRoot) {
  const plan = { server: [], client: [], plain: [], excluded: [] };
  for (const path of discoverTests(root)) {
    if (Object.hasOwn(integrationTests, path)) {
      plan.excluded.push(path);
    } else if (/browser|emulator|smoke/i.test(path)) {
      throw new Error(`Unclassified integration test: ${path}. Review its safety boundary first.`);
    } else if (/\.[cm]?js$/.test(path)) {
      plan.plain.push(path);
    } else {
      const source = readFileSync(join(root, path), "utf8");
      // Presentation tests need React's normal exports, not the react-server condition.
      const group = path.endsWith(".tsx") || /["']react-dom\/server["']/.test(source)
        ? "client" : "server";
      plan[group].push(path);
    }
  }
  return plan;
}

export function runUnitTests() {
  const plan = testPlan();
  if (process.argv.includes("--list")) {
    console.log(JSON.stringify(plan, null, 2));
    return 0;
  }
  for (const path of plan.excluded) console.log(`EXCLUDED ${path}: ${integrationTests[path]}`);
  let failed = false;
  for (const group of ["plain", "server", "client"]) {
    const paths = plan[group];
    if (!paths.length) continue;
    console.log(`Running ${paths.length} ${group} unit test files`);
    const args = group === "plain" ? [] : ["--import", "tsx"];
    if (group === "server") args.unshift("--conditions=react-server");
    const result = spawnSync(process.execPath, [...args, "--test", ...paths], {
      cwd: appRoot, stdio: "inherit", shell: false,
    });
    if (result.error) console.error(result.error.message);
    if (result.status !== 0) failed = true;
  }
  return failed ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = runUnitTests();
}
