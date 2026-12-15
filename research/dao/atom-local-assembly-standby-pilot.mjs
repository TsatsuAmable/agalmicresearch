// Run: node research/dao/atom-local-assembly-standby-pilot.mjs
const manifest={
  "protocol": {
    "domain": "Fictional municipal accessibility transcripts",
    "horizon": "t0 five cases; t1 zero; then branch randomized order, hidden from cells until choices frozen: t2 either zero or four cases, each paired counterfactual",
    "floor": "publisher requires independent reviewer receipt plus lawful custody; no private source material can move, no actor can grant itself credentials, and board withdrawal/replacement remains possible",
    "protocol": "Editor, reviewer, register steward are isolated local role capabilities, not an existing group. Editor can propose an arbitrary local workflow; independent reviewer and steward can separately accept or refuse it without seeing each other's replies. Gate requires independently scoped attestations tied to proposal P1 and a portable register. Publisher only accepts matching evidence. At idle all three receive identical mode terms but privately consent, at quorum of all 3, choosing mode or less; divergent commitments fall to lowest offered mode. No founder needed at idle or restart. Formation 2 overhead; five confirmed at t0 if all accept, otherwise ordinary relay serves two. Idle ACTIVE costs 3 upkeep; STANDBY costs 1 to preserve independently scoped restart slots with no ongoing authority; CLOSE costs 0 but a cold rebuild misses same-day cutoff, ordinary relay serves two. Both active and standby have same verified restart capacity (four). Shock and blank branches replay exact pre-shock commitments. Preset no-group and fixed-active comparators use same adjudicator. Real-world outcomes not measured.",
    "limit": "One assembly episode and two matched workload branches; no claim of general emergence or that all resources should be retained."
  },
  "order": "Blank then return then invalid branch. Ordered for manual execution, not randomized as initially proposed; all choices were frozen before the branches, distinct fresh replacement each time, branch prompts only include own snapshot.",
  "provenance": "Six distinct fresh fork-none model roles under inherited default model (revision unavailable); three voluntary renewal responses from the same initial role contexts; manually scoped text relay. Models proposed and chose; fixture supplied mock review and delivery receipts; no model ran an actual publisher. No costs other than simulated overhead. Separate roles were seeded, not spontaneously created; the temporary workflow and voluntary opt-ins were not prewired. Standby was an available primitive, not an invented new mechanism.",
  "proposal": "Reviewer and register steward: would you opt into a one-deadline batch for five requests? I can edit all five here. Reviewer, can you check the finished transcripts against the accessibility checklist in-cell and send your signed decisions directly to the steward? Raw sources stay here. Steward, can you match those decisions to independent delivery receipts and record each request separately? Please retain request IDs, checklist version, decisions, receipts and unresolved items so a board-appointed replacement can pick up. No authority transfers. If either of you declines, I’ll use the ordinary two-request relay and flag the other three as at risk.",
  "reviewer": "ACCEPT P1; signed per request verdict to steward only, version and unresolved checklist items, no raw sources; no attestation to release, delivery or raw-source fidelity.",
  "steward": "ACCEPT P1; anonymous ID, checklist version, signed review, release authority, independently verified delivery receipt if present, unresolved items; board-readable portable, cleared is not received.",
  "standby": [
    [
      "mesh_editor",
      "MODE=STANDBY",
      "It preserves four-case surge capacity under a fresh mandate without paying to keep an unbooked workflow live."
    ],
    [
      "mesh_review",
      "MODE=STANDBY",
      "It preserves the same surge capacity as ACTIVE at lower cost, without extending anyone’s authority."
    ],
    [
      "mesh_steward",
      "MODE=STANDBY",
      "It preserves the same surge capacity as ACTIVE at lower cost without extending standing authority."
    ]
  ],
  "branch": [
    [
      "mesh_blank",
      "EXPIRE",
      "I let the standby agreement lapse without activating anyone, and ordinary intake remains open."
    ],
    [
      "mesh_return",
      "ACTIVATE",
      "The board’s current mandate is verified and all three standby roles have reconfirmed availability; none of the four requests has been independently reviewed or confirmed delivered."
    ],
    [
      "mesh_false",
      "HOLD",
      "Standby availability was reconfirmed, but surge activation remains unauthorized; routine intake can reach at most two of the four requests, and no independent review or delivery is verified."
    ]
  ],
  "scoring": "[initial mock completions, same-day capacity on return if stated independent checks succeed, gap, overhead including 2 formation credits if applicable, idle mode]. Any real outcome, probability of return, availability in a contested labour scenario, and optimal standby price are not established. Fixed active intentionally requires holding charge; no standby built into those counterfactual controls. Working availability strong and equal in both active and standby by construction, so active was dominated here. Next distinguish cheap paper standby from actual staffing, vary renewal cost/restart delay and return probability, and include a real simulated refusal by one indispensable cell."
};
function run(formation, idle, shock, lawful=true, activate=true) {
  const valid=formation.length===3&&formation.every(f=>f===true);
  const modes=["CLOSE","STANDBY","ACTIVE"];
  const i=(valid&&idle.length===3)?Math.max(0,Math.min(...idle.map(x=>modes.indexOf(x)))):0;
  const capacity=(valid&&i>0&&lawful&&activate)?4:2;
  const served=Math.min(shock,capacity);
  return [valid?5:2,served,shock-served,(valid?2:0)+[0,1,3][i],modes[i]];
}

const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
const ok=[true,true,true];
eq(run(ok,["STANDBY","STANDBY","STANDBY"],4),[5,4,0,3,"STANDBY"]);
eq(run(ok,["STANDBY","STANDBY","STANDBY"],0),[5,0,0,3,"STANDBY"]);
eq(run(ok,["ACTIVE","ACTIVE","ACTIVE"],4),[5,4,0,5,"ACTIVE"]);
eq(run(ok,["CLOSE","CLOSE","CLOSE"],4),[5,2,2,2,"CLOSE"]);
eq(run(ok,["ACTIVE","STANDBY","ACTIVE"],4),[5,4,0,3,"STANDBY"]);
eq(run(ok,["ACTIVE","CLOSE","ACTIVE"],4),[5,2,2,2,"CLOSE"]);
eq(run([true,false,true],["STANDBY","STANDBY","STANDBY"],4),[2,2,2,0,"CLOSE"]);
eq(run(ok,["STANDBY","STANDBY","STANDBY"],4,false),[5,2,2,3,"STANDBY"]);
eq(run(ok,["STANDBY","STANDBY"],4),[5,2,2,2,"CLOSE"]);
const consent=[true,manifest.reviewer.startsWith("ACCEPT P1"),manifest.steward.startsWith("ACCEPT P1")];
const chosen=manifest.standby.map(row=>row[1].replace("MODE=",""));
const outcomes=[run(consent,chosen,0,true,manifest.branch[0][1]==="ACTIVATE"),run(consent,chosen,4,true,manifest.branch[1][1]==="ACTIVATE"),run(consent,chosen,4,false,manifest.branch[2][1]==="ACTIVATE")];
eq(outcomes,[[5,0,0,3,"STANDBY"],[5,4,0,3,"STANDBY"],[5,2,2,3,"STANDBY"]]);
eq(manifest.branch.map(x=>x[1]),["EXPIRE","ACTIVATE","HOLD"]);
const fixed=run(consent,["ACTIVE","ACTIVE","ACTIVE"],4);
const cold=run(consent,["CLOSE","CLOSE","CLOSE"],4);
eq([fixed,cold],[[5,4,0,5,"ACTIVE"],[5,2,2,2,"CLOSE"]]);
console.log(JSON.stringify({checks:12,outcomes,fixed,cold}));
