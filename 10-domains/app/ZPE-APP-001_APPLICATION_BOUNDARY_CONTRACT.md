DOC_ID: ZPE-APP-001
DOC_TITLE: Application Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-19
LAST_APPROVED: 2026-05-19
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- APPLICATION_BOUNDARY
- APP_SOURCE_DOMAIN
- APPLICATION_LAYER_CONTROL
- APP_SOURCE_DISCOVERY_BOUNDARY
- APP_IMPLEMENTATION_APPROVAL_BOUNDARY

OWNS:
- APPLICATION_BOUNDARY_PURPOSE
- APP_LAYER_BOUNDARY_RULES
- APP_SOURCE_DOMAIN_RULES
- APP_SOURCE_DISCOVERY_BOUNDARY_RULES
- APP_FOLDER_PLACEMENT_RULES
- APP_REGISTRY_REQUIREMENT_RULES
- APP_CONTRACT_CREATION_SEQUENCE
- APP_IMPLEMENTATION_APPROVAL_BOUNDARY_RULES
- APP_BOUNDARY_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- APP_SOURCE_REGISTRY
- COMPLETE_APP_DOCUMENT_INDEX
- APPLICATION_FEATURE_DEFINITIONS
- APP_RUNTIME_CONTRACTS
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_DESIGN
- BUSINESS_RULE_DEFINITIONS
- RUNTIME_WORKFLOW_DETAILS
- DEPLOYMENT_RUNBOOKS
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-DOMAINS-000
- ZPE-APP-000

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md

SUPERSEDES:
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- APPLICATION_BOUNDARY
- APP_DOMAIN
- APP_SOURCE_CONTROL
- SOURCE_DISCOVERY_BOUNDARY
- IMPLEMENTATION_APPROVAL_BOUNDARY
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: APP_001_MIGRATION_TRACE
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- SOURCE_MIGRATION
- APP_DOMAIN_SOURCE_DISCOVERY

MIGRATION_ACTION:
OPTION_B_RECLASSIFICATION_COMPLETED

MIGRATED_FROM_DOC_ID:
ZPE-APP-001

MIGRATED_FROM_PATH:
app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md

MIGRATED_TO_DOC_ID:
ZPE-APP-001

MIGRATED_TO_PATH:
10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md

MIGRATION_RULE:
ZPE-APP-001 is the current retrieval-first app-domain source for application boundary behavior after creation, read-back verification, and routing through ZPE-APP-000.

MIGRATION_RULE:
The old `app/` path for ZPE-APP-001 is historical trace only after this document is routed current.

MIGRATION_RULE:
This document is a full inline migration of the accepted APP-001 source behavior. It is not a wrapper, placeholder, partial migration stub, or inherits-unchanged reference.

---

SECTION_ID: APPLICATION_BOUNDARY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- APPLICATION_BOUNDARY
- APP_SOURCE_DOMAIN

STATEMENT:
ZPE-APP-001 defines the source boundary for the Zimmerman Performance Engine application domain and establishes what application source documents may control before any app implementation work begins.

GOALS:
- CREATE_APP_SOURCE_DISCOVERY_BOUNDARY
- DEFINE_APP_LAYER_SOURCE_SCOPE
- PREVENT_APP_FOLDER_AUTHORITY_DRIFT
- PREVENT_IMPLEMENTATION_APPROVAL_DRIFT
- PREVENT_SCHEMA_OR_CODE_SMUGGLING
- DEFINE_WHEN_APP_REGISTRY_IS_REQUIRED
- DEFINE_APP_CONTRACT_CREATION_SEQUENCE

NON_GOALS:
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_IMPLEMENTATION
- DEFINE_BACKEND_IMPLEMENTATION
- DEFINE_UI_LAYOUT
- DEFINE_BUSINESS_RULES
- DEFINE_RUNTIME_WORKFLOWS
- DEFINE_DEPLOYMENT_STEPS
- CREATE_COMPLETE_APP_DOCUMENT_INDEX
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document creates the app source boundary.

CORE_BOUNDARY:
This document does not create app runtime architecture.

CORE_BOUNDARY:
This document does not approve implementation planning or implementation execution.

CORE_BOUNDARY:
This document does not function as a complete registry of app documents.

---

SECTION_ID: APPLICATION_BOUNDARY_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- APPLICATION_BOUNDARY
- APPLICATION_LAYER_CONTROL
- DRIFT_CONTROL

DOCTRINE:
The `10-domains/app/` folder is a retrieval-first source-discovery domain for application-layer architecture contracts.

DOCTRINE:
The application source domain defines boundaries before implementation details.

DOCTRINE:
Application source documents must separate app boundary, app contract, app workflow, app data model, app UI behavior, and app implementation concerns unless an ACTIVE source document explicitly combines a bounded scope.

DOCTRINE:
Application source may define architecture requirements without authorizing code work.

DOCTRINE:
Application source approval does not equal Firestore schema approval, frontend approval, backend approval, deployment approval, or implementation execution approval.

DOCTRINE:
The app source domain must not depend on prior chat memory, project memory, local notes, or uncommitted implementation assumptions to be interpreted correctly.

RULE_TYPE: INVARIANT
RULE_ID: APP_DOMAIN_STARTS_WITH_BOUNDARY
APPLIES_TO:
- APP_SOURCE_DOMAIN
- SOURCE_DOCUMENT_CREATION
STATEMENT: The app source domain must define its boundary before app-specific runtime contracts, schema contracts, UI contracts, workflow contracts, or implementation source are treated as controlling architecture.
RATIONALE: Boundary-first app source prevents early implementation assumptions from becoming hidden doctrine.
ENFORCEMENT: If future app source lacks a clear boundary or owning contract, stop and define or route the boundary before implementation approval.

RULE_TYPE: INVARIANT
RULE_ID: APP_SOURCE_NOT_MEMORY
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- AI_SESSIONS
STATEMENT: Application architecture truth must be derived from repository source documents, not prior conversations, project memory, local notes, or uncommitted implementation artifacts.
RATIONALE: App architecture must remain durable across sessions and contributors.
ENFORCEMENT: Treat unsourced app architecture claims as provisional until committed into repository source.

---

SECTION_ID: APP_LAYER_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_LAYER_BOUNDARY_RULES
- APPLICATION_LAYER_CONTROL

APP_LAYER_MAY_CONTROL:
- Application source domain boundaries.
- Application-facing architecture contracts.
- Application runtime boundaries after approved source creation.
- Application workflow boundaries after graph-aligned source creation when workflow scope requires graph treatment.
- Application UI behavior contracts after explicit app UI source approval.
- Application data interaction contracts after explicit data contract approval.
- Application implementation approval boundaries.

APP_LAYER_MUST_NOT_CONTROL_BY_DEFAULT:
- Repository source grammar.
- Source status behavior.
- Source registry behavior.
- Domain folder doctrine.
- System graph grammar.
- Firestore collection schema.
- Frontend implementation code.
- Backend implementation code.
- Deployment procedure.
- Business rule definitions.
- Compensation logic.
- Agency sales metrics definitions.

BOUNDARY_RULE:
Application source documents control only the scope declared in their metadata.

BOUNDARY_RULE:
An app document may mention schema, UI, backend behavior, workflow, or deployment only as a non-controlling boundary reference unless its metadata explicitly owns that scope and implementation approval exists where required.

BOUNDARY_RULE:
Application contracts must not redefine source-control doctrine owned by `00-source-control/` documents.

BOUNDARY_RULE:
Application contracts must not redefine workflow or graph grammar owned by `03-system-graph/` documents.

RULE_TYPE: INVARIANT
RULE_ID: APP_BOUNDARY_SCOPE_IS_LIMITED
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- APPLICATION_LAYER_CONTROL
STATEMENT: An app source document controls only the application scope declared in its `PRIMARY_SCOPE` and `OWNS`, excluding anything declared in `DOES_NOT_OWN`, superseded metadata, or ACTIVE amendments.
RATIONALE: App source must not expand authority through folder location, title wording, or topic references.
ENFORCEMENT: Do not treat an app document as controlling source unless status, ownership scope, and supersession metadata support control.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_DOCUMENTS_DECLARE_NON_OWNERSHIP
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
STATEMENT: App source documents must declare material application-adjacent scopes they do not own when omission could create implementation or architecture ambiguity.
RATIONALE: Application architecture touches many domains; non-ownership prevents accidental authority expansion.
ENFORCEMENT: App documents with ambiguous schema, UI, backend, workflow, business-rule, or deployment authority must be revised before acceptance.

---

SECTION_ID: APP_SOURCE_DOMAIN_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_SOURCE_DOMAIN
- APP_SOURCE_DISCOVERY_BOUNDARY_RULES

APP_SOURCE_DOCUMENT_DEF:
An app source document is a repository source document placed in `10-domains/app/` whose metadata declares ownership of an application-layer architecture boundary, contract, workflow, behavior, integration, or source-discovery concern.

APP_SOURCE_DOMAIN_DEF:
The app source domain is the set of repository source documents that explicitly own application-layer scope through `PRIMARY_SCOPE` or `OWNS` and are placed in `10-domains/app/` unless another ACTIVE doctrine defines a different placement.

APP_SOURCE_DISCOVERY_BOUNDARY_DEF:
The app source discovery boundary is the repository path and metadata scope used to locate application-layer source documents without granting authority by path alone.

DOMAIN_RULE:
The `10-domains/app/` folder routes discovery for application-layer source.

DOMAIN_RULE:
The app-domain folder does not grant source authority.

DOMAIN_RULE:
Document metadata controls app source authority.

DOMAIN_RULE:
App source documents must be placed by declared ownership scope, not by casual references to application behavior.

DOMAIN_RULE:
A document that only references the app domain must not be placed in `10-domains/app/` unless it owns an app scope.

DOMAIN_RULE:
A document that owns source-control behavior belongs in `00-source-control/`, even when it affects app documents.

DOMAIN_RULE:
A document that owns system graph, workflow grammar, authority-flow grammar, dependency traversal grammar, or impact-analysis grammar belongs in `03-system-graph/`, even when it affects app workflows.

RULE_TYPE: INVARIANT
RULE_ID: APP_FOLDER_LOCATION_NOT_AUTHORITY
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: Placement inside `10-domains/app/` does not grant application authority; each document controls only the scope declared in its metadata.
RATIONALE: Folder location routes discovery, but metadata controls source authority.
ENFORCEMENT: Do not treat an app folder document as controlling source unless its status, ownership scope, and supersession metadata support control.

RULE_TYPE: INVARIANT
RULE_ID: APP_BOUNDARY_IS_NOT_APP_REGISTRY
APPLIES_TO:
- APP_SOURCE_DOMAIN
- SOURCE_DISCOVERY
STATEMENT: This document defines the app source boundary; it must not be maintained as a complete index of app source documents.
RATIONALE: A boundary contract and a registry serve different source-control purposes.
ENFORCEMENT: Create a scoped app registry only when registry doctrine requires routing beyond metadata and repository path discovery.

---

SECTION_ID: APP_FOLDER_PLACEMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_FOLDER_PLACEMENT_RULES
- SOURCE_DISCOVERY

PLACE_IN_APP_WHEN:
- The document owns application-layer architecture boundary.
- The document owns an app-specific contract.
- The document owns app-specific UI behavior as source contract, not implementation code.
- The document owns app-specific data interaction behavior as source contract, not Firestore collection schema.
- The document owns app-specific workflow behavior and does not primarily own system graph grammar.
- The document owns app implementation approval boundaries for a bounded app scope.

DO_NOT_PLACE_IN_APP_WHEN:
- The document owns source grammar.
- The document owns source status behavior.
- The document owns source registry behavior.
- The document owns domain folder behavior.
- The document owns system graph grammar.
- The document owns deployment runbook steps.
- The document is frontend implementation code.
- The document is backend implementation code.
- The document is Firestore security rules or collection schema.
- The document is a temporary brainstorming note.
- The document is a complete file index with no routing authority.

PLACEMENT_RULE:
If an app-related document primarily owns source-control doctrine, place it in `00-source-control/`.

PLACEMENT_RULE:
If an app-related document primarily owns relationship grammar, workflow grammar, authority flow, dependency traversal, or impact-analysis grammar, place it in `03-system-graph/`.

PLACEMENT_RULE:
If an app-related document primarily owns app architecture boundaries or app contracts, place it in `10-domains/app/`.

PLACEMENT_RULE:
If a proposed app document does not clearly fit an existing folder under current folder doctrine, stop and name the placement gap before creating the file.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_FILE_PLACEMENT_FOLLOWS_OWNERSHIP
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- SOURCE_DOCUMENT_CREATION
STATEMENT: Files in `10-domains/app/` must be placed according to declared app ownership scope, not title wording, topic mention, implementation convenience, or conversational familiarity.
RATIONALE: Placement by ownership keeps source discovery deterministic.
ENFORCEMENT: Check `PRIMARY_SCOPE`, `OWNS`, and `DOES_NOT_OWN` before creating or moving app source files.

---

SECTION_ID: APP_REGISTRY_REQUIREMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_REGISTRY_REQUIREMENT_RULES
- SOURCE_DISCOVERY

APP_REGISTRY_REQUIRED_WHEN:
- Two or more ACTIVE app documents declare overlapping `PRIMARY_SCOPE` values.
- Two or more ACTIVE app documents declare overlapping `OWNS` values.
- ACTIVE app documents and ACTIVE non-app documents appear to control the same application scope.
- App source spans multiple folders and source control cannot be determined from metadata alone.
- A DRAFT app document has explicit planning-use approval for a scope also controlled by an ACTIVE app document.
- A generated inventory exists in `10-domains/app/` and could be confused with controlling source.
- Required app source read order cannot be determined from `DEPENDS_ON`, `RELATED_DOCS`, and `ACTIVE_AMENDMENTS`.
- App workflow, authority, dependency, or impact-analysis documents require routing across `10-domains/app/` and `03-system-graph/`.

APP_REGISTRY_NOT_REQUIRED_WHEN:
- The requested app scope maps to exactly one ACTIVE source document by `PRIMARY_SCOPE` or `OWNS`.
- No other ACTIVE document declares overlapping `PRIMARY_SCOPE` or `OWNS` for that app scope.
- No DRAFT document has explicit planning-use approval for that app scope.
- No generated inventory can be mistaken for controlling app source.
- Read order is determined by metadata.

APP_REGISTRY_PROHIBITED_WHEN:
- The registry would only list app file names.
- The registry would duplicate metadata already controlled by target app documents.
- The registry would create a second source of truth for app document status, ownership, or scope.
- The registry would require updates for every ordinary app source document addition.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_REGISTRY_ONLY_FOR_ROUTING_AMBIGUITY
APPLIES_TO:
- APP_SOURCE_DOMAIN
- SOURCE_DISCOVERY
STATEMENT: An app registry is required only when repository path and source metadata cannot deterministically route app source discovery or when registry doctrine otherwise requires a routing document.
RATIONALE: Registries route ambiguity; they must not become manual app indexes.
ENFORCEMENT: Do not create or maintain an app registry for ordinary app source additions that are discoverable by metadata.

---

SECTION_ID: APP_CONTRACT_CREATION_SEQUENCE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_CONTRACT_CREATION_SEQUENCE
- SOURCE_DOCUMENT_CREATION
- IMPLEMENTATION_APPROVAL_BOUNDARY

APP_SOURCE_CREATION_SEQUENCE:
1. Confirm repository and branch.
2. Read repository entrypoint and required foundational source documents.
3. Identify the app scope being defined.
4. Determine whether the scope is boundary, contract, workflow, data interaction, UI behavior, runtime behavior, or implementation gating.
5. Check whether an ACTIVE source document already owns the requested scope.
6. Check whether a registry is required under app registry rules.
7. Produce a skeleton checkpoint.
8. Generate source text using required source grammar.
9. Approve source status and approval scope explicitly.
10. Do not begin implementation planning unless implementation approval is explicit for the affected app scope.

SEQUENCE_RULE:
Boundary source must precede implementation source.

SEQUENCE_RULE:
App contracts must precede app implementation planning for the affected scope.

SEQUENCE_RULE:
Workflow, authority-flow, dependency, or impact-analysis scope must be aligned with graph grammar before implementation approval.

SEQUENCE_RULE:
A source document may approve definition of app architecture without approving implementation planning.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_SOURCE_REQUIRES_SKELETON_CHECKPOINT
APPLIES_TO:
- APP_SOURCE_DOCUMENT_CREATION
STATEMENT: New app source documents and major app source rewrites must produce a skeleton checkpoint before full source text is generated or committed.
RATIONALE: Skeleton review exposes scope errors before source prose creates hidden authority.
ENFORCEMENT: App documents created without skeleton review require additional source validation before acceptance.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_WORKFLOW_SOURCE_CHECKS_GRAPH_GRAMMAR
APPLIES_TO:
- APP_WORKFLOW_DOCUMENTS
- AUTHORITY_FLOW_DOCUMENTS
- IMPACT_ANALYSIS_DOCUMENTS
STATEMENT: App source that defines workflow, relationship, dependency, authority-flow, or impact-analysis behavior must check the system graph grammar before source approval.
RATIONALE: Workflow topology and authority boundaries must remain explicit and machine-traversable.
ENFORCEMENT: Do not approve app workflow source that bypasses graph grammar where workflow scope requires it.

---

SECTION_ID: APP_IMPLEMENTATION_APPROVAL_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_IMPLEMENTATION_APPROVAL_BOUNDARY_RULES
- IMPLEMENTATION_CONTROL

IMPLEMENTATION_APPROVAL_RULE:
Approval to create or approve this app boundary document does not approve implementation planning.

IMPLEMENTATION_APPROVAL_RULE:
Approval to create or approve an app contract does not approve Firestore schema design.

IMPLEMENTATION_APPROVAL_RULE:
Approval to create or approve an app contract does not approve frontend implementation.

IMPLEMENTATION_APPROVAL_RULE:
Approval to create or approve an app contract does not approve backend implementation.

IMPLEMENTATION_APPROVAL_RULE:
Approval to create or approve an app contract does not approve deployment work.

IMPLEMENTATION_APPROVAL_RULE:
Implementation planning requires explicit approval for the affected app scope.

IMPLEMENTATION_APPROVAL_RULE:
Implementation execution requires explicit approval separate from source definition unless the user directly requests implementation execution for the affected app scope.

RULE_TYPE: INVARIANT
RULE_ID: APP_SOURCE_APPROVAL_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of app source doctrine, app contracts, app boundaries, app workflow definitions, or app behavior definitions does not automatically approve implementation planning, schema design, frontend code, backend code, deployment work, or build execution.
RATIONALE: Source definition and implementation execution are separate controls.
ENFORCEMENT: Stop at app source definition unless implementation approval is explicit for the affected app scope.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_IMPLEMENTATION_APPROVAL_SCOPE_REQUIRED
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- IMPLEMENTATION_CONTROL
STATEMENT: Implementation approval for app work must identify the approved app scope and the approved action type.
RATIONALE: Ambiguous approval creates schema, UI, backend, or deployment drift.
ENFORCEMENT: Treat approval without scope and action type as insufficient for implementation planning or execution.

---

SECTION_ID: APP_BOUNDARY_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- APP_BOUNDARY_ANTI_PATTERNS
- DRIFT_CONTROL

ANTI_PATTERN:
Treating `10-domains/app/` folder location as proof of app authority.

ANTI_PATTERN:
Creating app documents that mix boundary, schema, UI, backend, workflow, and deployment decisions without explicit ownership boundaries.

ANTI_PATTERN:
Using an app boundary document as a complete app document index.

ANTI_PATTERN:
Smuggling Firestore schema decisions into app boundary source.

ANTI_PATTERN:
Smuggling frontend implementation decisions into app boundary source.

ANTI_PATTERN:
Smuggling backend implementation decisions into app boundary source.

ANTI_PATTERN:
Treating source approval as implementation approval.

ANTI_PATTERN:
Defining app behavior from prior chat memory instead of repository source.

ANTI_PATTERN:
Creating vague app source documents that do not declare what they own and what they do not own.

RULE_TYPE: ANTI_PATTERN
RULE_ID: APP_SCHEMA_SMUGGLING
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- FIRESTORE_SCHEMA
STATEMENT: App boundary or app contract source must not define Firestore schema unless a source document explicitly owns schema scope and implementation approval permits schema design.
RATIONALE: Schema design is implementation-adjacent and can create premature runtime commitments.
ENFORCEMENT: Move schema decisions to a properly scoped source document after explicit approval.

RULE_TYPE: ANTI_PATTERN
RULE_ID: APP_UI_FIRST_DRIFT
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- UI_DESIGN
- FRONTEND_IMPLEMENTATION
STATEMENT: App source must not allow UI layout, frontend preference, or visual mockup assumptions to define app architecture before source ownership and implementation approval are explicit.
RATIONALE: UI-first drift can conceal architecture decisions inside presentation choices.
ENFORCEMENT: Separate UI behavior contracts from frontend implementation and require explicit scope ownership.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- APPLICATION_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines the app source boundary.
- The document defines `10-domains/app/` as a source-discovery domain, not automatic authority.
- The document declares what app boundary source owns.
- The document declares what app boundary source does not own.
- The document prevents app boundary source from acting as a complete app registry.
- The document defines when an app registry is required.
- The document defines when an app registry is not required.
- The document defines app folder placement rules.
- The document defines app source creation sequence.
- The document separates app source approval from implementation approval.
- The document blocks Firestore schema, frontend, backend, UI, deployment, and runtime workflow drift.
- The document does not define Firestore schema.
- The document does not define frontend implementation.
- The document does not define backend implementation.
- The document does not define deployment steps.
- The document aligns with README, ZPE-SPEC-1, ZPE-001, ZPE-002, ZPE-003, ZPE-004, ZPE-005, ZPE-DOMAINS-000, and ZPE-APP-000.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can determine what belongs in the app source domain, what the app boundary controls, what it does not control, when an app registry is required, and why app source approval does not authorize implementation work.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- APPLICATION_BOUNDARY
- APP_SOURCE_DOMAIN
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: APP_BOUNDARY_DOES_NOT_AUTHORIZE_IMPLEMENTATION
APPLIES_TO:
- APPLICATION_BOUNDARY
- APP_SOURCE_DOCUMENTS
- IMPLEMENTATION_CONTROL
STATEMENT: Application boundary source may define app-layer architecture scope, source placement, and approval boundaries, but it does not authorize Firestore schema design, frontend implementation, backend implementation, deployment work, or code execution.
RATIONALE: Source definition and implementation approval are separate controls.
ENFORCEMENT: Stop at source definition unless implementation work is explicitly approved for the affected app scope.

RULE_TYPE: INVARIANT
RULE_ID: APP_METADATA_CONTROLS_APP_AUTHORITY
APPLIES_TO:
- APP_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: App source authority is determined by document metadata, status, ownership scope, supersession metadata, and active amendments, not folder path, file name, document title, or conversational memory.
RATIONALE: Deterministic app source authority prevents duplicate truth and implementation drift.
ENFORCEMENT: If app source authority cannot be determined from metadata, name the gap or create routing source before relying on the document.
