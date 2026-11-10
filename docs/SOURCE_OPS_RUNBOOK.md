# ZPE Source Ops Runbook

STATUS: ACTIVE
PURPOSE: Human-readable operating guide for ZPE source maintenance tooling.
AUTHORITY_LIMIT: WORKFLOW_GUIDANCE_ONLY_NOT_DOCTRINE

---

# Core Principle

The source repo is treated as governed architecture infrastructure rather than unmanaged markdown.

All source mutations should:

- Prefer smallest-safe edits.
- Preserve unrelated content.
- Use deterministic tooling when possible.
- Produce reviewable diffs.
- Generate validation and governance reports after structural changes.

---

# Governance Adjudication Policy

Governance adjudication policy is controlled by:

- `00-source-control/ZPE-006_GOVERNANCE_ADJUDICATION_POLICY_DOCTRINE.md`

Operational tooling, governance interpretation, governance classification behavior, governance refinement behavior, and governance adjudication infrastructure should remain aligned to ZPE-006.

This runbook does not define canonical governance adjudication authority.

---

# Primary Tooling

| Tool | Purpose |
|---|---|
| `zpe_apply_patch_request.py` | Canonical single-operation governed patch request execution for ZPE-PATCH-001 operation types |
| `zpe_apply_patch_request_multi.py` | Canonical multi-operation governed patch request execution for ZPE-PATCH-001 operation types |
| `zpe_patch.py` | Legacy dry-run-only anchor/list patch preview tool; not the canonical governed source mutation path |
| `zpe_create_source.py` | Safe creation of new docs from chunk manifests |
| `zpe_validate_source.py` | Validate metadata and SECTION_ID uniqueness |
| `zpe_inventory.py` | Generate machine-readable repo inventory |
| `zpe_overlap_check.py` | Detect likely ownership overlap |
| `zpe_route_impact.py` | Estimate affected indexes/routing surfaces |
| `zpe_doc_graph.py` | Generate relationship graph |
| `zpe_vocab_check.py` | Detect vocabulary drift and forbidden phrasing |
| `zpe_source_ops.py` | Recommend workflow/tool execution order |
| `zpe_governance_pipeline.py` | Run ordered governance checks and retain raw aggregate status |
| `zpe_source_discovery.py` | Shared pruned Markdown discovery and metadata-based, unambiguous DOC_ID lookup |
| `zpe_required_reading_packet.py` | Build source reading context and flag stale generated context |
| `zpe_source_complexity_review.py` | Report source complexity diagnostics for review |
| `zpe_section_checksum.py` | Generate section-level checksums |

## Patch Tool Boundary

`ZPE-PATCH-001` is the controlling doctrine for governed patch requests. Canonical governed patching is limited to the operation types approved there and should use `zpe_apply_patch_request.py` or `zpe_apply_patch_request_multi.py`.

`zpe_patch.py` predates the current patch request doctrine and supports anchor/list-style operations that are not approved ZPE-PATCH-001 operation types. It may be used only as a legacy preview aid unless and until those operation types are approved by doctrine and fixture-backed validation.

---

# Common Workflows

## New Doc Workflow

```bash
python tools/zpe_source_ops.py workflow new-doc
```

## Patch Existing Doc Workflow

```bash
python tools/zpe_source_ops.py workflow patch-existing-doc
```

For governed source mutation, prefer patch request manifests executed by `zpe_apply_patch_request.py` or `zpe_apply_patch_request_multi.py`.

## Full Repo Audit

```bash
python tools/zpe_source_ops.py workflow audit-repo
```

## Phone Workflow

```bash
python tools/zpe_source_ops.py workflow phone-workflow
```

---

# GitHub Actions

The repo contains these GitHub Actions validation and review workflows. Workflow success is evidence, not approval.

Current workflows:

| Workflow | Purpose |
|---|---|
| `Validate Source Repo` | Validation + inventory + overlap + graph + vocab |
| `Run ZPE Patch Tool` | Legacy patch preview; intentionally dry-run only |
| `ZPE Source Ops` | Multi-operation Source Ops runner |
| `Governance Pipeline` | PR governance reports, pinned technical comparison, and raw findings |
| `PR Review Packet` | Review packet and source-read evidence checks |
| `Run PR_AUTO Governance` | One-input manual governance validation for a PR |
| `ZPE Command Runner` | Fixed validation commands and PR_AUTO routing |
| `App CI` | Aggregate isolated app unit tests, lint, typecheck, and production build |

See [app CI checks](../app/docs/ci-checks.md) for the exact aggregate and the explicit integration-test exclusions. No browser, emulator, live-data smoke, deployment, or production-write check is implied by the unit gate.

Recommended phone workflow:

1. Open GitHub app.
2. Open repo.
3. Open Actions tab.
4. Run desired workflow.
5. Review generated artifacts.
6. Review diffs before merge.

---

# Generated Outputs

Generated reports are intentionally separated from doctrine.

Generated outputs belong under:

```text
80-generated-inventory/
```

These outputs are:

- navigation aids
- governance aids
- diagnostics
- review artifacts

They are NOT authoritative doctrine.

The checked-in `latest_*` reports are retained historical evidence, not a live status board. In particular, the saved snapshot dated 2026-05-22 describes its recorded `git_sha`, not today's checkout. Do not quote its `SAFE` status as current approval. History and archives must not be deleted to make governance look clean.

For current review evidence, run the pipeline on the exact review tree:

```bash
python -m unittest discover -s tests -p 'test_*.py' -v
python tools/zpe_reporting_fixture_check.py
python tools/zpe_pr_auto_workflow_contract_check.py
python tools/zpe_governance_pipeline.py --target README.md --change-summary "Repository tooling review" --change-type PR_GOVERNANCE_VALIDATION --fail-on-warning
```

Replace `README.md` with the source-routed target when appropriate. Preserve logs, exact commit and worktree changes, options, input history, all findings, and nonzero exit codes. A `BLOCKED` warning aggregate is not a clean pass. An overlap count is a review queue, not a count of documents to delete. Separate actual defects from inherited diagnostics using the same tooling and history on both trees.

`zpe_required_reading_packet.py` omits generated context when the saved snapshot commit is missing or different from the checkout. Matching commits alone do not prove an artifact's freshness, especially in a dirty tree. Regenerate the pipeline and inspect report provenance before relying on it.

Generated files are not committed as part of routine cleanup without explicit artifact-scope approval. Before commit, inspect `git status` and preserve newly generated evidence outside the source tree before restoring only the generated files produced by that validation run. Do not use broad cleanup commands on an existing worktree containing someone else's work.

## Source discovery and acceptance evidence

Shared discovery prunes dependency, build output, generated-report, test, and fixture trees before descent. Archived source stays in inventory for traceability; stale-route cleanup continues to exclude the archive. Existing source documents and archived copies are not deleted or reclassified.

DOC_ID lookup prefers a unique ACTIVE metadata record to a superseded copy. Explicit file paths still permit inspecting a historical record. Multiple equally eligible records fail with an ambiguity instead of selecting by directory order, version, or recency. Full reading, neighborhood, and mutation packets stop if their global DOC_ID index is ambiguous, even when the primary target is an exact path; direct-path inspection alone does not resolve competing references. This is retrieval guidance only: scope, supersession, amendments, and owning source remain controlling under ZPE-002.

Scoped `*_ACCEPTANCE_CHECK` sections count as acceptance evidence only with an approved VALIDATION/CHECKLIST type, meaningful scope, and criteria in the same section. Fenced examples, comments, duplicate fields/IDs, and placeholder or name-only blocks do not qualify. Legacy literal `FINAL_RULE`/`ACCEPTANCE_CHECK` handling remains compatible. These checks do not approve source or replace full structural validation.

## Bounded source validation

The default source validator retains its four-field metadata and duplicate-section checks. For selected changed formal sources, use:

```bash
python tools/zpe_validate_source.py <source-path> --strict --repo-root .
```

Strict mode checks the 18 SPEC-1 metadata fields in the header and resolves exact `DOC_ID.SECTION_ID` or `DOC_ID.RULE_ID` targets in `AMENDS` and `CHANGE_TARGET`. It does not prove semantic authority or full grammar compliance. Whole-document references, named scopes, and explicitly future references are outside that target check; extended qualified syntax fails as unsupported rather than being silently accepted.

The repaired B060 and B069 sources have focused regression coverage. This does not enable a global strict gate: inherited lifecycle metadata omissions and extended target syntax elsewhere require separate review before broad adoption. Do not populate unknown metadata, remove dependencies, or change source meaning merely to make a validator pass.

## Interpreting overlap and complexity context

Overlap reports include each owner's declared status, lifecycle context, and unchanged base severity. Complexity reports include source status and status counts alongside unchanged scores and policy classifications. Historical and draft rows remain visible; their presence does not make them current controlling authority. Unknown status needs source review. These additions do not authorize source changes or promise lower warning counts.

An overlap approval now requires an exact version-1 owner binding containing `DOC_ID`, repository-relative `path`, and `STATUS` for every owner. Missing, malformed, or mismatched bindings return the finding to review. A review exception cannot downgrade a HIGH base severity. The eight legacy exception reasons remain preserved but are unbound review evidence, not newly granted approvals. New bindings require reviewed approval evidence; copying today's inventory is not approval. Binding consistency cannot authenticate a reviewer or detect every semantic change when the owner identities stay the same.

---

# Separate Future Work

Possible future work requiring its own scope:

- semantic overlap detection
- graph visualization UI
- reviewed correction of genuine source-structure or ownership findings
- provisioned emulator and browser integration CI

Conflict heuristics, maturity reports, checksums, PR reporting, and retrieval packets already exist. Their output remains evidence, not autonomous source-change authority.
