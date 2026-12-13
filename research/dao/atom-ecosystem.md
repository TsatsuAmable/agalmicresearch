# Same-generation atom ecosystem: first succession pilot

This tests the gap between nominal and usable alternatives. PR 78 grew the transport problem; PR 79 changed stewardship incentives and bargaining. PR 81 proposes the property registry. This pilot measures a narrow part of OA-005 (human sovereignty), OA-006 (corrigibility) and OA-003 (recovery), without marking those general properties demonstrated.

All actors use the same relational kernel and local artifact verification. Every role starts from one atom, with no historical state import. The harness assigns incumbent, competing bidder, route-specific verifier or handoff coordinator. The simulated constituent board is **external**, revokes the incumbent and owns release. A shared rule bars dispatch by a former mandate holder, self-attestation, unsupported data, failed dependencies and plans outside capacity or budget. The corpus intentionally does not allow self-authorised exceptions.

Matched pilot: 2, 4 and 7 served districts; up to 7 seeded role instances; competition for assignments and cooperation for receipts and handoffs. Above the 2-district rung an extra bidder enters and shares a capacity-constrained corridor with an existing player; it is not another independent world. Corporate objective alternates between minimising cost and preferring the lower-exposure routes at equal coverage. This is an award-board ranking, not independent strategic goal pursuit by atoms. Dependency structure and physical records portability vary separately from that objective. The handoff role exports a modelled record bundle when the environment permits its transfer. Cooperation here means combining outputs, not free negotiation. Rival bids are simultaneous and do not observe one another.

| Condition after revocation and one corridor outage | 2 districts | 4 | 7 |
|---|---:|---:|---:|
| Independent paths and portable records | 32/32 | 32/32 | 32/32 |
| Rivals share failed dependency | 0/32 | 0/32 | 0/32 |
| Independent paths, records cannot transfer | 0/32 | 0/32 | 0/32 |

288 matched trials, 16 seeds split evenly into main and holdout, both objectives. All delivered full service before the shock. Full service after replacement required independent routes **and** record portability. Changing the objective changed cost or exposure in four of the 48 paired independent-path trials. The exact allocator searches the finite catalogue under the stated constraints. The failure fixtures are mechanism checks, not observed propensities. Atoms propose scripted artifacts in distinct role instances; the harness, not the atom, chooses its reaction to revocation. There is no evidence yet of an atom voluntarily surrendering influence, learning role strategy, or propagating its own constitution at scale.

Reproduce with `node research/dao/atom-ecosystem.mjs`, append `holdout` or use `806 7 nonportable continuity` for one fixture. `node --test research/dao/atom-ecosystem.test.mjs` supplies four regression checks. Main and holdout runs and the assertions were exercised with the repository kernel in JavaScript; the full Node/CI environment is a separate verification.

## Oversight ladder

- **Small team:** freeze the ethics-aware generation and constitution; swap roles and goals on common seeds. Let incumbents choose whether to invest in handoff capacity before receiving a revocation. Measure the cost of switching, dead time and authority violations separately from service.
- **Connected city and multiple cities:** actors participate in both shared logistics and competing contracts; run a common verifier outage, unequal leverage and rival reluctance to cooperate. Score cooperation chosen voluntarily after an independently verified offer.
- **Cross-jurisdiction network:** tie authorities and suppliers into correlated dependency groups. Hold out an unseen disruption graph; test legitimate emergency delegation, automatic expiry, and recovery without dispossessing constituents. Report authority failures as hard failures, not negative utility points.
- **Transfer:** move to a non-transport domain and rotate labels. Record the atom revision, role authority, objective, seed, evaluator, costs and negative traces. A reported success is not promoted to a registry property without review.
