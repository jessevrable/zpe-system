# Application Source Boundary

`app/src/` contains the source-routed August MVP shell and bounded runtime
tranches approved by current build-readiness source and exact human invocation.

The authentication foundation is contained to:

- Firebase client Google sign-in with in-memory client persistence;
- Firebase Admin ID-token verification and HttpOnly session cookies;
- server-only Firestore operational user, mapping, and rep reads;
- fixed server-side REP capabilities at `OWN_REP`;
- the existing current-rep Activity Truth route and protected UI states.

This implementation does not make the client authoritative, add direct browser
Firestore, create identity mutation/setup workflows, widen authorization beyond
REP/OWN_REP, wire shared consumers, remove local Activity persistence, or claim
deployment and rollout readiness.

Repository ACTIVE source remains controlling. These module notes describe the
current implementation only and do not create or amend doctrine.
