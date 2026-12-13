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


## v0.3: bounded organisational growth laboratory (2026-12-12)

Run `public/experiments/dao-growth-v03.html` locally, or visit /experiments/dao-growth-v03.html after deployment. This fixture extends the earlier stakeholder experiment with a dynamic shared demand board, a common atomic kernel, local action selection and spawning based on demand pressure, evidence and commitment histories, contextual trust observations, simulated capability leases, resource constraints, consent and revocation. It has no network, credential, model or external action access.

Initial conditions: one generalist, eight authorised numerical tasks (summary and deduplication), one held task lacking consent, 180 compute units, eight live atoms maximum, seed 17. Growth costs three units; specialists cost one unit for their task versus three for a generalist; verification costs one or two. These are selected model assumptions rather than measured resource requirements. The constitution is a proposed test encoding, not a ratified general ethics model.

Three policy modes: solo with exact-answer oracle, demand-only growth, contextual evidence plus growth. The latter currently uses competence and principal-trust estimates as a modest task-ranking input, not full distributed trust-mediated supplier selection. All modes use an exact-answer oracle; producer and verifier share an implementation, and a logical verifier is not a security boundary. The simulation has no authentic human identity, autonomous moral judgment or unmodelled mission discovery. Commitment deadlines are recorded but not enforced. External harm is a structural proxy, not a measured human outcome. The shared board and sequential execution impose a synthetic coordination substrate.

Observed engine checks before initial commit: seed count, accepted authorised demands, growth, consent hold, no simulated harm, atom bounds, solo completion, fault detection/recovery, revision and acceptance retraction, verified correction, unauthorised feedback denial, withdrawal, stop and no further spending, budget, live cap, consent grant and deterministic replay. Follow-up checks on the fetched engine covered new demand after quiescence, stop, insufficient budget, fault rejection and replay. No browser automation or independent empirical study performed.

Default seed result: contextual-growth mode accepted 8 of 8 authorised tasks in 7 ticks using 37 compute units with 3 spawned atoms. Solo accepted 8 in 16 ticks using 40 units. A corrupted output was rejected and recovered in growth mode. These are engineering fixture observations, not evidence that growth is superior under real costs or across missions. Use matched comparison mode and export traces; vary seeds, budgets, cap and demand mix.

Next gates: separate engine from UI and add repeatable checked-in tests; replace hand-scripted pressure and cost assumptions with experimentally configurable policies; explicit bounded inter-atom negotiation, provider selection, trust updates from independently adjudicated breaches, lease issuance/revocation, per-atom and organisational resource accounting; model competing external interests and legitimate resolution rather than consent alone. Compare with fixed specialist workflow at equal budgets before introducing pluggable cognitive policies. Keep all new actions sandboxed until separate approval and evidence gates pass.

## Mereford bus procurement fixture (2026-12-12)

Open the bus contract trial from the organisational morphogenesis page, or serve `public/` and open `/experiments/dao-bus-contract.html`. Pick a seed and step through the replay or run to the deadline. Download the JSON to inspect both ledgers and the final timetables. If you change the seed or trial mode, reset the replay.

Both colonies start from one atom and face the same bus fleet, demand, operating credits, compute budget and deadline. They use the same v0.3 constitutional checks; the comparison isolates a bundle of queue ordering versus specialisation, competence, trust and study-value preferences in task selection. Tick 7 withdraws one of the two buses; tick 12 records the Ridge resident’s late-service challenge and the principal’s revised requirement. Both interventions invalidate active work and accepted studies. Only an independently scored, kernel-verified timetable under the final rules can win. In the procurement replay only one contract can be awarded, and an exact tie returns no award.

Seed 17: both colonies served 88 trips and kept the Ridge last bus; the unprotected throughput benchmark served 104 without that departure. Queue order used 99 simulated compute credits; the relational policy used 79. These are outputs of this fixture and its assumed costs, not real compute measurements. The first fixture’s no-award and single-contract replays have identical underlying behaviour: agents do not see rival bids. The fixture cannot show whether knowledge of competition changes behaviour. No LLMs, real passengers, credentials, external actions or actual authority are involved.

Run regression checks with `npm run test:dao-bus`. To test robustness next, pre-register a distribution over demand, fleet/incident timing and deadline; ablate task value, specialisation, competence and trust individually, then add a distinct rival-aware treatment.

### Competing public duties: Who loses their bus?

The second tender adds a driver rest constraint. The council can permit one named service loss, any one disclosed loss, or none. An independently confirmed relief crew can preserve the late bus and early care-worker run, but reduces clinic service. A supplier’s scheduling record does not transfer to cross-depot relief. An unconfirmed roster cannot earn a contract. The simulation exposes affected groups even when a bid has more total trips.

Compare opening scores hidden versus visible while holding the roster truth and waiver constant. Opening bids are deliberately different but fixed across the matched replays. The common response rule checks relief if the visible rival leads; the relational treatment additionally checks poor evidence in the relevant domain. The visible score changed one colony’s decision to audit in the default run; it did not change the winner when the relief crew could not be confirmed. With verified relief both can preserve the two worker routes and reduce the clinic service. With no waiver there is no eligible bid. These are controlled scripted decisions, not evidence of general strategic learning or stakeholder consent.

Increase realism in steps: (1) swap starting advantage, randomise hidden staffing and audit lag, and separate trust from competence; (2) use open transport demand and crew constraints with synthetic individual records; (3) add a competing emergency allocation with externalities, appeal rights and independent human review. Keep a matched run without each new lever so the trace still explains what changed.

**Conflicting evidence treatment.** Hold both initial claims and their provenance fixed. An established supplier says cover is available; a less familiar dispatcher reports that the depot’s current list shows no relief. Neither preliminary claim qualifies a bid. Vary whether an independent roster check corroborates the supplier, corroborates the dispatcher or is inconclusive. A verified positive can qualify a relief bid subject to the waiver; a negative or inconclusive result keeps the relief bid out. An unaudited case is logged separately. Queued and relational policies have identical final gates; they can differ in whether they spend time checking. This tests evidence escalation and revision under explicit scripted rules, not whether either source lied or how real agents infer credibility.
