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

The repo contains GitHub Actions workflows intended to become the preferred phone-first execution layer.

Current workflows:

| Workflow | Purpose |
|---|---|
| `Validate Source Repo` | Validation + inventory + overlap + graph + vocab |
| `Run ZPE Patch Tool` | Legacy patch preview; intentionally dry-run only |
| `ZPE Source Ops` | Multi-operation Source Ops runner |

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

---

# Future Expansion Areas

Potential future tooling:

- semantic overlap detection
- doctrine conflict detection
- source maturity tracking
- section-level checksums
- PR auto-review comments
- AI retrieval bundles
- branch/PR automation
- graph visualization UI
- agent-assisted routing review