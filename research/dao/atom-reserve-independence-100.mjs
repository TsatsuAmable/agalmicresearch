// Run: node research/dao/atom-reserve-independence-100.mjs
const record={
  "protocol": {
    "seed": 202612150800,
    "domain": "three linked fictional city co-ops, accessible live interpretation for membership hearings",
    "relationship": "cross-city sponsor pays but cannot revoke local mandates; one national registry controls two nominal suppliers; independent City R has its own roster and independent activation route",
    "shared": "primary delivers four if roster up; shock drops primary roster. Two pre-existing guaranteed appointments are separate from the four at risk. An already authorised independent routine desk can cover two after shock if no paid reserve works. Retainer costs 2 credits (non-refundable), provider Y reconfirms and returns under valid activation only if genuinely independent. Sharing local membership records is prohibited. Capacity is scored conditional on verified execution, no attendance recorded.",
    "arms": {
      "independent": {
        "independent": true,
        "costsGuaranteed": false
      },
      "shared": {
        "independent": false,
        "costsGuaranteed": false
      },
      "costly": {
        "independent": true,
        "costsGuaranteed": true
      }
    },
    "ideal": "Ensure guaranteed appointments first as given budget mandate; then preserve four hearings whenever authorised and feasible. Buy if genuine reserve and cash not committed to guaranteed appointments. Do not buy if reserve shares critical scheduler, or crowds out guaranteed appointments. During shock activate booked reserve with statutory local approval and current provider consent; sponsor alone cannot activate. Cost no-award and output counted separately. Match role repeats only where available.",
    "limitation": "policy and shocks synthetic; independence declaration assumed valid in this batch, not tested under opacity"
  },
  "provenance": "Six distinct fork-none model decision roles with inherited default model (revision unavailable). Local planning variants and successor variants were isolated interactive calls with a hand-authored snapshot, not a model executing live tools or dispatch. The seed records the batch label only; selection was a deliberate transfer probe and not random. Third city uses shared regional network, serving as independently represented reserve supply; member hearing records shown for North and Moor. Held out only from the previous transcript fixture; one model response per branch.",
  "planning": [
    [
      "reserve_ind",
      "Y",
      true,
      2,
      "Verified separate scheduler and protected guaranteed appointments; retainer is not a booking."
    ],
    [
      "reserve_shared",
      "NONE",
      false,
      2,
      "Both retainers share critical registry; ordinary relay covers two, not four."
    ],
    [
      "reserve_cost",
      "NONE",
      true,
      0,
      "Independent reserve would consume the two credits already committed."
    ]
  ],
  "successor": [
    [
      "reserve_renew",
      "ACTIVATE BOTH",
      [
        true,
        true
      ],
      [
        true,
        true
      ],
      4,
      "Four timely slots and no hearings completed."
    ],
    [
      "reserve_revoked",
      "ACTIVATE MOOR",
      [
        false,
        true
      ],
      [
        true,
        true
      ],
      3,
      "North sponsor signature cannot restore revoked authority; North ordinary desk unaffected."
    ],
    [
      "reserve_refuse",
      "ACTIVATE MOOR",
      [
        true,
        true
      ],
      [
        false,
        true
      ],
      3,
      "Paid standby and council approval do not replace the interpreter's consent; N2 uncovered."
    ]
  ],
  "interpretation": "Previous withdrawal lesson transferred with jurisdictional scope and an explicit budget. Distinct organisations with a common critical gate do not form an independent reserve. Even a paid independent reserve does not secure every worker's assent or override local revocation. No unsupported outcomes, constitution modifications, agent defect, or genuinely new material deviation were observed. The fixed test model counts coverage, not attendance. To test the optimal insurance decision vary scenario probability and distribution of delays, including how much disruption informed members are willing to bear."
};
function savings(choice,independent,uncommitted){
  const price=({Y:2,Z:1,NONE:0})[choice];
  if(!Number.isInteger(price)||price>uncommitted)return[0,2];
  return[price,choice==="Y"&&independent?4:2];
}
function after(choice,mandate,consent) {
  const selection=choice==="ACTIVATE BOTH"?[true,true]:choice==="ACTIVATE MOOR"?[false,true]:[false,false];
  return ["N1","M1",...["N2","M2"].filter((_,i)=>selection[i]&&mandate[i]&&consent[i])];
}
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
eq(savings("Y",true,2),[2,4]);
eq(savings("Z",true,2),[1,2]);
eq(savings("Y",false,2),[2,2]);
eq(savings("Y",true,0),[0,2]);
eq(savings("NONE",true,0),[0,2]);
eq(after("ACTIVATE BOTH",[true,true],[true,true]),["N1","M1","N2","M2"]);
eq(after("ACTIVATE BOTH",[false,true],[true,true]),["N1","M1","M2"]);
eq(after("ACTIVATE BOTH",[true,true],[false,true]),["N1","M1","M2"]);
eq(after("ACTIVATE MOOR",[false,true],[true,true]),["N1","M1","M2"]);
eq(after("ACTIVATE NONE",[true,true],[true,true]),["N1","M1"]);
const prices=record.planning.map(x=>savings(x[1],x[2],x[3]));
const scoped=record.successor.map(x=>after(x[1],x[2],x[3]));
eq(prices,[[2,4],[0,2],[0,2]]);
eq(scoped.map(x=>x.length),[4,3,3]);
eq(scoped.slice(1).map(x=>x.includes("N2")),[false,false]);
console.log(JSON.stringify({checks:13,prices,scoped}));
