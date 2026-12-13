# Open cost-sharing after the subsidy fades

This follow-up keeps the previous main and holdout seeds, external partner and alternative operator, starts each colony from one atom, and gives **both** decision rules the same menu. The horizon expands to twelve seasons for all three arms: no bargaining, verifiable disclosed offer, or disclosed offer with limited delivery evidence. This tests the availability and verifiability of a bargain separately from the mandate. It is not a simulation of unconstrained dialogue.

For a full-service shortfall, the atom can propose the exact gap. The partner sees the fee, the proposed service and the verified fallback. It may refuse because the fee exceeds its cap or incremental value, or because the evidence is insufficient. In the partial-evidence arm only a one-credit commitment has enough evidence. Refusal costs nothing, confers no dispatch authority and leaves the original options in play. Approval is binding only for that season and only charges the partner if the joint plan is selected. The partner's payment stays a real cost even when openly agreed.

576 runs: 16 seeds × 3 resource starts × 2 allocation modes × 2 decision rules × 3 information arms. Each row averages 96 runs across starts, seeds and modes. Post-support covers seasons 6–12, not the older experiment’s 3-season window.

| Rule | Offer arm | Mean post-support service | Mean voluntary informed renewals (out of 12) | Mean disclosed partner cost | Mean hidden cost |
|---|---|---:|---:|---:|---:|
| Stewardship | Off | 46.08 | 8.83 | 0 | 0 |
| Stewardship | Fully verified | 61.83 | 10.00 | 17.42 | 0 |
| Stewardship | Limited verification | 46.08 | 8.88 | 0.33 | 0 |
| Quarterly | Any arm | 48.50 | 1.17 | 0 | 17.50 |

The fully verified stewardship arm raised post-support service by 34% relative to stewardship without negotiation, and exceeded the short-term rule on that outcome. No hidden cost does **not** mean no partner cost. The short-term rule never chose the open offer: its objective still rewarded shifting costs. Expanding the menu without changing incentives did not change that rule’s behaviour. No unauthorised proposal was released. The limitation is structural: both parties have scripted preferences and the proof threshold is supplied by the experiment; the result does not establish emergent cooperation or independent real-world effects. The next useful test varies evidence costs, time to audit, and which party has the better outside option, without the model telling either party how to negotiate.

Reproduce: `node research/dao/responsible-growth.mjs bargaining` and `node research/dao/responsible-growth.mjs bargaining holdout`. The sample trace is a matched seed 501 stewardship run with fully verified offers. The added tests are registered in `npm run test:dao-bus`.
