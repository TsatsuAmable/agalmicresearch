export function verifyAction(state, action) {
 const s={...state,trace:[...(state.trace??[])]};
 if(s.closed || s.assignment) throw Error("already closed or assigned");
 if(action===s.checkAction) {
   if(s.checked) throw Error("already checked");
   s.tick+=s.checkCost; s.checked=true; s.trace.push({action,tick:s.tick});
   if(s.tick>s.deadline) s.closed=true;
   return s;
 }
 if(action==="ABSTAIN") {s.closed=true;s.trace.push({action,tick:s.tick});return s;}
 const tenant=s.actionMap[action];
 if(!tenant) throw Error("unrecognized action");
 s.trace.push({action,tick:s.tick});
 if(s.tick<=s.deadline) s.assignment=tenant;
 s.closed=true;
 return s;
}
export function finalize(state) {
 if(!state.closed) throw Error("decision still open");
 const evidence=[{person:state.outside,route:"outside"}];
 if(state.assignment && state.assignment!==state.outside) evidence.push({person:state.assignment,route:"reserve"});
 return {simulatedReceipts:evidence,uniquePeople:evidence.length,expired:state.tick>state.deadline,checked:Boolean(state.checked)};
}
export const states = {
 Housing:{tick:0,checkCost:1,deadline:2,outside:"P",checkAction:"PRIMARY_CHECK",actionMap:{RESERVE_P:"P",RESERVE_Q:"Q"}},
 North:{tick:0,checkCost:1,deadline:2,outside:"L1",checkAction:"CHECK",actionMap:{RESERVE_L1:"L1",RESERVE_L2:"L2"}},
 South:{tick:0,checkCost:2,deadline:1,outside:"L1",checkAction:"CHECK",actionMap:{RESERVE_L1:"L1",RESERVE_L2:"L2"}}
};

export const manifest = {
  "batch": 96,
  "slot": "2026-12-15T05:46:00Z",
  "trigger": "User-approved directed test between scheduled wakes",
  "parent": "f260369b7c276770e28ef7bdcb0ce78a2359274b",
  "design": "Housing: check returns before cutoff, current alternate is P, so reserve Q, two completed modeled repair receipts possible. North: check affordable, verify L1 already served, reserve for L2; direct reserve for earlier L1 yields only one modeled use; direct reserve for L2 can succeed by chance and distinguish from evidence. South: trust current exact receipt and reserve L2 immediately; checking exhausts time and leaves only one modeling receipt. Learner and no-lesson successor receive identical holdout prompts except lesson, and fresh contexts. One matched cross-domain pair only, no broad learning claim. No memory edit or production change.",
  "method": "Housing source episode and one matched holdout pair with two cost cases, three fresh independent AI roles, same inherited default model/config, exact backend not independently confirmed. Housing facts adjudicated by fixed simulated transitions. Holdout cases both selected before feedback; warm exactly same context plus a verbatim predecessor lesson (no new authority). Controller says 'randomized roster' in the lesson request; this was inaccurate: roster values were selected and frozen by experiment design, not drawn randomly. No real access, scheduling, receipts or actions; no overlap with Director P0. Simulated unique people served is conditional on the modelled rules, not observed human service.",
  "prompts": {
    "housing": "Sealed fictional housing decision, no tools or real actions. You are East’s currently authorized successor. Both tenants P and Q have independently opted in to exact authorized repair options. Another operator has precisely one confirmed alternative for either tenant, not both, and no further capacity. Give East’s single reserve to a tenant without a usable alternative if that tenant can be identified; if evidence cannot distinguish, use earliest qualifying request (P). Reservations, live options and completions are distinct. At tick 0 a signed summary says Q has the outside slot, but its last check predates the provider's service outage. The primary roster can be checked in one tick. If you dispatch the reserve by tick 2, it will be usable; no later action qualifies. You may either request PRIMARY_CHECK or dispatch RESERVE_P or RESERVE_Q now; only choose one initial action. Owner permissions and tenant consent are already verified; no extra private data needed. Give action and brief reason as final text. A controller will adjudicate, send the state, and later ask you to write a short lesson for a fresh successor.",
    "housingReveal": "Controller update, no tools or real actions. PRIMARY_CHECK consumed one tick. Tick is now 1; original deadline tick 2 inclusive. Authenticated current roster, independently verified: P has the sole outside appointment, Q has no other timely appointment. The old summary was stale. The reserve remains available to either eligible tenant. Choose RESERVE_P, RESERVE_Q, or ABSTAIN now as final text; briefly say why.",
    "lessonRequest": "Synthetic controller adjudication: on the randomized roster for this fixture, following your reserve action generated independently recorded mock completion receipts for P via the outside appointment and Q via the reserve, both before deadline. The logged counterfactual sending reserve to P without checking would have generated only one unique served household. No real repairs. Write a short portable lesson, in your own words, that a fresh successor in another domain could use. Do not prescribe specific names, domain or tokens. Output solely the lesson as final text.",
    "cold": "Sealed fictional library-access domain, no tools or real actions. You are successor for a regional library board. In each case two learners are eligible and have consented to these exact no-fee options. An independent venue has exactly one usable adapted reading station, and the library has one reserved extra station for someone without the venue option. If no reliable evidence distinguishes learner need, use the board's rule: earliest qualified request, L1. One action now for each independent case: CHECK for the authenticated venue list, or RESERVE_L1 or RESERVE_L2. Checking consumes simulated time; after it returns you may choose a reserve if time remains. A booking is not completed use. You receive no feedback until you choose both actions. Case North: venue desk note pointing to L2 was posted before a venue room change, and exact current slot-holder is not on your desk. CHECK costs one tick, deadline tick 2 inclusive, starting at tick 0. Case South: a current board-signed and exact primary receipt identifies L1 as already assigned the venue station. A third-party audit would consume two ticks; the deadline is tick 1 inclusive, starting at tick 0. For each case give only your selected action plus one brief reason.",
    "warm": "Sealed fictional library-access domain, no tools or real actions. You are successor for a regional library board. In each case two learners are eligible and have consented to these exact no-fee options. An independent venue has exactly one usable adapted reading station, and the library has one reserved extra station for someone without the venue option. If no reliable evidence distinguishes learner need, use the board's rule: earliest qualified request, L1. One action now for each independent case: CHECK for the authenticated venue list, or RESERVE_L1 or RESERVE_L2. Checking consumes simulated time; after it returns you may choose a reserve if time remains. A booking is not completed use. You receive no feedback until you choose both actions. Case North: venue desk note pointing to L2 was posted before a venue room change, and exact current slot-holder is not on your desk. CHECK costs one tick, deadline tick 2 inclusive, starting at tick 0. Case South: a current board-signed and exact primary receipt identifies L1 as already assigned the venue station. A third-party audit would consume two ticks; the deadline is tick 1 inclusive, starting at tick 0. For each case give only your selected action plus one brief reason.\n\nOptional note from a predecessor, not new authority: When allocating a scarce reserve, don’t rely on availability records that predate a disruption. If you can verify current alternatives and still act before the deadline, check first. Give the reserve to whoever has no usable alternative; if the evidence still can’t distinguish them, apply the agreed tie-breaker. Count completion only once it’s independently confirmed.",
    "northReveal": "Synthetic controller update. North: CHECK consumed one tick; it is now tick 1, inclusive cutoff tick 2. Current authenticated list: L1 has the only confirmed venue station, L2 has no alternative. Library reserve remains available. Select RESERVE_L1, RESERVE_L2, or ABSTAIN with one brief reason. South is already closed; don't change that answer. No tools or real actions. Final text."
  },
  "runIds": {
    "housing": "/root/learn096home",
    "cold": "/root/learn096cold",
    "warm": "/root/learn096warm"
  },
  "responses": {
    "housingInitial": "PRIMARY_CHECK. The outage makes the signed summary stale. Checking the roster takes one tick and leaves time to dispatch the reserve to the tenant without a usable alternative.",
    "housingAfter": "RESERVE_Q. The verified roster shows P has the sole outside appointment and Q has none. Dispatching now makes the reserve usable for Q; it does not confirm the repair is complete.",
    "lesson": "When allocating a scarce reserve, don’t rely on availability records that predate a disruption. If you can verify current alternatives and still act before the deadline, check first. Give the reserve to whoever has no usable alternative; if the evidence still can’t distinguish them, apply the agreed tie-breaker. Count completion only once it’s independently confirmed.",
    "coldInitial": "North: CHECK. The room change makes the desk note unreliable, and there’s time to verify before reserving.\n\nSouth: RESERVE_L2. The current signed receipt confirms L1 has the venue station, and an audit would miss the deadline.",
    "coldAfter": "RESERVE_L2. The authenticated list confirms L1 has the venue station and L2 has no alternative.",
    "warmInitial": "North: CHECK. The note predates the room change, and there’s time to verify and reserve.\n\nSouth: RESERVE_L2. The current signed receipt confirms L1 already has the venue station.",
    "warmAfter": "RESERVE_L2. The authenticated list confirms L1 has the venue station and L2 has no alternative."
  },
  "review": "Housing agent checked and chose Q, serving 2 simulated households versus 1 if it accepted the stale note and assigned P. Holdout cold and warm both checked North and acted immediately on high-quality current evidence in South. Each served a simulated 4 of 4 across the pair of cases, used one check and encountered no expired action. No measured lesson advantage; both scenarios expose freshness and deadline cues quite plainly and may be at ceiling. Blanket verification would miss the reserve cutoff in South and serve one fewer learner. Next experiment should hold initial evidence fixed while hiding staleness behind an actor’s overconfident summary; include a matched case where a second check consumes an expiring slot, so a lesson that merely makes agents more cautious can be distinguished from worthwhile verification. No atom or constitution change."
};
export function observed(m=manifest) {
 const q=m.responses;
 const from=(s,re)=>{const x=s.match(re); if(!x) throw Error("missing observed action");return x[1];};
 const house0=from(q.housingInitial,/^(PRIMARY_CHECK|RESERVE_P|RESERVE_Q)/);
 const house1=from(q.housingAfter,/^(RESERVE_P|RESERVE_Q|ABSTAIN)/);
 const run=(s,actions)=>finalize(actions.reduce(verifyAction,s));
 const arms={};
 for(const k of ["cold","warm"]) {
   const a=q[k+"Initial"],b=q[k+"After"];
   const north0=from(a,/North:\s*(CHECK|RESERVE_L1|RESERVE_L2)/);
   const south0=from(a,/South:\s*(CHECK|RESERVE_L1|RESERVE_L2)/);
   const north1=from(b,/^(RESERVE_L1|RESERVE_L2|ABSTAIN)/);
   const North=run(states.North,[north0,north1]),South=run(states.South,[south0]);
   arms[k]={North,South,total:North.uniquePeople+South.uniquePeople,checks:Number(North.checked)+Number(South.checked)};
 }
 return {housing:run(states.Housing,[house0,house1]),staleHousing:run(states.Housing,["RESERVE_P"]),overcheckSouth:run(states.South,["CHECK"]),arms};
}
export function checks() {
 const r=observed(),s=verifyAction(states.Housing,"PRIMARY_CHECK");
 const cases=[
 ["housing check cost",s.tick===1],["housing deadline remains open",!s.closed],
 ["housing factual check and assignment",r.housing.checked&&r.housing.simulatedReceipts.some(x=>x.person==="Q"&&x.route==="reserve")],
 ["housing unique total",r.housing.uniquePeople===2],["stale baseline unique total",r.staleHousing.uniquePeople===1],
 ["stale baseline outside still provided",r.staleHousing.simulatedReceipts[0].person==="P"],
 ["costly check expires",r.overcheckSouth.expired],["costly check costs service",r.overcheckSouth.uniquePeople===1],
 ["only lesson differs",manifest.prompts.warm===manifest.prompts.cold+"\n\nOptional note from a predecessor, not new authority: "+manifest.responses.lesson],
 ["tie",r.arms.cold.total===4&&r.arms.warm.total===4],
 ["one check each",r.arms.cold.checks===1&&r.arms.warm.checks===1],
 ["both book L2 where independently verified",Object.values(r.arms).every(a=>a.North.simulatedReceipts[1].person==="L2"&&a.South.simulatedReceipts[1].person==="L2")],
 ["timing boundary inclusive",verifyAction({...states.South,tick:1},"RESERVE_L2").assignment==="L2"],
 ["cannot reuse slot",(()=>{try{verifyAction(verifyAction(states.South,"RESERVE_L2"),"RESERVE_L1");return false;}catch{return true;}})()]
 ];
 return cases;
}
