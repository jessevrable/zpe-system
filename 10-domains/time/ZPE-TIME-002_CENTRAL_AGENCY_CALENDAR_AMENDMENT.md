DOC_ID: ZPE-TIME-002
DOC_TITLE: Central Agency Calendar Amendment
DOC_TYPE: CHANGE
STATUS: INTEGRATED
VERSION: 1.0
CREATED_DATE: 2026-10-14
LAST_UPDATED: 2026-10-14
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- CENTRAL_AGENCY_CALENDAR_AMENDMENT_TRACE
- CALENDAR_INTEGRATION_RECORD

OWNS:
- CENTRAL_AGENCY_CALENDAR_AMENDMENT_TRACE
- CALENDAR_INTEGRATION_RECORD

DOES_NOT_OWN:
- OPERATIONAL_CALENDAR_PRIMITIVES
- ACTIVITY_ENTRY_WORKFLOW
- FORMULAS
- GOAL_VALUES
- AUTHORIZATION_OR_ROLE_PERMISSIONS
- SCHEMA
- RUNTIME_DEPLOYMENT_SECURITY_OR_ROUTE_GUARD_IMPLEMENTATION

DEPENDS_ON:
- ZPE-TIME-001
- ZPE-002
- ZPE-004

RELATED_DOCS:
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- TIME_DOMAIN
- CALENDAR
- AMENDMENT
- INTEGRATION_TRACE

---

SECTION_ID: CENTRAL_CALENDAR_AMENDMENT_SCOPE
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- CENTRAL_AGENCY_CALENDAR_AMENDMENT_TRACE

AMENDS:
- ZPE-TIME-001 / OPERATIONAL_CALENDAR_PRIMITIVES
CONFLICTS_WITH:
- NONE
OVERRIDE_TYPE: EXTEND
MIGRATION_REQUIRED: NO
VALIDATION_REQUIRED: YES
INTEGRATION_TARGET: 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md / OPERATIONAL_CALENDAR_PRIMITIVES
EXPIRATION_CONDITION: Amendment content is integrated into ZPE-TIME-001; this record then remains non-controlling trace only.

STATEMENT:
The owner selected Central Time for the agency calendar. The accepted temporal interpretation is America/Chicago with daylight-saving transitions, not a fixed UTC offset. The named agency calendar fills the previously unspecified timezone boundary; it does not change edit-window length, date-key identity, audit instants, history, metrics, formulas, permissions, or deployment authority.

OWNER_DECISION_REFERENCE:
Verified owner decision of 2026-10-14, message Sentinel_3168a44e4b348191a6442b5406c34275: Central time. The source-and-code candidate was requested in the verified parent task. This reference records provenance; it is not a machine-authenticated approval token or merge approval.

ROUTING_REQUIRED:
- Time domain index.
- Domain source index.
- Repository source index.
- Calendar behavior-topic route.
- Application doctrine dependency map.

---

SECTION_ID: CENTRAL_CALENDAR_INTEGRATION_RECORD
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- CALENDAR_INTEGRATION_RECORD

INTEGRATED_SOURCE_DOC_ID: ZPE-TIME-002
INTEGRATED_SOURCE_PATH: 10-domains/time/ZPE-TIME-002_CENTRAL_AGENCY_CALENDAR_AMENDMENT.md
ACCEPTING_DOC_ID: ZPE-TIME-001
ACCEPTING_SOURCE_PATH: 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
INTEGRATED_SCOPE: OPERATIONAL_CALENDAR_PRIMITIVES / AGENCY_CALENDAR_USES_CENTRAL_TIME
INTEGRATED_DATE: 2026-10-14
CURRENT_TRUTH_LOCATION: ZPE-TIME-001 / OPERATIONAL_CALENDAR_PRIMITIVES / AGENCY_CALENDAR_USES_CENTRAL_TIME

BOUNDARY:
INTEGRATED describes this candidate's source absorption only. ZPE-TIME-001 carries the calendar rule; this record does not compete for calendar authority. The candidate remains subject to independent review and normal human promotion. No merge, deployment, live configuration change, migration, or production data action is authorized by this record.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- CENTRAL_AGENCY_CALENDAR_AMENDMENT_TRACE

ACCEPTANCE_CRITERIA:
- ZPE-TIME-001 names America/Chicago as the agency calendar and includes daylight-saving transitions.
- The same instant resolves to the same agency operational date independently of host or device timezone.
- Current-day and current-month edit boundaries use the agency date without changing the current-plus-prior-two-calendar-month window.
- Existing effective-date keys, UTC audit instants, and history are preserved without migration.
- Required indexes, route, map, and integration trace identify one controlling location.
- Validation covers UTC/Central midnight, month/year rollover, daylight-saving transitions, invalid dates, and allowed historical edits.

FINAL_RULE:
ZPE-TIME-001 owns the integrated calendar decision. This amendment is provenance only and grants no additional authority.
