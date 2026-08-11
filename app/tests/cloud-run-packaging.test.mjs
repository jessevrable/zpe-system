import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

test("Cloud Run package uses standalone pnpm output and public build inputs", () => {
  const dockerfile = read("Dockerfile");
  const nextConfig = read("next.config.mjs");
  const pnpmWorkspace = read("pnpm-workspace.yaml");

  assert.match(nextConfig, /output:\s*["']standalone["']/);
  assert.match(dockerfile, /corepack prepare pnpm@11\.6\.0 --activate/);
  assert.match(
    dockerfile,
    /COPY package\.json pnpm-lock\.yaml pnpm-workspace\.yaml \.\//,
  );
  assert.match(dockerfile, /pnpm install --frozen-lockfile/);
  assert.match(dockerfile, /\.next\/standalone/);
  assert.match(dockerfile, /HOSTNAME=0\.0\.0\.0/);
  assert.match(dockerfile, /PORT=8080/);
  assert.match(dockerfile, /USER node/);

  for (const name of [
    "NEXT_PUBLIC_FIREBASE_API_KEY",
    "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    "NEXT_PUBLIC_FIREBASE_APP_ID",
    "NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE",
  ]) {
    assert.match(dockerfile, new RegExp(`ARG ${name}`));
  }

  assert.match(
    dockerfile,
    /NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE !== 'firestore'/,
  );

  for (const dependency of [
    "@firebase/util@1.15.1",
    "esbuild@0.28.1",
    "protobufjs@7.6.5",
    "sharp@0.34.5",
    "unrs-resolver@1.12.2",
  ]) {
    assert.ok(
      pnpmWorkspace.includes(`"${dependency}": true`),
      `unreviewed dependency build policy: ${dependency}`,
    );
  }

  assert.doesNotMatch(pnpmWorkspace, /dangerouslyAllowAllBuilds/);
});

test("server credential path is attached ADC only", () => {
  const admin = read("src/server/firebase/admin.ts");
  const activityRoute = read("src/app/api/august-mvp/activity-truth/route.ts");
  const combined = `${admin}\n${activityRoute}`;
  const forbiddenInputs = [
    ["ZPE_ACTIVITY_TRUTH_FIRESTORE", "ACCESS_TOKEN"].join("_"),
    ["ZPE_ACTIVITY_TRUTH_FIRESTORE", "SERVICE_ACCOUNT_JSON"].join("_"),
    ["ZPE_ACTIVITY_TRUTH_FIRESTORE", "CLIENT_EMAIL"].join("_"),
    ["ZPE_ACTIVITY_TRUTH_FIRESTORE", "PRIVATE_KEY"].join("_"),
    ["GOOGLE_APPLICATION", "CREDENTIALS"].join("_"),
    "createSign(",
    "cert(",
  ];

  assert.match(admin, /applicationDefault\(\)/);
  assert.match(admin, /firebaseAdminCredential\.getAccessToken\(\)/);
  assert.match(activityRoute, /getFirebaseAdminAccessToken\(\)/);

  for (const input of forbiddenInputs) {
    assert.equal(combined.includes(input), false, `forbidden credential input: ${input}`);
  }
});

test("container and source ignore files exclude environment credentials", () => {
  const dockerignore = read(".dockerignore");
  const repositoryIgnore = read("../.gitignore");

  for (const pattern of [
    ".env.*",
    "application_default_credentials.json",
    "*service-account*.json",
    "*.pem",
    "*.key",
  ]) {
    assert.ok(dockerignore.includes(pattern), `Docker context missing ${pattern}`);
    assert.ok(repositoryIgnore.includes(pattern), `repository ignore missing ${pattern}`);
  }
});

test("deployment configuration remains one exact merged-main service", () => {
  const cloudbuild = read("cloudbuild.yaml");
  const operations = read("docs/cloud-run-operations.md");

  assert.match(cloudbuild, /deploy\n\s+- zpe-system/);
  assert.match(cloudbuild, /--project=zpe1-21505/);
  assert.match(cloudbuild, /--region=us-central1/);
  assert.match(cloudbuild, /--service-account=zpe-cloud-run-runtime@zpe1-21505\.iam\.gserviceaccount\.com/);
  assert.match(cloudbuild, /--min=0/);
  assert.match(cloudbuild, /--max=3/);
  assert.match(operations, /branch regex: `\^main\$`/);
  assert.match(operations, /Phase B stop gate/);
  assert.match(operations, /roles\/datastore\.user/);
  assert.match(operations, /roles\/firebaseauth\.admin/);
  assert.doesNotMatch(operations, /roles\/firebaseauth\.editor/);
});
