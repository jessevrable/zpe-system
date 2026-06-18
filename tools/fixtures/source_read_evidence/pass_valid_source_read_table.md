Expected status: PASS
Purpose: Valid source-read table using real current repo paths.

## Source Read Evidence

| Path | DOC_ID | DOC_TITLE | STATUS | Verification method |
| --- | --- | --- | --- | --- |
| `README.md` | `ZPE-000` | `Repository Entrypoint and Source Discovery Protocol` | `ACTIVE` | Direct file read |
| `00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md` | `ZPE-SPEC-1` | `AI-Optimized Source Document Grammar` | `ACTIVE` | Direct file read from current branch |
| `20-build-readiness/ZPE-BUILD-051_SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_CONTRACT.md` | `ZPE-BUILD-051` | `Source Read Evidence Integrity Repair Contract` | `ACTIVE` | git ls-files path check plus metadata header read |

## Source To Section Map

- `ZPE-000`: repository entrypoint evidence.
- `ZPE-SPEC-1`: source document grammar evidence.
- `ZPE-BUILD-051`: repair phase authorization evidence.
