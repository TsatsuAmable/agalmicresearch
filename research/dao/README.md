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

## Engineering feedback loop
Run a mission, independently evaluate outcome, record evidence, identify failure mode or bottleneck, consult targeted prior art, propose minimal change, regression-test against simpler baselines, review and publish. Freeze tests before candidate changes and retain negative results. Runtime feedback repairs bounded work; engineering feedback improves atom policies outside the runtime under human-reviewed version control.

Next: add a mission manifest with acceptance criteria, versioned event/state persistence, replaceable decision-policy interface and simple direct-execution baseline; run on held-out data and varied missions, test dependency discovery versus predefined workflow. Then add selective model-based planning, bounded role reassignment, capability-scoped isolated workers and a read-only public project pilot. Test Conway's Law by comparing logged interaction and artifact dependency graphs across matched missions. No live write permissions until explicitly scoped and approved.

Public experimental route after merge and deploy: /experiments/dao-atom-v01.html. The concept paper in PR #72 is separate and should be revised to prioritise engineering and established prior art.
