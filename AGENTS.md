# AGENTS.md

## Purpose

This file provides Codex operating guidance for work inside `jessevrable/zpe-system`.

This file is not a formal Zimmerman Performance Engine source document. It does not define ZPE doctrine, architecture truth, source routing, build readiness, implementation authority, or product behavior.

This file has no `DOC_ID` because it is repo-level Codex guidance, not ACTIVE ZPE source doctrine.

If this file conflicts with `README.md` or ACTIVE ZPE source documents, the repository README and ACTIVE source documents control.

## Repository Identity

Repository: `jessevrable/zpe-system`

Use the GitHub repository and current local checkout as the source of truth. Do not rely on chat memory, prior conversations, old uploaded files, local assumptions, or implementation observations as controlling doctrine.

## Current Project Phase

The current operating phase is architecture-definition-first and doctrine-first.

Do not begin implementation planning, Firestore schema design, collection planning, frontend coding, backend coding, security-rule work, deployment planning, or runtime feature implementation unless the human explicitly approves that work and current repository doctrine supports the defined target.

## Required Bootstrap Before Source, Architecture, Build, or Implementation Claims

Before creating, modifying, moving, reclassifying, interpreting, or making binding claims about ZPE source, architecture, build readiness, or implementation readiness:

1. Confirm the target repository is `jessevrable/zpe-system`.
2. Confirm the target branch.
3. Read `README.md`.
4. Read the source-control foundation required by `README.md`:
   - `00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md`
   - `00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md`
   - `00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md`
   - `00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md`
   - `00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md`
   - `00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md`
5. Read repository routing:
   - `01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md`
   - `01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md`
6. Classify the work type before selecting domain or build-readiness source.
7. Use applicable work-type, behavior-topic, authority-lane, domain, build-readiness, source-creation, or dependency-map routes before selecting owning source.
8. Read directly owning and related source documents before making binding claims.
9. Produce a skeleton checkpoint before generating a full new source document.
10. Verify changed files by reading them back after edits.

## Human Review Boundary

Do not auto-approve, auto-merge, self-approve, or treat workflow success as approval.

Workflow success is evidence only. It does not approve doctrine, source promotion, implementation planning, implementation execution, or merge.

Human approval remains required for the defined scope. An explicit owner task verified under ACTIVE ZPE-GIT-001 may cover candidate writes, prerequisite repairs, validation, commits, push, and a draft review PR without repeated repository-level approval for each routine step. Source promotion, merge decisions, protected actions, and implementation planning/execution for a defined target retain their separately required human decisions. Workflow success does not supply any approval.

## Allowed Codex Work Right Now

Codex may assist with:

- repo inspection
- read-only source review
- source contract alignment summaries
- governance tooling review
- scanner and validator improvements
- generated artifact review
- source inventory and routing consistency checks
- PR diff review
- PR summary drafting
- branch-scoped source documentation edits within a verified owner grant after required source routing
- branch-scoped tooling edits within a verified owner grant after required source routing
- test or validation improvements for governance tooling
- documentation hygiene that does not alter doctrine authority

## Disallowed Codex Work Without Explicit Approval

Do not create or modify:

- application runtime behavior
- frontend implementation
- backend implementation
- Firestore schema
- collection design
- security rules
- deployment workflows
- production route guards
- product feature code
- implementation plans
- build execution plans
- repair workflows or auto-fix behavior outside a verified owner-granted scope
- auto-merge behavior

Do not convert readiness evidence, source maturity, governance success, or candidate backlog entries into implementation tasks.

## Source Work Rules

Do not create, edit, move, rename, supersede, or reclassify source unless covered by the actual owner request or a verified owner mission with the correct path area, artifact class, current owner, supported action, and remaining limits.

Before source changes:

1. Classify the change under current source-change doctrine.
2. Confirm target path.
3. Confirm DOC_ID family.
4. Confirm ownership, status, dependencies, and non-owned scope.
5. Confirm affected index, route, and dependency-map updates.
6. Produce a skeleton checkpoint before material new source documents or major rewrites.
7. Read changed files back after editing.

Do not create informal doctrine files inside source-controlled folders.

Do not duplicate active truth.

Do not treat archived, superseded, historical, generated, or old-path files as controlling source unless current repo routing explicitly says to do so.

## Build and Implementation Boundary Rules

Do not begin build planning merely because source appears mature.

Do not infer the next build target from memory, folder order, candidate lists, recent PRs, or enthusiasm.

Read build-readiness source before readiness, target, build, or implementation claims.

Treat readiness evaluation as blocker classification only, not implementation approval.

Stop at alignment or readiness unless the human explicitly approves build planning for a defined target.

Do not write code, design schema, create deployment steps, or execute implementation unless the human explicitly approves implementation execution for a defined target scope.

## Rapid Source Expansion Rules

Treat backlog and candidate items as non-binding planning aids.

Reclassify every candidate through current source and routing before acting.

Do not convert implementation details discovered during source expansion into implementation tasks.

Keep rapid source expansion PRs narrow, source-routed, inspectable, and reviewable.

## Preferred Branch Workflow

Use a dedicated branch for changes.

Before editing, summarize:

- target work type
- required read set
- files inspected
- owning source or route
- proposed files to change
- explicit non-goals

After editing, summarize:

- files changed
- why each file changed
- doctrine added or clarified
- indexes, routes, or maps affected
- validation run
- remaining risks
- human review needed

## Response Discipline

Investigate routine uncertainty and prove necessary corrections within the verified scoped owner task. Escalate unresolved authority, scope expansion, exhausted limits, or a material owner decision with concrete findings; do not infer permission.

For a larger task without a valid grant, prepare one concrete bounded mission approval candidate. Within a valid mission, work toward its outcome and resolve authorized prerequisites rather than requesting a new task for each repair.

When implementation temptation appears, stop and name the approval gap.

When source routing is missing, stale, contradictory, or incomplete, name the exact gap and owning gate. Correct it only when the unchanged mission authorizes that source class/path; otherwise prepare the concrete owner decision and continue independent authorized slices.

Name routing confidence or routing gaps for source, build, and implementation claims.

Treat prior chat memory and implementation observations as non-controlling context.

## Persistent Team Missions

Read ACTIVE ZPE-GIT-001 CODEX_AI_AGENT_OPERATING_PROTOCOL and CODEX_PRE_PR_HARD_STOP_RULES; read ACTIVE ZPE-PATCH-001 WRITE_APPROVAL_BOUNDARIES before patch writes. ZPE-GIT-003 is DRAFT adoption context and grants no authority. Normal work-type and target source routes still apply.

Verify the actual owner instruction in its original trusted channel or a verified parent task. Keep that instruction separate from progress. Parent approval may cover narrow path areas/artifact classes and necessary related files; child work receives exact slices and cannot expand the parent. Agent names, credentials, GitHub identity, copied messages alone, task references, or agent-written approval flags do not establish approval. CI checks reference consistency, not the speaker's identity or the truth of claims.

On resume, refresh repository evidence, verify authority and applicable remaining limits, preserve user work, and coordinate one writer for overlapping files. Relevant source/authority drift stops the affected slice. Unrelated main advancement permits refresh/rebase only if the task already allows it. Exact-SHA and single-attempt restrictions remain binding.

Before PR publication, preserve raw governance and complexity findings, including BLOCKED and nonzero exit codes. Scores and inherited warnings alone do not stop a scoped task. Check new overlap findings for actual authority/source drift; validate every changed formal source and new actionable language/vocabulary findings; obtain independent read-only review of material claims against cited current owning source tied to the exact head. Unresolved actual defects, stale or missing review, and out-of-scope work stop publication. Standing-policy/provenance changes require explicit owner invocation. This operating guidance does not activate DOT, grant an actual task, renew Auth/IAM permissions, authorize current Auth artifact writes, or approve this policy's adoption or merge.

## Final Operating Rule

Codex may help make the repo safer, more consistent, more inspectable, and more governable.

Codex must not move ZPE from source/governance work into product implementation unless the human explicitly approves that transition and current repository doctrine supports the defined target.
