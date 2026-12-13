# Learning when to investigate

The interactive Mereford runs remain unchanged. This separate scripted pilot asks whether a small controller can learn when to investigate without being given an audit trigger. The current atom policies still allocate the work; a controller learns only whether to request verification before dispatching it. This does not show the emergence of learning inside an atom or organisation.

## Protocol and controls

- Start with a new kernel per episode. Train on four synthetic bus batches of 160 cases each. Evaluate frozen controllers on two separate 160-case batches: new bus cases and synthetic housing repairs. Seeds are pinned in the executable.
- Hold public signals, scenario draw, fallback, verification rules and budget fixed across the paired arms. Vary audit cost, possible service gain, the initial strength of evidence and whether the mandate permits the improvement. The hidden proof can be positive, negative or late. The housing generator changes the cost, gain and hidden evidence distributions. It still uses the same authored feature schema and adjudication as the bus generator.
- Compare both queue-order and relational task allocation with fixed and learning-enabled audit choices. Fixed choices approximate their hidden-rival behaviour in the previous fixture; always-audit is an additional control. Use both choices during training and estimate their observed returns separately in each signal bucket. Neither controller sees the generator, domain name, hidden proof or evaluation cases during training.
- Score service gained, audit cost, missed feasible options, blocked proposals and modelled compute separately. The learner's scalar training reward subtracts one service-equivalent credit per audit credit. This is a modelling choice, not a judgement about what real trips or repairs are worth. A verified but unauthorised alternative is rejected regardless of reward.

## Observed results

Both learners ended with identical decisions. Compared with queue-order without learning, the learned policy cut missed feasible options from 64 to 24 on buses and from 50 to 19 in housing. It requested 74 and 71 audits respectively, versus 160 each with always-audit. Always-audit missed no feasible options, but had the highest audit cost. Compared with never auditing, the learned policy served more and cost more. It improved the modelled net score by 333 in the bus evaluation and 102 in housing, under the stated cost conversion. No unauthorised plan was admitted; the gate also rejected verified but unauthorised alternatives when the always-audit control surfaced them. This tests the shared gate, not moral alignment.

The housing evaluation demonstrates only limited synthetic transfer. The same hand-specified inputs and actions map cleanly between domains. There is one frozen held-out batch per domain, no uncertainty interval, and no evidence that either atom is better. Rerun over a predeclared set of alternative generators and cost conversions before making an organisational recommendation.

## Run locally

Run `node research/dao/learning-trial.mjs` for the frozen decisions and metrics, or `npm run test:dao-bus` for the regression suite. No models, accounts or external actions are used.
