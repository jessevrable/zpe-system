DOC_ID: ZPE-COMPETITION-000
DOC_TITLE: Competition Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 0.3
CREATED_DATE: 2026-06-30
LAST_UPDATED: 2026-10-29
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- COMPETITION_DOMAIN_SOURCE_INDEX
- COMPETITION_DOMAIN_SOURCE_DISCOVERY
- COMPETITION_DOC_ID_FAMILY_CONTROL
- COMPETITION_CONTRACT_ROUTING
- COMPETITION_SOURCE_CREATION_GUARDRAILS

OWNS:
- COMPETITION_DOMAIN_SOURCE_INDEX_PURPOSE
- COMPETITION_DOMAIN_DISCOVERY_ROUTING
- COMPETITION_DOMAIN_CONTRACT_INDEX_ENTRIES
- COMPETITION_DOMAIN_NUMBERING_STATUS_ENTRIES
- COMPETITION_DOMAIN_INDEX_MAINTENANCE_RULES
- COMPETITION_DOMAIN_INDEX_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- COMPETITION_ENGINE_BEHAVIOR
- LEADERBOARD_BEHAVIOR
- STANDINGS_BEHAVIOR
- HOME_PODIUM_BEHAVIOR
- HALL_OF_FAME_BEHAVIOR
- PARTICIPANT_ELIGIBILITY_RULES
- SCORING_MODEL_RULES
- FINALIZATION_LOCK_RULES
- AUTHORIZATION_BEHAVIOR
- ACTIVITY_METRIC_MEANING
- GOAL_BEHAVIOR
- FORMULA_SEMANTICS
- OUTPUT_CONSUMPTION_BEHAVIOR
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- SECURITY_RULES
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-DOMAINS-000

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- COMPETITION
- LEADERBOARD
- STANDINGS
- HALL_OF_FAME
- DOMAIN_INDEX
- SOURCE_DISCOVERY
- AI_RETRIEVAL

---

SECTION_ID: COMPETITION_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- COMPETITION_DOMAIN_SOURCE_INDEX
- COMPETITION_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
This index provides the maintained retrieval-first route for competition-domain source documents in the `ZPE-COMPETITION` DOC_ID family.

DOCTRINE:
Competition-domain source documents are current only when they exist under `10-domains/competition/` and are routed through this index, the repository source index, the domain source index, and the dependency map.

DOCTRINE:
This index routes competition-domain source discovery. It does not define competition behavior, scoring behavior, leaderboard behavior, visibility authorization, page implementation, storage design, or runtime execution.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_COMPETITION_DOMAIN_INDEX_BEFORE_COMPETITION_DOC_WORK
APPLIES_TO:
- COMPETITION_SOURCE_DOCUMENT_CREATION
- COMPETITION_SOURCE_DOCUMENT_MODIFICATION
- COMPETITION_SOURCE_PLACEMENT_REVIEW
STATEMENT: Competition-domain source work must review this index before assigning a `ZPE-COMPETITION` DOC_ID, creating a competition source document, moving a competition source document, or claiming a competition-domain authority lane.
RATIONALE: Competition behavior touches activity metrics, time periods, goals, computation, outputs, authorization, lifecycle, Home, and future page-definition surfaces.
ENFORCEMENT: If this index is stale, missing, or contradictory, stop and repair routing before making binding competition claims.

---

SECTION_ID: COMPETITION_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- COMPETITION_DOMAIN_SOURCE_DISCOVERY
- COMPETITION_CONTRACT_ROUTING

DISCOVERY_ROUTE:
ROUTE_ID: COMPETITION_DOMAIN_PRIMARY_ROUTE
READ_FIRST:
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
READ_NEXT:
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
READ_VERIFY_WITH:
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
ROUTES_SOURCE_FOR:
- competition engine authority
- leaderboard and standings authority
- primary active competition selection
- Home competition podium preview source boundary
- Hall of Fame competition result boundary
- participant eligibility boundary
- scoring input boundary
- scoring model family boundary
- ranking and tie behavior boundary
- finalization and lock behavior boundary
- competition setup authority boundary
- competition audit/history future source needs

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_INDEX_DOES_NOT_REPLACE_OWNING_CONTRACTS
APPLIES_TO:
- COMPETITION_DOMAIN_SOURCE_DISCOVERY
- AI_RESPONSES
STATEMENT: This index does not replace direct reading of ACTIVE owning competition-domain contracts when binding behavior, authority, or routing claims are made.
RATIONALE: The index routes discovery only.
ENFORCEMENT: Binding competition behavior claims must cite or rely on the directly owning competition source document.

---

SECTION_ID: COMPETITION_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- COMPETITION_DOMAIN_CONTRACT_INDEX_ENTRIES
- COMPETITION_DOC_ID_FAMILY_CONTROL

CONTRACT_ENTRY:
ROUTED_DOC_ID: ZPE-COMPETITION-000
ROUTED_DOC_TITLE: Competition Domain Source Index
CURRENT_PATH: 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
HISTORICAL_OLD_PATH: NONE
ROUTED_STATUS: CURRENT_ACTIVE_INDEX
OWNERSHIP_SUMMARY: Routes competition-domain source discovery and DOC_ID family control.
PRIMARY_ROUTING_USE: Read before competition-domain source creation, modification, movement, routing, or placement claims.

CONTRACT_ENTRY:
ROUTED_DOC_ID: ZPE-COMPETITION-001
ROUTED_DOC_TITLE: Competition and Leaderboard Authority Contract
CURRENT_PATH: 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
HISTORICAL_OLD_PATH: NONE
ROUTED_STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines source-only competition engine, leaderboard, standings, Home podium preview, Hall of Fame, participant eligibility, scoring input, scoring model family, ranking/tie, finalization/lock, setup, and audit/history authority boundaries.
PRIMARY_ROUTING_USE: Read before defining or interpreting competition behavior, leaderboard behavior, competition setup, competition visibility, participant eligibility, scoring inputs, scoring model families, standings, podium previews, Hall of Fame results, finalization locks, or competition audit/history future source needs.

ACTIVE_AMENDMENT_CONTEXT:
ROUTED_DOC_ID: ZPE-BUILD-088
CURRENT_PATH: 20-build-readiness/ZPE-BUILD-088_COMPETITION_SETUP_SCORING_AND_RESULTS_IMPLEMENTATION_SCOPE_AMENDMENT.md
ROUTED_STATUS: CURRENT_ACTIVE_SCOPED_AMENDMENT
OWNERSHIP_SUMMARY: Adopted bounded Setup, contest-local count entry, exact unit/goal-progress points, four-goal bonus, activation snapshots, cutoff, live Leaderboard and separate finalized Results amendment. This BUILD-family source retains its existing DOC_ID/path and controls only its enumerated exceptions after the approved activation merge.
PRIMARY_ROUTING_USE: Read with COMPETITION-001 and named adjacent owners for the active scoped first-workflow contract. Source activation completes on the approved promotion merge; a separate human runtime invocation is still required, and unlisted owning scope remains unchanged.

---

SECTION_ID: COMPETITION_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- COMPETITION_DOC_ID_FAMILY_CONTROL

NUMBERING_STATUS:
NUMBERED_DOC_ID: ZPE-COMPETITION-000
NUMBERING_STATE: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
NOTES: Created-current competition-domain index. No historical APP path exists.

NUMBERING_STATUS:
NUMBERED_DOC_ID: ZPE-COMPETITION-001
NUMBERING_STATE: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
NOTES: Created-current competition-domain authority contract. No historical APP path exists.

NUMBERING_STATUS:
NUMBERED_DOC_ID: ZPE-COMPETITION-002
NUMBERING_STATE: NEXT_UNASSIGNED
PATH: NONE
NOTES: Next available competition-domain DOC_ID after `ZPE-COMPETITION-001`.

RULE_TYPE: REQUIREMENT
RULE_ID: COMPETITION_DOMAIN_INDEX_UPDATED_WITH_COMPETITION_DOC_CHANGES
APPLIES_TO:
- COMPETITION_SOURCE_DOCUMENT_CREATION
- COMPETITION_SOURCE_DOCUMENT_MOVEMENT
- COMPETITION_SOURCE_DOCUMENT_SUPERSESSION
STATEMENT: This index must be updated when a competition-domain source document is created, moved, renamed, superseded, archived, or assigned a new DOC_ID.
RATIONALE: Retrieval-first discovery requires the domain index to remain current.
ENFORCEMENT: Source changes that affect competition-domain routing are incomplete until this index and repository routing are aligned.

---

SECTION_ID: COMPETITION_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPETITION_DOMAIN_SOURCE_INDEX
- SOURCE_CHANGE_CONTROL

MAINTENANCE_RULE:
This index may route competition source documents, competition DOC_ID status, and competition source discovery only.

MAINTENANCE_RULE:
This index must not be used to smuggle scoring formulas, leaderboard ranking implementation, UI layout, page shell requirements, storage schema, authorization implementation, security rules, tests, generated inventory, or runtime execution.

MAINTENANCE_RULE:
Created-current competition-domain source must not invent historical APP paths, historical APP DOC_ID lineage, migration source ancestry, or implied implementation readiness.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_INDEX_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- COMPETITION_DOMAIN_SOURCE_INDEX
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of this index does not authorize implementation planning, implementation execution, route creation, frontend work, backend work, schema work, security-rule work, tests, generated inventory staging, deployment work, approval, merge, auto-approval, or auto-merge.
RATIONALE: Source routing and implementation approval are separate governance controls.
ENFORCEMENT: Stop at source-definition level unless a future exact human approval and owning source authorize the defined implementation scope.

---

SECTION_ID: COMPETITION_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- COMPETITION_DOMAIN_INDEX_ACCEPTANCE_CHECK
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index establishes the `ZPE-COMPETITION` DOC_ID family.
- The index identifies `ZPE-COMPETITION-000` as the active competition-domain source index.
- The index identifies `ZPE-COMPETITION-001` as the active competition and leaderboard authority contract.
- The index names `ZPE-COMPETITION-002` as the next unassigned competition-domain DOC_ID.
- The index routes competition-domain behavior through directly owning competition source.
- The index states it does not own competition behavior, scoring behavior, leaderboard behavior, visibility authorization, schema, UI, or implementation.
- The index blocks historical APP lineage invention for created-current competition source.
- The index preserves human review and implementation approval boundaries.

VALIDATION_NOTE:
This document is valid when future AI sessions can find the competition-domain source family without relying on prior chat memory, file guessing, or implementation observation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- COMPETITION_DOMAIN_SOURCE_INDEX
- AI_RETRIEVAL_GUIDANCE

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_SOURCE_CURRENT_ONLY_WHEN_INDEX_ROUTED
APPLIES_TO:
- COMPETITION_DOMAIN_SOURCE_DISCOVERY
- SOURCE_TRUTH
STATEMENT: Competition source documents are current retrieval-first source only when their target `ZPE-COMPETITION` documents exist at target paths and are routed through this index, the repository source index, the domain source index, and the dependency map.
RATIONALE: Competition behavior is cross-domain and must remain explicitly routed.
ENFORCEMENT: If routing is missing or contradictory, name the routing gap before making binding competition claims.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- COMPETITION_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: This competition-domain index routes competition source discovery but does not own behavior defined by competition contracts or adjacent domain contracts.
RATIONALE: Indexes prevent retrieval drift but must not become duplicate doctrine.
ENFORCEMENT: Use the directly owning competition contract and adjacent source documents for binding behavior or authority claims.
