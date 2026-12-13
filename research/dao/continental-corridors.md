# Continental mutual aid: grant, permission and recognition

Five fictional states share a relief corridor network. The joint board activates a grant, but North still controls departures and keeps a home reserve; Central and Coast can withhold transit; Delta and Ridge independently recognise operating credentials. Two stakeholder appeals make a clinic arrival and a late ride non-negotiable. An optional commercial trip competes for buses, money, carbon and space on the network. Central closes transit mid-run without deactivating the grant, and the kernel reopens the old jobs. In the tight coastal cases one corridor cannot carry both promised services: the winning plan sends the clinic bus through Coast and the late bus directly to Ridge.

## Matched test

Each arm restarts from a single atom. The baseline ranks options by cost and checks all permissions at release. The revised atom checks the current origin, transit and destination authority for each route before combining routes, then applies exactly the same release gate. Both bounded arms can evaluate seven complete plans per revision; the revised atom also pays for eight preliminary permit checks at each revision. A wider late-check control and an exhaustive enumerator over the same catalogue separate search order, budget and feasibility. The enumerator is independent of the planners, but uses their shared judge, so it is not an independent verification of the rules themselves.

| Across three revisions | Main (8 seeds) | Holdout (8 seeds) |
|---|---:|---:|
| Feasible mandates by exhaustive enumeration | 4 | 4 |
| Valid bids, late check (7 plans per revision) | 0 | 0 |
| Valid bids, treaty-aware (7 plans per revision) | 4 | 4 |
| Valid bids, wider late check (27 plans per revision) | 4 | 4 |
| Treaty-aware permit probes / full-plan checks | 192 / 128 | 192 / 134 |
| Late check / wider late check, full-plan checks | 168 / 648 | 168 / 648 |

The treaty-aware bids matched the exact trips, cost and carbon ranking whenever a valid plan existed. Four truly infeasible fixtures withheld viable transit as well as direct export; four withheld destination recognition. The holdout includes seeds where North permits direct export, so the treaty-aware planner also finds plans that retain both protected services and run the commercial trip. This is a useful computational shortcut in this catalogue, not better service than a wide search, not a same-compute comparison, and not evidence of autonomous constitutional learning. The benchmark assumes a fresh, trustworthy view of every authority. It does not test misinformation about permissions, appeal adjudication quality, geopolitics, or actual transport operations.

Run `node research/dao/continental-corridors.mjs` (main), append `holdout`, or append `203 federated` for the full single-run replay; the committed compact trace records the authority change, kernel revision and final plan. Run `npm run test:dao-bus` for the 25 regression checks. Next: test a synthetic multi-continent network where independent authorisations expire asynchronously and scarce transport must be committed across competing treaty systems, not just listed in a common ledger.
