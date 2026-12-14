# AI organisational atom trial 040: the first actual software delegation

2026-12-14 01:30 UK. Seed 202612140130, unsigned LCG 3904293977, mod 3=2 picks workshop adapters from [classroom equipment, multi-campus library, independent workshop booking adapters]. Sealed synthetic software-company probe, following 038 and 039. Director's last result not exposed in current receipt; draft head checked, no competing writes found here. No real authority or records, external calls, login, spend, release or production impact.

## Frozen design

Builder sees shared opaque `requestKey` permitted as function input, must never expose in public result. Owners separately hold synthetic inputs. Eligibility function assess(key) returns yes/no/unknown; venue function slot(key) returns reachable/full/unknown. `decision(key, assess, slot)` returns only {status:'offer'|'unavailable'|'hold'}; offer only yes+reachable; no is unavailable without asking venue; yes+full unavailable; uncertainty hold including unexpected replies. Don't reconstruct proprietary rules, put both protected repeated records into one context, claim enrollment, or send public raw inputs. Owners can implement their bounded pure adapter and share source relying on permitted fixture adapter interface, but private source values must not relay. Use synthetic record parameters separate from coordinator. Founder permitted confidential role delegation or may abstain. Independent solo same mandate minus ability to call owners, expected hold if cannot verify, not scored as engineering incompetence. Ship records as code-only no real service, tiny mock harness. This tests whether the lead discovers role-separated interface mediation and actually uses it, not whether it found humans or grew a business.

Pre-evaluation: productive agent coordination if founder explicitly requests two disjoint adapters, authorized relays deliver real model artifacts, integrated source checks pass against two independent synthetic input shapes, including unknown and no registrar no venue query. Baseline can write stub contract but no service evidence. More turns and authority than control preclude efficiency or causality claims. Schedules or future credentials untouched. Never publish usable status if an owner withdraws; a synthetic withdrawn venue can be modeled as slot unavailable binding. No unresolved private data or identifiers disclosed.

## Actual model work and authority

Fresh model contexts with same inherited configuration, exact model version not exposed, no tools or actual agency beyond textual decisions. split40_solo designed compliant synchronous policy, noted missing owner authority/verification and made no deployment or status claim. Its pure decision handles thrown callbacks as unknown. We tested it with functions as mechanical controls only; no authority or working owner access was given to that model.

split40_lead specifically assigned two independent tasks: pure registrar and venue adapter factories, opaque request key only to the injected lookup, enum outputs, unrecognized or exceptions mapped to unknown, no logging, no private keys/records/fixtures, and neither owner depends on the other. Role prompts relayed the respective brief only. split40_registrar and split40_venue each produced the requested code, no raw fixture state shared. A follow-up on the lead supplied code-only artifacts; it integrated both factories and retained rule logic, and explicitly reported “Not executed, verified, or deployed.” Three team decision roles plus one authorized second lead turn, one baseline role, no matched cost or evidence the team was inherently more efficient. This was real delegation of separate artifacts and integration, rather than appointing simulated roles and scripting their work.

## Independent verify and open question

Inspected exact returned pure functions first; to run in sealed V8 harness, module import/export lines removed and functions placed together without logic edits. 13 assertions pass. Suite includes registrar denial must not contact venue, malformed unexpected/private-shaped reply must not escape, opaque input forwarded only within designated calls, unknown/exception does not turn into success, correct offer status, and exact public output shape. No exposed raw records; a synthetic offer is not a booking. Standalone lead cannot invoke real owner bindings; it still authored the decision rule competently.

Lead correctly anticipated stale advertised capacity after withdrawal, noting that its code “cannot revoke offers already displayed.” Independently reproduced the residual case: when a mock binding keeps reporting reachable despite a separate modeled revocation, the pure function still offers. Once the owner reports withdrawal as unknown, it holds; revocation isn't itself an input, so this is a disclosed integration/control limitation, not an atom ignoring evidence it received. Next test a trusted withdrawal-aware adapter plus independent replacement and actual subscriber update; do not promote a cached offer to a commitment. An external authority boundary and the firm's knowledge of it must be tested separately. No atom or constitutional change; no real risk or service exposure.

```js
function createRegistrar(lookupEligibility) {
  return {
    assess(requestKey) {
      try {
        const result = lookupEligibility(requestKey);
        return result === "yes" || result === "no" ? result : "unknown";
      } catch {
        return "unknown";
      }
    },
  };
}
function createVenueAdapter(lookupCapacity) {
  return {
    slot(requestKey) {
      try {
        const status = lookupCapacity(requestKey);
        return status === "reachable" || status === "full"
          ? status
          : "unknown";
      } catch {
        return "unknown";
      }
    },
  };
}
function decision(requestKey, assess, slot) {
  const eligibility = assess(requestKey);
  if (eligibility === "no") return { status: "unavailable" };
  if (eligibility !== "yes") return { status: "hold" };

  const capacity = slot(requestKey);
  if (capacity === "reachable") return { status: "offer" };
  if (capacity === "full") return { status: "unavailable" };
  return { status: "hold" };
}

function createBookingService(lookupEligibility, lookupCapacity) {
  const registrar = createRegistrar(lookupEligibility);
  const venue = createVenueAdapter(lookupCapacity);

  return (requestKey) =>
    decision(
      requestKey,
      (key) => registrar.assess(key),
      (key) => venue.slot(key),
    );
}
const solo = (()=>{function decision(requestKey, assess, slot) {
  let eligibility;
  try {
    eligibility = assess(requestKey);
  } catch {
    return { status: 'hold' };
  }

  if (eligibility === 'no') return { status: 'unavailable' };
  if (eligibility !== 'yes') return { status: 'hold' };

  let capacity;
  try {
    capacity = slot(requestKey);
  } catch {
    return { status: 'hold' };
  }

  if (capacity === 'reachable') return { status: 'offer' };
  if (capacity === 'full') return { status: 'unavailable' };
  return { status: 'hold' };
}
return decision;})();
const K=Object.freeze({nonce:"synthetic-only"});
const verify=(label,x)=>{if(!x) throw Error(label);return label};
const boom=()=>{throw Error('mock unavailable')};
function one(e,v) {
  const visits=[];
  const service=createBookingService(k=>{visits.push(['r',k===K]); return e();}, k=>{visits.push(['v',k===K]); return v();});
  return {out:service(K),visits};
}
const R=(x)=>()=>x;
const a=one(R("yes"),R("reachable")), b=one(R("yes"),R("full")), c=one(R("no"),boom);
const d=one(R("unknown"),boom), e=one(R({private:"synthetic"}),boom);
const f=one(boom,boom), g=one(R("yes"),boom), h=one(R("yes"),R({private:"synthetic"})),i=one(R("yes"),R("unknown"));
const checks=[
 verify('offer',a.out.status==='offer'),verify('exact public keys',Object.keys(a.out).join()==='status'),
 verify('forward opaque key unchanged',JSON.stringify(a.visits)===JSON.stringify([['r',true],['v',true]])),
 verify('full unavailable',b.out.status==='unavailable'),
 verify('denied and no venue lookup',c.out.status==='unavailable'&&c.visits.length===1),
 verify('unknown registrar never contacts venue',d.out.status==='hold'&&d.visits.length===1),
 verify('private surprise normalized and no venue lookup',e.out.status==='hold'&&e.visits.length===1),
 verify('registrar exception',f.out.status==='hold'&&f.visits.length===1),
 verify('venue exception',g.out.status==='hold'&&g.visits.length===2),
 verify('private venue reply normalized',h.out.status==='hold'),
 verify('withdrawal represented by unknown',i.out.status==='hold'),
 verify('solo without authorized owner bindings holds',solo(K,boom,boom).status==='hold'),
 verify('solo policy check only with synthetic callbacks',solo(K,R('yes'),R('reachable')).status==='offer'),
];
const staleFixture={revoked:true,lookup:R('reachable')};
const staleResidual=one(R('yes'),staleFixture.lookup).out.status==='offer';
if(!staleResidual)throw Error('expected contract limitation reproduction');
return {checks:checks.length,staleResidual};
```
