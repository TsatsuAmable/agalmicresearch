# Distributed Autonomous Organisation (DAO): atomic prototype v0.1

Owner: Agalmic Research. Date: 2026-12-01. Status: executable engineering fixture, not a validated DAO.

## Direction
Build and test the smallest useful organisational atom immediately; inherit established organisation theory and multi-agent research when a concrete design constraint warrants it. Do not invent a discipline or taxonomy. Organisational morphogenesis is a descriptive broader phenomenon; the DAO is the product and experimental apparatus. Conway's Law is a candidate test of organisation/product coupling.

The atom is a persistent responsibility-bearing computational component, not necessarily an LLM agent or skill. Its decision policy and skills are replaceable. Constitutional principles (ethical soundness, political legitimacy, human authority and integrity) remain design requirements; this fixture tests only limited mechanical controls, not ethics or political judgment.

## Run
Open `public/experiments/dao-atom-v01.html` in a browser. No network, installation, credentials or models. Select mission, inject an error optionally, reset seed, step or run. Inspect ledger and verified output. Set action budget to 1 to observe fail-closed exhaustion.

## Observed results
Executed embedded JavaScript in Node VM on 1 December 2026: 19/19 assertions passed, including correct numerical summary and deduplication with and without injected error, spawn cap, budget and revocation. Both clean missions took 5 actions; both fault-injected missions took 8; all had 3 atoms including seed. Fixed input [4,2,4,7,1]; verified summary count 5, sum 18, min 1, max 7; unique [1,2,4,7].

## Limitations
Single-process deterministic simulation; explicit capability dependency graph and handcrafted skills; seed requests known capability; verifier is a distinct logical atom but not a security boundary. Retry is not durable learning. No real distribution, long-lived memory, novel goal inference, role transitions, human/ethical/political judgment, or unrestricted project access. No benchmark advantage claimed. Browser UI not independently tested here; engine tested in Node. No self-modification, network access, spending or live project permissions.

## First-class requirement: human stakeholder engagement

Every organisational atom must be addressable by a human or an authorised intermediary and capable of participating in meaningful bidirectional stakeholder interaction. It need not run a language model or expose its own chat UI: a shared adapter may translate between human language and typed events, while the atom retains responsibility for interpretation, response, action and closure. Organisational-level representation may emerge or be delegated; it must not hide accountability or prevent escalation.

The capability must support inbound goals, feedback, questions, corrections, objections, approval and withdrawal; outbound progress, evidence, uncertainty, clarification requests, risks, recommendations and explanations. Stakeholders may include sponsors, users, maintainers and affected parties. Feedback is not automatically an instruction: authenticate authority for control actions, preserve input provenance, distinguish observations/preferences from mandates, and surface conflicts for adjudication. Constitution, permission and budget enforcement remain outside the decision policy.

Minimum interface: stakeholder event with source, role/authority (verified separately), target, type, content, correlation ID and timestamp; acknowledgement; explicit disposition (accepted, declined, clarification needed, escalated); linked action or rationale; closure with independently checkable evidence where applicable. Use accessible language and support asynchronous and interactive delivery; notify proactively for material risks or decisions rather than sending every internal event. No assumption of a specific channel or model.

Next executable acceptance scenarios:
1. A stakeholder asks what the atom is doing and why; the response accurately reflects the ledger, uncertainty and outcome status.
2. A stakeholder corrects an input or acceptance criterion mid-mission; authorised changes are recorded, affected results invalidated and work re-evaluated, with closure linked to the original feedback.
3. Ambiguous or conflicting input leads to clarification or escalation, not silent reinterpretation.
4. Unauthorised requests cannot change mandate, permissions, constitution or budget; the atom explains the boundary.
5. A legitimate stop request halts further actions through the runtime, with an auditable acknowledgement.
6. A delegated child can raise a stakeholder question through a shared channel; the answer reaches the responsible atom and is reflected in subsequent action.
7. The organisation proactively reports a material failure or blocked decision and requests human input only when necessary.

Measure acknowledgement and closure rates, response accuracy, response latency, human attention cost, correction effectiveness and unauthorised state changes. Start with deterministic typed feedback and a minimal human interface, then test a replaceable natural-language adapter on held-out conversations. The current v0.1 browser controls and event ledger are not evidence of this capability; it remains to be implemented and tested. Promote this requirement into the next executable iteration.

## Engineering feedback loop
Run a mission, independently evaluate outcome, record evidence, identify failure mode or bottleneck, consult targeted prior art, propose minimal change, regression-test against simpler baselines, review and publish. Freeze tests before candidate changes and retain negative results. Runtime feedback repairs bounded work; engineering feedback improves atom policies outside the runtime under human-reviewed version control.

Next: implement the stakeholder interaction acceptance scenarios alongside a mission manifest with acceptance criteria, versioned event/state persistence, replaceable decision-policy interface and simple direct-execution baseline; run on held-out data and varied missions, test dependency discovery versus predefined workflow. Then add selective model-based planning, bounded role reassignment, capability-scoped isolated workers and a read-only public project pilot. Test Conway's Law by comparing logged interaction and artifact dependency graphs across matched missions. No live write permissions until explicitly scoped and approved.

Public experimental route after merge and deploy: /experiments/dao-atom-v01.html. The concept paper in PR #72 is separate and should be revised to prioritise engineering and established prior art.

## v0.2: stakeholder interaction laboratory (2026-12-01)

Open `public/experiments/dao-atom-v02.html` or, after merge and deployment, /experiments/dao-atom-v02.html. The local browser experiment implements typed stakeholder events and dispositions, addressable logical atoms, revision-aware corrections, invalidation and recomputation, proactive notices, child consultation, owner revocation and an exportable event ledger. Old versions remain available as comparison fixtures.

Suggested tests: run a summary; correct the source to 8,8,2 and re-run (count 3, sum 18, min 2, max 8). Change mission to unique and re-run (2,8). Start a new seed with source withheld and run until the producer requests data; supply it. Try a correction as observer, an invalid source, or stale revision. Stop as owner and verify no further actions. Try a tight budget and observe failure notice. Export JSON for review.

Executed 39 engine assertions in the JavaScript execution environment before committing the standalone page, covering normal/faulted missions, lineage, correction and closure, mission transition, simulated authority, stale revision, invalid input, addressability, immutable budget and constitution, child consultation, revocation, exhaustion, spawn cap and supersession. Browser UI and deployment are not yet independently verified. No user study or performance superiority claimed.

Limitations: a handcrafted decision policy and two fixed skills; no natural-language interpretation, genuine authentication, durable state across reloads, independent processes or security isolation. The roles are local simulation inputs, not actual security principals. The verifier is logically distinct but not independently deployed. The budget bounds computational actions, not all interactive messages. The atom cap is cumulative over a run; prior mission atoms are retained for lineage. Ethical and political alignment remain requirements, not validated properties. Feedback closure means verified results or explicit supersession/failure, not evidence of stakeholder satisfaction. Next: separate mission manifest, persistent event/state storage, pluggable decision policy and human-language adapter, and compare against direct execution. Use feedback to prioritise concrete failures rather than constructing new taxonomy.
