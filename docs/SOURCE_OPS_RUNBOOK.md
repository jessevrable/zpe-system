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

# Primary Tooling

| Tool | Purpose |
|---|---|
| `zpe_patch.py` | Safe section-aware patching of existing docs |
| `zpe_create_source.py` | Safe creation of new docs from chunk manifests |
| `zpe_validate_source.py` | Validate metadata and SECTION_ID uniqueness |
| `zpe_inventory.py` | Generate machine-readable repo inventory |
| `zpe_overlap_check.py` | Detect likely ownership overlap |
| `zpe_route_impact.py` | Estimate affected indexes/routing surfaces |
| `zpe_doc_graph.py` | Generate relationship graph |
| `zpe_vocab_check.py` | Detect vocabulary drift and forbidden phrasing |
| `zpe_source_ops.py` | Recommend workflow/tool execution order |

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
| `Run ZPE Patch Tool` | Manual patch execution |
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
