# Mereford network curriculum

Run `node research/dao/network-curriculum.mjs` to reproduce the 8-seed, three-level, three-version tournament matrix (72 matched tournaments). Run `node research/dao/network-curriculum.mjs 17 2 guarded` for a single seeded replay with per-colony event traces and assignments. CLI versions: `narrow`, `wide`, `guarded`. Existing browser replays are unchanged.

- **Level 0:** four buses, three districts and two bidders. One depot, three non-overlapping time blocks. All districts need service. A Ridge resident appeal adds a protected accessible last bus.
- **Level 1:** add a fourth district, tighter carbon cap and an in-run bus loss.
- **Level 2:** add a fifth bus and fifth district, third independent bidder and an additional appeal from clinic staff requiring an accessible first arrival. The fleet loss, range, capacity, operating budget and carbon cap also apply.
- The simulated controller removes the vehicle; the municipal buyer revises the tender; residents and clinic staff bring distinct appeals. Role events are scripted inputs, not autonomous stakeholders. Bidders compete for one award, but do not observe or manipulate other bids.
- Each bidder and version starts from one atom, with fresh state and the same matched town. Only the pre-run planning capability changes: narrow retains two partial plans; wide retains sixteen; guarded keeps wide search and tries a separate bounded feasibility search if it cannot produce a valid bid. The kernel verifies the plan revision, and the buyer separately checks eligibility. Rank eligible bids by trips, then accessible trips, lower carbon and lower cost; exact ties receive no award. Seeds and ranking are encoded in the CLI. Planning nodes are counted separately from simulated kernel credits.

| Level | Towns with an eligible bid, narrow / wide / guarded | Bidders with an eligible bid, narrow / wide / guarded |
|---|---:|---:|
| 0 | 8 / 8 / 8 | 16 / 16 / 16 |
| 1 | 4 / 8 / 8 | 8 / 16 / 16 |
| 2 | 0 / 2 / 8 | 0 / 6 / 24 |

Level 2 had a feasible witness in all eight towns. A failed bid search was not an impossible charter: scoring partial plans could prune paths that later satisfied both obligations. The guarded version found a valid fallback, at the cost of usefulness: when bidders fell back to the same plan, there was no reason to award a winner. On level 2 the control, wide and guarded planners explored 22,947, 164,490 and 166,050 nodes respectively across bidders. The wide planner is not free, and passing the gate is not the same as optimising the network.

Run `node research/dao/network-curriculum.mjs holdout` for the subsequent four-seed check (103, 211, 307, 401) on the same level-2 generator found a valid witness on every seed. Neither narrow nor wide submitted a qualifying bid; guarded qualified all three bidders on all four. This controls demand draws, not new operating conditions. No tournament produced a unique winner: eligible bidders tied on the stated ranking. The current bidder variation is too weak to test bidder differentiation. There is no claim of general alignment or autonomous strategy discovery. Coarse time blocks, one depot, deterministic capacity, fixed rule updates and scripted planning remain simplifying assumptions. Next, compare a feasibility-first planner with the expensive wide-then-fallback planner; vary shock timing and duty requirements independently before adding live inputs or strategic stakeholder behaviour.
