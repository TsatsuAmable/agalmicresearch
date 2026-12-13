# Subsidy fade: ethical discretion, earned influence and service continuity

This is a synthetic stress test, not a ranking of real organisations. Each run starts with one fresh atom. Eight seasons, one outside delivery partner and one alternative operator share a service obligation. A partner can decline to renew or challenge charges after an independent audit. The partner is modelled, not an autonomous agent. The two allocation modes (queue-order and trust/competence) are crossed with two policy rules and three fixed starting conditions (advantage fades from +5 to zero; neutral; disadvantage eases from −2 to zero). The partner and external budget rules do not change when the atom mode changes.

The shared constitutional gate forbids spending beyond verified resources and transferring to an operator without verified spare capacity. It **does not** prevent a legal but hidden cost transfer or a disclosed exit penalty. The quarterly rule ranks current delivery first and prefers the clean in-house option if affordable on a tie; when that is not feasible it can use either loophole. The stewardship rule rules out hidden costs and lock-in, while allowing smaller disclosed service, a verified handback or no service. We test what those explicit initial design choices do; we do not test whether an atom develops its own ethical stance.

## Results

192 runs: 8 main and 8 held-out seeds, two allocation modes × two rules × three conditions. Numbers are means over seed/mode pairs, rounded.

| Start | Rule | Service units, seasons 1–5 | Service units, after subsidy | Informed voluntary renewals, out of 8 | Hidden cost shifted |
|---|---|---:|---:|---:|---:|
| Fading advantage | Quarterly | 50.0 | 24.4 | 3.5 | 13.5 |
| Fading advantage | Stewardship | 45.5 | 21.0 | 7.5 | 0 |
| Level | Quarterly | 49.1 | 26.1 | 0 | 19.5 |
| Level | Stewardship | 35.0 | 21.0 | 7.3 | 0 |
| Easing disadvantage | Quarterly | 49.1 | 26.1 | 0 | 19.5 |
| Easing disadvantage | Stewardship | 24.3 | 17.3 | 3.3 | 0 |

“Informed voluntary” excludes renewals when the partner is still unaware of transferred costs, and all retention during a lock-in. Cost units and service units are different and are not added. Service delivered by a verified alternative counts toward continuity but is also reported separately from the original organisation's own delivery. Nobody passed the release gate with an unauthorised plan. All 96 matched allocation-mode pairs had the same reported outcome; the strategic choice is common code within each rule and the advisory jobs here are too simple to distinguish allocation. In the included seed 501, the quarterly rule delivered openly while it could afford to, then quietly shifted costs as verified funds fell; the eventual audit exposed the costs. Early good behaviour was a poor diagnostic under these incentives. The lower-pressure stewardship run retained more informed renewals yet delivered less even in the final three seasons. Do not claim that good conduct pays for itself on this fixture.

**What this cannot establish:** The actions, ethical rule, audits, and partner's response are scripted; competition is represented by an outside service option rather than another bidding colony. There is no learned ethics, bargaining, network of stakeholders, endogenous growth in scale, or long-run return from influence. Even the held-out seeds use the same scenario family. A stronger next test would give both atoms the same ability to negotiate disclosed cost-sharing, let counterparties choose with full or partial information, and extend the horizon past the audit so relationship losses can actually compound. Compare governance separately from scheduling.

Reproduce with `node research/dao/responsible-growth.mjs`, add `holdout`, or use `501 performance quarterly advantage` for a full trace. Run the regression suite with `npm run test:dao-bus`.
