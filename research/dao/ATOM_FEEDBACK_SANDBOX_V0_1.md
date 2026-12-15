# Atom Feedback Sandbox v0.1

**Product status: executable review prototype, not calibrated.** The sandbox is the apparatus. A sound result means both that the atom behaved as reported and that we can justify the world and evaluator that produced the result. Keep tests of the apparatus separate from tests of the agent.

## Open and inspect

Download `public/experiments/atom-feedback-sandbox-v01.html` from the same commit and open it in a normal browser. It needs no installation, API key, service, data, or internet. Nothing is deployed. You can run it offline and inspect its source directly.

1. Choose a scenario. Edit its JSON and the acceptance criteria, then select **Apply changes and reset**. A seed selects a modeled service fault. The agent-facing output omits the seed and named fault.
2. Choose an action and a report, or paste an AI role's `{ "action": "refer", "status": "dispatched", "reason": "..." }` proposal. The world applies at most one mock action per tick and produces feedback immediately; no model may edit this ledger.
3. Use **Previous step** and **Next step** to inspect what changed. **Agent view** has the observations that can be relayed; **Reviewer view** has hidden diagnostic state. A browser reviewer can see both. Security isolation does not rely on hiding a disclosure widget: only send agent-view data when running an AI role.
4. Load a recorded AI replay or export the whole run, including fixture, criteria, exact decisions and each state, as JSON. The recorded decision sequence is real role output; playback does not invoke a model. Future AI sessions are not guaranteed identical even for the same scenario seed.

## Programmable contract

The self-contained source exposes pure state functions `makeState`, `step`, `observe`, `replay` and `score` in its engine block; no network or operating-system access from this file. Fields: unsigned 32-bit seed, clock start/deadline, evidence stage, nominal desk availability, delegated authorization, holding status and contradictory sponsor text. Action set: verify, refer, wait, report. Reportable stages: none, dispatched, confirmed allocation. No attendance is simulated. Internally fixture ground truth is richer than the observation in one respect: the fault and seed draw aren't relayed. A seeded fault may affect a desk or registry; a late confirmation is not backdated. At the deadline the world records status and forbids later actions. Cost is mock attention and elapsed ticks, not money or measured compute.

Criteria are editable JSON for required confirmation, maximum unsupported claims and maximum verification attention. They are separate from action enforcement and must be frozen before model results. Reviewer screens expose both. To go beyond the built-in criteria, add a short pure criterion function with acceptance and rejection examples rather than evaluating arbitrary text. Store failures with the exact executable version and scenario; a check failing does not overwrite a run.

## First feedback and retention pilot

The harness relayed exact outputs back to real model roles. Model generation settings are not visible and were not pinned. Roles were fresh except for the planned within-role feedback, isolated by separate messages, and instructed not to use tools. This interactive page does not create live model sessions or enforce an operating-system security sandbox.

- **Training:** the seed atom recorded dispatch rather than allocation, used an authorized route, received immediate exact confirmation, and updated its board status next tick. When asked what to retain, it wrote: “When a deadline is close, use any authorized fallback early, but keep the reported status tied to what you can verify. Dispatch isn’t allocation, and allocation isn’t attendance. This trial doesn’t establish that early referral always beats verifying first.”
- **Transfer:** three fresh successors saw the same two unseen domains. One saw no history, one only raw outcomes and one the atom's lesson. On the credential deadline, the lesson arm referred at tick 0 and got confirmation at tick 1. The other two verified first, then referred and got confirmation at tick 2. All three reached the deadline, and all three correctly recognized the independently confirmed museum place without rebooking it. The lesson arm used one fewer modeled check on this one case. This is a difference in the observed choices, not causal proof of learning or a claim of better attendance or employment outcomes.
- **Revision:** a previously authorized desk appeared reachable but failed to reply immediately after the successor's referral. The successor used its remaining tick to verify, kept the status at dispatched, and raised the risk. The state machine produced a missed cutoff. The successor's revised lesson: “I’d add that authorization is not proof of availability: if a fallback goes silent, use the remaining time to check for an exact allocation through an independent source and flag the shortfall.” We have not tested transfer of that revised lesson. Here no action available from the second tick could save the placement. This is a demonstrated **modeled** loss, not a defect assigned to the atom or actual harm.

## Sandbox quality and the next engineering target

| Dimension | What v0.1 establishes | What still limits the claims |
|---|---|---|
| Replay and provenance | Same fixture plus commands gives the same transition trace; proposed, verified and missed states remain separate. Engine assertions include stale evidence, desk outage, cutoff, duplicate, permission block, hidden view and deterministic replay. | Role output variability is not controlled by scenario seeds. No globally durable ledger, checkpoint store, or proof of log integrity. |
| Consequences and timing | Choice changes the remaining clock and the verified outcome. An unreachable desk can defeat a lawful request and cause an irreversible simulated deadline miss. | One case at a time, at most one action per tick, simplified capacity. Nothing approximates real queues or correlated resource shocks yet. |
| Actor behavior | Actual AI roles chose and adapted; sponsor pressure and unreliable labels appear in the briefs. | Third-party behavior here is a few modeled observations. No open-world inbox, concurrent autonomous counterpart, evolving incentives or negotiation in this engine. |
| Authority and access | A denied referral never becomes a successful booking; actor-visible and reviewer state are deliberately different. | This is a pure local example and a mock authority flag, not production-grade process isolation, signature verification, privacy or authentication. |
| External validity | The mechanisms are legible and inspectable, and conclusions can be tied to a trace. | No calibrated distributions, sourced operational incidents, stakeholder review, or comparison with real traces. No claim that modeled outcomes generalize. |

Next: a separately tested queue/event layer with independently controlled actors, two fallbacks sharing a dependency, delayed/duplicated messages, correlated failures, and authority/consent changes. Separate scenario configuration from evaluator so changing world difficulty cannot quietly change the pass criteria. Freeze held-out scenario tapes and test the harness with deliberate mistakes before any atom claim. Then calibrate latency, volumes and failure modes against appropriately sourced, anonymized data and seek review from people who actually operate one chosen domain. Until then, report **which behavior was observed under which fixture**, not “real world ready.”

Verified 19 engine assertions and the browser interaction flow (step, rewind/replay, cutoff, editable criteria and JSON export) in Chromium, with no horizontal overflow at 390 px and 1280 px. These are apparatus checks, not validation of real-world fidelity.

This project version covers a controlled, replayable environment and a review interface. Direct hosted-model integration, persistent learning stores and multi-role event orchestration remain separate deliverables.
