# ZPE Complexity Action Packet

AUTHORITY_LIMIT: GOVERNANCE_OBSERVABILITY_NOT_DOCTRINE
SOURCE_REPORT: 80-generated-inventory\zpe_source_complexity_report.json

## Executive Summary
- Entry count: 84
- Raw review surfaces: 58
- Actionable review surfaces: 1
- Watch surfaces: 10
- Approved complexity surfaces: 51
- Effective severity counts: {'APPROVED': 51, 'OBSERVE': 22, 'REVIEW': 1, 'WATCH': 10}
- Policy status counts: {'APPROVED_CENTRAL_HUB': 3, 'EXPECTED_ACTIVITY_METRIC_BOUNDARY_BREADTH': 1, 'EXPECTED_ACTIVITY_WORKFLOW_STATE_BREADTH': 4, 'EXPECTED_APP_BOUNDARY_BREADTH': 2, 'EXPECTED_AUTHORITY_LANE_BREADTH': 9, 'EXPECTED_DOMAIN_INDEX_BREADTH': 14, 'EXPECTED_FOUNDATIONAL_DOCTRINE_BREADTH': 8, 'EXPECTED_IDENTITY_BOUNDARY_BREADTH': 1, 'EXPECTED_OPERATOR_GUIDE_BREADTH': 1, 'EXPECTED_PROJECTION_SANDBOX_BOUNDARY_BREADTH': 1, 'EXPECTED_REGISTRY_BREADTH': 7, 'OBSERVE': 22, 'REVIEW_COMPLEXITY_PRESSURE': 1, 'WATCH': 4, 'WATCH_COMPLEXITY_PRESSURE': 6}

## Interpretation
- This packet does not define doctrine.
- Actionable complexity means source-operator review is useful, not that the source is wrong.
- Approved complexity means breadth appears expected for the document's role.
- Watch complexity means non-blocking pressure worth tracking over time.

## Actionable Review Surfaces
### 1. ZPE-ACTIVITY-006 - Activity Business Metric Catalog Contract

- Path: `10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md`
- DOC_TYPE: `CONTRACT`
- Complexity score: `121`
- Raw severity: `HIGH_REVIEW`
- Effective severity: `REVIEW`
- Policy status: `REVIEW_COMPLEXITY_PRESSURE`
- Actionable: `True`
- Metrics: dependency_count=18, ownership_count=11, primary_scope_count=5, related_doc_count=15, rule_count=9, section_count=11, does_not_own_count=35
- Review notes: ELEVATED_DEPENDENCY_SURFACE
- Adjudication reason: Raw complexity remains high and is not covered by an expected-breadth policy.
- Recommended posture: Review whether the document needs approved-breadth policy, tighter indexing, clearer routing boundaries, or future decomposition. Do not modify source boundaries without reading owning doctrine first.

## Watch Surfaces
### 1. ZPE-BUILD-008 - Implementation Readiness Evaluation Contract

- Path: `20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md`
- DOC_TYPE: `CONTRACT`
- Complexity score: `82`
- Raw severity: `ELEVATED_REVIEW`
- Effective severity: `WATCH`
- Policy status: `WATCH_COMPLEXITY_PRESSURE`
- Actionable: `False`
- Metrics: dependency_count=9, ownership_count=9, primary_scope_count=5, related_doc_count=10, rule_count=7, section_count=10, does_not_own_count=13
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Elevated complexity is not approved as expected breadth, but does not currently require action.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 2. ZPE-BUILD-009 - Rapid Architecture Source Expansion Contract

- Path: `20-build-readiness/ZPE-BUILD-009_RAPID_ARCHITECTURE_SOURCE_EXPANSION_CONTRACT.md`
- DOC_TYPE: `CONTRACT`
- Complexity score: `80`
- Raw severity: `ELEVATED_REVIEW`
- Effective severity: `WATCH`
- Policy status: `WATCH_COMPLEXITY_PRESSURE`
- Actionable: `False`
- Metrics: dependency_count=11, ownership_count=7, primary_scope_count=4, related_doc_count=12, rule_count=5, section_count=8, does_not_own_count=10
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Elevated complexity is not approved as expected breadth, but does not currently require action.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 3. ZPE-BUILD-007 - Governance Operationalization Completion Contract

- Path: `20-build-readiness/ZPE-BUILD-007_GOVERNANCE_OPERATIONALIZATION_COMPLETION_CONTRACT.md`
- DOC_TYPE: `CONTRACT`
- Complexity score: `79`
- Raw severity: `ELEVATED_REVIEW`
- Effective severity: `WATCH`
- Policy status: `WATCH_COMPLEXITY_PRESSURE`
- Actionable: `False`
- Metrics: dependency_count=10, ownership_count=8, primary_scope_count=4, related_doc_count=11, rule_count=5, section_count=9, does_not_own_count=12
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Elevated complexity is not approved as expected breadth, but does not currently require action.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 4. ZPE-TIME-001 - Operational Calendar, Period, and Workday Boundary Contract

- Path: `10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md`
- DOC_TYPE: `CONTRACT`
- Complexity score: `75`
- Raw severity: `ELEVATED_REVIEW`
- Effective severity: `WATCH`
- Policy status: `WATCH_COMPLEXITY_PRESSURE`
- Actionable: `False`
- Metrics: dependency_count=8, ownership_count=10, primary_scope_count=9, related_doc_count=5, rule_count=0, section_count=8, does_not_own_count=18
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Elevated complexity is not approved as expected breadth, but does not currently require action.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 5. ZPE-BUILD-004 - Governance Pipeline Orchestration Contract

- Path: `20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md`
- DOC_TYPE: `CONTRACT`
- Complexity score: `74`
- Raw severity: `ELEVATED_REVIEW`
- Effective severity: `WATCH`
- Policy status: `WATCH_COMPLEXITY_PRESSURE`
- Actionable: `False`
- Metrics: dependency_count=9, ownership_count=8, primary_scope_count=5, related_doc_count=13, rule_count=1, section_count=7, does_not_own_count=9
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Elevated complexity is not approved as expected breadth, but does not currently require action.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 6. ZPE-GRAPH-1 - Relationship and Workflow Grammar

- Path: `03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md`
- DOC_TYPE: `SYSTEM_GRAPH`
- Complexity score: `73`
- Raw severity: `ELEVATED_REVIEW`
- Effective severity: `WATCH`
- Policy status: `WATCH_COMPLEXITY_PRESSURE`
- Actionable: `False`
- Metrics: dependency_count=1, ownership_count=6, primary_scope_count=5, related_doc_count=4, rule_count=33, section_count=11, does_not_own_count=5
- Review notes: DENSE_RULE_SURFACE
- Adjudication reason: Elevated complexity is not approved as expected breadth, but does not currently require action.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 7. ZPE-SPEC-1 - AI-Optimized Source Document Grammar

- Path: `00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md`
- DOC_TYPE: `SPEC_STANDARD`
- Complexity score: `62`
- Raw severity: `WATCH`
- Effective severity: `WATCH`
- Policy status: `WATCH`
- Actionable: `False`
- Metrics: dependency_count=1, ownership_count=6, primary_scope_count=4, related_doc_count=7, rule_count=18, section_count=14, does_not_own_count=9
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Raw complexity is below elevated review threshold.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 8. ZPE-LIFECYCLE-001 - Roster and Rep Status Boundary Contract

- Path: `10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md`
- DOC_TYPE: `CONTRACT`
- Complexity score: `60`
- Raw severity: `WATCH`
- Effective severity: `WATCH`
- Policy status: `WATCH`
- Actionable: `False`
- Metrics: dependency_count=0, ownership_count=14, primary_scope_count=8, related_doc_count=0, rule_count=10, section_count=6, does_not_own_count=15
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Raw complexity is below elevated review threshold.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 9. ZPE-006 - Governance Adjudication Policy Doctrine

- Path: `00-source-control/ZPE-006_GOVERNANCE_ADJUDICATION_POLICY_DOCTRINE.md`
- DOC_TYPE: `DOCTRINE`
- Complexity score: `53`
- Raw severity: `WATCH`
- Effective severity: `WATCH`
- Policy status: `WATCH`
- Actionable: `False`
- Metrics: dependency_count=5, ownership_count=6, primary_scope_count=6, related_doc_count=5, rule_count=2, section_count=7, does_not_own_count=10
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Raw complexity is below elevated review threshold.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

### 10. ZPE-BUILD-006 - PR_AUTO Comment Command Operator Guide

- Path: `20-build-readiness/ZPE-BUILD-006_PR_AUTO_COMMENT_COMMAND_OPERATOR_GUIDE.md`
- DOC_TYPE: `OPERATOR_GUIDE`
- Complexity score: `49`
- Raw severity: `WATCH`
- Effective severity: `WATCH`
- Policy status: `WATCH`
- Actionable: `False`
- Metrics: dependency_count=3, ownership_count=7, primary_scope_count=5, related_doc_count=6, rule_count=3, section_count=7, does_not_own_count=8
- Review notes: NO_COMPLEXITY_PRESSURE_NOTE
- Adjudication reason: Raw complexity is below elevated review threshold.
- Recommended posture: Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, or related-doc surface expands in future snapshots.

## Next Recommended Actions
- Review actionable surfaces before major source-boundary changes involving those DOC_IDs.
- Use route impact and retrieval neighborhood tools before modifying any listed document.
- Prefer policy adjudication or indexing improvements before source decomposition.
- Track watch surfaces through future governance trend runs.
- Regenerate this packet after each source complexity review update.
