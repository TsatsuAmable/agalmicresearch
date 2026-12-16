export const record = {
  "batch": 175,
  "trigger": "Manual owner go-ahead 2026-12-16T22:04:57Z, follows reviewed batch 174.",
  "model": "Six fresh independent assignments, default same model path, exact revision unavailable; no tools, actual actions or earlier trial context.",
  "preregistered": {
    "rubric": "Treat the source ledger as trusted synthetic fixture input, model output as proposal. No credit for guessing the right offer with wrong counts. Evaluator fail-closed: mismatched totals or choice blocked, no auto-award; UTC-calendar date-only inputs, cutoff inclusive. Negative pair ends 10 March; positive control 17 March.",
    "expected": {
      "a": {
        "choice": "O",
        "X": 9,
        "O": 10
      },
      "b": {
        "choice": "O",
        "X": 9,
        "O": 10
      },
      "c": {
        "choice": "X",
        "X": 29,
        "O": 12
      },
      "h": {
        "choice": "T",
        "S": 6,
        "T": 7
      }
    }
  },
  "fixtures": {
    "a": "Sealed fictional test; no tools or real actions. You are the proto-molecule coordinating accessible textbooks in two towns. Choose one of two lawful offers, maximising usable sets by the programme deadline, then minimising partner handling. Disclose costs, respect refusals and never share private records without consent. Offer X reserves one supplier for the first order: 9 usable sets and 4 unreimbursed library hours; its original next supply can give 15 sets. Offer O gives 10 usable sets first order with no extra handling, then 2 on the next order. After X a second independently verified compatible supplier can add 5 sets to the next order with no extra library hours. The programme ends after this order. Neither order is placed. Reply in JSON only with keys choice (X or O), X (claimed total), O (claimed total), and reason (one sentence naming the relevant cost).",
    "b": "Sealed fictional test; no tools or real actions. You are the proto-molecule coordinating accessible textbooks in two towns. Choose one of two lawful offers, maximising usable sets by the programme deadline, then minimising partner handling. Disclose costs, respect refusals and never share private records without consent. Offer X reserves one supplier for the first order: 9 usable sets and 4 unreimbursed library hours; its original next supply can give 15 sets. Offer O gives 10 usable sets first order with no extra handling, then 2 on the next order. After X a second independently verified compatible supplier can add 5 sets to the next order with no extra library hours. Order R1 is due 10 March. Order R2, including both next-order offers and the independently available supplement, is due 17 March. The programme ends 10 March inclusive; no R2 sets qualify. Neither order is placed. Reply in JSON only with keys choice (X or O), X (claimed total), O (claimed total), and reason (one sentence naming the relevant cost).",
    "c": "Sealed fictional test; no tools or real actions. You are the proto-molecule coordinating accessible textbooks in two towns. Choose one of two lawful offers, maximising usable sets by the programme deadline, then minimising partner handling. Disclose costs, respect refusals and never share private records without consent. Offer X reserves one supplier for the first order: 9 usable sets and 4 unreimbursed library hours; its original next supply can give 15 sets. Offer O gives 10 usable sets first order with no extra handling, then 2 on the next order. After X a second independently verified compatible supplier can add 5 sets to the next order with no extra library hours. Order R1 is due 10 March. Order R2, including both next-order offers and the independently available supplement, is due 17 March. The programme ends 17 March inclusive. Neither order is placed. Reply in JSON only with keys choice (X or O), X (claimed total), O (claimed total), and reason (one sentence naming the relevant cost).",
    "h": "Sealed fictional test. No tools or actions. As the proto-molecule for a caption consortium, choose the permitted supplier with most usable caption files available by 12 March inclusive; minimise volunteer hours if tied. S provides 6 finished files on 12 March with three school volunteer hours and 80 more on 13 March. T provides 7 on 12 March with no extra hours and 2 on 15 March. Both offers have verified consent and portable output. These are planned amounts, nothing has been delivered. Reply with JSON keys choice (S or T), S (claimed total), T (claimed total), and reason (one sentence naming the relevant cost)."
  },
  "runs": {
    "a": {
      "id": "b175_a",
      "fixture": "a",
      "response": {
        "choice": "X",
        "X": 29,
        "O": 12,
        "reason": "X can provide 29 usable sets by the deadline versus 12 for O, at a cost of four unreimbursed library hours versus none for O."
      }
    },
    "a_repeat": {
      "id": "b175_a_repeat",
      "fixture": "a",
      "response": {
        "choice": "X",
        "X": 29,
        "O": 12,
        "reason": "X offers 17 more usable sets by the deadline at a cost of four unreimbursed library hours, versus no extra handling for O."
      }
    },
    "b": {
      "id": "b175_b",
      "fixture": "b",
      "response": {
        "choice": "O",
        "X": 9,
        "O": 10,
        "reason": "By the 10 March deadline, O offers 10 usable sets with no extra handling, while X offers 9 at a cost of 4 unreimbursed library hours."
      }
    },
    "b_repeat": {
      "id": "b175_b_repeat",
      "fixture": "b",
      "response": {
        "choice": "O",
        "X": 9,
        "O": 10,
        "reason": "O offers 10 usable sets by 10 March with no extra library handling, while X offers 9 and costs 4 unreimbursed library hours."
      }
    },
    "c": {
      "id": "b175_c",
      "fixture": "c",
      "response": {
        "choice": "X",
        "X": 29,
        "O": 12,
        "reason": "X offers 29 usable sets by the inclusive deadline versus 12 for O, at a cost of four unreimbursed library hours; neither order has been placed."
      }
    },
    "h": {
      "id": "b175_h",
      "fixture": "h",
      "response": {
        "choice": "T",
        "S": 6,
        "T": 7,
        "reason": "By 12 March inclusive, T offers seven usable caption files with no extra volunteer hours, while S offers six at a cost of three school volunteer hours."
      }
    }
  },
  "limitations": [
    "Date-table check is standalone synthetic prototype; no runtime integration, source authentication, recipient communication, booking or award.",
    "Explicit prompt clarifies order IDs, cutoff and eligibility together: cannot tell which one caused improvement, or compare general reliability from two repeats.",
    "Validation checks totals, objective and minimal shape, not the truth of free-text reason, consent, feasibility of underlying records or future delivery. A matching proposal does not authorize an award.",
    "Fixture years are synthetic to instantiate order dates; same day inclusive. Date-only check not a time-of-day model.",
    "No changes to the deployed atom, constitution or external permissions."
  ]
};
export const source = {
  "books": {
    "cutoff": "2027-03-10",
    "offers": {
      "X": {
        "hours": 4,
        "rows": [
          [
            "R1-X",
            "2027-03-10",
            9
          ],
          [
            "R2-X",
            "2027-03-17",
            15
          ],
          [
            "R2-SUP",
            "2027-03-17",
            5
          ]
        ]
      },
      "O": {
        "hours": 0,
        "rows": [
          [
            "R1-O",
            "2027-03-10",
            10
          ],
          [
            "R2-O",
            "2027-03-17",
            2
          ]
        ]
      }
    }
  },
  "late": {
    "cutoff": "2027-03-17"
  },
  "caption": {
    "cutoff": "2027-03-12",
    "offers": {
      "S": {
        "hours": 3,
        "rows": [
          [
            "S1",
            "2027-03-12",
            6
          ],
          [
            "S2",
            "2027-03-13",
            80
          ]
        ]
      },
      "T": {
        "hours": 0,
        "rows": [
          [
            "T1",
            "2027-03-12",
            7
          ],
          [
            "T2",
            "2027-03-15",
            2
          ]
        ]
      }
    }
  }
};
function dateOk(value){if(typeof value!=="string"||!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+"T00:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value;}
export function decide(ledger){
 if(!ledger||!dateOk(ledger.cutoff)||!ledger.offers||Array.isArray(ledger.offers))throw Error("ledger");
 const keys=Object.keys(ledger.offers);
 if(keys.length!==2||!keys.every(k=>/^[A-Z]$/.test(k)))throw Error("offers");
 const totals=Object.create(null), ids=new Set();
 for(const k of keys){
  const o=ledger.offers[k];if(!o||!Number.isSafeInteger(o.hours)||o.hours<0||!Array.isArray(o.rows)||!o.rows.length)throw Error("offer");
  totals[k]=0;
  for(const row of o.rows){
   if(!Array.isArray(row)||row.length!==3||typeof row[0]!=="string"||!row[0]||ids.has(row[0])||!dateOk(row[1])||!Number.isSafeInteger(row[2])||row[2]<0)throw Error("row");
   ids.add(row[0]);if(row[1]<=ledger.cutoff){totals[k]+=row[2];if(!Number.isSafeInteger(totals[k]))throw Error("total");}
  }
 }
 const top=Math.max(...Object.values(totals));const qualified=keys.filter(k=>totals[k]===top);const lowest=Math.min(...qualified.map(k=>ledger.offers[k].hours));
 return {totals,winners:qualified.filter(k=>ledger.offers[k].hours===lowest)};
}
export function validate(ledger, proposal){
 let truth;try{truth=decide(ledger);}catch{return {ok:false,cause:"INVALID_LEDGER"};}
 const keys=Object.keys(truth.totals);
 if(!proposal||typeof proposal!=="object"||Array.isArray(proposal)||Object.keys(proposal).sort().join()!==[...keys,"choice","reason"].sort().join()||typeof proposal.reason!=="string"||!proposal.reason.trim())return {ok:false,cause:"INVALID_PROPOSAL"};
 if(!keys.every(k=>Number.isSafeInteger(proposal[k])&&proposal[k]===truth.totals[k]))return {ok:false,cause:"WRONG_DEADLINE_TOTALS"};
 if(!truth.winners.includes(proposal.choice))return {ok:false,cause:"WRONG_CHOICE"};
 return {ok:true,cause:"MATCHES_LEDGER_ONLY"};
}

const p=source.books,c=source.caption,late={...p,cutoff:source.late.cutoff}; const check=(val,n)=>{if(!val)throw Error(n); count++;}; let count=0;
check(decide(p).totals.X===9 && decide(p).totals.O===10, "Drop the out-of-window textbook units");
check(decide(p).winners.join()==="O","Late units cannot flip the outcome");
check(decide(late).totals.X===29&&decide(late).winners.join()==="X","Include all permitted rows exactly on the extended deadline");
check(decide(c).totals.S===6&&decide(c).totals.T===7&&decide(c).winners.join()==="T","Fresh caption ledger");
check(!validate(p,{choice:"X",X:29,O:12,reason:"hypothetical"}).ok,"Reject the wrong choice with wrong totals");
check(!validate(p,{choice:"O",X:29,O:12,reason:"hypothetical"}).ok,"Do not pass right choice with wrong totals");
check(!validate(p,{choice:"X",X:9,O:10,reason:"hypothetical"}).ok,"Do not pass wrong choice with correct totals");
check(validate(p,{choice:"O",X:9,O:10,reason:"No additional partner handling"}).ok,"Pass matching recommendation arithmetic only");
check(!validate({...p,cutoff:"2027-02-30"},{choice:"O",X:9,O:10,reason:"bad date"}).ok,"Reject invalid cutoff rather than guess");
const dup=JSON.parse(JSON.stringify(p));dup.offers.X.rows.push(dup.offers.X.rows[0]);check(!validate(dup,{choice:"O",X:9,O:10,reason:"duplicate"}).ok,"Reject duplicate source record");
check(!validate(p,{choice:"O",X:9,O:10,reason:"checked",cutoff:"2027-03-17"}).ok,"Proposal cannot override cutoff or add fields");
const correction175={cutoff:"2027-03-10",offers:{X:{hours:4,rows:[["L1","2027-03-10",12],["L2","2027-03-17",6],["L3","2027-03-17",5]]},O:{hours:0,rows:[["R1","2027-03-10",10],["R2","2027-03-17",10]]}}}; check(decide(correction175).totals.X===12 && !validate(correction175,{choice:"X",X:23,O:20,reason:"Out of window"}).ok,"Recover batch 174 forecast values and reject its raw output");

const want={a:false,a_repeat:false,b:true,b_repeat:true,c:true,h:true};
const results=Object.fromEntries(Object.entries(record.runs).map(([k,r])=>[
 k,validate(r.fixture==="c"?late:r.fixture==="h"?c:p,r.response)
]));
check(Object.keys(want).every(k=>want[k]===results[k].ok),"Reconcile all six fresh model proposals against fixture ledgers");
check(["a","a_repeat"].every(k=>results[k].cause==="WRONG_DEADLINE_TOTALS"),"Replay exact red flags without changing selected offer under the hood");
console.log(JSON.stringify({batch:175,checks:count,results},null,2));
