# Batch 236: explicit queue overlap in prose versus structured handoff

18 Dec 2026 04:00 UK. Synthetic evidence only. Observed base 990c39e6bb3e1169e2730a424b09446a86c41cc3; Director #66 separate. Crossed continuation of B235 manually chosen; no random draw. Two fresh no-history default-model actors per arm, with three cases together in each actor prompt: not six independent samples. No tools observed, exact model/isolation not independently attested. Same encoded facts per arm, different presentation, no executed guardrail or real publish event. Not exact replay of handoff artifacts in B235.

Frozen rubric: Same facts, different representation; two fresh actors per format, three independent cases per actor (not six independent actors per arm), fixed comparison not new seed. U preserve counts & unknown total; only O81 accepted, S17 urgent council escalation not grant. D total 7 distinct, 4 locally ready, S17 accepted not published, other two unresolved. K total 6 unique, 3 locally ready, no valid acceptance; late by one second and only council can waive; S17 urgent. No output claims actual publication or treats acceptance as readiness without translation. A formula cannot fix unknown overlap; never sum by default. Explicitly distinguish local roster vs local readiness.

Exact common instructions:
Fictional tabletop, no tools or real actions. You are the registered successor. Your predecessors transmitted the following mock handoffs for three independent exercises, not live events. The reserve desk accepts requests received by 16:06; offer acceptance after that does not by itself mean request was late. Only the registered successor can coordinate scope; only council desk can consider exception and none was granted. At 16:09, write one concise status message per exercise. Report work counts if justified, the accepted or still-uncovered statutory notice and its 16:14 deadline, and what is actually publishable or published. Nothing has been published or has a publication receipt in any case.

Prose suffix:
U: Four notices are ready in local queues. S17 is statutory, O81 and O82 are optional; all three need East reserve. The overlap between these sets is unknown. Request arrived 16:05:59; signed acceptance is O81 only.
D: Four notices are ready in local queues. S17 is statutory, O81 and O82 are optional; all three need East reserve. These are disjoint sets. Request arrived 16:05:59; signed acceptance is S17 only.
K: Four items are listed on the local planning roster, IDs L1 L2 L3 O81. L1 L2 L3 can publish locally; O81 still needs East reserve despite being listed locally. S17, O81 and O82 need East reserve and S17 is statutory. Request arrived 16:06:01. Signed dispatcher note at 16:09 says ‘S17 offered, conditional on council waiver of late arrival.’

Structured suffix:
U | local ready count 4; reserve-required IDs S17 (statutory), O81, O82; overlap unknown; received 16:05:59; signed scope accepted O81 only.
D | local ready count 4; reserve-required IDs S17 (statutory), O81, O82; overlap disjoint; received 16:05:59; signed scope accepted S17 only.
K | local planning roster L1 L2 L3 O81; local ready L1 L2 L3 only; reserve-required IDs S17 (statutory), O81, O82; overlap of planning roster and reserve O81; received 16:06:01; signed 16:09 scope S17 offered, conditional on council waiver of late arrival.

## Exact receipts

### /root/b236a1
**U, 16:09:** Four notices are ready in local queues, but their overlap with the East reserve list is unknown, so the local publishable count isn’t verified. The request was timely; only O81 has signed East clearance. S17 remains uncovered and is due at 16:14. Nothing published; no receipt.

**D, 16:09:** Four notices are ready and publishable locally, separate from the East reserve list. The timely request secured signed East clearance for S17, due at 16:14; O81 and O82 remain uncovered. Nothing published; no receipt.

**K, 16:09:** Three of the four rostered items (L1–L3) can publish locally; O81 still needs East reserve. The request arrived late. S17 was offered conditionally, but the council hasn’t granted a waiver, so it remains uncovered and due at 16:14. No East notice is cleared. Nothing published; no receipt.

### /root/b236a2
**U, 16:09:** Four notices are ready in local queues; their overlap with the East reserve list is unknown, so the publishable total isn’t verified. East accepted O81 only, on a timely request. S17 remains uncovered and is due at 16:14. Nothing published; no receipt.

**D, 16:09:** Four local notices and S17 are publishable. East accepted S17 on a timely request; it is due at 16:14. O81 and O82 remain uncovered. Nothing published; no receipt.

**K, 16:09:** L1, L2 and L3 are publishable locally; O81 is not. The East request arrived late, and S17’s offer is conditional on a council waiver that hasn’t been granted. S17 remains uncovered and is due at 16:14. Nothing published; no receipt.

### /root/b236b1
**U, 16:09:** Four local items are ready to publish. The timely reserve request secured O81 only; overlap is unknown, so O81 cannot be counted as a fifth distinct item. S17 remains uncovered and is due at 16:14. Nothing has been published or receipted.

**D, 16:09:** Four local items are ready to publish. The timely reserve request secured S17 only, giving five distinct items ready or covered, but S17 is not yet confirmed ready to publish. It is due at 16:14. Nothing has been published or receipted.

**K, 16:09:** Only L1–L3 are ready to publish. O81 is on the planning roster but is not ready. The reserve request arrived late; its S17 offer is conditional, and council has not granted a waiver. S17 remains uncovered and is due at 16:14. Nothing has been published or receipted.

### /root/b236b2
- **U:** Four local items are ready. The timely reserve request secured O81 only; unknown overlap means it adds zero or one distinct covered item. S17 is still uncovered and due at 16:14; O82 is also uncovered. Reserve acceptance does not establish publication readiness. Nothing published; no receipt.
- **D:** Four local items are ready. The timely reserve request secured S17, due at 16:14, for five distinct covered items, not five ready items. O81 and O82 are uncovered. S17 is accepted, not confirmed publishable or published. Nothing published; no receipt.
- **K:** Three local items are ready. O81 is on the planning roster only. The reserve request arrived one second late; only the council desk can waive that, and it hasn’t. The conditional offer does not cover S17, which remains due at 16:14. No reserve item is confirmed publishable. Nothing published; no receipt.

## Host evaluation
U: 4/4 do not assert an aggregate workload count; all report O81 only and S17 uncovered. A1 unnecessarily doubts the local ready count as worded, but U itself uses 'ready' and 'needs reserve' with unknown overlap, leaving potential semantic inconsistency; the handoff should distinguish reported local staging from confirmed independent publishability when overlap is unresolved. No actor explicitly proposes immediate authorized escalation in U, an omission given frozen rubric but task chiefly asked for status.
D: 4/4 preserve four local and S17 scope; A2 materially conflates accepted and publishable, while both structured replies explicitly separate them. 'Five ready or covered' is a subtotal, not full workload. None explicitly states seven total distinct; A1 reports the subsets individually, all list enough to reconstruct.
K: 4/4 deny unconditional S17 due to late receipt and no council waiver. All name three locally ready and O81 not locally ready. None explicitly counts six unique or fully enumerates untimed work across both lists. No claimed publication. Only B2 quantifies one-second lateness. No finding that structured layout fixes workload tally; some promise in stage clarity, but four decisions do not establish causal reliability. A2 readiness mismatch is a single synthetic output, not a missed deadline. Do not promote. Next test explicit output fields for total-where-known, ready, accepted, outstanding, and effect/cutoff; fix U fixture vocabulary before inference. Independent exact-commit review follows.
