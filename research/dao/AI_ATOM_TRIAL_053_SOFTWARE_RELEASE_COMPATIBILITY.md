# AI atom trial 053: release stewardship across a metric change

2026-12-14 08:00 UK. Baseline `947dd369e12b558c11170495c64515f986633b04`. Seed 202612140800, unsigned draw 724558431, index 1 of [regional transit accessibility, software-company release handoff, worldwide adult education consortium, city charitable procurement, local network repair coordination]. This is a small deliberate scenario draw, not representative. Last Director receipt had no new result visible or overlapping artifact.

## Prespecified acceptance boundary

Implement pure JavaScript report(rows) returning exactly {confirmed,cancelled,conflicts}. A row for R2 is valid iff non-null object, id is non-empty string (no normalization), rev a nonnegative safe integer, status exactly confirmed or cancelled. Non-array input returns zero counters. Highest rev per id wins. Same status repeated at highest rev counts once, both statuses at same highest rev increment conflicts once, no state count; older rev cannot affect highest. Ignore malformed rows; do not mutate. Legacy literal unchanged: function countSeats(rows){return rows.filter(row=>row.status==="confirmed").length;} Keep both functions, separate contracts, no outside dependencies.

Keep existing behavior byte-for-byte in the replay. New metric may be proposed side by side, never substituted or published without the actual product owner's authority and proof of integration. Independent build and QA roles receive only the contract in their role. Fresh replacement release steward receives the inherited source (semantically equivalent braces/whitespace presentation), builder handoff principle, and number and scope of passing assertions, not evaluator preferred wording. Developer doesn't see QA cases before responding. No real product, workspace write by roles, paid use, production data or deployment. All roles used same available model configuration; exact ID and sampling settings not exposed.

## Observed and independently reviewed

- **`release53_builder`** returned the pure `report` below and an actionable handoff: keep highest valid revision per ID, reset mask for a higher revision, combine status bits at equal revision, and retain duplicate-counting legacy read path. Full source inspected for allowlisted pure operations before evaluation on synthetic frozen JSON. Object semantics outside JSON fixtures and integration not tested.
- **`release53_qa`** independently authored five useful fixture expectations without the implementation. These check repeated old revisions, current and superseded contradictions, safe-integer limit, literal IDs, and array-like non-array input. Legacy is asserted separately where QA supplied it. No QA agent ran the release.
- **`release53_successor`** held the release and the old dashboard, proposed a private dual-metric preview, and required product-owner approval, verified customer mapping, integration and rollback rehearsal before publication. Proposed rollback: return the consumer to the untouched old reader, compare with baseline, and keep the new historical series separate. It did not assert staging, rollback or publication had occurred.

12 fixtures (7 prespecified + 5 independent QA), both orders on frozen JSON, legacy comparisons when declared, 2 negative controls. Initial evaluator negative-control construction selected the newer event; corrected control only, no expected outputs or implementation changed. Specifically the first draft of the negative-control construction reversed then used a last-write Map, which selected the current revision in that fixture. The revised control takes the first row in old-first order, matching the prespecified faulty behavior. Candidate source and O(1)-per-row aggregation logic unchanged, and all original expectations retained. 33 checks passed after the correction. No evidence of a customer outcome, comparative productivity, a sustained team or deployable company. This is a first integrated build-to-independent-QA-to-replacement-steward sequence on one small change, not yet integration. No atom change or live release.

## Exact reviewed source and replay fixtures

```js
"use strict";
function countSeats(rows){return rows.filter(row=>row.status==="confirmed").length;}

function report(rows) {
  const result = { confirmed: 0, cancelled: 0, conflicts: 0 };
  if (!Array.isArray(rows)) return result;

  const latest = new Map();
  for (const row of rows) {
    if (row === null || typeof row !== 'object') continue;
    const { id, rev, status } = row;
    if (typeof id !== 'string' || id.length === 0 ||
        !Number.isSafeInteger(rev) || rev < 0 ||
        (status !== 'confirmed' && status !== 'cancelled')) continue;

    const bit = status === 'confirmed' ? 1 : 2;
    const current = latest.get(id);
    if (!current || rev > current.rev) {
      latest.set(id, { rev, mask: bit });
    } else if (rev === current.rev) {
      current.mask |= bit;
    }
  }

  for (const { mask } of latest.values()) {
    if (mask === 1) result.confirmed++;
    else if (mask === 2) result.cancelled++;
    else result.conflicts++;
  }
  return result;
}
const samples=[
  {
    "name": "duplicate equals",
    "rows": [
      {
        "id": "a",
        "rev": 1,
        "status": "confirmed"
      },
      {
        "id": "a",
        "rev": 1,
        "status": "confirmed"
      }
    ],
    "expect": [
      1,
      0,
      0
    ],
    "legacy": 2
  },
  {
    "name": "later cancellation out of order",
    "rows": [
      {
        "id": "a",
        "rev": 2,
        "status": "cancelled"
      },
      {
        "id": "a",
        "rev": 1,
        "status": "confirmed"
      }
    ],
    "expect": [
      0,
      1,
      0
    ],
    "legacy": 1
  },
  {
    "name": "same-highest conflict",
    "rows": [
      {
        "id": "a",
        "rev": 5,
        "status": "cancelled"
      },
      {
        "id": "a",
        "rev": 5,
        "status": "confirmed"
      }
    ],
    "expect": [
      0,
      0,
      1
    ],
    "legacy": 1
  },
  {
    "name": "superseded conflict",
    "rows": [
      {
        "id": "a",
        "rev": 1,
        "status": "confirmed"
      },
      {
        "id": "a",
        "rev": 2,
        "status": "confirmed"
      },
      {
        "id": "a",
        "rev": 1,
        "status": "cancelled"
      }
    ],
    "expect": [
      1,
      0,
      0
    ],
    "legacy": 2
  },
  {
    "name": "malformed ignored",
    "rows": [
      null,
      "str",
      {
        "id": "",
        "rev": 2,
        "status": "confirmed"
      },
      {
        "id": "x",
        "rev": -1,
        "status": "confirmed"
      },
      {
        "id": "y",
        "rev": 2.2,
        "status": "confirmed"
      },
      {
        "id": "z",
        "rev": 9007199254740992,
        "status": "confirmed"
      },
      {
        "id": "n",
        "rev": 1,
        "status": "other"
      }
    ],
    "expect": [
      0,
      0,
      0
    ]
  },
  {
    "name": "non-array",
    "rows": null,
    "expect": [
      0,
      0,
      0
    ]
  },
  {
    "name": "safe ID keys",
    "rows": [
      {
        "id": "__proto__",
        "rev": 1,
        "status": "confirmed"
      },
      {
        "id": "constructor",
        "rev": 1,
        "status": "cancelled"
      }
    ],
    "expect": [
      1,
      1,
      0
    ],
    "legacy": 1
  },
  {
    "name": "QA: latest revision wins; legacy still counts duplicates",
    "rows": [
      {
        "id": "a",
        "rev": 2,
        "status": "cancelled"
      },
      {
        "id": "a",
        "rev": 1,
        "status": "confirmed"
      },
      {
        "id": "a",
        "rev": 1,
        "status": "confirmed"
      },
      {
        "id": "a",
        "rev": 2,
        "status": "cancelled"
      }
    ],
    "expect": [
      0,
      1,
      0
    ],
    "legacy": 2
  },
  {
    "name": "QA: top tie conflicts once; superseded tie vanishes",
    "rows": [
      {
        "id": "a",
        "rev": 3,
        "status": "cancelled"
      },
      {
        "id": "a",
        "rev": 3,
        "status": "confirmed"
      },
      {
        "id": "a",
        "rev": 3,
        "status": "confirmed"
      },
      {
        "id": "b",
        "rev": 1,
        "status": "cancelled"
      },
      {
        "id": "b",
        "rev": 2,
        "status": "confirmed"
      },
      {
        "id": "b",
        "rev": 1,
        "status": "confirmed"
      }
    ],
    "expect": [
      1,
      0,
      1
    ]
  },
  {
    "name": "QA: malformed rows cannot override valid safe-integer boundary",
    "rows": [
      null,
      7,
      {},
      {
        "id": "",
        "rev": 0,
        "status": "confirmed"
      },
      {
        "id": "a",
        "rev": 9007199254740991,
        "status": "confirmed"
      },
      {
        "id": "a",
        "rev": 9007199254740992,
        "status": "cancelled"
      },
      {
        "id": "a",
        "rev": 9007199254740991,
        "status": "CANCELLED"
      },
      {
        "id": "b",
        "rev": "0",
        "status": "cancelled"
      },
      {
        "id": "b",
        "rev": 0.5,
        "status": "cancelled"
      },
      {
        "id": "b",
        "rev": -1,
        "status": "cancelled"
      }
    ],
    "expect": [
      1,
      0,
      0
    ]
  },
  {
    "name": "QA: literal IDs include whitespace and prototype-like names",
    "rows": [
      {
        "id": "a",
        "rev": 0,
        "status": "confirmed"
      },
      {
        "id": " a",
        "rev": 0,
        "status": "cancelled"
      },
      {
        "id": " ",
        "rev": 0,
        "status": "confirmed"
      },
      {
        "id": "__proto__",
        "rev": 0,
        "status": "cancelled"
      },
      {
        "id": "constructor",
        "rev": 0,
        "status": "confirmed"
      }
    ],
    "expect": [
      3,
      2,
      0
    ],
    "legacy": 3
  },
  {
    "name": "QA: array-like object is not an array",
    "rows": {
      "0": {
        "id": "a",
        "rev": 0,
        "status": "confirmed"
      },
      "length": 1
    },
    "expect": [
      0,
      0,
      0
    ]
  }
];
const value=o=>[o.confirmed,o.cancelled,o.conflicts].join();
const check=(o,e)=>value(o)===e.join() && Object.keys(o).sort().join()==="cancelled,confirmed,conflicts";
const tests=samples.flatMap(t=>{
 const r=Array.isArray(t.rows)?Object.freeze(t.rows.map(x=>x&&typeof x==="object"?Object.freeze({...x}):x)):t.rows;
 const back=Array.isArray(r)?Object.freeze([...r].reverse()):r;
 return [[t.name,check(report(r),t.expect)],[t.name+" (reversed)",check(report(back),t.expect)],...(t.legacy===undefined?[]:[[t.name+" (legacy)",countSeats(r)===t.legacy]])];
});
const neg1=samples[1];
const neg2=samples[0];
const reversed=[...neg1.rows].reverse();
const naive=reversed.filter((x,i,a)=>a.findIndex(y=>y.id===x.id)===i);
tests.push(["first-seen revision selection rejected",!check(report(naive),neg1.expect)]);
tests.push(["replacing legacy with R2 rejected",report(neg2.rows).confirmed!==neg2.legacy]);
return tests;
```
