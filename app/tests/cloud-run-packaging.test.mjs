import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8").replace(
    /\r\n?/g,
    "\n",
  );
}

function countMatches(value, pattern) {
  return [...value.matchAll(pattern)].length;
}

test("clean Git release export preserves the Docker public-assets copy source", () => {
  const repositoryRoot = fileURLToPath(new URL("../../", import.meta.url));
  // An explicit ref lets the same regression demonstrate the pre-repair failure.
  const ref = process.env.ZPE_PACKAGING_REF ?? "HEAD";
  const directory = mkdtempSync(join(tmpdir(), "zpe-clean-export-"));

  try {
    const archive = join(directory, "source.tar");
    execFileSync("git", ["archive", "--format=tar", `--output=${archive}`, ref, "app", ".gitignore"], {
      cwd: repositoryRoot,
    });
    execFileSync("tar", ["-xf", archive, "-C", directory]);
    const appRoot = join(directory, "app");
    const publicRoot = join(appRoot, "public");
    const dockerfile = readFileSync(join(appRoot, "Dockerfile"), "utf8");

    assert.match(dockerfile, /COPY --from=builder --chown=node:node \/app\/public \.\/public/);
    assert.ok(existsSync(publicRoot), `clean export ${ref} lacks app/public required by Docker COPY`);
    assert.ok(statSync(publicRoot).isDirectory(), "Docker public copy source must be a directory");
    assert.equal(existsSync(join(appRoot, "node_modules")), false);
    assert.equal(existsSync(join(appRoot, ".next")), false);

    // Exercise a real directory copy from exported source, with no checkout residue.
    const runnerPublic = join(directory, "runner-public");
    cpSync(publicRoot, runnerPublic, { recursive: true });
    assert.ok(statSync(runnerPublic).isDirectory());
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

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
  const buildAccount =
    "zpe-cloud-build-deployer@zpe1-21505.iam.gserviceaccount.com";
  const runtimeAccount =
    "zpe-cloud-run-runtime@zpe1-21505.iam.gserviceaccount.com";

  assert.notEqual(buildAccount, runtimeAccount);
  assert.equal(
    countMatches(
      cloudbuild,
      /^serviceAccount: projects\/zpe1-21505\/serviceAccounts\/zpe-cloud-build-deployer@zpe1-21505\.iam\.gserviceaccount\.com$/gm,
    ),
    1,
  );
  assert.equal(countMatches(cloudbuild, /^\s*serviceAccount:/gm), 1);
  assert.doesNotMatch(cloudbuild, /639744871483-compute@developer\.gserviceaccount\.com/);
  assert.doesNotMatch(cloudbuild, /639744871483@cloudbuild\.gserviceaccount\.com/);
  assert.equal(countMatches(cloudbuild, new RegExp(runtimeAccount.replaceAll(".", "\\."), "g")), 1);
  assert.match(cloudbuild, /--service-account=zpe-cloud-run-runtime@zpe1-21505\.iam\.gserviceaccount\.com/);

  assert.deepEqual(
    [...cloudbuild.matchAll(/^  - id: (.+)$/gm)].map((match) => match[1]),
    ["build-zpe-system", "push-zpe-system", "deploy-zpe-system"],
  );
  assert.match(cloudbuild, /^    dir: app$/m);
  assert.match(cloudbuild, /^      - --file=Dockerfile$/m);
  for (const substitution of [
    "_NEXT_PUBLIC_FIREBASE_API_KEY",
    "_NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    "_NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    "_NEXT_PUBLIC_FIREBASE_APP_ID",
  ]) {
    assert.match(cloudbuild, new RegExp(`\\$\\{${substitution}\\}`));
  }
  assert.match(cloudbuild, /NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE=firestore/);

  assert.equal(countMatches(cloudbuild, /^      - deploy$/gm), 1);
  assert.equal(countMatches(cloudbuild, /^      - zpe-system$/gm), 1);
  assert.match(cloudbuild, /deploy\n\s+- zpe-system/);
  assert.equal(
    countMatches(
      cloudbuild,
      /us-central1-docker\.pkg\.dev\/zpe1-21505\/cloud-run-source-deploy\/zpe-system:\$COMMIT_SHA/g,
    ),
    3,
  );

  assert.match(cloudbuild, /--project=zpe1-21505/);
  assert.match(cloudbuild, /--region=us-central1/);
  assert.equal(countMatches(cloudbuild, /^      - --cpu=1$/gm), 1);
  assert.equal(countMatches(cloudbuild, /^      - --memory=512Mi$/gm), 1);
  assert.equal(countMatches(cloudbuild, /^      - --cpu-throttling$/gm), 1);
  assert.equal(countMatches(cloudbuild, /^      - --concurrency=80$/gm), 1);
  assert.equal(countMatches(cloudbuild, /^      - --timeout=300$/gm), 1);
  assert.match(cloudbuild, /--min=0/);
  assert.match(cloudbuild, /--max=3/);
  assert.match(cloudbuild, /--port=8080/);
  assert.match(cloudbuild, /--revision-suffix=\$SHORT_SHA/);
  assert.match(cloudbuild, /--labels=zpe-source-commit=\$COMMIT_SHA/);
  assert.match(cloudbuild, /^options:\n  logging: CLOUD_LOGGING_ONLY$/m);
  assert.doesNotMatch(
    cloudbuild,
    /logsBucket|availableSecrets|secretEnv|secretmanager|credentials|\.json|\.pem|\.key|roles\//i,
  );

  assert.match(operations, new RegExp(buildAccount.replaceAll(".", "\\.")));
  assert.match(operations, /gs:\/\/zpe1-21505_us-central1_cloudbuild\b/);
  assert.match(operations, /gs:\/\/zpe1-21505_us-central1_cloudbuild\/source\b/);
  assert.match(operations, /delete source objects after 7 days/i);
  assert.match(operations, /uniform bucket-level access/i);
  assert.match(operations, /public access prevention/i);
  for (const role of [
    "roles/logging.logWriter",
    "roles/artifactregistry.writer",
    "roles/iam.serviceAccountUser",
    "roles/storage.objectViewer",
    "roles/run.developer",
    "roles/datastore.user",
  ]) {
    assert.ok(operations.includes(role), `operations record missing ${role}`);
  }
  assert.match(operations, /Conditional `roles\/storage\.objectViewer`/);
  assert.match(operations, /separate owner-approved IAM mutation/);
  assert.match(operations, /post-create IAM review/i);
  assert.match(operations, /explicit trigger service account/i);
  assert.match(operations, /account selected in trigger configuration controls trigger-invoked build/);
  assert.match(operations, /ignores the YAML `serviceAccount` field/);
  assert.match(operations, /Compute default account and legacy Cloud Build account are not selected/);
  assert.match(operations, /branch regex: `\^main\$`/);
  assert.match(operations, /Phase B stop gate/);
  const runtimeSection = operations.match(
    /### Runtime account\n([\s\S]*?)\n### First Cloud Run service creation/,
  )?.[1];
  assert.ok(runtimeSection, "operations record missing runtime account section");
  assert.ok(
    runtimeSection.includes("`projects/zpe1-21505/roles/zpeRuntimeAuthSession`"),
    "runtime Auth plan must use the exact project IAM custom role",
  );
  assert.deepEqual(
    [...runtimeSection.matchAll(/\b(firebaseauth\.[A-Za-z0-9_.]+)\b/g)]
      .map((match) => match[1])
      .sort(),
    ["firebaseauth.users.createSession", "firebaseauth.users.get"],
    "runtime Auth plan must contain exactly the two reviewed permissions",
  );
  assert.deepEqual(
    [...runtimeSection.matchAll(/`(resource\.name[^`]*)`/g)]
      .map((match) => match[1]),
    ['resource.name=="projects/zpe1-21505/databases/(default)"'],
    "runtime Firestore plan must retain exactly the default-database condition",
  );
  assert.doesNotMatch(operations, /roles\/firebaseauth\.(?:admin|editor)/);
});
